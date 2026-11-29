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

test('core production workflow has no Gemini secret, API call or Gemini failure dependency', async () => {
  const workflow = await read('.github/workflows/collect-and-deploy.yml');
  assert.doesNotMatch(workflow, /GEMINI_API_KEY|gemini-review|Gemini candidate review/i);
  assert.match(workflow, /cron:\\s*"17 \\* \\* \\* \\*"/);
  assert.match(workflow, /group: haewon-archive-pages/);
  assert.match(workflow, /cancel-in-progress: false/);
});

test('Gemini master prompt preserves public-source and no-autonomous-policy boundaries', async () => {
  const prompt = await read('GEMINI_MASTER_PROMPT.md');
  assert.match(prompt, /only public archive metadata/i);
  assert.match(prompt, /Do not independently claim to have searched the whole web/i);
  assert.match(prompt, /never write to the repository/i);
  assert.match(prompt, /up to eight focused search-query suggestions/i);
});
