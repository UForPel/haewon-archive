## Current implementation checkpoint — 2026-12-06

- Mock-only Worker adapter and Durable Object coordinator logic are implemented in cloudflare/rss-signal-worker.mjs and cloudflare/rss-signal-coordinator.mjs; 19 focused tests cover RSS conditional fetch, exact existing query allowlist, dedupe, cooldowns, permanent-auth stop, leases, Production deferral and outbox recovery.
- This is not a live external scheduler: no Wrangler binding/migration/Cron, Cloudflare deploy, secrets, real RSS polling, GitHub dispatch or incremental-ingestion workflow is enabled. Worker/DO entrypoints are closed by default.
- Keep hourly Production 17 * * * * unchanged. Do not wire the signal gate into full Production. Exact-head PR CI is required before merge; 7-day 15-minute dry-run remains a later separately reviewed phase.

---



## Current decision update — 2026-12-06: free external RSS signal gate (design only)

- The user has now requested a free Cloudflare Workers-based external RSS signal gate design. This supersedes the earlier blanket statement that external schedulers are out of scope, **for design and staged dry-run planning only**.
- Keep GitHub Actions Production `17 * * * *` as the authoritative hourly full collection. Do not dispatch the full Production workflow for every 15-minute/5-minute heartbeat.
- Initial target is a 15-minute signal check; 5-minute cadence is a later option only after seven days of measured stability and free-quota headroom. A dedicated bounded RSS metadata ingestion workflow is a later phase, not part of this documentation cycle.
- Gemini API is explicitly excluded. No Gemini key, model, paid API, or AI-generated query workflow is required or permitted in this design.
- Only existing policy-approved RSS metadata may be polled. No new sources, wrapper decoding, crawling, rate-limit bypass, image/video mirroring, or pending-review promotion.
- Use a single SQLite-backed Durable Object for transactional lease/outbox state; do not rely on eventually consistent Workers KV as the execution lock. GitHub Actions concurrency remains the repository-write lock shared with Production.
- Current implementation remains dry-run-only: `cloudflare/dispatch-worker.mjs` dispatches `.github/workflows/cloudflare-dispatch-dry-run.yml`; `cloudflare/wrangler.toml` remains on its existing twice-daily cron. No live RSS polling or production dispatch is enabled by this decision.
- See `EXTERNAL_SIGNAL_GATE_DESIGN.md` for the full design, caps, recovery logic and staged acceptance criteria.

# Automation Plan — GitHub Actions Hourly, Gemini Optional

Status: GEMINI-FREE CORE. Production collection, validation, run logging and Pages deployment must operate without Gemini or an API secret. Gemini prompt/client are optional future tools and are not invoked by the core workflow.

## Agreed target
- GitHub Actions is the only Production scheduler; external schedulers and five-minute dispatch are out of scope.
- Target cadence: once per hour at minute 17 KST-independent UTC schedule (`17 * * * *`), subject to GitHub Actions queue delays, concurrency, provider limits and run duration. No external scheduler is in scope.
- Gemini is optional future tooling and is not required for the Production pipeline.
- Gemini reads repository guidance, assists permitted discovery/analysis/metadata organization and proposes improvements to designated search/classification guidance.
- Gemini does not improve or rewrite application code and does not directly write repository files.
- GitHub stores archive data, policy files, sanitized logs and version history.
- ChatGPT maintains architecture, prompts, review and continuity documentation.

## Proposed execution flow
1. External scheduler triggers a narrowly scoped endpoint.
2. A small trigger gateway (for example, Cloudflare Worker) validates a shared secret and dispatches the intended GitHub workflow. This is proposed, not selected or deployed.
3. GitHub Actions checks overlap, idempotency, cooldown and run budget.
4. A controlled job reads the protected collection rules, source registry, schemas and mutable search/classification guidance.
5. A controlled job invokes the selected Gemini API model using a key stored in Actions Secrets.
6. Gemini returns structured candidate records and optional policy proposals. It cannot write files or execute commands.
7. Deterministic validators enforce schemas, URL/domain allowlists, identifiers, timestamps, sizes, record counts, duplicate checks and allowed paths.
8. Valid archive records may be written only to explicitly approved data paths.
9. Policy proposals are tested against a fixed evaluation sample. The trusted workflow may promote at most one small change to `SEARCH_STRATEGY.md` or designated heuristic sections of `CLASSIFICATION_RULES.md`.
10. Protected files, code, workflows, schemas and validators remain unwritable by Gemini.
11. Sanitized run and policy-change summaries are recorded. Tests/validation must pass before data publication or deployment.

## Technical realities
- A five-minute trigger does not guarantee a five-minute completed run. Scheduler delivery, gateway, GitHub dispatch queue, concurrency, model latency and rate limits all matter.
- External dispatch may improve trigger control but still uses Actions execution capacity.
- Scheduler must not hold a broad personal access token. Prefer a narrow gateway and least-privilege GitHub App or fine-grained credential. Verify exact design before implementation.
- Public repository exposes code, workflows, policies and committed logs. Secrets are not public when correctly stored, but untrusted workflow modifications can exfiltrate them. Restrict write access and protect workflow files.
- Gemini capabilities, model name, grounding/search, quotas, pricing and data-use terms must be checked against current Google documentation. Do not assume unlimited free use or exhaustive search.
- Respect robots.txt, terms, rate limits and access controls. No scraping bypasses.

## Governance and write boundaries
- Protected: `SECURITY_POLICY.md`, `COLLECTION_RULES.md`, `SOURCE_POLICY.md`, schemas, validators, source registry permissions, workflows, source code, tests, package manifests, deployment settings, secrets and repository permissions.
- Mutable by controlled workflow only: search vocabulary, query combinations, priority ordering and non-security classification heuristics in explicitly designated sections.
- Gemini returns proposals only; it has no GitHub write token and no direct commit capability.
- Workflow enforces a path allowlist, maximum diff/size, one policy change per run, evidence requirement, fixed-sample evaluation and rollback record.
- No policy change may expand source permissions or weaken security/copyright/privacy boundaries.
- Logs must be sanitized and must not contain full prompts/responses, tokens, cookies, private data or unnecessary raw page content.

## Phases
### Phase 0 — Governance baseline
- [x] Record project intent and current known state.
- [x] Define ChatGPT/Gemini responsibilities and boundaries.
- [x] Add protected security and collection policies.
- [x] Add initial search and classification rules.
- [x] Add policy changelog and target schemas for archive records and sanitized run logs.
- [x] Enforce the archive-record schema in the existing validator and add tests.\n- [ ] Enforce the run-log schema when run logging is implemented.

### Phase 1 — Provider and trigger validation
- [x] Select GitHub Actions hourly cron at UTC minute 17; external scheduler removed from scope.
- [x] Verify `gemini-3.8-flash` free input/output availability and structured JSON support in current official Google documentation. Google Search grounding is not enabled in this free-tier configuration.
- [x] Add optional secret-gated Gemini review step; no-key and failure paths do not block deterministic collection.

### Phase 2 — Gemini collection pipeline
- [x] Add a bounded Gemini API client with structured JSON output and deterministic validation; live API execution awaits `GEMINI_API_KEY`.
- [ ] Evaluate Gemini query suggestions against fixed historical samples and the existing Google/Bing RSS collectors; only then consider a narrowly scoped approved query-pack change.
- [ ] Add idempotent merge, deduplication and sanitized run logging.
- [ ] Test fixtures and limited manual run.

### Phase 3 — Policy learning
- [ ] Add constrained policy proposal/update.
- [ ] Enforce allowed paths, diff limits, evaluation sample and one change per run.
- [ ] Replay historical samples before activation.

### Phase 4 — Hourly GitHub Actions rollout
- [x] Set the Production workflow to one hourly cron trigger.
- [ ] Run several hourly observations at the new cadence; tune only from measured delay, runtime, quota and quality data.
- [ ] Monitor delays, failures, API usage, false positives and quality.

### Phase 5 — Operations
- [ ] Document recovery, rollback, secret rotation, pause switch and manual dispatch.
- [ ] Maintain per-run machine logs and per-session ChatGPT handoffs.

## Current blockers
- `GEMINI_API_KEY` is not confirmed in Actions Secrets; workflow safely skips Gemini when absent.
- External scheduler intentionally removed from scope; hourly GitHub Actions is the agreed target.
- Cloudflare trigger gateway is not required for this plan.
- Gemini analysis client is implemented as a gated report writer. It reviews at most 40 public discovery candidates and aggregate run metrics, suggests up to eight evidence-backed search queries, and can propose at most one policy adjustment; no suggestion is automatically applied.
- No automated fan-video or photo collector has been implemented.
- The archive-record and run-log schemas are enforced. The Gemini review report has its own deterministic validation in `scripts/gemini-review.mjs` and regression tests.


## 2026-11-29 — Hourly GitHub Actions and Gemini review implementation
- The agreed cadence is hourly at UTC minute 17 (`17 * * * *`); external five-minute dispatch is out of scope.
- Production workflow runs the Gemini client in an isolated step with the key exposed only to that step. Without the secret, the client exits safely as `skipped-no-api-key`; API errors do not block deterministic collection or Pages deployment.
- `scripts/gemini-review.mjs` sends at most 40 bounded public discovery candidates to the configured Gemini model, requests structured JSON, validates candidate IDs and allowed labels, and writes only `data/gemini-review.json`. It does not alter canonical discovery records, policies, code, workflows or site files. The report includes model usage token counts when supplied by the API.
- Default model is `gemini-3.8-flash`; model can be changed via `GEMINI_MODEL`. Search grounding is not enabled. Existing Google/Bing RSS collectors remain the actual discovery inputs. Free-tier prompt/response data may be used by Google to improve products, so only public, non-sensitive archive metadata is sent.
- Live API execution remains unverified until a maintainer configures `GEMINI_API_KEY` as a repository Actions secret and observes a successful hourly run. No secret was requested or added in this change.


## 2026-11-29 — Gemini-free Production baseline

- The Production workflow has no `GEMINI_API_KEY` reference and does not call `npm run gemini-review`.
- The hourly cron remains `17 * * * *` UTC. No external five-minute scheduler or Cloudflare dispatch is part of the active plan.
- The pipeline remains deterministic: approved RSS/video discovery inputs, deduplication, metadata classification hints, validation, archive data commit and Pages deployment.
- Success run logs are finalized after Pages deployment. Failure logs capture sanitized workflow failure status and queue/runtime metadata; they are persisted with bounded retries from a clean worktree and uploaded as artifacts.
- Gemini scripts and prompt remain optional future tools only. They are not part of core Production availability, cost or reliability.
- Multiple genuine hourly schedule observations are still required before claiming schedule reliability. Push and manual runs do not count as schedule samples.


## 2026-12-06 — SQLite DO Free compatibility and staged ingestion design

- Cloudflare Workers Free is compatible with the planned SQLite-backed Durable Object design. Current public limits: Worker 100,000 requests/day, 10 ms CPU per HTTP/Cron invocation, 128 MB memory, 50 subrequests/request, 5 Cron Triggers/account; SQLite DO 100,000 requests/day, 13,000 GB-s/day, 5m rows read/day, 100k rows written/day, 5 GB total storage. Actual account usage/Cron headroom still requires owner verification.
- The SQLite-backed DO async KV methods and `storage.transaction()` are supported; its legacy transaction callback object is obsolete. Coordinator code now uses `this.state.storage` methods directly inside transaction callbacks and includes a SQLite-style mock test.
- GitHub App minimum: repository-only installation, `Actions: write` (covers Actions read and is required for workflow dispatch), implicit Metadata read; no Contents/Administration/Secrets/Pages/Workflows permissions and no PAT. The future ingest workflow's GITHUB_TOKEN separately gets only Contents write, Pages write and id-token write.
- 15-minute dry-run gate: 96 ticks/day; at most 3 approved RSS fetches/tick, 12 dispatches/day, 30-minute dispatch spacing, one outbox, 20 items/feed, 32 items/batch, 48 KiB payload; 7 consecutive days with Worker and DO p95 CPU <7 ms, no lost/duplicate IDs, no Production overlap, 429 compliance and successful replay. No archive writes.
- Future `rss-signal-ingest.yml` is workflow_dispatch-only, shares `haewon-archive-pages` concurrency, accepts bounded metadata only, revalidates allowlist/schema, uses deterministic idempotency and a narrow GITHUB_TOKEN, writes discovery metadata/ledger/run log only, then deploys Pages. It never calls full Production or mutates photo/video review states.
- New blocker: failure telemetry is currently unbounded; retention/compaction with verifiable digest is required before live activation.
- No Wrangler binding/migration/Cron, deployment, account/secret/App change, live poll, dispatch, new workflow or data write occurred. Runtime remains disabled.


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


## 2026-12-06 — Independent digest checkpoint design and Mock contract

- PR #210 `failure-audit:v1` remains unchanged: 128 retained details, cumulative SHA-256 chain, predecessor digest, fail-closed append and legacy-key preservation.
- Full-snapshot rollback gap: restoring an older valid DO snapshot restores its internally consistent digest summary, so local verification alone passes.
- Compared same-account DO mirror, same-repository Git commit, independently controlled public Git repository, public transparency log (Sigstore Rekor) and timestamping (OpenTimestamps). A second DO key is not independent; same-owner Git ref is an operator witness only; separately controlled append-only Git repository is a low-complexity candidate; transparency log is the stronger future anchor; timestamping alone does not establish latest-head completeness.
- Added a versioned checkpoint envelope (stream ID, sequence, audit digest, previous checkpoint digest, UTC time, canonical SHA-256), an atomic compare-and-append adapter contract and explicit rollback/lag/divergence outcomes.
- Added Mock tests for older-valid-snapshot rollback detection, checkpoint lag distinction, idempotent replay, monotonic append, regression, equivocation, chain gap and fail-closed corruption. Mock is not production proof or an external anchor.
- No external service or Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, live polling, dispatch, archive data or review state changed. Actual Free quota and usage remain unverified.


## 2026-12-06 — PR #212 merge closure and post-merge verification

- PR #212 merged by squash as `7851685ff0fa5842b38e3b75a43ba9f257c2e3d2`; exact final PR HEAD `35f7c4a78d7edb133587ab628cf7c203f5e8332d`.
- Exact-head CI #47625418211 succeeded on that exact SHA: 381/381 tests passed and committed archive-data validation passed. Two earlier PR attempts failed before the corrected exact-head run: #47625312622 was a test-file parse error (await inside a non-async callback); #47625357918 exposed the fixture's newline-vs-literal-backslash-n mismatch with PR #210's canonical audit encoding. Both causes were corrected; final CI is green.
- Post-merge main re-fetched at `7851685ff0fa5842b38e3b75a43ba9f257c2e3d2`. The merge contains only the checkpoint module, Mock tests and design/operating documentation; no archive data, Production workflow, Wrangler config, binding, migration, Cron or deployment workflow changed.
- Full Actions inventory: 1,124 runs across 12 pages; event totals pull_request=371, push=695, schedule=49, workflow_dispatch=9. This is an inventory, not a claim that every run succeeded.
- Latest Production remains #707 / run `47605873436`, event=schedule, success. Its collection/test/validation/data-commit/Pages deploy/finalize steps passed; 348/348 tests passed. Data commit `a502a1b`; run-log status `partial` (0 newly discovered/accepted items), deployment success. Pages artifact #15969531441 is 1,512,506 bytes and unexpired. PR #212 did not trigger Production or Pages deployment.
- Open protected PRs #182/#180/#94/#93/#92 remain open and untouched. No data files, 273 legacy shared-image records, thumbnail metadata, photo/video review statuses or candidate review state changed.
- Checkpoint adapter remains Mock-only. No external log, Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, live polling, dispatch or archive write was performed. Actual Free quota, account usage and Cron headroom remain unverified.
