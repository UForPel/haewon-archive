import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export const PRODUCTION_WORKFLOW_PATH = 'collect-and-deploy.yml';
export const DEFAULT_CRON_EXPRESSION = '17 * * * *';
export const DEFAULT_TOLERANCE_MS = 30 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

export function buildProductionRunsUrl(repository) {
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository || '')) {
    throw new TypeError('repository must use owner/name format');
  }
  return `https://api.github.com/repos/${repository}/actions/workflows/${PRODUCTION_WORKFLOW_PATH}/runs?event=schedule&per_page=100`;
}

function parseHourlyCron(expression) {
  const match = /^(\d{1,2}) \* \* \* \*$/.exec(expression || '');
  if (!match || Number(match[1]) > 59) {
    throw new TypeError(`Unsupported cron expression: ${expression}`);
  }
  return Number(match[1]);
}

function asDate(value, label) {
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  if (Number.isNaN(date.getTime())) throw new TypeError(`${label} must be a valid timestamp`);
  return date;
}

function latestCronSlotAtOrBefore(now, minute) {
  const date = new Date(now);
  let slot = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), date.getUTCHours(), minute);
  if (slot > date.getTime()) slot -= HOUR_MS;
  return new Date(slot).toISOString();
}

/**
 * Compare two independent clocks:
 * - run.created_at is when GitHub created the execution;
 * - latestExpectedCronAt is calculated from the configured UTC cron.
 * Never infer a cron slot from run.created_at because scheduler creation times
 * can be offset from the nominal cron minute.
 */
export function buildScheduleGapReport({
  workflowRuns,
  now = new Date(),
  cronExpression = DEFAULT_CRON_EXPRESSION,
  toleranceMs = DEFAULT_TOLERANCE_MS
}) {
  if (!Array.isArray(workflowRuns)) throw new TypeError('workflowRuns must be an array');
  if (!Number.isFinite(toleranceMs) || toleranceMs < 0) throw new TypeError('toleranceMs must be a non-negative number');
  const checkedAt = asDate(now, 'now');
  const minute = parseHourlyCron(cronExpression);
  const eligibleRuns = workflowRuns
    .filter(run => run?.event === 'schedule' && Number.isFinite(Date.parse(run.created_at || '')))
    .filter(run => Date.parse(run.created_at) <= checkedAt.getTime())
    .sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
  const latest = eligibleRuns.at(-1) || null;
  const latestExpectedCronAt = latestCronSlotAtOrBefore(checkedAt, minute);
  const expectedCronSlotAgeMs = Math.max(0, checkedAt.getTime() - Date.parse(latestExpectedCronAt));
  const executionCreatedAt = latest ? new Date(latest.created_at).toISOString() : null;
  const executionAgeMs = latest ? Math.max(0, checkedAt.getTime() - Date.parse(executionCreatedAt)) : null;
  const executionStalenessThresholdMs = HOUR_MS + toleranceMs;
  const gapMs = latest
    ? Math.max(0, executionAgeMs - executionStalenessThresholdMs)
    : Math.max(0, expectedCronSlotAgeMs - toleranceMs);
  const isGap = latest
    ? executionAgeMs > executionStalenessThresholdMs
    : expectedCronSlotAgeMs > toleranceMs;

  return {
    checkedAt: checkedAt.toISOString(),
    workflowPath: `.github/workflows/${PRODUCTION_WORKFLOW_PATH}`,
    cronExpression,
    toleranceMs,
    latestExpectedCronAt,
    expectedCronSlotAgeMs,
    latestScheduledExecution: latest ? { runId: String(latest.id), createdAt: executionCreatedAt } : null,
    executionAgeMs,
    executionStalenessThresholdMs: latest ? executionStalenessThresholdMs : null,
    gapMs,
    status: isGap ? 'gap' : 'within-tolerance',
    readOnly: true,
    automaticDispatch: false
  };
}

export async function fetchProductionScheduleRuns({ repository, token, fetchImpl = fetch }) {
  if (!token) throw new Error('GH_TOKEN or GITHUB_TOKEN is required for the read-only Actions query');
  const response = await fetchImpl(buildProductionRunsUrl(repository), {
    method: 'GET',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28'
    }
  });
  if (!response.ok) throw new Error(`GitHub Actions query failed: HTTP ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload.workflow_runs)) throw new Error('GitHub response did not contain workflow_runs');
  return payload.workflow_runs;
}

async function main() {
  const repository = process.env.GITHUB_REPOSITORY;
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  const toleranceMinutes = Number(process.env.SCHEDULE_GAP_TOLERANCE_MINUTES || 30);
  if (!Number.isFinite(toleranceMinutes) || toleranceMinutes < 0) {
    throw new TypeError('SCHEDULE_GAP_TOLERANCE_MINUTES must be a non-negative number');
  }
  const workflowRuns = await fetchProductionScheduleRuns({ repository, token });
  const report = buildScheduleGapReport({
    workflowRuns,
    now: new Date(),
    toleranceMs: toleranceMinutes * 60 * 1000
  });
  console.log(JSON.stringify(report, null, 2));
  if (report.status === 'gap') process.exitCode = 2;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
