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



test('keyboard users can skip repeated navigation to the main content', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(html.includes('<a class="skip-link" href="#main-content">본문 바로가기</a>'));
  assert.ok(html.includes('<main id="main-content" tabindex="-1">'));
  assert.ok(css.includes('.skip-link {'));
  assert.ok(css.includes('left: -10000px;'));
  assert.ok(css.includes('position: fixed;\n  top: 12px;\n  left: 12px;'));
  assert.ok(css.includes('min-height: 44px;'));
});
