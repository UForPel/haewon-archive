import test from "node:test";
import assert from "node:assert/strict";
import { appendDigestCheckpoint, compareAuditWithCheckpoint, createDigestCheckpoint, verifyDigestCheckpoint } from "../cloudflare/digest-checkpoint.mjs";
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
