import test from 'node:test';
import assert from 'node:assert/strict';
import { loadArchiveData } from '../js/archive-data.mjs';

const ok = value => ({ ok: true, json: async () => value });
const missing = () => ({ ok: false, json: async () => null });

test('archive data module loads published JSON independently of the UI', async () => {
  const calls = [];
  const data = await loadArchiveData({
    dataBase: '/archive/data/',
    fetchImpl: async (path, options) => {
      calls.push({ path, options });
      if (path.endsWith('videos.json')) return ok([{ id: 'video-1' }]);
      if (path.endsWith('collection-status.json')) return ok({ lastSuccessAt: '2026-11-29T08:00:00Z' });
      if (path.endsWith('photos.json')) return ok([{ id: 'photo-1' }]);
      if (path.endsWith('sources.json')) return ok([{ id: 'source-1' }]);
      if (path.endsWith('quality-metrics.json')) return ok({ videoThumbnailResponseAudit: { checked: 1, imageSuccessCount: 1 } });
      throw new Error('unexpected path');
    }
  });
  assert.deepEqual(data.videos, [{ id: 'video-1' }]);
  assert.deepEqual(data.collectionStatus, { lastSuccessAt: '2026-11-29T08:00:00Z' });
  assert.deepEqual(data.photos, [{ id: 'photo-1' }]);
  assert.deepEqual(data.sources, [{ id: 'source-1' }]);
  assert.deepEqual(data.qualityMetrics, { videoThumbnailResponseAudit: { checked: 1, imageSuccessCount: 1 } });
  assert.equal(calls.length, 5);
  assert.ok(calls.every(call => call.options.cache === 'no-store'));
});

test('optional metadata files can be missing without taking down the archive', async () => {
  const data = await loadArchiveData({
    fetchImpl: async path => path.endsWith('videos.json') ? ok([]) : missing()
  });
  assert.deepEqual(data.videos, []);
  assert.equal(data.collectionStatus, null);
  assert.deepEqual(data.photos, []);
  assert.deepEqual(data.sources, []);
  assert.equal(data.qualityMetrics, null);
});

test('optional metadata network or JSON errors do not block required video data', async () => {
  const data = await loadArchiveData({
    fetchImpl: async path => {
      if (path.endsWith('videos.json')) return ok([{ id: 'v' }]);
      throw new Error('temporary network failure');
    }
  });
  assert.deepEqual(data.videos, [{ id: 'v' }]);
  assert.deepEqual(data.photos, []);
  assert.deepEqual(data.sources, []);
});

test('required video data failure is reported clearly', async () => {
  await assert.rejects(
    loadArchiveData({ fetchImpl: async () => missing() }),
    /영상 데이터를 불러오지 못했습니다/
  );
});

test('video JSON must be an array', async () => {
  await assert.rejects(
    loadArchiveData({ fetchImpl: async () => ok({ videos: [] }) }),
    /영상 데이터 형식이 올바르지 않습니다/
  );
});
