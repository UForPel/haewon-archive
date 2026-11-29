import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRunLog } from '../scripts/run-log.mjs';
import { buildFailureRunLog } from '../scripts/failure-run-log.mjs';
import { finalizeRunRecord } from '../scripts/finalize-run-log.mjs';
import { readFile } from 'node:fs/promises';

test('failure logs preserve trigger, schedule, queue wait and sanitized failure status', () => {
  const result = buildFailureRunLog({
    runId: '123456',
    runAttempt: '2',
    startedAt: '2026-11-29T08:01:00.000Z',
    finishedAt: '2026-11-29T08:03:00.000Z',
    queuedAt: '2026-11-29T08:00:55.000Z',
    trigger: 'schedule',
    scheduleExpression: '17 * * * *'
  });
  assert.equal(result.status, 'failed');
  assert.equal(result.trigger, 'github_schedule');
  assert.equal(result.scheduleExpression, '17 * * * *');
  assert.equal(result.queueDelayMs, 5000);
  assert.equal(result.durationMs, 120000);
  assert.equal(result.validation.passed, false);
  assert.equal(result.filename, '123456-attempt-2-failure.json');
});

test('run log starts with pending deployment and finalizes full workflow duration', () => {
  const initial = buildRunLog({
    runId: '123456',
    startedAt: '2026-11-29T08:01:00.000Z',
    finishedAt: '2026-11-29T08:02:00.000Z',
    trigger: 'push',
    status: { status: 'success', source: 'nmixx-youtube', itemsFetched: 1, itemsAdded: 1, itemsDuplicate: 0 }
  });
  assert.deepEqual(initial.deployment, { outcome: 'pending' });
  const final = finalizeRunRecord(initial, {
    deploymentOutcome: 'success',
    finishedAt: '2026-11-29T08:04:30.000Z'
  });
  assert.equal(final.durationMs, 210000);
  assert.equal(final.deployment.outcome, 'success');
  assert.equal(final.status, 'success');
});

test('Pages deployment failure is recorded as a partial production outcome', () => {
  const initial = buildRunLog({
    runId: '123456',
    startedAt: '2026-11-29T08:01:00.000Z',
    finishedAt: '2026-11-29T08:02:00.000Z',
    trigger: 'push',
    status: { status: 'success', source: 'nmixx-youtube', itemsFetched: 1, itemsAdded: 1, itemsDuplicate: 0 }
  });
  const final = finalizeRunRecord(initial, {
    deploymentOutcome: 'failure',
    finishedAt: '2026-11-29T08:03:00.000Z'
  });
  assert.equal(final.status, 'partial');
  assert.equal(final.errorCode, 'PAGES_DEPLOY_FAILED');
  assert.equal(final.deployment.outcome, 'failed');
});

test('production workflow preserves Gemini-free hourly collection and failure recovery', async () => {
  const workflow = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  assert.match(workflow, /cron:\s*"17 \* \* \* \*"/);
  assert.match(workflow, /cancel-in-progress: false/);
  assert.doesNotMatch(workflow, /GEMINI_API_KEY|gemini-review|Gemini candidate review/i);
  assert.match(workflow, /Write sanitized failure run log/);
  assert.match(workflow, /Finalize run log after Pages deployment/);
  assert.match(workflow, /RUN_CREATED_AT/);
  assert.match(workflow, /RUN_STARTED_AT/);
  assert.match(workflow, /git worktree add --detach/);
  assert.match(workflow, /attempt in 1 2 3/);
});

test('UI rendering consumes a separate archive data module', async () => {
  const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
  const dataModule = await readFile(new URL('../js/archive-data.mjs', import.meta.url), 'utf8');
  assert.ok(app.includes("import { loadArchiveData } from './archive-data.mjs';"));
  assert.ok(app.includes('const data = await loadArchiveData();'));
  assert.ok(dataModule.includes('videos.json'));
  assert.ok(dataModule.includes('photos.json'));
  assert.ok(dataModule.includes('sources.json'));
});

test('cancelled Pages deployment normalizes to skipped', () => {
  const initial = buildRunLog({
    runId: '123456',
    startedAt: '2026-11-29T08:01:00.000Z',
    finishedAt: '2026-11-29T08:02:00.000Z',
    trigger: 'push',
    status: { status: 'success', source: 'nmixx-youtube', itemsFetched: 1, itemsAdded: 1, itemsDuplicate: 0 }
  });
  const final = finalizeRunRecord(initial, {
    deploymentOutcome: 'cancelled',
    finishedAt: '2026-11-29T08:03:00.000Z'
  });
  assert.equal(final.status, 'partial');
  assert.equal(final.errorCode, 'PAGES_DEPLOY_SKIPPED');
  assert.equal(final.deployment.outcome, 'skipped');
});
