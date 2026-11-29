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
    const matches = [...source.matchAll(/\\.loading\\s*=\\s*['"]lazy['"]/g)];
    assert.ok(matches.length > 0, path + ' should contain lazy-loaded images');
    for (const match of matches) {
      const following = source.slice(match.index, match.index + 100);
      assert.match(following, /\\.decoding\\s*=\\s*['"]async['"]/,
        path + ' must set async decoding next to every lazy loading assignment');
    }
  }
});
