import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');

test('README exposes live operational status and navigation', () => {
  for (const marker of [
    '## 운영 대시보드 (실시간)',
    'github/last-commit/UForPel/haewon-archive?label=main',
    'github/issues-pr-raw/UForPel/haewon-archive',
    'pull-request-verification.yml?label=PR%20CI',
    'collect-and-deploy.yml',
    'video-dispatch.yml',
    'photo-dispatch.yml',
    'github/last-commit/UForPel/haewon-archive?path=data&label=data',
    'https://uforpel.github.io/haewon-archive/'
  ]) assert.ok(readme.includes(marker), `README dashboard missing: ${marker}`);
});

test('README data badges read current JSON arrays and distinguish review candidates', () => {
  for (const path of ['data/videos.json', 'data/photos.json', 'data/photo-candidates.json', 'data/discovery.json']) {
    assert.ok(readme.includes(path), `README dashboard missing data source: ${path}`);
    assert.ok(readme.includes(encodeURIComponent(`https://raw.githubusercontent.com/UForPel/haewon-archive/main/${path}`)), `README dashboard missing live JSON URL: ${path}`);
  }
  assert.match(readme, /후보는 정식 아카이브 수에 합산하지 않습니다/);
  assert.match(readme, /자동 승격하지 않습니다/);
  assert.match(readme, /event=schedule/);
});
