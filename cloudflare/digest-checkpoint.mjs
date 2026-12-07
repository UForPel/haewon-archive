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
export async function verifyCheckpointHistory(history, { streamId = null, trustedHeadDigest = null, cryptoImpl = crypto } = {}) {
  if (!Array.isArray(history)) return { valid: false, status: "invalid-history-shape", count: 0 };
  if (!history.length) return { valid: !trustedHeadDigest, status: trustedHeadDigest ? "trusted-head-missing" : "empty-history", count: 0 };
  let previousDigest = ZERO_DIGEST, previousSequence = -1, resolvedStreamId = streamId;
  for (let index = 0; index < history.length; index++) {
    const checkpoint = history[index];
    const verified = await verifyDigestCheckpoint(checkpoint, cryptoImpl);
    if (!verified.valid) return { valid: false, status: "invalid-history-checkpoint", index, reason: verified.reason, count: history.length };
    if (!resolvedStreamId) resolvedStreamId = checkpoint.streamId;
    if (checkpoint.streamId !== resolvedStreamId) return { valid: false, status: "history-stream-mismatch", index, count: history.length };
    if (checkpoint.previousCheckpointDigest !== previousDigest) return { valid: false, status: index === 0 ? "history-prefix-missing" : "history-chain-gap", index, count: history.length };
    if (checkpoint.sequence <= previousSequence) return { valid: false, status: "history-sequence-regression", index, count: history.length };
    previousDigest = checkpoint.checkpointDigest;
    previousSequence = checkpoint.sequence;
  }
  if (trustedHeadDigest && previousDigest !== trustedHeadDigest) return { valid: false, status: "trusted-head-mismatch", count: history.length, observedHeadDigest: previousDigest };
  return { valid: true, status: trustedHeadDigest ? "verified-pinned-history" : "verified-unpinned-history", count: history.length, streamId: resolvedStreamId, sequence: previousSequence, headDigest: previousDigest };
}
export async function appendDigestCheckpoint(store, checkpoint, cryptoImpl = crypto) {
  const verified = await verifyDigestCheckpoint(checkpoint, cryptoImpl);
  if (!verified.valid) throw new Error("checkpoint-invalid:" + verified.reason);
  if (typeof store?.readLatest !== "function" || typeof store?.readHistory !== "function" || typeof store?.appendIfCurrent !== "function") throw new Error("checkpoint-store-append-only-contract-required");
  const history = await store.readHistory();
  const historyCheck = await verifyCheckpointHistory(history, { streamId: checkpoint.streamId, cryptoImpl });
  if (!historyCheck.valid) throw new Error("checkpoint-store-history-invalid:" + historyCheck.status);
  const latest = await store.readLatest();
  if ((latest?.checkpointDigest || null) !== (history.at(-1)?.checkpointDigest || null)) throw new Error("checkpoint-store-head-history-mismatch");
  if (latest) {
    if (latest.streamId !== checkpoint.streamId) throw new Error("checkpoint-stream-mismatch");
    if (checkpoint.sequence < latest.sequence) throw new Error("checkpoint-sequence-regression");
    if (checkpoint.sequence === latest.sequence) {
      if (checkpoint.auditDigest === latest.auditDigest && checkpoint.checkpointDigest === latest.checkpointDigest) return { status: "already-present", checkpoint: latest };
      throw new Error("checkpoint-equivocation");
    }
    if (checkpoint.previousCheckpointDigest !== latest.checkpointDigest) throw new Error("checkpoint-chain-gap");
  } else if (checkpoint.previousCheckpointDigest !== ZERO_DIGEST) throw new Error("checkpoint-genesis-mismatch");
  const beforeDigests = history.map(item => item.checkpointDigest);
  const appended = await store.appendIfCurrent(latest?.checkpointDigest || ZERO_DIGEST, checkpoint);
  if (appended) {
    const afterHistory = await store.readHistory(), afterLatest = await store.readLatest();
    const prefixPreserved = afterHistory.length === history.length + 1 && beforeDigests.every((digest, index) => afterHistory[index]?.checkpointDigest === digest);
    const tailMatches = afterHistory.at(-1)?.checkpointDigest === checkpoint.checkpointDigest && afterLatest?.checkpointDigest === checkpoint.checkpointDigest;
    const afterVerified = prefixPreserved && tailMatches ? await verifyCheckpointHistory(afterHistory, { streamId: checkpoint.streamId, cryptoImpl }) : { valid: false, status: "append-prefix-or-head-mutated" };
    if (!afterVerified.valid) throw new Error("checkpoint-store-append-only-violation:" + afterVerified.status);
    return { status: "appended", checkpoint };
  }
  const observed = await store.readLatest();
  if (observed?.checkpointDigest === checkpoint.checkpointDigest) {
    const observedHistory = await store.readHistory();
    const observedCheck = await verifyCheckpointHistory(observedHistory, { streamId: checkpoint.streamId, cryptoImpl });
    if (observedCheck.valid && observedHistory.at(-1)?.checkpointDigest === observed.checkpointDigest) return { status: "already-present", checkpoint: observed };
    throw new Error("checkpoint-store-history-invalid-after-race:" + observedCheck.status);
  }
  throw new Error("checkpoint-concurrent-update");
}
export const CHECKPOINT_PUBLISHER_LIMITS = Object.freeze({
  retryBaseMs: 60_000, retryMaxMs: 6 * 60 * 60_000, retryAfterMaxMs: 24 * 60 * 60_000,
  attentionAfterAttempts: 8, maxTrackedAttempts: 32,
  publicationIntervalMs: 24 * 60 * 60_000, publicationGraceMs: 6 * 60 * 60_000, maxUnanchoredEvents: 128
});
const cloneCheckpoint = checkpoint => checkpoint ? JSON.parse(JSON.stringify(checkpoint)) : null;
const safeErrorCode = value => String(value || "publisher-unavailable").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 80) || "publisher-unavailable";
export function createCheckpointPublisherState(checkpoint, nowMs = Date.now()) {
  if (!checkpoint || !isDigest(checkpoint.checkpointDigest) || typeof checkpoint.streamId !== "string" || !checkpoint.streamId ||
      !Number.isSafeInteger(checkpoint.sequence) || checkpoint.sequence < 0 || !Number.isFinite(nowMs)) throw new Error("publisher-state-input-invalid");
  return { schemaVersion: 1, streamId: checkpoint.streamId, pendingCheckpoint: cloneCheckpoint(checkpoint), status: "pending",
    attempts: 0, firstAttemptAt: nowMs, lastAttemptAt: null, nextAttemptAt: nowMs, lastErrorCode: "", lastPublishedAt: null, lastPublishedDigest: "" };
}
export function recordCheckpointPublicationFailure(state, { nowMs = Date.now(), errorCode = "publisher-unavailable", retryAfterAt = null } = {}) {
  if (!state?.pendingCheckpoint || !Number.isFinite(nowMs) || !Number.isSafeInteger(state.attempts) || state.attempts < 0 || state.status === "published") throw new Error("publisher-state-not-pending");
  const attempts = Math.min(CHECKPOINT_PUBLISHER_LIMITS.maxTrackedAttempts, state.attempts + 1);
  const backoff = Math.min(CHECKPOINT_PUBLISHER_LIMITS.retryBaseMs * (2 ** Math.min(attempts - 1, 16)), CHECKPOINT_PUBLISHER_LIMITS.retryMaxMs);
  const retryAfter = Number.isFinite(retryAfterAt) ? Math.min(Math.max(retryAfterAt, nowMs), nowMs + CHECKPOINT_PUBLISHER_LIMITS.retryAfterMaxMs) : nowMs;
  return { ...state, status: attempts >= CHECKPOINT_PUBLISHER_LIMITS.attentionAfterAttempts ? "attention-required" : "retry-wait",
    attempts, lastAttemptAt: nowMs, nextAttemptAt: Math.max(nowMs + backoff, retryAfter), lastErrorCode: safeErrorCode(errorCode) };
}
export function isCheckpointPublicationRetryDue(state, nowMs = Date.now()) {
  return Boolean(state?.pendingCheckpoint && state.status !== "published" && Number.isFinite(nowMs) && nowMs >= state.nextAttemptAt);
}
export function replacePendingCheckpoint(state, checkpoint, nowMs = Date.now()) {
  if (!state?.pendingCheckpoint || !checkpoint || state.status === "published" || checkpoint.streamId !== state.streamId ||
      checkpoint.previousCheckpointDigest !== state.pendingCheckpoint.previousCheckpointDigest || checkpoint.sequence < state.pendingCheckpoint.sequence ||
      (checkpoint.sequence === state.pendingCheckpoint.sequence && checkpoint.checkpointDigest !== state.pendingCheckpoint.checkpointDigest) ||
      !isDigest(checkpoint.checkpointDigest) || !Number.isFinite(nowMs)) throw new Error("pending-checkpoint-replacement-invalid");
  return { ...createCheckpointPublisherState(checkpoint, nowMs), firstAttemptAt: state.firstAttemptAt };
}
export function recordCheckpointPublicationSuccess(state, checkpoint, nowMs = Date.now()) {
  if (!state?.pendingCheckpoint || !checkpoint || state.pendingCheckpoint.checkpointDigest !== checkpoint.checkpointDigest ||
      state.streamId !== checkpoint.streamId || !Number.isFinite(nowMs)) throw new Error("publisher-success-checkpoint-mismatch");
  return { ...state, status: "published", pendingCheckpoint: null, nextAttemptAt: null, lastAttemptAt: nowMs,
    lastPublishedAt: nowMs, lastPublishedDigest: checkpoint.checkpointDigest, lastErrorCode: "" };
}
export async function assessCheckpointCoverage({
  summary, checkpoint = null, publisherState = null, nowMs = Date.now(),
  publicationIntervalMs = CHECKPOINT_PUBLISHER_LIMITS.publicationIntervalMs,
  publicationGraceMs = CHECKPOINT_PUBLISHER_LIMITS.publicationGraceMs,
  maxUnanchoredEvents = CHECKPOINT_PUBLISHER_LIMITS.maxUnanchoredEvents, cryptoImpl = crypto
} = {}) {
  if (!Number.isFinite(nowMs) || !Number.isFinite(publicationIntervalMs) || publicationIntervalMs < 0 ||
      !Number.isFinite(publicationGraceMs) || publicationGraceMs < 0 || !Number.isSafeInteger(maxUnanchoredEvents) || maxUnanchoredEvents < 1) return { status: "invalid-coverage-policy" };
  const audit = await verifyFailureAuditSummary(summary, cryptoImpl);
  if (!audit.valid) return { status: "invalid-local-audit", reason: audit.reason };
  if (!checkpoint) return audit.eventCount === 0 ? { status: "checkpoint-not-yet-required", unanchoredEvents: 0 } :
    { status: "checkpoint-missing", unanchoredEvents: audit.eventCount, thresholdExceeded: audit.eventCount >= maxUnanchoredEvents };
  const comparison = await compareAuditWithCheckpoint(summary, checkpoint, cryptoImpl);
  if (comparison.status !== "current" && comparison.status !== "checkpoint-behind") return comparison;
  const unanchoredEvents = Math.max(0, audit.eventCount - checkpoint.sequence);
  const ageMs = Math.max(0, nowMs - Date.parse(checkpoint.createdAt));
  if (unanchoredEvents >= maxUnanchoredEvents) return { status: "unanchored-event-limit-exceeded", unanchoredEvents, ageMs };
  if (publisherState?.pendingCheckpoint?.streamId === checkpoint.streamId) {
    if (publisherState.pendingCheckpoint.previousCheckpointDigest !== checkpoint.checkpointDigest || publisherState.pendingCheckpoint.sequence <= checkpoint.sequence) return { status: "publisher-state-mismatch", unanchoredEvents };
    if (publisherState.status === "attention-required") return { status: "publisher-attention-required", attempts: publisherState.attempts, nextAttemptAt: publisherState.nextAttemptAt, retryDue: isCheckpointPublicationRetryDue(publisherState, nowMs), unanchoredEvents };
    if (isCheckpointPublicationRetryDue(publisherState, nowMs)) return { status: "publisher-retry-due", attempts: publisherState.attempts, nextAttemptAt: publisherState.nextAttemptAt, unanchoredEvents };
    return { status: "publisher-pending", attempts: publisherState.attempts, nextAttemptAt: publisherState.nextAttemptAt, unanchoredEvents };
  }
  if (ageMs > publicationIntervalMs + publicationGraceMs) return { status: "checkpoint-overdue", ageMs, unanchoredEvents };
  if (comparison.status === "checkpoint-behind") return { status: "checkpoint-behind", unanchoredEvents, ageMs };
  return { status: "checkpoint-current", sequence: audit.eventCount, unanchoredEvents, ageMs };
}
export const DIGEST_CHECKPOINT_CONTRACT = Object.freeze({
  schemaVersion: 1,
  adapterRequirements: [
    "readLatest and readHistory return the complete trusted history outside the DO snapshot",
    "appendIfCurrent is atomic compare-and-append and cannot overwrite or truncate prior entries",
    "verifyCheckpointHistory is checked before and after append; an optional independently pinned head detects tail truncation",
    "the backing log has an independent administrative/security boundary",
    "checkpoint publication is periodic and bounded; missing publication is reported as checkpoint-behind"
  ],
  statuses: ["current", "rollback-detected", "divergent-history", "checkpoint-behind", "invalid-checkpoint", "invalid-local-audit", "checkpoint-missing", "checkpoint-overdue", "unanchored-event-limit-exceeded", "publisher-retry-due", "publisher-attention-required"]
});
