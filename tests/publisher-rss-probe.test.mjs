import test from 'node:test';
import assert from 'node:assert/strict';
import { auditPublisherFeed } from '../scripts/probe-publisher-rss.mjs';

const feedUrl = 'https://nwww.newsis.com/RSS/entertain.xml';
const feedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <item>
      <title>Publisher story</title>
      <link>https://www.newsis.com/view/NISX20261129_0000000001</link>
      <guid>https://www.newsis.com/view/NISX20261129_0000000001</guid>
      <description><![CDATA[<img src="https://img.newsis.test/article.jpg" />]]></description>
      <media:thumbnail url="https://img.newsis.test/thumb.jpg" />
    </item>
    <item>
      <title>Off-site link must not be fetched</title>
      <link>https://example.org/story</link>
      <guid>https://example.org/story</guid>
      <media:thumbnail url="https://img.example.org/thumb.jpg" />
    </item>
  </channel>
</rss>`;

function fakeResponse({ body = '', status = 200, contentType = 'application/rss+xml', url = '' } = {}) {
  return {
    ok: status >= 200 && status < 300,
    status,
    url,
    headers: { get: name => name.toLowerCase() === 'content-type' ? contentType : null },
    text: async () => body
  };
}

test('read-only probe verifies explicit Newsis HTTPS article URLs, article metadata and image HEAD responses', async () => {
  const calls = [];
  const result = await auditPublisherFeed({
    sourceId: 'newsis-entertainment',
    feedUrl,
    publisherDomain: 'newsis.com'
  }, {
    now: '2026-11-29T00:00:00.000Z',
    fetchImpl: async (url, options) => {
      calls.push({ url: String(url), method: options.method });
      if (String(url) === feedUrl) return fakeResponse({ body: feedXml, url: feedUrl });
      if (String(url).includes('/view/')) {
        return fakeResponse({
          body: '<meta property="og:image" content="https://img.newsis.test/og.jpg">',
          contentType: 'text/html; charset=utf-8',
          url: String(url)
        });
      }
      return fakeResponse({ contentType: 'image/jpeg', url: String(url) });
    }
  });

  assert.equal(result.status, 'ok');
  assert.equal(result.feedItems, 2);
  assert.equal(result.directHttpsPublisherArticleUrls, 1);
  assert.equal(result.itemsWithFeedImageCandidates, 1);
  assert.equal(result.feedImageCandidates, 2);
  assert.equal(result.articlePageAttempts, 1);
  assert.equal(result.articlePages[0].status, 'ok');
  assert.equal(result.articlePages[0].imageCandidates, 1);
  assert.equal(result.verifiedImageUrls, 2);
  assert.equal(calls.filter(call => call.method === 'GET').length, 2);
  assert.equal(calls.filter(call => call.method === 'HEAD').length, 2);
  assert.equal(JSON.stringify(result).includes('NISX20261129'), false);
  assert.equal(JSON.stringify(result).includes('https://img.newsis.test'), false);
});

test('probe rejects a feed redirect outside the official publisher domain', async () => {
  const result = await auditPublisherFeed({
    sourceId: 'newsis-entertainment',
    feedUrl,
    publisherDomain: 'newsis.com'
  }, {
    fetchImpl: async () => fakeResponse({ body: feedXml, url: 'https://example.org/feed.xml' })
  });
  assert.equal(result.status, 'rejected-feed-redirect');
  assert.equal(result.feedItems, 0);
});

test('probe does not fetch off-publisher article links', async () => {
  const calls = [];
  const xml = `<rss><channel><item><title>External</title><link>https://example.org/story</link><media:thumbnail url="https://img.example.org/x.jpg"/></item></channel></rss>`;
  const result = await auditPublisherFeed({
    sourceId: 'newsis-entertainment',
    feedUrl,
    publisherDomain: 'newsis.com'
  }, {
    fetchImpl: async (url, options) => {
      calls.push({ url: String(url), method: options.method });
      return fakeResponse({ body: xml, url: feedUrl });
    }
  });
  assert.equal(result.status, 'ok');
  assert.equal(result.directHttpsPublisherArticleUrls, 0);
  assert.equal(result.articlePageAttempts, 0);
  assert.equal(result.imageChecks.length, 0);
  assert.equal(calls.length, 1);
});

test('probe does not retry HTTP errors or use GET as an image fallback', async () => {
  const calls = [];
  const result = await auditPublisherFeed({
    sourceId: 'newsis-entertainment',
    feedUrl,
    publisherDomain: 'newsis.com'
  }, {
    fetchImpl: async (url, options) => {
      calls.push({ url: String(url), method: options.method });
      if (options.method === 'GET') return fakeResponse({ body: feedXml, url: String(url) });
      return fakeResponse({ status: 405, contentType: 'text/html', url: String(url) });
    }
  });
  assert.equal(result.status, 'ok');
  assert.equal(result.verifiedImageUrls, 0);
  assert.ok(result.imageChecks.every(row => row.errorClass === 'http-error'));
  assert.equal(calls.filter(call => call.method === 'HEAD').length, 2);
  assert.equal(calls.filter(call => call.method === 'GET').length, 2);
});

test('probe records an inaccessible feed as unverified without throwing or retrying', async () => {
  let attempts = 0;
  const result = await auditPublisherFeed({
    sourceId: 'newsis-entertainment',
    feedUrl,
    publisherDomain: 'newsis.com'
  }, {
    fetchImpl: async () => { attempts++; return fakeResponse({ status: 503, contentType: 'text/html' }); }
  });
  assert.equal(result.status, 'unverified');
  assert.equal(result.errorClass, 'http-error');
  assert.equal(attempts, 1);
});
