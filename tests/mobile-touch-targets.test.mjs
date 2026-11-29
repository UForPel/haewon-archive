import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../assets/style.css', import.meta.url), 'utf8');
const mobileRule = css.split('/* Mobile QA: consistent 44px touch targets for frequently used controls. */')[1] || '';

test('mobile controls share a minimum 44px touch target', () => {
  assert.match(mobileRule, /min-height:\s*44px/);
  for (const selector of [
    '.archive-nav a', '.filter', '.archive-filters select', '.date-controls input',
    '.search input', '.discovery-search', '.discovery-sort-label select',
    '.discovery-relevance button', '.discovery-categories button', '.pagination button',
    '.quick-search-form button', '.thumbnail-review-tools button',
    '.thumbnail-review-info select', '.article-quality-review button',
    '.article-quality-review select', '.photo-form input', '.photo-actions .import-button'
  ]) assert.ok(mobileRule.includes(selector), `missing mobile touch target selector: ${selector}`);
});

test('mobile archive navigation remains horizontally scrollable without wrapping', () => {
  assert.match(mobileRule, /@media\s*\(max-width:\s*600px\)[\s\S]*?\.archive-nav\s*\{[^}]*overflow-x:\s*auto/);
  assert.match(mobileRule, /\.archive-nav a\s*\{\s*flex:\s*0 0 auto/);
});

test('all interactive controls receive a visible keyboard focus indicator', () => {
  assert.match(css, /:where\(a,button,input,select,textarea,summary\):focus-visible\s*\{[^}]*outline:\s*3px solid var\(--accent\)/);
  assert.match(css, /outline-offset:\s*2px/);
});


test('keyboard users can skip repeated navigation to the main content', async () => {
  const html = await import('node:fs').then(({ readFileSync }) => readFileSync(new URL('../index.html', import.meta.url), 'utf8'));
  assert.match(html, /<a class="skip-link" href="#main-content">본문 바로가기<\\/a>/);
  assert.match(html, /<main id="main-content" tabindex="-1">/);
  assert.match(css, /\\.skip-link\\s*\\{[^}]*left:\\s*-10000px/);
  assert.match(css, /\\.skip-link:focus\\s*\\{[^}]*position:\\s*fixed[^}]*left:\\s*12px/);
  assert.match(css, /\\.skip-link\\s*\\{[^}]*min-height:\\s*44px/);
});
