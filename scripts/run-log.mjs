import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { assertMatchesSchema } from './json-schema.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LOG_DIR = resolve(ROOT, 'data/run-logs');
const RUN_SCHEMA = JSON.parse(await readFile(resolve(ROOT, 'schemas/run-log.schema.json'), 'utf8'));

function readJson(path) {
  return readFile(resolve(ROOT, path), 'utf8').then(JSON.parse);
}

export function buildRunLog({ runId, startedAt, finishedAt, queuedAt = '', trigger, scheduleExpression = '', searchPackInput = '', previousScheduleRunId = '', previousScheduleCreatedAt = '', status, newsStatus = {}, videoCount, photoCount, changedPaths = [] }) {
  const itemsFetched = Number(status.itemsFetched) || 0;
  const itemsAdded = Number(status.itemsAdded) || 0;
  const itemsDuplicate = Number(status.itemsDuplicate) || 0;
  const sourceOutcome = status.status === 'success' ? 'success' : status.status === 'error' ? 'failed' : 'skipped';
  const googleRequested = Math.max(0, Number(newsStatus.requestedQueries) || 0);
  const googleSuccessful = Math.max(0, Number(newsStatus.successfulQueries) || 0);
  const bingFailedCount = Array.isArray(newsStatus.bingFailedQueries) ? newsStatus.bingFailedQueries.length : 0;
  const bingSuccessful = Math.max(0, Number(newsStatus.bingSuccessfulQueries) || 0);
  const bingRequested = bingSuccessful + bingFailedCount;
  const publisherStatus = newsStatus.publisherRss || {};
  const publisherOutcome = publisherStatus.status === 'success' ? 'success' : publisherStatus.status === 'failed' ? 'failed' : 'skipped';
  const publisherCandidates = Math.max(0, Number(publisherStatus.candidates) || 0);
  const googleCandidates = Number.isFinite(Number(newsStatus.googleCandidates))
    ? Math.max(0, Number(newsStatus.googleCandidates))
    : Math.max(0, (Number(newsStatus.fetched) || 0) - (Number(newsStatus.bingCandidates) || 0));
  const outcomeFor = (requested, successful) => requested === 0 ? 'skipped' : successful >= requested ? 'success' : successful > 0 ? 'partial' : 'failed';
  const newsOutcome = outcomeFor(googleRequested, googleSuccessful);
  const bingOutcome = outcomeFor(bingRequested, bingSuccessful);
  const sourceRow = (sourceId, outcome, itemsSeen, errorCode) => ({
    sourceId, outcome, itemsSeen: Math.max(0, Number(itemsSeen) || 0),
    ...(errorCode ? { errorCode } : {})
  });
  const sources = [
    sourceRow(status.source || 'nmixx-youtube', sourceOutcome, itemsFetched, status.status === 'error' ? 'COLLECTOR_FAILED' : ''),
    sourceRow('google-news-rss', newsOutcome, googleCandidates, newsOutcome === 'partial' || newsOutcome === 'failed' ? 'RSS_QUERY_FAILURES' : ''),
    sourceRow('bing-news-rss', bingOutcome, newsStatus.bingCandidates, bingOutcome === 'partial' || bingOutcome === 'failed' ? 'BING_RSS_QUERY_FAILURES' : ''),
    sourceRow('newsis-rss', publisherOutcome, publisherCandidates, publisherOutcome === 'failed' ? String(publisherStatus.errorCode || 'PUBLISHER_RSS_FAILED') : '')
  ];
  const hasSuccess = sources.some(source => source.outcome === 'success' || source.outcome === 'partial');
  const hasFailure = sources.some(source => source.outcome === 'failed' || source.outcome === 'blocked');
  const overallStatus = hasFailure ? (hasSuccess ? 'partial' : 'failed') :
    sources.every(source => source.outcome === 'skipped') ? 'skipped' :
    sources.some(source => source.outcome === 'partial') ? 'partial' : 'success';
  const queryFailures = [
    ...(Array.isArray(newsStatus.failedQueries) ? newsStatus.failedQueries.map(row => ({ sourceId: 'google-news-rss', ...row })) : []),
    ...(Array.isArray(newsStatus.bingFailedQueries) ? newsStatus.bingFailedQueries.map(row => ({ sourceId: 'bing-news-rss', ...row })) : [])
  ].map(row => ({
    sourceId: row.sourceId,
    query: String(row.query || ''),
    error: String(row.error || 'unknown-feed-error'),
    retryAttempted: row.retryAttempted === true,
    ...(Number.isFinite(row.status) ? { status: row.status } : {}),
    ...(row.contentType ? { contentType: String(row.contentType) } : {}),
    ...(row.responseFormat ? { responseFormat: String(row.responseFormat) } : {}),
    ...(row.retryAfter ? { retryAfter: String(row.retryAfter) } : {}),
    ...(row.responseHost ? { responseHost: String(row.responseHost).toLowerCase() } : {}),
    ...(row.responsePath ? { responsePath: String(row.responsePath).slice(0, 256) } : {}),
    ...(row.responseBodyBytes !== undefined && Number.isFinite(Number(row.responseBodyBytes)) ? { responseBodyBytes: Math.max(0, Math.floor(Number(row.responseBodyBytes))) } : {}),
    ...(/^[a-f0-9]{64}$/i.test(String(row.responseBodySha256 || '')) ? { responseBodySha256: String(row.responseBodySha256).toLowerCase() } : {}),
    ...(Array.isArray(row.responseSignals) ? { responseSignals: [...new Set(row.responseSignals.filter(value => ['captcha','robot-check','access-denied','unusual-traffic','consent','sign-in','rate-limit','challenge'].includes(value)))].slice(0, 8) } : {}),
    ...(row.redirected === true ? { redirected: true } : {})
  }));
  const deduplication = newsStatus.deduplicationComparison && typeof newsStatus.deduplicationComparison === 'object'
    ? newsStatus.deduplicationComparison
    : null;
  const newsMetrics = {
    fetched: Math.max(0, Number(newsStatus.fetched) || 0),
    uniqueIncoming: Math.max(0, Number(newsStatus.uniqueIncoming) || 0),
    ...(Number.isFinite(Number(newsStatus.newUrlCandidates)) ? { newUrlCandidates: Math.max(0, Number(newsStatus.newUrlCandidates) || 0) } : {}),
    added: Math.max(0, Number(newsStatus.added) || 0),
    ...(deduplication && ['before', 'after', 'collapsed'].every(key => Number.isFinite(Number(deduplication[key])))
      ? { deduplicationComparison: {
          before: Math.max(0, Number(deduplication.before)),
          after: Math.max(0, Number(deduplication.after)),
          collapsed: Math.max(0, Number(deduplication.collapsed)),
          method: String(deduplication.method || 'unspecified').slice(0, 120)
        } }
      : {})
  };
  const record = {
    schemaVersion: '1.2.0',
    runId: String(runId),
    startedAt,
    finishedAt,
    trigger: trigger === 'schedule' ? 'github_schedule' : trigger === 'workflow_dispatch' ? 'workflow_dispatch' : trigger === 'push' ? 'github_push' : trigger === 'manual' ? 'manual' : trigger === 'external_scheduler' ? 'external_scheduler' : 'unknown',
    ...(trigger === 'schedule' && typeof scheduleExpression === 'string' && scheduleExpression.trim() ? { scheduleExpression: scheduleExpression.trim() } : {}),
    ...(trigger === 'workflow_dispatch' && ['rotating', 'photo', 'video'].includes(searchPackInput) ? { searchPackInput } : {}),
    ...(queuedAt && !Number.isNaN(Date.parse(queuedAt)) ? { queuedAt: new Date(queuedAt).toISOString(), queueDelayMs: Math.max(0, Date.parse(startedAt) - Date.parse(queuedAt)) } : {}),
    ...(String(previousScheduleRunId).match(/^\d+$/) && Number.isFinite(Date.parse(previousScheduleCreatedAt)) && Number.isFinite(Date.parse(queuedAt || startedAt)) && Date.parse(queuedAt || startedAt) >= Date.parse(previousScheduleCreatedAt) ? { previousScheduledProductionRunId: String(previousScheduleRunId), previousScheduledProductionCreatedAt: new Date(previousScheduleCreatedAt).toISOString(), elapsedSincePreviousScheduledProductionMs: Date.parse(queuedAt || startedAt) - Date.parse(previousScheduleCreatedAt) } : {}),
    mode: 'production',
    status: overallStatus,
    countsScope: String(status.source || 'nmixx-youtube'),
    news: newsMetrics,
    sources,
    queryFailures,
    counts: {
      discovered: itemsFetched,
      accepted: itemsAdded,
      rejected: 0,
      duplicates: itemsDuplicate,
      uncertain: 0
    },
    validation: { passed: true, errors: [] },
    changedPaths: [...new Set([...changedPaths, 'data/run-logs'])].slice(0, 30),
    durationMs: Math.max(0, Date.parse(finishedAt) - Date.parse(startedAt)),
    deployment: { outcome: 'pending' }
  };
  assertMatchesSchema(record, RUN_SCHEMA, 'runLog');
  return record;
}

async function main() {
  const runId = process.env.GITHUB_RUN_ID;
  if (!runId || !/^\d+$/.test(runId)) throw new Error('GITHUB_RUN_ID is required and must be numeric');
  const startedAt = process.env.RUN_STARTED_AT;
  if (!startedAt || Number.isNaN(Date.parse(startedAt))) throw new Error('RUN_STARTED_AT must be a valid timestamp');
  const finishedAt = new Date().toISOString();
  const status = await readJson('data/collection-status.json');
  const newsStatus = await readJson('data/news-collection-status.json');
  const videos = await readJson('data/videos.json');
  const photos = await readJson('data/photos.json');
  const changedPaths = execFileSync('git', ['status', '--porcelain', '--', 'data'], { cwd: ROOT, encoding: 'utf8' })
    .split('\n').filter(Boolean).map(line => line.slice(3));
  const record = buildRunLog({
    runId, startedAt, finishedAt, queuedAt: process.env.RUN_CREATED_AT || '',
    trigger: process.env.GITHUB_EVENT_NAME || 'unknown',
    scheduleExpression: process.env.GITHUB_EVENT_SCHEDULE || '',
    searchPackInput: process.env.GITHUB_EVENT_INPUTS_SEARCH_PACK || '',
    previousScheduleRunId: process.env.PREVIOUS_SCHEDULE_RUN_ID || '',
    previousScheduleCreatedAt: process.env.PREVIOUS_SCHEDULE_CREATED_AT || '',
    status, newsStatus, videoCount: videos.length, photoCount: photos.length, changedPaths
  });
  await mkdir(LOG_DIR, { recursive: true });
  const path = resolve(LOG_DIR, `${runId}.json`);
  await writeFile(path, JSON.stringify(record, null, 2) + '\n');
  console.log(JSON.stringify({ runLog: path, status: record.status, counts: record.counts }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
