import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const modules = [
  '../js/app.js',
  '../js/article-quality-review-ui.mjs',
  '../js/discovery-view.mjs'
];

function everyLazyImageDecodesAsync(source) {
  const assignments = [...source.matchAll(/\\b([A-Za-z_$][\\w$]*)\\.loading\\s*=\\s*(['"])lazy\\2/g)];
  return assignments.length > 0 && assignments.every(match => {
    const following = source.slice(match.index + match[0].length);
    const variable = match[1].replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&');
    return new RegExp(`^\\\\s*;\\\\s*${variable}\\\\.decoding\\\\s*=\\\\s*(['"])async\\\\1`).test(following);
  });
}

test('every lazily loaded archive image uses asynchronous decoding on the same element', () => {
  for (const path of modules) {
    const source = readFileSync(new URL(path, import.meta.url), 'utf8');
    assert.ok(everyLazyImageDecodesAsync(source),
      path + ' must set decoding=async immediately after each matching image loading=lazy assignment');
  }
});

test('an async decoding hint on a different image does not satisfy the lazy image check', () => {
  const source = "firstImage.loading='lazy';secondImage.decoding='async';";
  assert.equal(everyLazyImageDecodesAsync(source), false);
});
