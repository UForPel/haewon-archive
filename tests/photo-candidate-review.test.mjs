import test from 'node:test';
import assert from 'node:assert/strict';
import { filterPhotoCandidates, getPhotoCandidateStatus, normalizePhotoCandidateReviews, summarizePhotoCandidates } from '../js/photo-candidate-review.mjs';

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
  assert.deepEqual(summarizePhotoCandidates(candidates, photos, { b: 'reviewed' }), { all: 3, pending: 1, reviewed: 1, published: 1 });
});
