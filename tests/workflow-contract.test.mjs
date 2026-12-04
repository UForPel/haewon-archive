import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('production collection is not triggered by documentation-only pushes', async () => {
  const workflow = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  assert.match(workflow, /paths-ignore:/);
  assert.match(workflow, /- '\*\*\/\*\.md'/);
  assert.match(workflow, /- '\*\.md'/);
  assert.match(workflow, /schedule:/);
  assert.match(workflow, /workflow_dispatch:/);
  assert.ok(workflow.includes("'tests/**'"));
  assert.ok(workflow.includes("'cloudflare/**'"));
  assert.ok(workflow.includes("'.github/workflows/cloudflare-dispatch-dry-run.yml'"));
  assert.ok(workflow.includes("'.github/workflows/photo-dispatch.yml'"));
});

test('production permits explicit workflow dispatch from the bot while blocking bot push loops', async () => {
  const workflow = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  assert.ok(workflow.includes("if: github.actor != 'github-actions[bot]' || github.event_name == 'workflow_dispatch'"));
});

test('production performs one normal collection pass and retries only on a main push race', async () => {
  const workflow = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  const lines = workflow.split(String.fromCharCode(10));
  for (const command of ['npm test','npm run collect','npm run collect-youtube-search','npm run collect-news','npm run collect-photo-candidates','npm run sync-discovery-videos','npm run audit-video-thumbnails','npm run improve','npm run quality','npm run log']) {
    const count = lines.filter(line => line.trim() === command).length;
    assert.equal(count, 1, command + ' should appear once in the normal pass');
  }
  assert.equal(lines.filter(line => line.trim() === 'npm run validate').length, 2);
  assert.match(workflow, /for attempt in 1 2 3; do/);
  assert.ok(workflow.includes('git fetch origin main'));
  assert.ok(workflow.includes('git reset --hard origin/main'));
  assert.ok(workflow.includes('if git push origin HEAD:main; then'));
  assert.doesNotMatch(workflow, /YOUTUBE_API_KEY/);
  assert.doesNotMatch(workflow, /- name: Collect public YouTube feed/);
  assert.doesNotMatch(workflow, /- name: Discover public news RSS candidates/);
});


test('production workflow passes GitHub schedule expression to the run logger', async () => {
  const workflow = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  assert.ok(workflow.includes("GITHUB_EVENT_SCHEDULE: ${{ github.event.schedule || '' }}"));
  assert.ok(workflow.includes('PREVIOUS_SCHEDULE_RUN_ID: ${{ env.PREVIOUS_SCHEDULE_RUN_ID }}'));
  assert.ok(workflow.includes('PREVIOUS_SCHEDULE_CREATED_AT: ${{ env.PREVIOUS_SCHEDULE_CREATED_AT }}'));
  assert.ok(workflow.includes('actions/workflows/collect-and-deploy.yml/runs?event=schedule&per_page=100'));
});

test('production workflow supports an explicit bounded video-search dispatch without changing the hourly schedule', async () => {
  const workflow = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  assert.ok(workflow.includes('cron: "17 * * * *"'));
  assert.match(workflow, /search_pack:/);
  assert.match(workflow, /- photo/);
  assert.match(workflow, /- video/);
  assert.ok(workflow.includes("GITHUB_EVENT_INPUTS_SEARCH_PACK: ${{ github.event.inputs.search_pack || '' }}"));
});


test('daily video schedule dispatches the existing production workflow with an explicit video input', async () => {
  const dispatcher = await readFile(new URL('../.github/workflows/video-dispatch.yml', import.meta.url), 'utf8');
  const production = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  assert.match(dispatcher, /cron: ["']17 23 \* \* \*["']/);
  assert.match(dispatcher, /actions: write/);
  assert.match(dispatcher, /gh workflow run collect-and-deploy\.yml --repo "\$GITHUB_REPOSITORY" --ref main -f search_pack=video/);
  assert.match(dispatcher, /GH_TOKEN: \$\{\{ github\.token \}\}/);
  assert.match(production, /- video/);
  assert.ok(production.includes("GITHUB_EVENT_INPUTS_SEARCH_PACK: ${{ github.event.inputs.search_pack || '' }}"));
  assert.ok(production.includes("'.github/workflows/video-dispatch.yml'"));
});


test('daily photo schedule dispatches the production workflow with an explicit photo input', async () => {
  const dispatcher = await readFile(new URL('../.github/workflows/photo-dispatch.yml', import.meta.url), 'utf8');
  const production = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  assert.ok(dispatcher.includes('cron: "17 8 * * *"'));
  assert.match(dispatcher, /actions: write/);
  assert.ok(dispatcher.includes('gh workflow run collect-and-deploy.yml --repo "$GITHUB_REPOSITORY" --ref main -f search_pack=photo'));
  assert.ok(dispatcher.includes('GH_TOKEN: ${{ github.token }}'));
  assert.match(production, /- photo/);
  assert.ok(production.includes('GITHUB_EVENT_INPUTS_SEARCH_PACK:'));
});

test('failure artifact uploads only the current run attempt failure log', async () => {
  const workflow = await readFile(new URL('../.github/workflows/collect-and-deploy.yml', import.meta.url), 'utf8');
  assert.ok(workflow.includes("hashFiles(format('data/run-logs/{0}-attempt-{1}-failure.json', github.run_id, github.run_attempt)) != ''"));
  assert.ok(workflow.includes('path: data/run-logs/${{ github.run_id }}-attempt-${{ github.run_attempt }}-failure.json'));
  assert.doesNotMatch(workflow, /path: data\/run-logs\/\*-failure\.json/);
});


test('video dispatcher logs its actual scheduled event expression and creation timestamp', async () => {
  const dispatcher = await readFile(new URL('../.github/workflows/video-dispatch.yml', import.meta.url), 'utf8');
  assert.ok(dispatcher.includes("GITHUB_EVENT_SCHEDULE: ${{ github.event.schedule || '' }}"));
  assert.ok(dispatcher.includes('scheduleExpression=${GITHUB_EVENT_SCHEDULE:-none}'));
  assert.ok(dispatcher.includes('createdAt=${created_at}'));
  assert.ok(dispatcher.includes('actor=${GITHUB_ACTOR}'));
});


test('photo dispatcher logs its actual scheduled event expression and creation timestamp', async () => {
  const dispatcher = await readFile(new URL('../.github/workflows/photo-dispatch.yml', import.meta.url), 'utf8');
  assert.ok(dispatcher.includes("GITHUB_EVENT_NAME: ${{ github.event_name }}"));
  assert.ok(dispatcher.includes("GITHUB_EVENT_SCHEDULE: ${{ github.event.schedule || '' }}"));
  assert.ok(dispatcher.includes('scheduleExpression=${GITHUB_EVENT_SCHEDULE:-none}'));
  assert.ok(dispatcher.includes('createdAt=${created_at}'));
  assert.ok(dispatcher.includes('actor=${GITHUB_ACTOR}'));
});


test('schedule-gap monitor queries only the Production workflow schedule history', async () => {
  const monitor = await readFile(new URL('../scripts/schedule-gap-monitor.mjs', import.meta.url), 'utf8');
  assert.ok(monitor.includes("export const PRODUCTION_WORKFLOW_PATH = 'collect-and-deploy.yml'"));
  assert.ok(monitor.includes('/actions/workflows/${PRODUCTION_WORKFLOW_PATH}/runs?event=schedule&per_page=100'));
  assert.doesNotMatch(monitor, /\/actions\/runs\?event=schedule/);
  assert.ok(monitor.includes("method: 'GET'"));
  assert.ok(monitor.includes('automaticDispatch: false'));
});


test('scheduled Production-gap monitor is read-only and runs after the hourly Production slot', async () => {
  const workflow = await readFile(new URL('../.github/workflows/schedule-gap-monitor.yml', import.meta.url), 'utf8');
  assert.ok(workflow.includes('cron: "47 * * * *"'));
  assert.ok(workflow.includes('actions: read'));
  assert.ok(workflow.includes('contents: read'));
  assert.ok(workflow.includes('npm run monitor:schedule'));
  assert.doesNotMatch(workflow, /workflow_dispatch|actions: write|contents: write|gh workflow run/);
});
