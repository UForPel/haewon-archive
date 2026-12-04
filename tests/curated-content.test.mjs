import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const videos = JSON.parse(await readFile(new URL('data/videos.json', root), 'utf8'));
const photos = JSON.parse(await readFile(new URL('data/photos.json', root), 'utf8'));
const photoCandidates = JSON.parse(await readFile(new URL('data/photo-candidates.json', root), 'utf8'));
const sources = JSON.parse(await readFile(new URL('data/sources.json', root), 'utf8'));

const curatedVideoIds = [
  'H-202bjadqs',
  'hSQv97jxv0c',
  'efBne_-tlfo',
  'UC8IW1jlQRM',
  'FdKq8mgRwLM',
  'ZG8jzVnZHxc',
  'jH5GA6eH0Ok',
  'jqWrtXAmJaM',
  'tQMmV0IWUI4',
  'eCBEeZ0RrVA',
  'dl3vi3V4abE',
  'IcfIkhbbtjg'
];

test('twelve manually verified broadcaster fancams are present with source-provided YouTube preview URL pattern', () => {
  for (const id of curatedVideoIds) {
    const item = videos.find(video => video.id === id);
    assert.ok(item, 'missing curated video ' + id);
    assert.equal(item.url, 'https://www.youtube.com/watch?v=' + id);
    assert.equal(item.thumbnailUrl, 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg');
    assert.equal(item.sourceId, 'manual-youtube-curation');
    assert.equal(item.origin, 'broadcaster-official');
    assert.equal(item.relevance, true);
    assert.match(item.title, /해원|HAEWON/i);
  }
  assert.equal(new Set(videos.map(video => video.id)).size, videos.length);
  const curated = videos.filter(video => curatedVideoIds.includes(video.id));
  assert.equal(curated.length, 12);
  assert.equal(curated.filter(video => video.channelName === 'KBS Kpop').length, 7);
  assert.equal(curated.filter(video => video.channelName === 'M2').length, 5);
});

test('verified Haewon photo articles are linked without copying image files', () => {
  assert.equal(photos.length, 8);
  const officialJypPhotos = photos.filter(photo => photo.sourceName === 'JYP / NMIXX 공식');
  assert.equal(officialJypPhotos.length, 2);
  assert.ok(officialJypPhotos.some(photo => photo.url === 'https://nmixx.jype.com/notice/o42y9a6a?NoticeNumber=570'));
  assert.ok(officialJypPhotos.some(photo => photo.url === 'https://nmixx.jype.com/notice/uhjhk3kx?NoticeNumber=554'));
  assert.ok(photos.some(photo => photo.sourceName === 'OSEN' && photo.url === 'https://www.osen.co.kr/article/G1112917592'));
  assert.ok(photos.some(photo => photo.sourceName === '조선비즈' && photo.url.includes('HFSTCOLGGIYTGODCHEZTSYJZMQ')));
  assert.ok(photos.some(photo => photo.sourceName === '조선비즈' && photo.url.includes('MFRTCYJUGQYDGNBRMRRTKZJUGM')));
  for (const photo of photos) assert.match(photo.notes, /원문|복제하지 않고/);
});
test('Wikimedia Commons image with unresolved license review remains a pending candidate, not a curated photo', () => {
  const candidate = photoCandidates.find(item => item.url === 'https://commons.wikimedia.org/wiki/File:11092026_Haewon_NMIXX_Airport_Departure_1.jpg');
  assert.ok(candidate);
  assert.equal(candidate.status, 'pending-review');
  assert.equal(candidate.publishedAt, '2026-09-11T00:00:00.000Z');
  assert.match(candidate.notes, /License review needed/);
  assert.equal(photos.some(photo => photo.url === candidate.url), false);
});

test('verified Newsen candidate uses publisher timestamp instead of stale RSS date', () => {
  const candidate = photoCandidates.find(item => item.url === 'https://www.newsen.com/news_view.php?uid=202612020719453510');
  assert.ok(candidate);
  assert.equal(candidate.publishedAt, '2026-12-01T22:19:51.000Z');
  assert.equal(candidate.rssPublishedAt, '2026-12-01T09:18:00.000Z');
  assert.equal(candidate.dateVerifiedAt, '2026-12-02T07:19:51+09:00');
  assert.equal(candidate.status, 'published');
});

test('manually curated YouTube source is registered as manual-link-only, not automated collection', () => {
  const source = sources.find(item => item.id === 'manual-youtube-curation');
  assert.ok(source);
  assert.equal(source.kind, 'manual-link');
  assert.equal(source.policy, 'manual-link-only');
  assert.equal(source.enabled, true);
});
