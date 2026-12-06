# Free external RSS signal gate — design

Status: **DESIGN APPROVED; NOT DEPLOYED; PRODUCTION DISPATCH DISABLED**

Date: 2026-12-06  
Baseline main: `4815f5f0c1464b7318a8773f7b43ccb9d3d5db31`

## 1. Goal and non-goals

Add a low-cost external signal layer that notices changes in already-approved public RSS metadata and requests a narrowly scoped GitHub Actions ingestion run. It must not replace, accelerate, or invoke the full hourly Production collector on every heartbeat.

- Initial cadence: one Cloudflare Cron Trigger every 15 minutes.
- 5-minute cadence: a later, gated option only after 7 consecutive days of stable 15-minute measurements and a separate cost/quality review.
- Keep GitHub Actions Production `17 * * * *` as the authoritative hourly full collection, validation, data commit and Pages deployment.
- No Gemini API, model calls, AI-generated queries, or new external data services.
- Only existing explicitly permitted RSS feeds and metadata fields. No new RSS sources, publisher-page crawling, YouTube scraping, Google News wrapper decoding, access-limit bypass, or image/video mirroring.
- This document authorizes design and documentation only. It does not authorize Worker deployment, secret configuration, production workflow dispatch, or a change to the active hourly Production schedule.

## 2. Current baseline inspected

- Current main at design audit: `4815f5f0c1464b7318a8773f7b43ccb9d3d5db31`; requested base `8af612799bfa207db8e0298b5cfc014806e168b4` is an ancestor, not current main.
- Production workflow ID `422009245`, file `.github/workflows/collect-and-deploy.yml`: hourly cron `17 * * * *`; workflow concurrency group `haewon-archive-pages`; full tests, RSS/video/photo candidate tasks, validation, data commit and Pages deployment.
- Latest inspected Production run `47605873436` (#707) was a real scheduled run, with successful tests, validation, data commit and Pages deployment. Its run-log status was `partial`: two Bing queries returned redirected HTML (HTTP 200, `text/html`) instead of RSS; no retry was attempted. This is a source-response failure, not evidence that an external signal is needed to re-run the full pipeline.
- Existing `cloudflare/dispatch-worker.mjs` only mints a narrowly scoped GitHub App installation token and dispatches `.github/workflows/cloudflare-dispatch-dry-run.yml`. It does not fetch RSS, keep ETags, or perform collection.
- Existing `cloudflare/wrangler.toml` uses `17 11,23 * * *`; existing dry-run workflow accepts only `mode=dry-run`, has `contents: read`, and explicitly reports `writes=false`, `collection=false`, `deployment=false`.
- `data/sources.json` keeps YouTube Atom disabled and JYP/Instagram manual-link-only. The external gate must not change those permissions. News RSS use is limited to the collector's already-configured and policy-approved RSS inputs.
- Open PRs #182, #180, #92, #93 and #94 remain outside this design change and must not be modified.

## 3. Target architecture

```text
Cloudflare Cron (15m)
  -> one named Durable Object coordinator
     -> atomic lease + source cooldown/state
     -> conditional GET to existing allowed RSS endpoints only
     -> normalize bounded public item metadata; compute digest
     -> append to durable bounded outbox
     -> check Production / signal workflow activity and dispatch budget
     -> GitHub App installation token (Actions: write only)
     -> workflow_dispatch: rss-signal-ingest.yml (separate workflow)
        -> shared serialization with Production
        -> validate payload against current source policy + schema
        -> dedupe + merge into discovery data only
        -> tests + validation + data commit + Pages deploy
        -> success/failure visible in run status/log
     -> coordinator marks batch acknowledged only after workflow success
```

The Worker never writes GitHub repository files. The GitHub App private key remains a Cloudflare Worker secret; the short-lived installation token is created per dispatch and never logged or persisted. Keep repository access restricted to this one repository and Actions permission only. Do not use a personal access token.

### Why a separate ingestion workflow

Do **not** dispatch `collect-and-deploy.yml` for every RSS change. That workflow executes the complete production collection and all candidate/improvement tasks. A dedicated `rss-signal-ingest.yml` should accept only a bounded batch of RSS metadata, run the dedicated deterministic validator/merge path, and publish data. It must share the `haewon-archive-pages` concurrency group with Production so the two writers cannot race.

Before dispatch, the coordinator checks whether Production is queued or running and defers if so. It also avoids the Production `:17 UTC` window. A signal run that is canceled/replaced by a Production pending run remains in the outbox and is retried later. The coordinator sends only one unacknowledged batch at a time; it does not flood Actions while a run is pending.

## 4. RSS request and metadata contract

For each existing allowed feed:

1. Use fixed source IDs and fixed HTTPS feed URLs from repository-controlled configuration. Never accept arbitrary URLs from a request, query result, or Worker environment variable.
2. Send `If-None-Match` from the stored ETag and `If-Modified-Since` from stored Last-Modified when present.
3. On HTTP 304, update only the successful-check timestamp; do not dispatch.
4. On HTTP 200, require an RSS/Atom content type and valid bounded response. Parse only a bounded newest-item window (maximum 20 items/feed and 48 KiB total dispatch payload).
5. Compute a stable feed digest from normalized metadata: source ID, explicit item URL or GUID, title, published timestamp and permitted source label. Prefer explicit HTTPS item URLs; do not infer publisher URLs. Do not include full descriptions, HTML bodies, cookies, headers, image binaries or page content.
6. If validators are absent or the provider always returns 200, compare the metadata digest. Dispatch only when new stable item keys exist.
7. Item idempotency key: SHA-256 of `sourceId + normalized explicit URL (or GUID) + publishedAt`. Do not merge unrelated records by title alone. The receiving Action revalidates every field and source ID independently.

Google News wrapper URLs remain opaque and are never decoded or followed. Bing destination extraction may use only the collector's existing explicit-HTTPS parser and provenance checks; do not add redirect bypass behavior.

## 5. ETag, cooldown and 429 policy

Per-source durable state stores: ETag, Last-Modified, last successful check, last digest, next allowed poll time, consecutive failure count, last HTTP status, bounded Retry-After, and the source's pending item watermark.

- HTTP 429: honor a valid Retry-After value; otherwise exponential cooldown starting at 15 minutes, then 30m, 1h, 2h, 4h, capped at 6h, with positive jitter. Never retry sooner than Retry-After. No parallel retry loops.
- HTTP 5xx, network timeout, malformed RSS or transient redirect: same bounded exponential backoff, capped at 6h.
- HTTP 403/404 or policy/robots denial: stop polling that source and record a disabled/error state for human review; do not rotate IPs, change user agents to evade controls, or retry aggressively.
- Success resets the consecutive failure counter but does not erase append-only historical failure events.
- The existing collector remains the fallback source of truth. A signal failure never deletes existing archive records or review state.

## 6. Locking, idempotency and recovery

Use a single named SQLite-backed Durable Object as the coordinator, not Workers KV as a correctness lock. Its transactional storage provides one serialized state machine for the lease, source cursors and outbox. A lease expires automatically after 60 seconds; a crashed invocation is recoverable on the next tick.

- Worker-level lease: atomic transaction; skip a tick if a valid lease exists.
- Dispatch-level lock: at most one unacknowledged signal batch. Reuse the same `signal_id` on retries.
- GitHub-level lock: both Production and the signal-ingest workflow use the same `haewon-archive-pages` concurrency group with `cancel-in-progress: false`.
- Before dispatch, check the Production workflow for queued/in-progress runs and defer if any exist. Do not replace a pending Production run.
- The signal workflow uses `run-name: RSS signal <signal_id>`; the coordinator polls its Actions run status. Mark the outbox batch complete only after conclusion `success`. Failure/cancel/timeout keeps the batch pending and retries the same ID after cooldown.
- Receiving Action persists a processed-signal ledger (signal ID + item IDs) alongside the append-only run log. Replaying the same signal or item is a no-op.
- If GitHub dispatch is accepted but the run is not yet visible, do not immediately dispatch a second batch. Search again on the next tick; after a bounded visibility timeout, retry the same ID, relying on receiving-side idempotency.
- On Worker/DO failure, the next scheduled tick replays the durable outbox. On Action failure, the outbox is retained. On a data-push race, the workflow refreshes main and repeats only the deterministic merge/validation step; it must not repeat RSS fetches or widen source scope.
- A manual pause flag disables dispatch without deleting state. Resume drains the outbox oldest-first within the daily cap.

## 7. Cost and load guardrails

Cloudflare Free documented limits at this design review:
- Workers: 100,000 requests/day; 10 ms CPU per Cron Trigger; maximum 5 Cron Triggers per account; Cron wall-time ceiling 15 minutes.
- Workers KV: 100,000 reads/day and 1,000 writes/day, with eventual consistency. KV is deliberately not the lock/outbox store.
- SQLite-backed Durable Objects on Free: 100,000 requests/day, 13,000 GB-s/day, 100,000 rows written/day and 5 GB stored data.

Expected signal traffic for one Worker:
- 15-minute cadence = 96 Cron invocations/day.
- 5-minute cadence = 288 Cron invocations/day.
- One coordinator request per tick plus at most 3 sequential RSS fetches per tick: at most 384 external/DO operations per day at 15m or 1,152 at 5m, excluding GitHub API calls. This is far below the published Workers request/DO request quotas, but account-wide usage and provider limits must be checked before deployment.
- Hard application caps: maximum 12 signal dispatches/day, minimum 30 minutes between dispatches, one outstanding batch, maximum 20 items/feed, maximum 32 items/batch and 48 KiB payload, maximum 3 configured feeds per tick, request timeout 8 seconds/feed, response body cap 256 KiB/feed.
- Stop dispatching at any configured cap; retain the outbox for later recovery. Never upgrade to a paid plan automatically. Any feature that requires payment is out of scope.

## 8. 15-minute launch and 5-minute expansion gates

### Phase A — dry-run validation (no data writes)
- Keep the current hourly Production unchanged.
- Test the Worker with mocked RSS fixtures and fake GitHub API responses; test ETag 304, changed digest, duplicate item, 429 with/without Retry-After, 5xx, timeout, malformed feed, outbox replay, duplicate dispatch, Production-active deferral and Action failure recovery.
- The existing dry-run workflow remains dry-run-only. It must not be treated as proof of RSS polling or ingestion.
- Verify GitHub App permissions are exactly repository-scoped Actions: write; no Contents, Administration, Secrets, or broad PAT permission.
- Confirm Cloudflare account is on Free and no paid service/binding/plan is required. Account-specific quota and secret configuration remain unverified until owner checks them.

### Phase B — 15-minute live signal, still no archive writes
- One 15-minute Cron Trigger; poll only currently approved RSS feeds.
- Dispatch only dry-run metadata when a new digest is found.
- Observe for 7 consecutive days: p95 Worker CPU < 7 ms, no duplicate signal IDs, zero dispatches during Production active windows, 429 cooldown compliance, outbox recovery, and daily dispatch count <= 12.
- Any unknown cost, quota exhaustion, repeated 429, or policy uncertainty pauses the source/Worker.

### Phase C — dedicated incremental ingestion
- Only after Phase B passes: add `rss-signal-ingest.yml` and a deterministic metadata merge module. Keep it separate from full Production.
- Exact-head tests/CI must cover schema/allowlist, payload size, idempotency, replay, append-only failure history, race/retry and protected-data invariants.
- Verify no change to 273 legacy shared-image records, existing thumbnail metadata, `data/photos.json`, `data/photo-candidates.json`, review labels, or pending-review states.
- Begin with a manually observed one-batch canary; then allow 15-minute signals under the caps.

### Phase D — 5-minute option
Only consider `*/5 * * * *` after Phase C is stable for at least 7 days, all metrics pass, provider policy permits the cadence, and account-level free quotas have adequate headroom. The 5-minute schedule increases ticks from 96 to 288/day; it does not guarantee five-minute ingestion because GitHub queueing and Production serialization remain. If it causes more than 12 dispatches/day, repeated 429s, queue starvation, or CPU p95 >= 7 ms, revert to 15 minutes.

## 9. Implementation scope and activation boundary

**Implemented in this cycle (mock-only code):**
- cloudflare/rss-signal-coordinator.mjs: Durable Object coordinator logic with transactional 60-second lease, fixed source/query allowlist, conditional ETag/Last-Modified requests, bounded RSS/Atom metadata parser, SHA-256 item deduplication, bounded outbox, append-only failure records, Retry-After/exponential cooldown, dispatch budgets and completion-aware replay.
- cloudflare/rss-signal-worker.mjs: Worker scheduled-handler adapter and named Durable Object stub forwarding. Its scheduled handler returns disabled unless a later reviewed binding/activation change is made.
- tests/cloudflare-rss-signal-coordinator.test.mjs: 19 mocked tests covering source/query allowlist, 304, changed ETag, duplicate metadata, 429 Retry-After, 5xx, 401 authorization stop, timeout, malformed/redirect/oversized feeds, Production-active deferral, outbox replay, pending-backlog poll pause, in-progress completion polling, lease expiry and disabled Worker/DO entrypoints.

**Not activated / not implemented:**
- No wrangler.toml Durable Object binding, migration, Cron Trigger, deployment, Worker secret, GitHub App permission, or Cloudflare account setting was changed.
- No actual RSS network request, GitHub workflow dispatch, repository data merge, or live 15-minute/5-minute schedule was run.
- No dedicated rss-signal-ingest.yml was added. The injected dispatch/status callbacks are test seams only; no production dispatch implementation exists.
- Feed configuration must be generated from the existing SEARCH_PACKS only. The coordinator validates source IDs, Google/Bing RSS endpoint paths and exact current query terms; a test asserts the allowlist exactly matches scripts/collect-news.mjs.
- Existing hourly Production 17 * * * * and its concurrency group are unchanged.

The mock suite is a code-level contract, not evidence of Cloudflare runtime compatibility, live provider behavior, account quota, or end-to-end dispatch. A separate deployment/activation review remains mandatory.

No Cloudflare account was accessed, no secret was read or changed, no RSS source permission was expanded, and no production dispatch was sent.

### GitHub Actions free-tier confirmation — 2026-12-06

- The repository is public. GitHub's current official billing documentation confirms standard GitHub-hosted runners in public repositories are free and unlimited; GitHub Pages deployment runner usage is also free. This supports the proposed bounded signal workflow without introducing a runner fee.
- Keep the 12-dispatch/day cap as an operational/provider-load guardrail, not as a GitHub runner billing limit. Retain short artifact expiry (the inspected Production Pages artifact expired after approximately 24 hours) and monitor repository storage limits; do not use larger runners or paid services.
- Official reference: https://docs.github.com/en/actions/concepts/billing-and-usage and https://docs.github.com/en/actions/reference/runners/github-hosted-runners.

## 10. Official references

- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Cloudflare Workers KV limits and consistency: https://developers.cloudflare.com/kv/platform/limits/ and https://developers.cloudflare.com/kv/reference/faq/
- Cloudflare Workers pricing / Durable Objects Free allocations: https://developers.cloudflare.com/workers/platform/pricing/
- GitHub Actions public-repository runner billing: https://docs.github.com/en/actions/concepts/billing-and-usage and https://docs.github.com/en/actions/reference/runners/github-hosted-runners
- Existing repository implementation: `cloudflare/dispatch-worker.mjs`, `cloudflare/wrangler.toml`, `.github/workflows/cloudflare-dispatch-dry-run.yml`, `.github/workflows/collect-and-deploy.yml`, `SOURCE_POLICY.md`.


## 11. 2026-12-06 — Free-plan compatibility, minimum permissions and operational readiness

### SQLite-backed Durable Object API correction

The Cloudflare Free plan supports only SQLite-backed Durable Objects. The current coordinator's key-value calls (`get`, `put`, `delete`) are supported on SQLite-backed Durable Objects and are billed as SQLite row operations. The asynchronous `storage.transaction()` API is also supported. However, the legacy transaction callback `txn` object is obsolete on SQLite-backed storage: code must call `state.storage.get/put/delete` directly inside the transaction callback. The mock coordinator has been aligned to this API and a SQLite-style mock test covers lease acquire/release plus source-state writes. This is API-level compatibility evidence, not a deployed Cloudflare runtime test.

### Current official Free ceilings checked

- Workers Free: 100,000 requests/day, 10 ms CPU per HTTP/Cron invocation, 128 MB memory, 50 subrequests/invocation and 5 Cron Triggers/account.
- SQLite-backed Durable Objects Free: 100,000 requests/day, 13,000 GB-s/day, 5 million rows read/day, 100,000 rows written/day and 5 GB total account storage. SQLite-backed DO is the only DO backend available on Workers Free.
- One 15-minute schedule is 96 ticks/day. The intended maximum of three sequential RSS feed requests per tick is 288 feed requests/day, plus one DO coordination request per tick. A hard 12 dispatches/day cap, 30-minute minimum dispatch interval, one outstanding outbox, 20 items/feed, 32 items/batch and 48 KiB payload remain in force.
- Account-wide usage and remaining Cron Trigger capacity are not visible from public docs and remain unverified. Never automatically upgrade or add a paid dependency.

### GitHub App least privilege

- Install the App only on `UForPel/haewon-archive`.
- Grant repository `Actions: write` only. This is required for `workflow_dispatch` and includes the `Actions: read` capability needed to list Production/signal workflow runs. GitHub's mandatory `Metadata: read` is implicit.
- Do not grant App permissions for `Contents`, `Workflows`, `Administration`, `Secrets`, `Pages`, or repository settings. Do not use a PAT.
- Keep the App private key in a Cloudflare Worker secret only after a separately approved activation step. Mint a short-lived installation token restricted to this single repository and Actions permission; never log or persist the token.
- The later ingestion workflow uses its own scoped `GITHUB_TOKEN`: `contents: write` for the deterministic data commit, `pages: write` and `id-token: write` for Pages deployment. All other permissions default to none. The Worker App does not receive data-write permission.

### 15-minute dry-run phase (no archive writes)

1. Add a separately reviewed SQLite Durable Object binding/class and one 15-minute Cron Trigger only when activation is approved; keep the existing dry-run Worker and Production cron unchanged until then.
2. The Worker passes only schedule metadata to one named Durable Object. The DO polls only the current fixed Google/Bing RSS endpoints and the exact existing `SEARCH_PACKS` terms. It uses ETag/Last-Modified, bounded body parsing, item IDs, cooldowns and a single durable outbox.
3. On a new digest, dispatch only the existing `cloudflare-dispatch-dry-run.yml` mode=`dry-run`; that workflow must continue to report `writes=false`, `collection=false`, `deployment=false`. No archive data write is permitted in this phase.
4. Observe 7 consecutive days. Require p95 Worker CPU <7 ms and DO CPU <7 ms, zero duplicate/lost signal IDs, no dispatch while Production is queued/running or around the Production `:17 UTC` slot, 429 Retry-After compliance, successful outbox recovery and no more than 12 dispatches/day. Stop on unknown cost/quota, repeated provider throttling or any policy uncertainty.
5. Account-specific Free plan, account-wide Cron headroom and actual CPU/usage metrics must be verified by the owner before deployment. Public quota documentation alone is not account verification.

### Separate future `rss-signal-ingest.yml` contract

- Trigger: `workflow_dispatch` only; inputs limited to `signal_id` and bounded `metadata_json` (48 KiB max). Reject unknown source IDs, unknown query terms, non-HTTPS item URLs, invalid dates, excess items, duplicate IDs, oversized payloads and any fields outside the schema.
- The Worker checks Production workflow ID `422009245` and the signal workflow for queued/in-progress runs using the App's Actions permission. Defer while Production is queued/running and avoid the hourly `:17 UTC` window. Reuse the same signal ID for every retry.
- The workflow shares concurrency group `haewon-archive-pages` with `collect-and-deploy.yml`, using `cancel-in-progress: false`. GitHub concurrency is serialization, not guaranteed FIFO: only one unacknowledged outbox batch is allowed; if a pending run is replaced, the batch stays pending until the same signal ID is observed and successfully completed.
- It runs deterministic schema validation, idempotency check, metadata merge and `npm test`/archive validation; it must not run the full RSS/video/photo/improvement collector. Initial writes are restricted to approved discovery metadata plus a processed-signal ledger and sanitized run log. Do not write `photos.json`, `photo-candidates.json`, curated videos, thumbnail assignments or review labels; never promote `pending-review` automatically.
- After data commit, build/upload/deploy Pages with the workflow's narrowly scoped `GITHUB_TOKEN`. Acknowledge the DO outbox only after the run concludes `success`; failure/cancel/timeout retains the same batch for replay.
- Before live phase, define bounded failure-event retention/compaction. The current append-only failure key pattern is not bounded and must not be enabled indefinitely on a 5 GB account storage budget.

### Current activation boundary

This update is design and mock-test work only. No Wrangler binding/migration/Cron, Cloudflare deployment/account access, secret, GitHub App installation, real RSS request, GitHub dispatch, new ingestion workflow, archive data write or Production workflow change is authorized or performed. The current hourly Production remains `17 * * * *`.

Official references checked 2026-12-06:
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/durable-objects/platform/pricing/
- https://developers.cloudflare.com/durable-objects/platform/limits/
- https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/
- https://docs.github.com/en/rest/actions/workflows
- https://docs.github.com/en/rest/actions/workflow-runs
- https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps
- https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax


## 2026-12-06 — PR #208 merge closure

- PR #208 merged by squash as `8af684097b5269bdddc515f66d5600e13ac0dc13`; exact PR head `cc01bf6102e2f7381283983b760e74e1d16888de` passed CI #47624016056 (Unit tests and archive validation).
- Current main is `8af684097b5269bdddc515f66d5600e13ac0dc13`. The merge changed only the documented code/test and operating/design documents; no data, Wrangler, Production workflow, binding, migration, Cron or deployment workflow changed.
- Latest Production remains #707 / #47605873436; Actions job, tests, validation, data commit and Pages deploy succeeded. Run-log status is `partial` because two Bing responses were redirected HTML. Pages artifact #15969531441 (1,512,506 bytes) remains present and unexpired.
- Protected PRs #182/#180/#94/#93/#92 and all photo/video review states remain untouched; no data files changed.
- RSS Worker/DO remains mock-only. No account, secret, App, deployment, live poll, dispatch, ingestion workflow or archive write occurred. Before activation, bound failure-event retention/compaction and verify actual Free quota/Cron headroom; then require separate approval and a 7-day no-write dry-run.


## 2026-12-06 — Bounded failure audit and 15-minute Free-plan budget

### Failure-event retention and integrity

- New failures are recorded in one versioned summary key, `failure-audit:v1`; the summary retains at most 128 detailed recent events (ring retention).
- Every event receives a monotonic sequence, timestamp, source/status/code/retry time, previous digest and SHA-256 digest. The digest commits to the previous digest plus a canonical tuple of event fields. The summary stores the cumulative event count and final digest, plus the predecessor digest immediately before the retained window.
- Verification recomputes the retained chain, checks sequence continuity, verifies every event digest and confirms the final digest matches the summary. Appending fails closed if the stored summary fails verification.
- Once the ring is full, only the oldest detail is evicted from the bounded summary; its digest becomes the next retained window's predecessor. The cumulative digest and total event count continue to commit to the entire new v1 event history.
- Existing legacy `failure:<source>:<timestamp>:<count>` keys are not rewritten or deleted. New code stops creating unbounded legacy keys. Any future legacy-key compaction requires a separate migration that first inventories and hashes every legacy record and preserves a signed/externally anchored manifest; it is not performed by this change.
- The summary is capped at 128 details and tested below 64 KiB. This bounds new detailed failure telemetry per Durable Object; it does not claim to retroactively compact any pre-existing legacy keys.

### Current official Free limits and corrected per-object ceiling

Official Cloudflare pages checked 2026-12-06:
- Workers Free: 100,000 requests/day, 10 ms CPU per HTTP/Cron invocation, 128 MB memory, 50 subrequests/request and 5 Cron Triggers/account.
- Durable Objects Free: SQLite backend only; 100,000 DO requests/day and 13,000 GB-s/day.
- SQLite storage: 5 million rows read/day, 100,000 rows written/day and 5 GB total account storage. Each `get/put/delete` KV call is billed as a SQLite row read/write; deletes count as writes.
- Important correction: although the DO limits table lists a 10 GB per-object limit in its generic row, the same current page's Free-plan storage-exhaustion FAQ explicitly states 1 GB per Durable Object on Free (10 GB Paid). Use the stricter 1 GB/object ceiling for planning, plus 5 GB/account. Account-specific usage and remaining Cron slots are still unverified.
- Free-plan excess operations fail rather than silently upgrade; daily quotas reset at 00:00 UTC.

### 15-minute operating estimate (not account telemetry)

- 15-minute cadence = 96 Worker Cron invocations/day.
- One DO request per tick = 96 DO requests/day.
- At most 3 sequential RSS fetches/tick = 288 RSS subrequests/day. If GitHub preflight/status needs at most two more calls, keep the DO invocation under 5 outbound subrequests, far below 50.
- Each RSS fetch timeout is 8 seconds. Conservative worst-case DO active wall time is 3 × 8 seconds/tick × 96 = 2,304 seconds/day. At the documented 128 MB allocation this is approximately 288 GB-s/day, about 2.22% of the 13,000 GB-s/day Free DO allowance. Actual billable duration depends on active/hibernation behavior and must be measured; this estimate is a ceiling model, not a guarantee.
- Conservative mock storage-operation guard: at most 40 row reads and 20 row writes per tick, or 3,840 reads/day and 1,920 writes/day at 96 ticks. These are respectively 0.0768% of 5 million reads and 1.92% of 100,000 writes. The regression test exercises a three-feed tick against these ceilings. The implementation's actual per-tick counts must be measured in a real no-write dry-run before activation.
- Worker CPU remains constrained to 10 ms per Cron invocation; keep parsing bounded to 256 KiB per response and no more than 20 items/feed. DO active duration and Worker CPU are separate measurements.
- No Cloudflare account usage, existing Cron occupancy, actual CPU, actual GB-s, storage footprint or billing dashboard was accessed. Do not infer account headroom from public limits.

### Activation gate

- Run exact-head CI and preserve the runtime-disabled boundary. No Worker binding, namespace migration, Cron, deployment, account access, secret, GitHub App, live RSS request, dispatch or archive data write is part of this change.
- After a separate activation approval, measure 7 consecutive days of 15-minute dry-run, with archive writes disabled. Require Worker CPU p95 <7 ms and below the hard 10 ms limit; DO duration <=7 GB-s/day target (well below Free quota), <=40 reads and <=20 writes/tick, zero lost/duplicate signal IDs, no Production overlap, correct 429 Retry-After, successful outbox recovery, <=12 dispatches/day and stable bounded storage.
- Stop if account-level Free quota/Cron headroom is unknown, any metered limit is approached, or the dry-run produces an archive write.


## 2026-12-06 — PR #210 bounded failure audit merge closure

- PR #210 merged by squash as `0439bdaf77a9338f89fe1587805b2970d5309c6c`; exact final PR HEAD `a1e354a5a6964a5f90c6b8156bcf271b8ff3f214`.
- Exact-head CI #47624715485 succeeded: Unit tests and committed archive-data validation both passed. The first attempt #47624672307 exposed four legacy assertions expecting individual failure keys; those tests were corrected to assert the v1 summary, then final exact-head CI passed.
- Current main was re-fetched at `0439bdaf77a9338f89fe1587805b2970d5309c6c`. The merge changed only the coordinator, its tests and operating/design documentation. No data files, Production workflow, Wrangler config, binding, migration, Cron or deployment workflow changed.
- Latest Production remains #707 / run `47605873436`, event=schedule, success. Latest Pages artifact remains #15969531441, 1,512,506 bytes, not expired. No Production rerun or Pages deployment was triggered by this PR.
- Protected PRs #182/#180/#94/#93/#92 remain open and untouched. No photo/video review state, 273 legacy shared-image record, thumbnail metadata or archive data file changed.
- `failure-audit:v1` retains at most 128 recent detail events and cumulative SHA-256 chain metadata. Existing legacy `failure:` keys remain unchanged. Digest verification detects inconsistent retained records, chain gaps and summary mismatch; it is not an external trust anchor and cannot detect restoration of an entire previously valid storage snapshot. A future adversarial rollback requirement needs an independently stored/anchored checkpoint.
- Free-plan estimate remains a model, not account telemetry: 96 ticks/day; 96 DO requests/day; up to 288 RSS fetches/day; 2,304 active seconds/day at 3 × 8-second sequential timeouts; approximately 288 GB-s/day at 128 MB; conservative 3,840 reads/day and 1,920 writes/day. Account-level quotas, Cron headroom and actual metrics remain unverified.
- Runtime boundary unchanged: no Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, live RSS polling, dispatch, archive data write or review-state mutation was performed. The Worker/DO remains disabled.


### Integrity model limitation
The SHA-256 chain provides tamper-evident consistency checks over the retained window and cumulative sequence, but the digest is stored in the same Durable Object summary. It is not a cryptographic external anchor: an actor able to replace the entire storage snapshot with an older internally valid snapshot could roll back the summary undetected. If adversarial rollback detection becomes a requirement, add an independently protected checkpoint/anchor in a separate approved system; do not imply the current local digest prevents full-snapshot rollback.
