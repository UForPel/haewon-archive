import test from "node:test";
import assert from "node:assert/strict";
import { appendDigestCheckpoint, assessCheckpointCoverage, CHECKPOINT_PUBLISHER_LIMITS, compareAuditWithCheckpoint, createCheckpointPublisherState, createDigestCheckpoint, isCheckpointPublicationRetryDue, recordCheckpointPublicationFailure, recordCheckpointPublicationSuccess, replacePendingCheckpoint, verifyCheckpointHistory, verifyDigestCheckpoint } from "../cloudflare/digest-checkpoint.mjs";
import { verifyFailureAuditSummary } from "../cloudflare/rss-signal-coordinator.mjs";
const ZERO = "0".repeat(64);
const cryptoImpl = globalThis.crypto;
async function digest(value) {
  const result = await cryptoImpl.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(result)].map(x => x.toString(16).padStart(2, "0")).join("");
}
async function summary(count, variant = "base") {
  let previous = ZERO, firstRetainedPreviousDigest = ZERO;
  const retainedEvents = [];
  for (let sequence = 1; sequence <= count; sequence++) {
    const event = { sequence, occurredAt: new Date(sequence * 1000).toISOString(), sourceId: "mock-feed", status: 503, code: variant + "-error", nextPollAt: sequence * 2000, previousDigest: previous };
    const canonical = JSON.stringify([event.sequence, event.occurredAt, event.sourceId, event.status, event.code, event.nextPollAt]);
    event.digest = await digest(previous + "\\n" + canonical);
    previous = event.digest;
    retainedEvents.push(event);
    if (retainedEvents.length > 128) firstRetainedPreviousDigest = retainedEvents.shift().digest;
  }
  const result = { schemaVersion: 1, eventCount: count, digest: previous, firstRetainedPreviousDigest, retainedEvents };
  assert.equal((await verifyFailureAuditSummary(result, cryptoImpl)).valid, true);
  return result;
}
class MockAppendOnlyCheckpointStore {
  constructor() { this.entries = []; }
  async readLatest() { return structuredClone(this.entries.at(-1)); }
  async readHistory() { return structuredClone(this.entries); }
  async appendIfCurrent(expected, checkpoint) {
    if ((this.entries.at(-1)?.checkpointDigest || ZERO) !== expected) return false;
    this.entries.push(structuredClone(checkpoint));
    return true;
  }
}
test("first checkpoint anchors the verified failure-audit head", async () => {
  const cp = await createDigestCheckpoint({ summary: await summary(3), streamId: "haewon-failure-audit", createdAt: "2026-12-06T00:00:00Z", cryptoImpl });
  assert.equal((await verifyDigestCheckpoint(cp, cryptoImpl)).valid, true);
  assert.equal(cp.sequence, 3);
  assert.equal((await compareAuditWithCheckpoint(await summary(3), cp, cryptoImpl)).status, "current");
});
test("an older internally valid full snapshot is detected against an independent newer checkpoint", async () => {
  const cp = await createDigestCheckpoint({ summary: await summary(8), streamId: "haewon-failure-audit", cryptoImpl });
  const restored = await summary(5);
  assert.equal((await verifyFailureAuditSummary(restored, cryptoImpl)).valid, true);
  assert.equal((await compareAuditWithCheckpoint(restored, cp, cryptoImpl)).status, "rollback-detected");
});
test("same-sequence alternate valid history is reported as divergent", async () => {
  const cp = await createDigestCheckpoint({ summary: await summary(4), streamId: "haewon-failure-audit", cryptoImpl });
  assert.equal((await compareAuditWithCheckpoint(await summary(4, "alternate"), cp, cryptoImpl)).status, "divergent-history");
});
test("new local events beyond the last publication are checkpoint lag, not rollback", async () => {
  const cp = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  assert.equal((await compareAuditWithCheckpoint(await summary(3), cp, cryptoImpl)).status, "checkpoint-behind");
});
test("append-only store accepts monotonic checkpoints and exact replay idempotently", async () => {
  const store = new MockAppendOnlyCheckpointStore();
  const first = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  assert.equal((await appendDigestCheckpoint(store, first, cryptoImpl)).status, "appended");
  assert.equal((await appendDigestCheckpoint(store, first, cryptoImpl)).status, "already-present");
  const second = await createDigestCheckpoint({ summary: await summary(5), streamId: "haewon-failure-audit", previousCheckpoint: first, cryptoImpl });
  assert.equal((await appendDigestCheckpoint(store, second, cryptoImpl)).status, "appended");
  assert.equal(store.entries.length, 2);
});
test("store rejects sequence regression, same-sequence equivocation and checkpoint chain gaps", async () => {
  const store = new MockAppendOnlyCheckpointStore();
  const first = await createDigestCheckpoint({ summary: await summary(3), streamId: "haewon-failure-audit", cryptoImpl });
  await appendDigestCheckpoint(store, first, cryptoImpl);
  const older = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  await assert.rejects(() => appendDigestCheckpoint(store, older, cryptoImpl), /sequence-regression/);
  const next = await createDigestCheckpoint({ summary: await summary(4), streamId: "haewon-failure-audit", previousCheckpoint: first, cryptoImpl });
  const equivocated = { ...next, sequence: 3, auditDigest: "a".repeat(64), previousCheckpointDigest: first.previousCheckpointDigest };
  equivocated.checkpointDigest = await digest(JSON.stringify([equivocated.schemaVersion, equivocated.streamId, equivocated.sequence, equivocated.auditDigest, equivocated.previousCheckpointDigest, equivocated.createdAt]));
  await assert.rejects(() => appendDigestCheckpoint(store, equivocated, cryptoImpl), /equivocation/);
  const gap = { ...next, previousCheckpointDigest: "b".repeat(64) };
  gap.checkpointDigest = await digest(JSON.stringify([gap.schemaVersion, gap.streamId, gap.sequence, gap.auditDigest, gap.previousCheckpointDigest, gap.createdAt]));
  await assert.rejects(() => appendDigestCheckpoint(store, gap, cryptoImpl), /chain-gap/);
});
test("checkpoint tampering and corrupt local audit both fail closed", async () => {
  const cp = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  assert.equal((await verifyDigestCheckpoint({ ...cp, sequence: 99 }, cryptoImpl)).reason, "checkpoint-digest-mismatch");
  const corrupt = await summary(2);
  corrupt.retainedEvents[0].code = "rewritten";
  await assert.rejects(() => createDigestCheckpoint({ summary: corrupt, streamId: "haewon-failure-audit", cryptoImpl }), /failure-audit-integrity-check-failed/);
});
test("checkpoint creation refuses to move behind a previously published anchor", async () => {
  const latest = await createDigestCheckpoint({ summary: await summary(7), streamId: "haewon-failure-audit", cryptoImpl });
  const restored = await summary(6);
  await assert.rejects(() => createDigestCheckpoint({ summary: restored, streamId: "haewon-failure-audit", previousCheckpoint: latest, cryptoImpl }), /audit-rollback-detected/);
});

test("checkpoint history verifies genesis, monotonic sequence, stream identity and a separately pinned head", async () => {
  const first = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  const second = await createDigestCheckpoint({ summary: await summary(5), streamId: "haewon-failure-audit", previousCheckpoint: first, cryptoImpl });
  const valid = await verifyCheckpointHistory([first, second], { streamId: "haewon-failure-audit", trustedHeadDigest: second.checkpointDigest, cryptoImpl });
  assert.equal(valid.valid, true);
  assert.equal(valid.status, "verified-pinned-history");
  assert.equal(valid.sequence, 5);
  assert.equal((await verifyCheckpointHistory([second], { cryptoImpl })).status, "history-prefix-missing");
  assert.equal((await verifyCheckpointHistory([first], { trustedHeadDigest: second.checkpointDigest, cryptoImpl })).status, "trusted-head-mismatch");
});
test("checkpoint history detects tampered entries and stream substitution", async () => {
  const first = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  const second = await createDigestCheckpoint({ summary: await summary(5), streamId: "haewon-failure-audit", previousCheckpoint: first, cryptoImpl });
  assert.equal((await verifyCheckpointHistory([first, { ...second, sequence: 4 }], { cryptoImpl })).status, "invalid-history-checkpoint");
  const wrongStream = { ...second, streamId: "other-stream" };
  wrongStream.checkpointDigest = await digest(JSON.stringify([wrongStream.schemaVersion, wrongStream.streamId, wrongStream.sequence, wrongStream.auditDigest, wrongStream.previousCheckpointDigest, wrongStream.createdAt]));
  assert.equal((await verifyCheckpointHistory([first, wrongStream], { cryptoImpl })).status, "history-stream-mismatch");
});
test("append adapter requires history reads and detects an adapter that rewrites prior entries", async () => {
  const first = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  const second = await createDigestCheckpoint({ summary: await summary(5), streamId: "haewon-failure-audit", previousCheckpoint: first, cryptoImpl });
  const noHistory = { readLatest: async () => undefined, appendIfCurrent: async () => true };
  await assert.rejects(() => appendDigestCheckpoint(noHistory, first, cryptoImpl), /append-only-contract-required/);
  const store = new MockAppendOnlyCheckpointStore();
  await appendDigestCheckpoint(store, first, cryptoImpl);
  store.appendIfCurrent = async (_expected, checkpoint) => { store.entries = [structuredClone(checkpoint)]; return true; };
  await assert.rejects(() => appendDigestCheckpoint(store, second, cryptoImpl), /append-only-violation/);
});
test("publisher failure retains the exact checkpoint and schedules bounded exponential retry", async () => {
  const checkpoint = await createDigestCheckpoint({ summary: await summary(3), streamId: "haewon-failure-audit", cryptoImpl });
  const initial = createCheckpointPublisherState(checkpoint, 10_000);
  const failed1 = recordCheckpointPublicationFailure(initial, { nowMs: 10_000, errorCode: "HTTP 503" });
  assert.equal(failed1.pendingCheckpoint.checkpointDigest, checkpoint.checkpointDigest);
  assert.equal(failed1.status, "retry-wait");
  assert.equal(failed1.nextAttemptAt, 10_000 + CHECKPOINT_PUBLISHER_LIMITS.retryBaseMs);
  assert.equal(isCheckpointPublicationRetryDue(failed1, failed1.nextAttemptAt - 1), false);
  assert.equal(isCheckpointPublicationRetryDue(failed1, failed1.nextAttemptAt), true);
  const failed2 = recordCheckpointPublicationFailure(failed1, { nowMs: failed1.nextAttemptAt, errorCode: "network-reset", retryAfterAt: failed1.nextAttemptAt + 3_600_000 });
  assert.equal(failed2.attempts, 2);
  assert.equal(failed2.nextAttemptAt, failed1.nextAttemptAt + 3_600_000);
  assert.equal(failed2.pendingCheckpoint.checkpointDigest, checkpoint.checkpointDigest);
});
test("publisher escalates after repeated failures without dropping the pending checkpoint", async () => {
  const checkpoint = await createDigestCheckpoint({ summary: await summary(1), streamId: "haewon-failure-audit", cryptoImpl });
  let state = createCheckpointPublisherState(checkpoint, 0);
  for (let i = 0; i < CHECKPOINT_PUBLISHER_LIMITS.attentionAfterAttempts; i++) state = recordCheckpointPublicationFailure(state, { nowMs: state.nextAttemptAt, errorCode: "unavailable" });
  assert.equal(state.status, "attention-required");
  assert.equal(state.attempts, CHECKPOINT_PUBLISHER_LIMITS.attentionAfterAttempts);
  assert.equal(state.pendingCheckpoint.checkpointDigest, checkpoint.checkpointDigest);
  assert.equal(isCheckpointPublicationRetryDue(state, state.nextAttemptAt), true);
});
test("publisher success clears pending state only for the exact checkpoint", async () => {
  const checkpoint = await createDigestCheckpoint({ summary: await summary(1), streamId: "haewon-failure-audit", cryptoImpl });
  const state = createCheckpointPublisherState(checkpoint, 1_000);
  const completed = recordCheckpointPublicationSuccess(state, checkpoint, 2_000);
  assert.equal(completed.status, "published");
  assert.equal(completed.pendingCheckpoint, null);
  assert.equal(completed.lastPublishedDigest, checkpoint.checkpointDigest);
  assert.throws(() => recordCheckpointPublicationSuccess(state, { ...checkpoint, checkpointDigest: "f".repeat(64) }, 3_000), /checkpoint-mismatch/);
});
test("pending publication may coalesce to a newer audit head only while retaining the same published parent", async () => {
  const first = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  const second = await createDigestCheckpoint({ summary: await summary(4), streamId: "haewon-failure-audit", cryptoImpl });
  const state = recordCheckpointPublicationFailure(createCheckpointPublisherState(first, 1_000), { nowMs: 1_000 });
  const coalesced = replacePendingCheckpoint(state, second, 2_000);
  assert.equal(coalesced.pendingCheckpoint.checkpointDigest, second.checkpointDigest);
  assert.equal(coalesced.pendingCheckpoint.previousCheckpointDigest, first.previousCheckpointDigest);
  assert.equal(coalesced.firstAttemptAt, state.firstAttemptAt);
  const chained = await createDigestCheckpoint({ summary: await summary(5), streamId: "haewon-failure-audit", previousCheckpoint: first, cryptoImpl });
  assert.throws(() => replacePendingCheckpoint(state, chained, 2_000), /replacement-invalid/);
});
test("checkpoint coverage detects a missing anchor, overdue publication and event-window exhaustion", async () => {
  assert.equal((await assessCheckpointCoverage({ summary: await summary(3), nowMs: 10_000, cryptoImpl })).status, "checkpoint-missing");
  assert.equal((await assessCheckpointCoverage({ summary: await summary(0), nowMs: 10_000, cryptoImpl })).status, "checkpoint-not-yet-required");
  const checkpoint = await createDigestCheckpoint({ summary: await summary(1), streamId: "haewon-failure-audit", createdAt: "2026-12-01T00:00:00Z", cryptoImpl });
  assert.equal((await assessCheckpointCoverage({ summary: await summary(1), checkpoint, nowMs: Date.parse("2026-12-03T00:00:00Z"), cryptoImpl })).status, "checkpoint-overdue");
  assert.equal((await assessCheckpointCoverage({ summary: await summary(130), checkpoint, nowMs: Date.parse("2026-12-01T01:00:00Z"), cryptoImpl })).status, "unanchored-event-limit-exceeded");
});
test("checkpoint coverage reports due retries and attention-required publication failures", async () => {
  const checkpoint = await createDigestCheckpoint({ summary: await summary(1), streamId: "haewon-failure-audit", cryptoImpl });
  const pending = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", previousCheckpoint: checkpoint, cryptoImpl });
  let state = recordCheckpointPublicationFailure(createCheckpointPublisherState(pending, 0), { nowMs: 0 });
  assert.equal((await assessCheckpointCoverage({ summary: await summary(2), checkpoint, publisherState: state, nowMs: state.nextAttemptAt, cryptoImpl })).status, "publisher-retry-due");
  for (let i = state.attempts; i < CHECKPOINT_PUBLISHER_LIMITS.attentionAfterAttempts; i++) state = recordCheckpointPublicationFailure(state, { nowMs: state.nextAttemptAt });
  assert.equal((await assessCheckpointCoverage({ summary: await summary(2), checkpoint, publisherState: state, nowMs: state.nextAttemptAt, cryptoImpl })).status, "publisher-attention-required");
});
test("ambiguous publisher timeout is safe to retry because exact checkpoint append is idempotent", async () => {
  const checkpoint = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  const store = new MockAppendOnlyCheckpointStore();
  await appendDigestCheckpoint(store, checkpoint, cryptoImpl);
  assert.equal((await appendDigestCheckpoint(store, checkpoint, cryptoImpl)).status, "already-present");
  assert.equal(store.entries.length, 1);
});

test("publisher handles a lost success response by replaying the same checkpoint idempotently", async () => {
  const checkpoint = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  const store = new MockAppendOnlyCheckpointStore();
  const append = store.appendIfCurrent.bind(store);
  let loseResponse = true;
  store.appendIfCurrent = async (expected, value) => {
    const result = await append(expected, value);
    if (result && loseResponse) { loseResponse = false; throw new Error("connection-lost-after-commit"); }
    return result;
  };
  await assert.rejects(() => appendDigestCheckpoint(store, checkpoint, cryptoImpl), /connection-lost-after-commit/);
  assert.equal((await appendDigestCheckpoint(store, checkpoint, cryptoImpl)).status, "already-present");
  assert.equal(store.entries.length, 1);
});
test("compare-and-append race reconciles an identical checkpoint without duplicate history", async () => {
  const checkpoint = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  const store = new MockAppendOnlyCheckpointStore();
  store.appendIfCurrent = async (_expected, value) => { store.entries.push(structuredClone(value)); return false; };
  assert.equal((await appendDigestCheckpoint(store, checkpoint, cryptoImpl)).status, "already-present");
  assert.equal(store.entries.length, 1);
});
test("publisher coverage refuses a pending checkpoint attached to the wrong published parent", async () => {
  const checkpoint = await createDigestCheckpoint({ summary: await summary(1), streamId: "haewon-failure-audit", cryptoImpl });
  const unrelated = await createDigestCheckpoint({ summary: await summary(2), streamId: "haewon-failure-audit", cryptoImpl });
  const state = createCheckpointPublisherState(unrelated, 0);
  assert.equal((await assessCheckpointCoverage({ summary: await summary(2), checkpoint, publisherState: state, nowMs: 0, cryptoImpl })).status, "publisher-state-mismatch");
});
