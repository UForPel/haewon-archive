import test from 'node:test';
import assert from 'node:assert/strict';
import { getNewsSourceMetricMismatches } from '../js/news-run-consistency.mjs';

const newsStatus = {
  googleCandidates: 2,
  bingCandidates: 3,
  publisherRss: { candidates: 1 },
  sourceQueries: {
    googleNewsRss: [{ candidates: 2, uniqueCandidates: 2 }],
    bingNewsRss: [{ candidates: 1, uniqueCandidates: 1 }, { candidates: 2, uniqueCandidates: 2 }]
  }
};
const runLog = {
  sources: [
    { sourceId: 'google-news-rss', itemsSeen: 2 },
    { sourceId: 'bing-news-rss', itemsSeen: 3 },
    { sourceId: 'newsis-rss', itemsSeen: 1 }
  ]
};

test('accepts source totals that agree with per-query metrics and the run log', () => {
  assert.deepEqual(getNewsSourceMetricMismatches(newsStatus, runLog), []);
});

test('detects the historical Google run-log versus persisted-status mismatch', () => {
  const historicalStatus = {
    ...newsStatus,
    googleCandidates: 0,
    sourceQueries: { ...newsStatus.sourceQueries, googleNewsRss: [{ candidates: 0, uniqueCandidates: 0 }] }
  };
  const mismatches = getNewsSourceMetricMismatches(historicalStatus, runLog);
  assert.ok(mismatches.some(message => message.includes('google-news-rss itemsSeen=2 but googleCandidates=0')));
});

test('detects source totals that do not equal the sum of per-query candidates', () => {
  const inconsistent = {
    ...newsStatus,
    sourceQueries: { ...newsStatus.sourceQueries, bingNewsRss: [{ candidates: 2, uniqueCandidates: 2 }] }
  };
  assert.ok(getNewsSourceMetricMismatches(inconsistent, runLog).some(message => message.includes('bingNewsRss per-query total=2 but source total=3')));
});

test('rejects unique candidate counts greater than their query candidate count', () => {
  const inconsistent = {
    ...newsStatus,
    sourceQueries: { ...newsStatus.sourceQueries, googleNewsRss: [{ candidates: 1, uniqueCandidates: 2 }] }
  };
  assert.ok(getNewsSourceMetricMismatches(inconsistent, runLog).some(message => message.includes('uniqueCandidates outside')));
});
