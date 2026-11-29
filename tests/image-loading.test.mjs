import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const modules = [
  '../js/app.js',
  '../js/article-quality-review-ui.mjs',
  '../js/discovery-view.mjs'
];

test('every lazily loaded archive image uses asynchronous decoding', () => {
  for (const path of modules) {
    const source = readFileSync(new URL(path, import.meta.url), 'utf8');
    const markers = ["loading = 'lazy'", "loading='lazy'"];
    const positions = [];
    for (const marker of markers) {
      let cursor = 0;
      while ((cursor = source.indexOf(marker, cursor)) !== -1) {
        positions.push(cursor);
        cursor += marker.length;
      }
    }
    assert.ok(positions.length > 0, path + ' should contain lazy-loaded images');
    for (const position of positions) {
      const following = source.slice(position, position + 100);
      assert.ok(following.includes("decoding = 'async'") || following.includes("decoding='async'"),
        path + ' must set async decoding next to every lazy loading assignment');
    }
  }
});
