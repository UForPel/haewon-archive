import {
  classifyNewsFeedResponse,
  extractOpenGraphImageCandidates,
  parseRss,
  NEWSIS_ENTERTAINMENT_RSS_URL
} from './collect-news.mjs';

export const PUBLISHER_FEEDS = [
  {
    sourceId: 'newsis-entertainment',
    feedUrl: NEWSIS_ENTERTAINMENT_RSS_URL,
    publisherDomain: 'newsis.com'
  }
];

function isHttpsUrl(value) {
  try {
    const url = new URL(String(value || ''));
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}

function isPublisherHost(value, domain) {
  const host = String(value || '').toLowerCase();
  return host === domain || host.endsWith('.' + domain);
}

function hostOf(value) {
  try { return new URL(String(value || '')).hostname.toLowerCase(); }
  catch { return ''; }
}

function responseHeader(response, name) {
  try { return String(response.headers?.get?.(name) || ''); }
  catch { return ''; }
}

function errorClass(error) {
  const name = String(error?.name || '').toLowerCase();
  const message = String(error?.message || '').toLowerCase();
  if (name.includes('timeout') || name.includes('abort') || message.includes('timeout')) return 'timeout';
  if (message.includes('fetch')) return 'network-error';
  return 'request-error';
}

async function request(fetchImpl, url, method, timeoutMs) {
  return fetchImpl(url, {
    method,
    redirect: 'follow',
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; HaewonArchiveReadOnlyFeedAudit/1.0)' },
    signal: AbortSignal.timeout(timeoutMs)
  });
}

/**
 * Read-only capability probe. It never writes archive records, changes retry
 * metadata, follows non-publisher article links, or downloads image bodies.
 */
export async function auditPublisherFeed(feed, {
  fetchImpl = fetch,
  now = new Date().toISOString(),
  timeoutMs = 6000,
  maxArticlePages = 2,
  maxImageChecks = 2
} = {}) {
  const base = {
    sourceId: String(feed?.sourceId || 'unknown'),
    status: 'unverified',
    feedHost: hostOf(feed?.feedUrl),
    finalFeedHost: '',
    httpStatus: null,
    contentType: '',
    responseFormat: 'unknown',
    feedItems: 0,
    directHttpsPublisherArticleUrls: 0,
    itemsWithFeedImageCandidates: 0,
    feedImageCandidates: 0,
    articlePageAttempts: 0,
    articlePages: [],
    imageChecks: []
  };
  const domain = String(feed?.publisherDomain || '').toLowerCase();
  if (!isHttpsUrl(feed?.feedUrl) || !domain || !isPublisherHost(base.feedHost, domain)) {
    return { ...base, status: 'rejected-feed-url', errorClass: 'invalid-feed-url' };
  }

  let xml = '';
  try {
    const response = await request(fetchImpl, feed.feedUrl, 'GET', timeoutMs);
    base.httpStatus = Number(response.status) || null;
    base.contentType = responseHeader(response, 'content-type');
    const finalUrl = String(response.url || feed.feedUrl);
    base.finalFeedHost = hostOf(finalUrl);
    if (!response.ok) return { ...base, errorClass: 'http-error' };
    if (!isHttpsUrl(finalUrl) || !isPublisherHost(base.finalFeedHost, domain)) {
      return { ...base, status: 'rejected-feed-redirect', errorClass: 'off-publisher-redirect' };
    }
    xml = await response.text();
  } catch (error) {
    return { ...base, errorClass: errorClass(error) };
  }

  base.responseFormat = classifyNewsFeedResponse(xml, base.contentType);
  if (base.responseFormat !== 'rss') {
    return { ...base, errorClass: 'not-rss' };
  }

  let items = [];
  try {
    items = parseRss(xml, 'publisher-feed-probe', now);
  } catch {
    return { ...base, errorClass: 'rss-parse-error' };
  }
  base.feedItems = items.length;

  const articleRows = [];
  const imageCandidates = [];
  for (const item of items) {
    const articleUrl = item.publisherArticleUrl || item.url || '';
    if (!isHttpsUrl(articleUrl) || !isPublisherHost(hostOf(articleUrl), domain)) continue;
    base.directHttpsPublisherArticleUrls++;
    const candidates = Array.isArray(item.thumbnailCandidates) ? item.thumbnailCandidates : [];
    if (candidates.length) base.itemsWithFeedImageCandidates++;
    for (const candidate of candidates) {
      if (isHttpsUrl(candidate.url)) imageCandidates.push({ url: candidate.url, source: 'rss:' + String(candidate.source || 'unknown') });
    }
    articleRows.push({ articleUrl, articleHost: hostOf(articleUrl) });
  }
  base.feedImageCandidates = imageCandidates.length;

  const sampledArticles = [...new Map(articleRows.map(row => [row.articleUrl, row])).values()].slice(0, Math.max(0, Math.min(3, Number(maxArticlePages) || 0)));
  for (const article of sampledArticles) {
    base.articlePageAttempts++;
    const row = { articleHost: article.articleHost, status: 'unverified', httpStatus: null, finalHost: '', imageCandidates: 0, imageSources: [], errorClass: '' };
    try {
      const response = await request(fetchImpl, article.articleUrl, 'GET', timeoutMs);
      row.httpStatus = Number(response.status) || null;
      const finalUrl = String(response.url || article.articleUrl);
      row.finalHost = hostOf(finalUrl);
      if (!response.ok) row.errorClass = 'http-error';
      else if (!isHttpsUrl(finalUrl) || !isPublisherHost(row.finalHost, domain)) row.errorClass = 'off-publisher-article-redirect';
      else {
        const candidates = extractOpenGraphImageCandidates(await response.text(), finalUrl);
        row.status = 'ok';
        row.imageCandidates = candidates.length;
        row.imageSources = [...new Set(candidates.map(candidate => String(candidate.source || 'unknown')))];
        for (const candidate of candidates) {
          if (isHttpsUrl(candidate.url)) imageCandidates.push({ url: candidate.url, source: 'article-meta:' + String(candidate.source || 'unknown') });
        }
      }
    } catch (error) {
      row.errorClass = errorClass(error);
    }
    base.articlePages.push(row);
  }

  const uniqueImages = [...new Map(imageCandidates.map(candidate => [candidate.url, candidate])).values()]
    .slice(0, Math.max(0, Math.min(3, Number(maxImageChecks) || 0)));
  for (const candidate of uniqueImages) {
    const row = { source: candidate.source, imageHost: hostOf(candidate.url), status: 'unverified', httpStatus: null, contentType: '', finalHost: '', isImage: false, errorClass: '' };
    try {
      const response = await request(fetchImpl, candidate.url, 'HEAD', timeoutMs);
      row.httpStatus = Number(response.status) || null;
      row.contentType = responseHeader(response, 'content-type').split(';')[0].trim().toLowerCase();
      const finalUrl = String(response.url || candidate.url);
      row.finalHost = hostOf(finalUrl);
      row.isImage = row.contentType.startsWith('image/');
      row.status = response.ok && isHttpsUrl(finalUrl) && row.isImage ? 'verified-image' : 'not-verified-image';
      if (!response.ok) row.errorClass = 'http-error';
      else if (!isHttpsUrl(finalUrl)) row.errorClass = 'non-https-image-redirect';
      else if (!row.isImage) row.errorClass = 'non-image-content-type';
    } catch (error) {
      row.errorClass = errorClass(error);
    }
    base.imageChecks.push(row);
  }

  base.status = 'ok';
  base.verifiedImageUrls = base.imageChecks.filter(row => row.status === 'verified-image').length;
  return base;
}

export async function auditPublisherFeeds(options = {}) {
  const feeds = options.feeds || PUBLISHER_FEEDS;
  const results = [];
  for (const feed of feeds) results.push(await auditPublisherFeed(feed, options));
  return { probe: 'publisher-rss-read-only-v1', generatedAt: options.now || new Date().toISOString(), results };
}

async function main() {
  const report = await auditPublisherFeeds();
  console.log('PUBLISHER_RSS_AUDIT ' + JSON.stringify(report));
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  main().catch(error => {
    console.log('PUBLISHER_RSS_AUDIT ' + JSON.stringify({ probe: 'publisher-rss-read-only-v1', status: 'unverified', errorClass: errorClass(error) }));
  });
}
