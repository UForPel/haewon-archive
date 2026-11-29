import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../'+path, import.meta.url), 'utf8');

test('Production collection is scheduled hourly and not through a five-minute dispatcher', async () => {
  const workflow = await read('.github/workflows/collect-and-deploy.yml');
  assert.match(workflow, /cron:\s*"17 \* \* \* \*"/);
  assert.equal(workflow.includes('*/5'), false);
  assert.match(workflow, /group: haewon-archive-pages/);
});

test('Gemini API key is isolated to the Gemini review step', async () => {
  const workflow = await read('.github/workflows/collect-and-deploy.yml');
  const collectStep = workflow.split('- name: Test, collect once')[1].split('- name: Gemini candidate review')[0];
  const geminiStep = workflow.split('- name: Gemini candidate review')[1].split('- name: Commit sanitized Gemini review report')[0];
  assert.doesNotMatch(collectStep, /GEMINI_API_KEY/);
  assert.match(geminiStep, /GEMINI_API_KEY:\s*\$\{\{ secrets\.GEMINI_API_KEY \}\}/);
  assert.match(geminiStep, /continue-on-error: true/);
});

test('Gemini master prompt preserves public-source and no-autonomous-policy boundaries', async () => {
  const prompt = await read('GEMINI_MASTER_PROMPT.md');
  assert.match(prompt, /only public archive metadata/i);
  assert.match(prompt, /Do not independently claim to have searched the whole web/i);
  assert.match(prompt, /never write to the repository/i);
  assert.match(prompt, /up to eight focused search-query suggestions/i);
});
