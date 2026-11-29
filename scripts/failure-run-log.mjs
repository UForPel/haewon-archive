import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertMatchesSchema } from './json-schema.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LOG_DIR = resolve(ROOT, 'data/run-logs');
const SCHEMA = JSON.parse(await (await import('node:fs/promises')).readFile(resolve(ROOT, 'schemas/run-log.schema.json'), 'utf8'));

export function buildFailureRunLog({
  runId,
  runAttempt = '1',
  startedAt,
  finishedAt = new Date().toISOString(),
  queuedAt = '',
  trigger = 'unknown',
  scheduleExpression = '',
  errorCode = 'WORKFLOW_STEP_FAILED'
}) {
  const start = Number.isNaN(Date.parse(startedAt || '')) ? finishedAt : startedAt;
  const record = {
    schemaVersion: '1.1.0',
    runId: String(runId),
    startedAt: start,
    finishedAt,
    trigger: trigger === 'schedule' ? 'github_schedule' : trigger === 'workflow_dispatch' ? 'workflow_dispatch' : trigger === 'push' ? 'github_push' : 'unknown',
    ...(trigger === 'schedule' && scheduleExpression.trim() ? { scheduleExpression: scheduleExpression.trim() } : {}),
    ...(queuedAt && !Number.isNaN(Date.parse(queuedAt)) ? {
      queuedAt: new Date(queuedAt).toISOString(),
      queueDelayMs: Math.max(0, Date.parse(start) - Date.parse(queuedAt))
    } : {}),
    mode: 'production',
    status: 'failed',
    sources: [{ sourceId: 'github-actions-workflow', outcome: 'failed', itemsSeen: 0, errorCode }],
    counts: { discovered: 0, accepted: 0, rejected: 0, duplicates: 0, uncertain: 0 },
    validation: { passed: false, errors: [errorCode] },
    changedPaths: ['data/run-logs'],
    durationMs: Math.max(0, Date.parse(finishedAt) - Date.parse(start)),
    errorCode,
    deployment: { outcome: 'not-reached' }
  };
  assertMatchesSchema(record, SCHEMA, 'failureRunLog');
  return { ...record, filename: `${runId}-attempt-${runAttempt}-failure.json` };
}

async function main() {
  const runId = process.env.GITHUB_RUN_ID;
  if (!runId || !/^\\d+$/.test(runId)) throw new Error('GITHUB_RUN_ID must be numeric.');
  const result = buildFailureRunLog({
    runId,
    runAttempt: process.env.GITHUB_RUN_ATTEMPT || '1',
    startedAt: process.env.RUN_STARTED_AT || '',
    queuedAt: process.env.RUN_CREATED_AT || '',
    trigger: process.env.GITHUB_EVENT_NAME || 'unknown',
    scheduleExpression: process.env.GITHUB_EVENT_SCHEDULE || ''
  });
  await mkdir(LOG_DIR, { recursive: true });
  const path = resolve(LOG_DIR, result.filename);
  const { filename, ...record } = result;
  await writeFile(path, JSON.stringify(record, null, 2) + '\\n');
  console.log(JSON.stringify({ failureRunLog: path, status: record.status, errorCode: record.errorCode }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
