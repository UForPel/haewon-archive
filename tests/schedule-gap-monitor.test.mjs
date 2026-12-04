import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProductionRunsUrl,
  buildScheduleGapReport,
  fetchProductionScheduleRuns
} from '../scripts/schedule-gap-monitor.mjs';

test('monitor reports actual execution creation and expected cron slot independently', () => {
  const report = buildScheduleGapReport({
    workflowRuns: [{ id: 41, event: 'schedule', created_at: '2026-12-04T10:20:00.000Z' }],
    now: '2026-12-04T11:51:00.000Z',
    toleranceMs: 30 * 60 * 1000
  });
  assert.equal(report.latestScheduledExecution.createdAt, '2026-12-04T10:20:00.000Z');
  assert.equal(report.executionAgeMs, 91 * 60 * 1000);
  assert.equal(report.latestExpectedCronAt, '2026-12-04T11:17:00.000Z');
  assert.equal(report.expectedCronSlotAgeMs, 34 * 60 * 1000);
  assert.equal(report.executionStalenessThresholdMs, 90 * 60 * 1000);
  assert.equal(report.gapMs, 60 * 1000);
  assert.equal(report.status, 'gap');
});

test('creation before the nominal cron minute does not create a false missed-slot alert', () => {
  const report = buildScheduleGapReport({
    workflowRuns: [{ id: 42, event: 'schedule', created_at: '2026-12-04T10:05:00.000Z' }],
    now: '2026-12-04T11:30:00.000Z',
    toleranceMs: 30 * 60 * 1000
  });
  assert.equal(report.latestScheduledExecution.createdAt, '2026-12-04T10:05:00.000Z');
  assert.equal(report.executionAgeMs, 85 * 60 * 1000);
  assert.equal(report.latestExpectedCronAt, '2026-12-04T11:17:00.000Z');
  assert.equal(report.expectedCronSlotAgeMs, 13 * 60 * 1000);
  assert.equal(report.status, 'within-tolerance');
});

test('a recent execution is not late merely because created_at differs from the cron minute', () => {
  const report = buildScheduleGapReport({
    workflowRuns: [{ id: 43, event: 'schedule', created_at: '2026-12-04T11:20:00.000Z' }],
    now: '2026-12-04T11:50:00.000Z',
    toleranceMs: 30 * 60 * 1000
  });
  assert.equal(report.latestScheduledExecution.createdAt, '2026-12-04T11:20:00.000Z');
  assert.equal(report.latestExpectedCronAt, '2026-12-04T11:17:00.000Z');
  assert.equal(report.executionAgeMs, 30 * 60 * 1000);
  assert.equal(report.status, 'within-tolerance');
});

test('only valid non-future schedule events are considered', () => {
  const report = buildScheduleGapReport({
    workflowRuns: [
      { id: 1, event: 'push', created_at: '2026-12-04T09:00:00.000Z' },
      { id: 2, event: 'workflow_dispatch', created_at: '2026-12-04T10:00:00.000Z' },
      { id: 3, event: 'schedule', created_at: 'invalid' },
      { id: 4, event: 'schedule', created_at: '2026-12-04T12:00:00.000Z' }
    ],
    now: '2026-12-04T11:30:00.000Z',
    toleranceMs: 30 * 60 * 1000
  });
  assert.equal(report.latestScheduledExecution, null);
  assert.equal(report.status, 'within-tolerance');
  assert.equal(report.readOnly, true);
  assert.equal(report.automaticDispatch, false);
});

test('empty history reports cron-slot age separately and waits for tolerance', () => {
  const report = buildScheduleGapReport({
    workflowRuns: [],
    now: '2026-12-04T11:50:00.000Z',
    toleranceMs: 30 * 60 * 1000
  });
  assert.equal(report.latestScheduledExecution, null);
  assert.equal(report.latestExpectedCronAt, '2026-12-04T11:17:00.000Z');
  assert.equal(report.expectedCronSlotAgeMs, 33 * 60 * 1000);
  assert.equal(report.executionAgeMs, null);
  assert.equal(report.gapMs, 3 * 60 * 1000);
  assert.equal(report.status, 'gap');
});

test('the Actions URL is scoped to the Production workflow, not repository-wide events', () => {
  const url = new URL(buildProductionRunsUrl('UForPel/haewon-archive'));
  assert.equal(url.pathname, '/repos/UForPel/haewon-archive/actions/workflows/collect-and-deploy.yml/runs');
  assert.equal(url.searchParams.get('event'), 'schedule');
  assert.equal(url.searchParams.get('per_page'), '100');
  assert.doesNotMatch(url.pathname, /\/actions\/runs$/);
});

test('GitHub query uses a read-only GET on the scoped Production endpoint', async () => {
  let request;
  const runs = [{ id: 99, event: 'schedule', created_at: '2026-12-04T10:20:00Z' }];
  const result = await fetchProductionScheduleRuns({
    repository: 'UForPel/haewon-archive',
    token: 'test-token',
    fetchImpl: async (url, options) => {
      request = { url, options };
      return { ok: true, json: async () => ({ workflow_runs: runs }) };
    }
  });
  assert.deepEqual(result, runs);
  assert.equal(request.options.method, 'GET');
  assert.equal(request.options.headers.Authorization, 'Bearer test-token');
  assert.match(request.url, /actions\/workflows\/collect-and-deploy\.yml\/runs\?event=schedule/);
});

test('unsupported cron formats and negative tolerances are rejected', () => {
  assert.throws(() => buildScheduleGapReport({ workflowRuns: [], cronExpression: '17 */1 * * *' }), /Unsupported cron expression/);
  assert.throws(() => buildScheduleGapReport({ workflowRuns: [], toleranceMs: -1 }), /non-negative/);
});
