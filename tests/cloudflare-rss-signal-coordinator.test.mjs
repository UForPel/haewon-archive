import test from 'node:test';
import assert from 'node:assert/strict';
import { APPROVED_QUERY_TERMS, RssSignalCoordinator, SIGNAL_LIMITS, validateApprovedFeed, verifyFailureAuditSummary } from '../cloudflare/rss-signal-coordinator.mjs';
import { SEARCH_PACKS } from '../scripts/collect-news.mjs';
import worker, { invokeSignalCoordinator } from '../cloudflare/rss-signal-worker.mjs';

class MockStorage {
  constructor() { this.values = new Map(); this.locked = false; }
  async get(key) { return structuredClone(this.values.get(key)); }
  async put(key, value) { this.values.set(key, structuredClone(value)); }
  async delete(key) { return this.values.delete(key); }
  async transaction(callback) {
    if (this.locked) throw new Error('mock transaction contention');
    this.locked = true;
    try { return await callback(this); } finally { this.locked = false; }
  }
}
function coordinator() {
  const storage = new MockStorage();
  return { storage, instance: new RssSignalCoordinator({ storage }, {}) };
}
const feed = { sourceId: 'google-news-rss', url: 'https://news.google.com/rss/search?q=%EC%98%A4%ED%95%B4%EC%9B%90+NMIXX&hl=ko&gl=KR&ceid=KR:ko' };
const xml = (title = 'Haewon update', link = 'https://news.example.test/story/1') => '<?xml version="1.0"?><rss version="2.0"><channel><item><title>' + title + '</title><link>' + link + '</link><guid>' + link + '</guid><pubDate>Sun, 06 Dec 2026 04:00:00 GMT</pubDate></item></channel></rss>';
const rssResponse = (body, headers = {}) => new Response(body, { status: 200, headers: { 'content-type': 'application/rss+xml; charset=utf-8', ...headers } });
const T0 = Date.parse('2026-12-06T00:00:00Z');

test('external RSS query allowlist exactly matches the existing collector search packs', () => {
  assert.deepEqual(APPROVED_QUERY_TERMS, new Set(SEARCH_PACKS.flat()));
});
test('feed allowlist rejects non-HTTPS, unapproved hosts, paths, sources and query terms', () => {
  assert.equal(validateApprovedFeed(feed).sourceId, feed.sourceId);
  assert.throws(() => validateApprovedFeed({ sourceId: 'bad-feed', url: 'https://attacker.example/rss' }), /approved source set/);
  assert.throws(() => validateApprovedFeed({ sourceId: 'google-news-rss', url: 'https://news.google.com/rss/search?q=not-approved&hl=ko' }), /search-pack allowlist/);
  assert.throws(() => validateApprovedFeed({ sourceId: 'google-news-rss', url: 'http://news.google.com/rss/search?q=x' }), /outside the approved/);
  assert.throws(() => validateApprovedFeed({ sourceId: 'bing-news-rss', url: 'https://www.bing.com/news/apiclick.aspx?url=https://attacker.example' }), /outside the approved/);
});
test('HTTP 304 sends stored ETag and Last-Modified and creates no outbox', async () => {
  const { storage, instance } = coordinator();
  await storage.put('source:google-news-rss', { etag: 'W/"v1"', lastModified: 'Sun, 06 Dec 2026 00:00:00 GMT', recentItemIds: [], lastError: 'rate-limited' });
  let request;
  const result = await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async (_url, init) => { request = init; return new Response(null, { status: 304 }); } });
  assert.equal(request.headers['If-None-Match'], 'W/"v1"');
  assert.equal(request.headers['If-Modified-Since'], 'Sun, 06 Dec 2026 00:00:00 GMT');
  assert.equal(result.status, 'idle');
  assert.equal((await storage.get('source:google-news-rss')).lastSuccessAt, T0);
  assert.equal((await storage.get('source:google-news-rss')).lastError, '');
  assert.equal(await storage.get('outbox'), undefined);
});
test('changed ETag with new RSS metadata creates one bounded outbox batch', async () => {
  const { storage, instance } = coordinator();
  await storage.put('source:google-news-rss', { etag: '"v1"', recentItemIds: [] });
  let request;
  const result = await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async (_url, init) => { request = init; return rssResponse(xml(), { etag: '"v2"' }); } });
  const outbox = await storage.get('outbox');
  assert.equal(request.headers['If-None-Match'], '"v1"');
  assert.equal(result.status, 'queued-dry-run');
  assert.equal(outbox.items.length, 1);
  assert.ok(Buffer.byteLength(JSON.stringify(outbox.items)) <= SIGNAL_LIMITS.payloadBytes);
  assert.equal((await storage.get('source:google-news-rss')).etag, '"v2"');
  assert.equal(outbox.items[0].title, 'Haewon update');
  assert.equal(outbox.items[0].itemUrl, 'https://news.example.test/story/1');
});
test('same RSS item is deduplicated even when provider changes ETag', async () => {
  const { storage, instance } = coordinator();
  await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => rssResponse(xml(), { etag: '"v1"' }) });
  const first = await storage.get('outbox');
  await storage.delete('outbox');
  const result = await instance.runTick({ feeds: [feed], nowMs: T0 + SIGNAL_LIMITS.pollIntervalMs, fetchImpl: async () => rssResponse(xml(), { etag: '"v2"' }) });
  assert.equal(result.status, 'idle');
  assert.equal(await storage.get('outbox'), undefined);
  assert.equal((await storage.get('source:google-news-rss')).etag, '"v2"');
  assert.ok(first.items[0].itemId);
});
test('HTTP 429 honors Retry-After and does not retry before the supplied time', async () => {
  const { storage, instance } = coordinator();
  const retryAt = T0 + 60 * 60_000;
  const result = await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => new Response('rate limited', { status: 429, headers: { 'retry-after': '3600' } }) });
  assert.equal(result.status, 'idle');
  const state = await storage.get('source:google-news-rss');
  assert.equal(state.nextPollAt, retryAt);
  assert.equal(state.lastError, 'rate-limited');
  assert.equal((await storage.get('failure-audit:v1')).retainedEvents[0].sourceId, feed.sourceId);
  let called = false;
  await instance.runTick({ feeds: [feed], nowMs: retryAt - 1, fetchImpl: async () => { called = true; return rssResponse(xml()); } });
  assert.equal(called, false);
});
test('HTTP 5xx applies bounded exponential cooldown', async () => {
  const { storage, instance } = coordinator();
  await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => new Response('upstream unavailable', { status: 503 }) });
  const state = await storage.get('source:google-news-rss');
  assert.equal(state.failureCount, 1);
  assert.equal(state.lastError, 'upstream-server-error');
  assert.equal((await storage.get('failure-audit:v1')).retainedEvents[0].sourceId, feed.sourceId);
  assert.ok(state.nextPollAt >= T0 + 15 * 60_000);
  assert.ok(state.nextPollAt < T0 + 16 * 60_000);
});
test('HTTP 401 disables the source for review instead of retrying authorization failures', async () => {
  const { storage, instance } = coordinator();
  await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => new Response('unauthorized', { status: 401 }) });
  const state = await storage.get('source:google-news-rss');
  assert.equal(state.disabled, true);
  assert.equal(state.lastError, 'source-disabled-for-review');
  assert.equal((await storage.get('failure-audit:v1')).retainedEvents[0].sourceId, feed.sourceId);
  let called = false;
  await instance.runTick({ feeds: [feed], nowMs: T0 + 24 * 60 * 60_000, fetchImpl: async () => { called = true; return rssResponse(xml()); } });
  assert.equal(called, false);
});

test('network timeout records a retryable failure without losing ETag or item ledger', async () => {
  const { storage, instance } = coordinator();
  await storage.put('source:google-news-rss', { etag: '"keep"', recentItemIds: ['old-item'], failureCount: 0 });
  const result = await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => { throw new DOMException('timed out', 'TimeoutError'); } });
  const state = await storage.get('source:google-news-rss');
  assert.equal(result.status, 'idle');
  assert.equal(state.lastError, 'timeout');
  assert.equal((await storage.get('failure-audit:v1')).retainedEvents[0].sourceId, feed.sourceId);
  assert.equal(state.etag, '"keep"');
  assert.deepEqual(state.recentItemIds, ['old-item']);
  assert.ok(state.nextPollAt > T0);
});
test('oversized RSS body is rejected without persisting its ETag', async () => {
  const { storage, instance } = coordinator();
  const huge = '<rss>' + 'x'.repeat(SIGNAL_LIMITS.responseBytes + 1) + '</rss>';
  await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => rssResponse(huge, { etag: '"too-big"' }) });
  const state = await storage.get('source:google-news-rss');
  assert.equal(state.etag, undefined);
  assert.equal(state.lastError, 'feed-response-too-large');
});
test('malformed RSS and redirect responses are recorded without following or persisting ETags', async () => {
  const malformed = coordinator();
  await malformed.instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => rssResponse('<html>not rss</html>', { etag: '"bad"' }) });
  assert.equal((await malformed.storage.get('source:google-news-rss')).lastError, 'invalid-feed-document');
  assert.equal((await malformed.storage.get('source:google-news-rss')).etag, undefined);
  const redirected = coordinator();
  let calls = 0;
  await redirected.instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => { calls++; return new Response(null, { status: 302, headers: { location: 'https://outside.example/rss' } }); } });
  assert.equal(calls, 1);
  assert.equal((await redirected.storage.get('source:google-news-rss')).lastError, 'redirect-not-followed');
});
test('Production-active window defers dispatch but preserves the outbox for the next tick', async () => {
  const { storage, instance } = coordinator();
  const first = await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => rssResponse(xml()), isProductionBusy: async () => true, dispatch: async () => ({ state: 'success' }) });
  assert.equal(first.status, 'deferred-production-busy');
  const preserved = await storage.get('outbox');
  assert.ok(preserved.signalId);
  const second = await instance.runTick({ feeds: [], nowMs: T0 + SIGNAL_LIMITS.minDispatchIntervalMs, isProductionBusy: async () => false, dispatch: async batch => { assert.equal(batch.signalId, preserved.signalId); return { state: 'success' }; } });
  assert.equal(second.status, 'acknowledged');
  assert.equal(await storage.get('outbox'), undefined);
});
test('pending outbox/backlog pauses new RSS polls until the existing batch queue drains', async () => {
  const { storage, instance } = coordinator();
  const queued = await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => rssResponse(xml()) });
  const stableId = queued.signalId;
  let polls = 0;
  const deferred = await instance.runTick({ feeds: [feed], nowMs: T0 + 1, fetchImpl: async () => { polls++; return rssResponse(xml('second item', 'https://news.example.test/story/2')); } });
  assert.equal(polls, 0);
  assert.equal(deferred.signalId, stableId);
});

test('failed dispatch replays the same signal ID and only success acknowledges the outbox', async () => {
  const { storage, instance } = coordinator();
  const queued = await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => rssResponse(xml()) });
  const stableId = queued.signalId;
  const failed = await instance.runTick({ feeds: [], nowMs: T0, dispatch: async batch => { assert.equal(batch.signalId, stableId); return { state: 'failure' }; } });
  assert.equal(failed.status, 'dispatch-failed-retained');
  const pending = await storage.get('outbox');
  assert.equal(pending.signalId, stableId);
  const retried = await instance.runTick({ feeds: [], nowMs: pending.nextAttemptAt, dispatch: async batch => { assert.equal(batch.signalId, stableId); return { state: 'success' }; } });
  assert.equal(retried.status, 'acknowledged');
  assert.equal(await storage.get('outbox'), undefined);
});
test('accepted workflow is polled rather than dispatched twice while in progress', async () => {
  const { storage, instance } = coordinator();
  await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => rssResponse(xml()) });
  let dispatchCalls = 0;
  const accepted = await instance.runTick({ feeds: [], nowMs: T0, dispatch: async () => { dispatchCalls++; return { state: 'in_progress' }; } });
  assert.equal(accepted.status, 'awaiting-workflow-completion');
  const pending = await storage.get('outbox');
  const waiting = await instance.runTick({ feeds: [], nowMs: pending.nextAttemptAt, dispatch: async () => { dispatchCalls++; return { state: 'success' }; }, getDispatchStatus: async batch => { assert.equal(batch.signalId, pending.signalId); return { state: 'in_progress' }; } });
  assert.equal(waiting.status, 'awaiting-workflow-completion');
  assert.equal(dispatchCalls, 1);
  const completed = await instance.runTick({ feeds: [], nowMs: pending.nextAttemptAt + 1, getDispatchStatus: async () => ({ state: 'success' }) });
  assert.equal(completed.status, 'acknowledged');
  assert.equal(await storage.get('outbox'), undefined);
});
test('active lease blocks a second tick and expires for recovery', async () => {
  const { storage, instance } = coordinator();
  await storage.put('lease', { owner: 'other-worker', expiresAt: T0 + SIGNAL_LIMITS.leaseMs });
  const blocked = await instance.runTick({ feeds: [feed], nowMs: T0, fetchImpl: async () => { throw new Error('must not fetch'); } });
  assert.equal(blocked.status, 'locked');
  const recovered = await instance.runTick({ feeds: [feed], nowMs: T0 + SIGNAL_LIMITS.leaseMs + 1, fetchImpl: async () => new Response(null, { status: 304 }) });
  assert.equal(recovered.status, 'idle');
});
test('Worker scheduled handler remains disabled without an explicit binding and flag', async () => {
  const result = await worker.scheduled({ scheduledTime: T0, cron: '*/15 * * * *' }, {});
  assert.equal(result.status, 'disabled');
  assert.match(result.reason, /no RSS polling or dispatch/);
});
test('Worker forwards only schedule metadata to the named Durable Object stub', async () => {
  let request;
  const namespace = { idFromName: name => name, get: id => ({ fetch: async req => { request = req; return new Response('ok', { status: 200 }); } }) };
  const response = await invokeSignalCoordinator(namespace, { scheduledTime: T0, cron: '*/15 * * * *' });
  assert.equal(response.status, 200);
  assert.equal(request.method, 'POST');
  assert.deepEqual(await request.json(), { scheduledTime: T0, cron: '*/15 * * * *' });
});
test('Durable Object fetch stays closed until a separate activation change is reviewed', async () => {
  const { instance } = coordinator();
  const response = await instance.fetch(new Request('https://worker.invalid/tick', { method: 'POST' }));
  assert.equal(response.status, 423);
  assert.match(await response.text(), /runtime is disabled/);
});


class MockSqliteStorage extends MockStorage {
  async transaction(callback) {
    if (this.locked) throw new Error('mock SQLite transaction contention');
    this.locked = true;
    try { return await callback(); } finally { this.locked = false; }
  }
}

test('SQLite-backed Durable Object transactions use storage methods directly', async () => {
  const storage = new MockSqliteStorage();
  const instance = new RssSignalCoordinator({ storage }, {});
  const owner = await instance.acquireLease(T0);
  assert.ok(owner);
  assert.equal((await storage.get('lease')).owner, owner);
  await instance.releaseLease(owner);
  assert.equal(await storage.get('lease'), undefined);

  const result = await instance.runTick({
    feeds: [feed],
    nowMs: T0,
    fetchImpl: async () => rssResponse(xml(), { etag: '"sqlite-v1"' })
  });
  assert.equal(result.status, 'queued-dry-run');
  assert.equal((await storage.get('source:google-news-rss')).etag, '"sqlite-v1"');
});


test('failure audit keeps legacy append-only keys untouched while writing a bounded v1 digest summary', async () => {
  const { storage, instance } = coordinator();
  const legacyKey = 'failure:google-news-rss:legacy:1';
  const legacyValue = { sourceId: 'google-news-rss', code: 'legacy-event' };
  await storage.put(legacyKey, legacyValue);
  await instance.recordFailure('google-news-rss', T0, 429, 'rate-limited', T0 + 60_000, 1);
  assert.deepEqual(await storage.get(legacyKey), legacyValue);
  assert.equal(await storage.get('failure:google-news-rss:' + T0 + ':1'), undefined);
  const summary = await storage.get('failure-audit:v1');
  assert.equal(summary.eventCount, 1);
  assert.equal(summary.retainedEvents.length, 1);
  assert.equal((await verifyFailureAuditSummary(summary)).valid, true);
});

test('failure audit retention is bounded and digest chain commits compacted event history', async () => {
  const { storage, instance } = coordinator();
  const total = SIGNAL_LIMITS.failureAuditRetentionEvents + 17;
  for (let index = 0; index < total; index++) {
    const at = T0 + index * 1000;
    await instance.recordFailure('google-news-rss', at, 503, 'upstream-server-error', at + 900_000, index + 1);
  }
  const summary = await storage.get('failure-audit:v1');
  assert.equal(summary.eventCount, total);
  assert.equal(summary.retainedEvents.length, SIGNAL_LIMITS.failureAuditRetentionEvents);
  assert.equal(summary.retainedEvents[0].sequence, 18);
  assert.equal(summary.firstRetainedPreviousDigest, summary.retainedEvents[0].previousDigest);
  assert.equal((await verifyFailureAuditSummary(summary)).valid, true);
  assert.ok(Buffer.byteLength(JSON.stringify(summary)) < 64 * 1024);
});

test('failure audit verifier detects retained-event tampering and summary rollback', async () => {
  const { storage, instance } = coordinator();
  for (let index = 0; index < 3; index++) {
    await instance.recordFailure('google-news-rss', T0 + index * 1000, 503, 'upstream-server-error', T0 + 900_000, index + 1);
  }
  const summary = await storage.get('failure-audit:v1');
  const tampered = structuredClone(summary);
  tampered.retainedEvents[1].code = 'changed-after-write';
  assert.equal((await verifyFailureAuditSummary(tampered)).valid, false);
  const rolledBack = structuredClone(summary);
  rolledBack.eventCount = 2;
  assert.equal((await verifyFailureAuditSummary(rolledBack)).valid, false);
});

test('failure audit refuses to append when the existing digest chain is corrupt', async () => {
  const { storage, instance } = coordinator();
  await instance.recordFailure('google-news-rss', T0, 503, 'upstream-server-error', T0 + 900_000, 1);
  const summary = await storage.get('failure-audit:v1');
  summary.digest = 'f'.repeat(64);
  await storage.put('failure-audit:v1', summary);
  await assert.rejects(instance.recordFailure('google-news-rss', T0 + 1000, 503, 'upstream-server-error', T0 + 900_000, 2), /integrity-check-failed/);
  assert.equal((await storage.get('failure-audit:v1')).eventCount, 1);
});

test('three-feed tick storage operations stay below the documented conservative daily-budget model', async () => {
  class CountingStorage extends MockStorage {
    constructor() { super(); this.reads = 0; this.writes = 0; }
    async get(key) { this.reads++; return super.get(key); }
    async put(key, value) { this.writes++; return super.put(key, value); }
    async delete(key) { this.writes++; return super.delete(key); }
  }
  const storage = new CountingStorage();
  const instance = new RssSignalCoordinator({ storage }, {});
  const feeds = [
    feed,
    { sourceId: 'google-news-rss', url: 'https://news.google.com/rss/search?q=' + encodeURIComponent('해원 엔믹스') },
    { sourceId: 'bing-news-rss', url: 'https://www.bing.com/news/search?q=' + encodeURIComponent('오해원 NMIXX') }
  ];
  await instance.runTick({ feeds, nowMs: T0, fetchImpl: async () => rssResponse(xml()) });
  assert.ok(storage.reads <= SIGNAL_LIMITS.maxStorageReadsPerTickBudget, 'reads=' + storage.reads);
  assert.ok(storage.writes <= SIGNAL_LIMITS.maxStorageWritesPerTickBudget, 'writes=' + storage.writes);
});
