import { verifyFailureAuditSummary } from "./rss-signal-coordinator.mjs";
const ZERO_DIGEST = "0".repeat(64);
const isDigest = value => /^[a-f0-9]{64}$/.test(String(value || ""));
const encoder = new TextEncoder();
async function sha256(value, cryptoImpl = crypto) {
  const digest = await cryptoImpl.subtle.digest("SHA-256", encoder.encode(String(value)));
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}
function checkpointCanonical(checkpoint) {
  return JSON.stringify([checkpoint.schemaVersion, checkpoint.streamId, checkpoint.sequence, checkpoint.auditDigest, checkpoint.previousCheckpointDigest, checkpoint.createdAt]);
}
export async function verifyDigestCheckpoint(checkpoint, cryptoImpl = crypto) {
  if (!checkpoint || checkpoint.schemaVersion !== 1 || typeof checkpoint.streamId !== "string" || !checkpoint.streamId ||
      !Number.isSafeInteger(checkpoint.sequence) || checkpoint.sequence < 0 || !isDigest(checkpoint.auditDigest) ||
      !isDigest(checkpoint.previousCheckpointDigest) || typeof checkpoint.createdAt !== "string" ||
      !Number.isFinite(Date.parse(checkpoint.createdAt)) || !isDigest(checkpoint.checkpointDigest)) {
    return { valid: false, reason: "invalid-checkpoint-shape" };
  }
  const expected = await sha256(checkpointCanonical(checkpoint), cryptoImpl);
  return { valid: expected === checkpoint.checkpointDigest, reason: expected === checkpoint.checkpointDigest ? undefined : "checkpoint-digest-mismatch" };
}
export async function createDigestCheckpoint({ summary, streamId, createdAt = new Date().toISOString(), previousCheckpoint = null, cryptoImpl = crypto }) {
  const audit = await verifyFailureAuditSummary(summary, cryptoImpl);
  if (!audit.valid) throw new Error("failure-audit-integrity-check-failed:" + audit.reason);
  if (!streamId || typeof streamId !== "string") throw new Error("checkpoint-stream-id-required");
  const previous = previousCheckpoint;
  if (previous) {
    const verified = await verifyDigestCheckpoint(previous, cryptoImpl);
    if (!verified.valid) throw new Error("previous-checkpoint-invalid:" + verified.reason);
    if (previous.streamId !== streamId) throw new Error("checkpoint-stream-mismatch");
    if (audit.eventCount < previous.sequence) throw new Error("audit-rollback-detected");
    if (audit.eventCount === previous.sequence) {
      if (audit.digest !== previous.auditDigest) throw new Error("audit-checkpoint-divergence");
      return previous;
    }
  }
  const checkpoint = { schemaVersion: 1, streamId, sequence: audit.eventCount, auditDigest: audit.digest,
    previousCheckpointDigest: previous?.checkpointDigest || ZERO_DIGEST, createdAt: new Date(createdAt).toISOString() };
  checkpoint.checkpointDigest = await sha256(checkpointCanonical(checkpoint), cryptoImpl);
  return checkpoint;
}
export async function compareAuditWithCheckpoint(summary, checkpoint, cryptoImpl = crypto) {
  const cp = await verifyDigestCheckpoint(checkpoint, cryptoImpl);
  if (!cp.valid) return { status: "invalid-checkpoint", reason: cp.reason };
  const audit = await verifyFailureAuditSummary(summary, cryptoImpl);
  if (!audit.valid) return { status: "invalid-local-audit", reason: audit.reason };
  if (audit.eventCount < checkpoint.sequence) return { status: "rollback-detected", localSequence: audit.eventCount, anchoredSequence: checkpoint.sequence };
  if (audit.eventCount === checkpoint.sequence && audit.digest !== checkpoint.auditDigest) return { status: "divergent-history", localSequence: audit.eventCount, anchoredSequence: checkpoint.sequence };
  if (audit.eventCount > checkpoint.sequence) return { status: "checkpoint-behind", localSequence: audit.eventCount, anchoredSequence: checkpoint.sequence };
  return { status: "current", sequence: audit.eventCount, digest: audit.digest };
}
/**
 * Adapter contract: readLatest() returns the trusted latest record; appendIfCurrent()
 * must atomically compare expectedPreviousDigest and append without replacing history.
 * The adapter is the trust boundary; a same-DO implementation is NOT independent.
 */
export async function appendDigestCheckpoint(store, checkpoint, cryptoImpl = crypto) {
  const verified = await verifyDigestCheckpoint(checkpoint, cryptoImpl);
  if (!verified.valid) throw new Error("checkpoint-invalid:" + verified.reason);
  const latest = await store.readLatest();
  if (latest) {
    const current = await verifyDigestCheckpoint(latest, cryptoImpl);
    if (!current.valid) throw new Error("checkpoint-store-corrupt:" + current.reason);
    if (latest.streamId !== checkpoint.streamId) throw new Error("checkpoint-stream-mismatch");
    if (checkpoint.sequence < latest.sequence) throw new Error("checkpoint-sequence-regression");
    if (checkpoint.sequence === latest.sequence) {
      if (checkpoint.auditDigest === latest.auditDigest && checkpoint.checkpointDigest === latest.checkpointDigest) return { status: "already-present", checkpoint: latest };
      throw new Error("checkpoint-equivocation");
    }
    if (checkpoint.previousCheckpointDigest !== latest.checkpointDigest) throw new Error("checkpoint-chain-gap");
  } else if (checkpoint.previousCheckpointDigest !== ZERO_DIGEST) throw new Error("checkpoint-genesis-mismatch");
  const appended = await store.appendIfCurrent(latest?.checkpointDigest || ZERO_DIGEST, checkpoint);
  if (appended) return { status: "appended", checkpoint };
  const observed = await store.readLatest();
  if (observed?.checkpointDigest === checkpoint.checkpointDigest) return { status: "already-present", checkpoint: observed };
  throw new Error("checkpoint-concurrent-update");
}
export const DIGEST_CHECKPOINT_CONTRACT = Object.freeze({
  schemaVersion: 1,
  adapterRequirements: [
    "readLatest returns a trusted latest checkpoint outside the DO snapshot",
    "appendIfCurrent is atomic compare-and-append and cannot overwrite or truncate prior entries",
    "the backing log has an independent administrative/security boundary",
    "checkpoint publication is periodic and bounded; missing publication is reported as checkpoint-behind"
  ],
  statuses: ["current", "rollback-detected", "divergent-history", "checkpoint-behind", "invalid-checkpoint", "invalid-local-audit"]
});
