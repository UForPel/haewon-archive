import test from 'node:test';
import assert from 'node:assert/strict';
import { filterPhotoCandidates, getPhotoCandidateStatus, hasPhotoCandidatePreview, isHistoricalPhotoCandidate, isRecentPhotoCandidate, normalizePhotoCandidateReviews, summarizePhotoCandidates } from '../js/photo-candidate-review.mjs';

const candidates = [
  { id: 'a', url: 'https://news.example/a' },
  { id: 'b', url: 'https://news.example/b' },
  { id: 'c', url: 'https://news.example/c' }
];
const photos = [{ id: 'published-a', url: 'https://news.example/a' }];

test('published URLs are not treated as pending or reviewed', () => {
  assert.equal(getPhotoCandidateStatus(candidates[0], photos, { a: 'reviewed' }), 'published');
  assert.deepEqual(filterPhotoCandidates(candidates, photos, {}, 'published').map(x => x.id), ['a']);
  assert.deepEqual(filterPhotoCandidates(candidates, photos, {}, 'pending').map(x => x.id), ['b', 'c']);
});

test('local review labels are restricted to known candidate IDs and supported state', () => {
  assert.deepEqual(normalizePhotoCandidateReviews({ b: 'reviewed', c: 'approved', unknown: 'reviewed' }, ['a', 'b', 'c']), { b: 'reviewed' });
  assert.deepEqual(filterPhotoCandidates(candidates, photos, { b: 'reviewed' }, 'reviewed').map(x => x.id), ['b']);
});

test('candidate summary separates pending, reviewed and published counts', () => {
  assert.deepEqual(summarizePhotoCandidates(candidates, photos, { b: 'reviewed' }), { all: 3, pending: 1, reviewed: 1, published: 1, recent: 0, historical: 0, 'with-preview': 0 });
});


test('recent and preview filters prioritize actionable photo candidates without hiding the full archive', () => {
  const now = '2026-12-02T00:00:00.000Z';
  const rows = [
    { id: 'today', url: 'https://news.example/today', publishedAt: '2026-12-01T00:00:00.000Z', thumbnailUrl: 'https://img.example/today.jpg' },
    { id: 'boundary', url: 'https://news.example/boundary', publishedAt: '2026-11-02T00:00:00.000Z', thumbnailUrl: '' },
    { id: 'stale', url: 'https://news.example/stale', publishedAt: '2026-10-31T00:00:00.000Z', thumbnailUrl: 'https://img.example/stale.jpg' },
    { id: 'future', url: 'https://news.example/future', publishedAt: '2026-12-03T00:00:00.000Z', thumbnailUrl: 'http://img.example/future.jpg' },
    { id: 'unknown', url: 'https://news.example/unknown', publishedAt: 'not-a-date', thumbnailUrl: '' }
  ];
  assert.equal(isRecentPhotoCandidate(rows[1], now), true);
  assert.equal(isRecentPhotoCandidate(rows[2], now), false);
  assert.equal(isHistoricalPhotoCandidate(rows[2], now), true);
  assert.equal(isHistoricalPhotoCandidate(rows[3], now), false);
  assert.equal(isHistoricalPhotoCandidate(rows[4], now), false);
  assert.equal(isRecentPhotoCandidate(rows[3], now), false);
  assert.equal(hasPhotoCandidatePreview(rows[3]), false);
  assert.deepEqual(filterPhotoCandidates(rows, [], {}, 'recent', now).map(x => x.id), ['today', 'boundary']);
  assert.deepEqual(filterPhotoCandidates(rows, [], {}, 'historical', now).map(x => x.id), ['stale']);
  assert.deepEqual(filterPhotoCandidates(rows, [], {}, 'with-preview', now).map(x => x.id), ['today', 'stale']);
  assert.deepEqual(summarizePhotoCandidates(rows, [], {}, now), { all: 5, pending: 5, reviewed: 0, published: 0, recent: 2, historical: 1, 'with-preview': 2 });
});
