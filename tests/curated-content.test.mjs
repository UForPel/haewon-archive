import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const videos = JSON.parse(await readFile(new URL('data/videos.json', root), 'utf8'));
const photos = JSON.parse(await readFile(new URL('data/photos.json', root), 'utf8'));
const sources = JSON.parse(await readFile(new URL('data/sources.json', root), 'utf8'));

const curatedVideoIds = [
  'H-202bjadqs',
  'hSQv97jxv0c',
  'efBne_-tlfo',
  'UC8IW1jlQRM',
  'FdKq8mgRwLM',
  'ZG8jzVnZHxc',
  'jH5GA6eH0Ok',
  'tQMmV0IWUI4',
  'eCBEeZ0RrVA',
  'dl3vi3V4abE',
  'IcfIkhbbtjg'
];

test('eleven manually verified broadcaster fancams are present with source-provided YouTube preview URL pattern', () => {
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
  assert.equal(curated.length, 11);
  assert.equal(curated.filter(video => video.channelName === 'KBS Kpop').length, 6);
  assert.equal(curated.filter(video => video.channelName === 'M2').length, 5);
});

test('official JYP Haewon photo posts are linked without copying image files', () => {
  assert.equal(photos.length, 3);
  const officialJypPhotos = photos.filter(photo => photo.sourceName === 'JYP / NMIXX 공식');
  assert.equal(officialJypPhotos.length, 2);
  assert.ok(officialJypPhotos.some(photo => photo.url === 'https://nmixx.jype.com/notice/o42y9a6a?NoticeNumber=570'));
  assert.ok(officialJypPhotos.some(photo => photo.url === 'https://nmixx.jype.com/notice/uhjhk3kx?NoticeNumber=554'));
  for (const photo of officialJypPhotos) {
    assert.match(photo.url, /^https:\/\/nmixx\.jype\.com\/notice\//);
    assert.match(photo.notes, /복제하지 않고/);
  }
  assert.ok(photos.some(photo => photo.sourceName === 'SBS Star' && photo.publishedAt === '2026-12-02'));
});

test('manually curated YouTube source is registered as manual-link-only, not automated collection', () => {
  const source = sources.find(item => item.id === 'manual-youtube-curation');
  assert.ok(source);
  assert.equal(source.kind, 'manual-link');
  assert.equal(source.policy, 'manual-link-only');
  assert.equal(source.enabled, true);
});
