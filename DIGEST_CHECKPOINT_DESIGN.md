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
