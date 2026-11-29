import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertMatchesSchema } from './json-schema.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LOG_DIR = resolve(ROOT, 'data/run-logs');
const SCHEMA = JSON.parse(await readFile(resolve(ROOT, 'schemas/run-log.schema.json'), 'utf8'));

export function finalizeRunRecord(record, { deploymentOutcome, finishedAt = new Date().toISOString() }) {
  if (!record || typeof record !== 'object' || !record.runId || !record.startedAt) throw new Error('Existing run log is invalid.');
  const normalizedOutcome = deploymentOutcome === 'failure' ? 'failed' : deploymentOutcome === 'cancelled' ? 'skipped' : deploymentOutcome;
  if (!['success', 'failed', 'skipped'].includes(normalizedOutcome)) throw new Error('Invalid deployment outcome.');
  const next = {
    ...record,
    finishedAt,
    durationMs: Math.max(0, Date.parse(finishedAt) - Date.parse(record.startedAt)),
    deployment: { outcome: normalizedOutcome }
  };
  if (normalizedOutcome !== 'success' && next.status === 'success') {
    next.status = 'partial';
    next.errorCode = normalizedOutcome === 'failed' ? 'PAGES_DEPLOY_FAILED' : 'PAGES_DEPLOY_SKIPPED';
  }
  assertMatchesSchema(next, SCHEMA, 'finalizedRunLog');
  return next;
}

async function main() {
  const runId = process.env.GITHUB_RUN_ID;
  if (!runId || !/^\d+$/.test(runId)) throw new Error('GITHUB_RUN_ID must be numeric.');
  const path = resolve(LOG_DIR, String(runId) + '.json');
  let record;
  try { record = JSON.parse(await readFile(path, 'utf8')); }
  catch (error) {
    if (error && error.code === 'ENOENT') {
      console.log('No successful collection run log exists; failure logging handles this run.');
      return;
    }
    throw error;
  }
  const outcome = process.env.DEPLOYMENT_OUTCOME || 'skipped';
  const finalized = finalizeRunRecord(record, { deploymentOutcome: outcome });
  await writeFile(path, JSON.stringify(finalized, null, 2) + '\n');
  console.log(JSON.stringify({ runLog: path, deployment: outcome, durationMs: finalized.durationMs, status: finalized.status }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
