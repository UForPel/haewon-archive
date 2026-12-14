# Independent digest checkpoint design

Date: 2026-12-06  
Status: design + deterministic Mock contract only; no external service connected and no runtime activation.

## Problem and security boundary

PR #210's `failure-audit:v1` is bounded to 128 detail events and maintains a cumulative SHA-256 chain, sequence and predecessor digest. Its summary is stored in the same Durable Object (DO) storage as the events. Therefore a restore of an older, internally valid DO snapshot restores both the event chain and its summary. Local verification still passes. A digest stored beside the data it authenticates is not a rollback anchor.

The independent checkpoint must live outside the DO snapshot and have a separate administrative/security boundary. Its trusted latest sequence and digest are compared with the local summary after recovery. If local sequence is lower than the published checkpoint sequence, the system reports rollback. If equal sequence has a different digest, it reports divergent history. If local sequence is higher, it reports an unpublished tail (checkpoint lag), not rollback.

## Alternatives

| Option | Marginal cost | Rollback resistance | Main limitation | Decision |
|---|---|---|---|---|
| Another key/namespace/object in the same Cloudflare account | May fit published Free quotas; consumes storage/requests | Low | Same account and snapshot/admin blast radius; not an independent trust boundary | Reject as sole anchor |
| Git commit on this repository | No intended additional fee for public repo | Medium against DO-only rollback | Same GitHub owner/admin can rewrite refs or delete repo; publication requires GitHub write authorization | Useful operator-visible witness, not strongest adversarial anchor |
| Separate public Git repository with protected append-only ref | Can be free for public use | Medium–high if separate owner/admin and branch protections are independently controlled | Separate ownership, policy and write credential required; not currently provisioned | Best low-complexity candidate if independent control exists |
| Public transparency log (e.g. Sigstore Rekor) | Public service has a free append-only log; integration/identity/availability costs remain | High for inclusion/consistency proofs under the log's trust model | External dependency, keyless identity/OIDC and proof verification; direct DO publication is not proposed | Strongest future option; no integration authorized |
| Public timestamping (e.g. OpenTimestamps) | Public calendar path can be free | Timestamp proves a digest existed by a time, not that every later checkpoint is complete | Asynchronous confirmation and weaker latest-head semantics; cannot alone prevent omission of newer checkpoints | Supplemental evidence only |

"Free" describes the intended no-service-charge candidate path, not a guarantee of quota, availability or account entitlement. No candidate is activated or relied upon by this PR.

## Recommended staged design

1. Keep PR #210's DO-local audit and verifier unchanged.
2. Define a versioned checkpoint envelope: stream ID, monotonic audit sequence, audit digest, previous checkpoint digest, UTC creation time and checkpoint digest over a canonical field tuple.
3. Publish only the latest verified audit head periodically, not every failure event. A publication adapter must provide an atomic compare-and-append operation and a trusted latest read. It must never replace or truncate prior checkpoints.
4. The adapter's administrative boundary must be independent of the DO account/snapshot. A second key in the same DO or a same-account namespace does not qualify.
5. At recovery, verify checkpoint digest and stream identity, then compare local audit sequence/digest. Fail closed on invalid checkpoint, sequence regression, same-sequence divergence or checkpoint chain gap. A local sequence greater than the checkpoint is a checkpoint-behind warning and must not be misreported as rollback.
6. Checkpoint publication failure must not erase failure events or block the existing bounded audit write. It leaves the audit locally valid but explicitly unanchored; retry/alert belongs to a future publisher.
7. Initial publication target: once per day and on graceful shutdown/recovery, with a documented maximum unanchored event window. This is a design target, not a runtime setting.

## Mock contract implemented here

- `createDigestCheckpoint` validates the PR #210 summary before constructing a canonical envelope.
- `verifyDigestCheckpoint` validates envelope shape and its SHA-256 digest.
- `appendDigestCheckpoint` requires an adapter implementing `readLatest` and atomic `appendIfCurrent(expectedDigest, checkpoint)`; it rejects sequence regression, equivocation and chain gaps, and accepts exact replay idempotently.
- `compareAuditWithCheckpoint` distinguishes current, rollback-detected, divergent-history, checkpoint-behind, invalid-checkpoint and invalid-local-audit.
- The Mock append-only store demonstrates the contract only. It is not an external anchor and provides no production durability, identity, access control or transparency proof.

## Explicit non-goals / activation gate

No Cloudflare account access, Free-quota lookup, Secret, GitHub App, binding, migration, Cron, deployment, Worker activation, live RSS polling, dispatch, external transparency-log request, GitHub App permission change, archive data write or review-state mutation. Actual Free quota, account usage, Cron headroom, Worker CPU, DO GB-s and storage remain unverified. A future integration requires an explicit choice of independently controlled anchor, credential/identity review, failure/recovery policy, quota review and separate activation approval.


## 2026-12-07 — Publisher recovery, missing-checkpoint detection and append-only verification

### Publisher failure state machine (pure logic; not connected)

- A single pending checkpoint is retained with stream ID, checkpoint digest, bounded attempt counter, first/last attempt timestamps, next retry timestamp and a sanitized error code. Failure never clears or mutates the PR #210 audit summary.
- Retry uses deterministic exponential backoff: 60 seconds base, capped at 6 hours. A provider-supplied absolute `retryAfterAt` is honored up to a 24-hour maximum delay. The attempt counter saturates at 32; after 8 failures the state becomes `attention-required`, but the pending checkpoint is retained and remains retry-eligible.
- Success clears pending state only when the acknowledged checkpoint digest and stream ID exactly match the pending checkpoint.
- Ambiguous timeout after a successful append is recovered by replaying the exact same checkpoint. The adapter reports `already-present` when the exact head is observed; no duplicate entry is added.
- A newer audit head may replace a failed pending candidate only when it has the same last-published parent checkpoint digest and a strictly greater sequence. It must not chain from an unpublished checkpoint. This avoids a permanent chain gap when a publication failed before reaching the external store.
- If a compare-and-append race occurs, the adapter re-reads and verifies history before treating an identical checkpoint as already published.

### Missing and overdue checkpoint detection

- No checkpoint with zero audit events is `checkpoint-not-yet-required`; a non-empty audit with no checkpoint is `checkpoint-missing`.
- Defaults are a 24-hour publication interval plus 6-hour grace, and at most 128 unanchored events. These are policy defaults for future publisher orchestration, not a configured Cron or live runtime.
- Detection distinguishes `checkpoint-overdue`, `checkpoint-behind`, `unanchored-event-limit-exceeded`, `publisher-retry-due`, `publisher-attention-required` and a pending-state/parent mismatch. It never calls checkpoint lag a rollback.
- After 8 failures the alert state is raised without discarding the pending checkpoint. Manual recovery can resume from the same digest.

### Append-only verification boundary

- The adapter contract now requires `readLatest()`, `readHistory()` and atomic `appendIfCurrent(expectedPreviousDigest, checkpoint)`.
- Before append, the complete returned history is checked from the zero-digest genesis: each checkpoint envelope digest, stream ID, strictly increasing audit sequence and previous-checkpoint link must verify. The reported latest head must equal the final history entry.
- After append, the adapter is read again. The complete prior digest prefix must remain byte-for-byte identical, exactly one new tail entry must exist, and both latest/history heads must equal the proposed checkpoint. A rewrite, truncation, or head/history disagreement fails closed.
- `verifyCheckpointHistory` accepts an optional `trustedHeadDigest` supplied through a separate trust channel. This detects tail truncation relative to that pin. Without an independent pin, a complete internally valid history is only `verified-unpinned-history`; no client-side algorithm can prove that an adapter which lies consistently about both its history and latest head is append-only. Production enforcement still depends on independently administered immutable/append-only storage and its access controls.
- Full-history reads are appropriate for this design/Mock phase only. A production provider may use a signed consistency proof or Merkle inclusion/consistency proof instead, but must preserve the same observable contract.

### Added deterministic Mock coverage

Thirteen additional tests cover history genesis/prefix/head verification, tamper and stream substitution, adapter contract enforcement, rewrite/truncation detection, retry backoff and Retry-After, attention escalation without data loss, exact-digest success, same-parent coalescing, missing/overdue/event-window detection, due retry/attention statuses, ambiguous success replay, compare-and-append races and pending-parent reconciliation.

### Runtime and cost boundary

No external publisher, Git repository, transparency log, timestamping service, Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, live poll or dispatch was contacted or activated. No archive data, review state, thumbnail metadata or legacy shared-image record was changed. Retry/publication values above are deterministic pure-module defaults, not live quota estimates. Actual Cloudflare Free quota and account usage remain unverified.


## 2026-12-14 — Independent trusted-head Merkle recovery (Mock only)
- Trusted-head record binds stream, checkpoint leaf count/sequence range, latest checkpoint digest, Merkle root, prior trusted-head digest, timestamp and latest-leaf inclusion proof. Leaf and node hashes use separate domain prefixes; odd-width levels duplicate the last node.
- Store contract: durable readTrustedHead/readTrustedHeadHistory and atomic compareAndAppendTrustedHead. Publication validates parent/head agreement and confirms append-only prefix after write; exact replay is idempotent.
- Recovery is read-only: recovered, rollback-detected, divergent-history, checkpoint-behind, trusted-head-missing or trusted-head-invalid. Local audit/checkpoint data is never rewritten.
- Mock tests cover Merkle proof, prefix replacement, tampering, CAS append, replay and recovery. PR #210 bounded audit and publisher recovery unchanged.
- No external service, Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, polling, dispatch or archive/review mutation. Actual Free quota/usage unverified. Merkle root beside protected snapshot is not an independent anchor.


### Recovery classification refinement — 2026-12-14
- Recovery first validates the independently held trusted-head digest and latest-leaf inclusion proof. It then verifies the local chain; a shorter valid local chain is rollback, a same-length substituted chain is divergence, and a longer local chain is checkpoint-behind only when the anchored prefix matches.
- A local prefix mismatch is never reported as ordinary lag. The operation remains read-only and fails closed.


## 2026-12-14 — Merkle consistency and trusted-head CAS recovery
- `createMerkleConsistencyProof(checkpointDigests, oldLeafCount)` emits schema v1 old-prefix and appended-suffix leaf digests plus both roots. `verifyMerkleConsistencyProof` checks counts, every digest and recomputed roots against the previously trusted root and candidate root. This transparent proof is O(n); it is intentionally not a compact RFC6962 consistency proof and preserves the existing duplicate-last v1 Merkle tree.
- `verifyIndependentTrustedHeadHistory` validates every stored record's canonical trusted-head digest and latest inclusion proof, one stream identity, zero genesis parent, parent-digest linkage, stable first sequence, and strictly increasing leaf count/last sequence. Missing/truncated/reordered/forked/tampered histories fail closed.
- Publication validates the entire stored history before treating a head as idempotent, verifies the prior-to-new Merkle prefix, and revalidates the full history/head after CAS. A false CAS is reconciled only by a fully verified reread. A write-then-throw is surfaced as `trusted-head-append-outcome-ambiguous`; retry safely discovers an exact committed record as `already-present` without appending twice.
- Mock coverage includes consistency proof success/tampering, forked but individually valid records, duplicate concurrent publishers, competing parent children, lost acknowledgement after commit and corrupted history.
- Existing PR #210 bounded audit and publisher recovery remain unchanged. No external service, Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, polling or dispatch. Actual Free quota/usage unverified.

- When the current checkpoint chain is available, `verifyIndependentTrustedHeadHistory` verifies every historical record against `checkpoints.slice(0, record.leafCount)`, not only its self-contained latest-leaf inclusion proof. Publication supplies that chain on initial store reads, failed-CAS reconciliation and post-append reads. This detects validly linked records whose roots describe a different checkpoint prefix.

- Trust limitation: a single adapter cannot cryptographically prove that it has not truncated both its own history and its own latest-head response in concert. The latest-head pin must be independently administered or retained through a separate trust channel. The Mock models separate head/history state and rejects history-only tail truncation; this does not simulate an external provider.
