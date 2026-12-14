# Decision Register

Updated: 2026-11-19

## Confirmed
1. Repository remains public: https://github.com/UForPel/haewon-archive
2. Product remains a free/near-free, mobile-first Haewon archive on GitHub Pages.
3. User wants fan videos as well as official videos; official RSS alone is insufficient.
4. User prefers permitted public-web crawling/discovery over making official APIs the primary discovery method, due to API limits/friction.
5. Gemini API is selected for collection analysis and organization; user will add the key directly to GitHub Actions Secrets.
6. External scheduler is preferred over relying only on GitHub Actions cron because scheduled Actions have been delayed in the user's experience.
7. Target external trigger cadence is every five minutes; completion exactly every five minutes is not guaranteed.
8. Gemini reads GitHub-hosted behavior rules and improves those rules/collection strategies from evidence and logs.
9. Gemini is not responsible for improving or rewriting application code.
10. ChatGPT is architecture, prompt, review and continuity coordinator.
11. Hybrid policy permissions are preferred: ordinary search/classification guidance may be updated within constraints; security/privacy/access/legal rules remain protected and require human review.
12. Project conversations should be documented in GitHub so new chats can resume without relying on chat history.

## Not yet decided / verify
- Exact external scheduler account/configuration (cron-job.org is a candidate, not connected).
- Whether Cloudflare Worker or another gateway safely authenticates and dispatches Actions.
- Exact Gemini model, API features, grounding/search availability, current quotas, costs and data terms.
- Exact permitted crawling sources and per-source access rules.
- Data schema extensions for fan videos and photo metadata.
- Whether policy changes are committed to a dedicated branch or submitted as PRs.
- Retention and rotation for machine run logs.

## Decision rules
Never silently convert a proposal into a confirmed decision. Add dated entries when the user explicitly confirms or changes a decision. If a newer decision conflicts with an older one, mark the older one superseded rather than deleting history.


## 2026-11-27 — YouTube automated access boundary
13. YouTube Atom polling at /feeds/videos.xml is disabled for all channels because the current robots.txt disallows the path for general user agents and Terms restrict automated access. Preserve historical records; do not infer permission from official channel ownership.
14. YouTube Data API remains disabled until a compliant 30-day refresh/deletion lifecycle is implemented and reviewed. Production must not pass the API secret while disabled.

 
## 2026-11-27 — Schedule observability checkpoint
15. PR #75's scheduleExpression field is now implemented and merged. The configured cron remains unchanged: 17 11 * * * and 17 23 * * * UTC.
16. Production #623 is a push-triggered run and is not evidence that the 20:17 KST schedule executed.
17. Keep the #614/#622 schedule timestamp anomalies unresolved until new event.schedule telemetry and timestamps provide evidence. GitHub's documented high-load delay behavior is not a proven cause for earlier-than-configured starts.

 
## 2026-11-27 — Operational observation after the 20:17 KST slot
18. At 21:22 KST, no Production run after #623 was present in the inspected live Actions list. This is an observation only, not a confirmed scheduler failure or root-cause diagnosis.
19. Keep cron at `17 11 * * *` and `17 23 * * *` UTC until evidence supports a change. #614/#622 cannot be mapped retrospectively because their run logs lack scheduleExpression.
20. Public Pages deploy success and independent public URL access are separate verification states; do not mark the latter successful when the verifier cannot open the URL.

 
## 2026-11-27 — 22:03 KST schedule and thumbnail review
21. Fresh Actions listing at 22:03 KST still shows no Production after #623; the 20:17 KST slot remains unobserved, not a proven GitHub scheduler drop.
22. Next expected slot is 2026-11-28 08:17 KST with expression `17 23 * * *` UTC. Verify actual event and run-log telemetry before attributing it.
23. Do not broaden thumbnail extraction merely because RSS image candidates are zero: the current collector already parses Media RSS, image enclosure, description/content:encoded markup, and publisher OG/Twitter/image_src/itemprop/JSON-LD. The latest feed sample had zero image-bearing RSS signals.
24. Preserve the requirement that selected images are article-relevant and publicly accessible; a metadata URL is a candidate, not proof of relevance. No automated replacement of legacy shared thumbnails.


## 2026-11-27 22:10 KST — Operational observation (not a policy change)
- 20:17 KST slot remains unobserved in the latest Actions list; root cause unknown. Next slot remains 2026-11-28 08:17 KST with UTC expression `17 23 * * *`; no cron modification.
- Full-data retry audit: 27 missing-thumbnail records have explicit publisher URLs; 0 currently retry-eligible (17 missing, 10 failed; all within 7-day delay). Earliest next eligibility is 2026-12-01T06:57:55Z.
- Preserve source restrictions, human relevance review, 273 legacy image assignments and PR #54/#56 transaction semantics.


## 2026-11-27 22:19 KST — Fresh live verification
- Live GitHub main rechecked: `7ac89feae4ac0b18bb3d99319fadd7e52ddab7de`; no open PRs. All seven canonical documents were re-read from this main before this checkpoint. Latest Actions list still contains no Production #624 or later run. The 20:17 KST / 11:17 UTC slot remains unobserved, cause unknown; do not call it a dropped or failed run.
- Current time 2026-11-27 22:19 KST. Next configured slot remains 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, cron `17 23 * * *`; it is still future. Require Actions `event=schedule`, run-log `trigger=github_schedule`, and exact `scheduleExpression=17 23 * * *`; compare Actions `created_at`/`run_started_at` with run-log `startedAt`. No cron change; do not infer historical #614/#622 expression.
- Latest Production remains #623 run `45949528329`, `event=push`, created/run_started `2026-11-27T06:04:22Z`. Run log `data/run-logs/45949528329.json`: trigger `github_push`, startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`, success; Google News 99, Bing News 31, YouTube skipped; queryFailures empty; validation passed. Job `140341900635` success, tests 226/226, fail 0, archive validation success, Pages configure/upload/deploy all success. Data commit `c5382d9816e114c565357f0f22eb47e1b7771b0b`; artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Public Pages URL was retried through the web verifier and remains inaccessible to that verifier; this is not evidence that the site is down. Direct public access remains unverified.
- Fresh full-blob audit of `data/discovery.json` (936 records; Git blob 1,482,894 bytes): 111 explicit HTTPS publisherArticleUrl records; 577 missing thumbnails; 27 records have both missing thumbnail and explicit publisher URL. States: 17 `missing` (10 statusCode 200, 7 no statusCode), 8 `failed/403/forbidden`, 1 `failed/405/method-not-allowed`, 1 `failed/405/network-error`. Applying exact `shouldRetryThumbnailFetch` logic at 2026-11-27 22:19:12 KST yields 0 eligible. Earliest next eligibility is `2026-12-01T06:57:55.671Z` (one record); current six-hour offset is 83138; selected targets 0 of max 12. No network requests were made for this audit.
- Code lines 211–227 in `scripts/collect-news.mjs` confirm 30-day assigned/found/duplicate-rejected/wrapper-only; 7-day missing and 405/forbidden/rate-limited/not-found classes; 1-day general failed; six-hour offset rotation; max 12. No eligible page or concrete extractor miss exists, so no HTML fetch, fixture, extractor code change, blind retry, or speculative change was made.
- Baseline unchanged: 936 candidates (749 articles, 187 videos), 111 publisherArticleUrl, 84 verified Haewon articles, 62 article-image previews, 0 independent photos, 359 thumbnail assignments, 577 missing, 273 legacy shared assignments; RSS image signals/candidates 0, 86 meta-only comparisons, thumbnail review 493 eligible / 0 reviewed, precision null. Preserve all 273 legacy records and PR #54/#56 transactional save/move/restore.
- `data/query-failure-history.json` still has exactly the real #617 HTTP 429; no synthetic events. YouTube Atom disabled, videos.json 20, Data API disabled, workflow has no `YOUTUBE_API_KEY` injection. `collection-status.json` lacks `networkRequests`; `itemsFetched=0` is visible but do not claim measured networkRequests=0. All source restrictions unchanged.
- Android Chrome real-device QA remains unverified pending user check. Public Pages URL verification and Android rendering remain separate from successful deploy steps.


## 2026-11-27 22:19 KST — Operational checkpoint
- Latest main `7ac89feae4ac0b18bb3d99319fadd7e52ddab7de`; no open PRs. Latest Production #623 is push-triggered. 20:17 KST slot remains unobserved with unknown cause; next 08:17 KST slot remains future. No cron changes.
- Fresh full-blob audit: 27 missing-thumbnail records with explicit HTTPS publisher URLs; 0 retry-eligible at 22:19 KST. Earliest eligibility 2026-12-01T06:57:55.671Z. Do not issue blind retries.
- #623 artifact digest and Pages deploy steps reconfirmed; public URL verifier remains unable to access the page, so public accessibility is unverified. Android QA remains unverified.

## 2026-11-27 22:31 KST — Live verification checkpoint
- Live main at start of this cycle: `d0b256db3fa4208112900387a2021683f6abbf71`; latest re-fetch confirmed it remained current. No open PRs.
- Current time is 2026-11-27 22:31 KST. The 20:17 KST / 11:17 UTC Production slot remains unobserved / cause unknown. The next slot is 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, cron expression `17 23 * * *`; it is still in the future. Do not label it success/failure before it runs. Afterward require Actions event=schedule, run-log trigger=github_schedule, exact scheduleExpression, and compare created_at/run_started_at with startedAt. Do not infer #614/#622 expressions or change cron.
- Latest Production remains #623, run `45949528329`, event=push. Actions created_at/run_started_at `2026-11-27T06:04:22Z`; run-log trigger `github_push`, startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`. Job `140341900635` succeeded; 226/226 tests, 0 failures; run-log validation passed. Google News 99, Bing News 31, YouTube skipped, queryFailures empty. Pages configure/upload/deploy steps succeeded.
- Data commit remains `c5382d9816e114c565357f0f22eb47e1b7771b0b`. Pages artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Independent public Pages URL access remains unverified; successful deploy steps are not live-site proof.
- Current main's full Git blob for `data/discovery.json` was parsed: 936 records, 577 missing thumbnails, 111 explicit HTTPS publisherArticleUrl, 27 records with both missing thumbnail and explicit publisher URL. Nested `thumbnailMetaFetch` classes: missing 17 (10 status 200, 7 no status); failed 10 (403/forbidden 8, 405/method-not-allowed 1, 405/network-error 1). Exact 1/7/30-day retry policy yields 0 eligible at 22:31 KST; earliest next eligibility remains `2026-12-01T06:57:55.671Z`. No requests or blind retries were made. The six-hour offset/max-12 policy is unchanged; selected count is 0.
- Quality metrics still show 936 candidates (749 articles, 187 videos), 84 verified Haewon articles, 62 verified Haewon article-image previews, 359 thumbnail assignments, 577 missing, 273 legacy shared assignments; RSS image candidates 0, 86 meta-only comparisons, review 493 eligible / 0 reviewed / precision null. Independent photos remain 0.
- `data/query-failure-history.json` still contains only the real #617 HTTP 429; no synthetic events. YouTube Atom disabled, `videos.json` 20, Data API disabled, no workflow YOUTUBE_API_KEY injection. `collection-status.json` has no `networkRequests` field; do not claim measured networkRequests=0. Preserve all source restrictions, 273 legacy assignments, and PR #54/#56 transactional save/move/restore.
- Android Chrome real-device QA remains unverified until the user checks directly. No code or collection-data change was justified in this cycle.

## 2026-11-27 decision
- No collector/parser change: zero retry-eligible publisher pages and no proven extractor miss. Do not run speculative HTML requests. Continue to preserve current retry policy and source constraints.

## 2026-11-28 decision — delayed schedule and thumbnail gate
- #624 is an observed successful schedule event matching the prior 20:17 KST slot expression 17 11 * * *; Actions started 2026-11-27T19:59:27Z and run-log startedAt 19:59:31Z, about 8h42m late. Record lateness and unknown cause; do not attribute a root cause or classify it as a dropped run.
- The next 08:17 KST slot is distinct (17 23 * * *) and was still future at 2026-11-28 06:47 KST. No cron change.
- The 962-record full-blob audit finds zero retry-eligible publisher pages at 06:47 KST; earliest next eligibility 2026-12-01T06:57:55.671Z. Keep 1/7/30-day backoff, six-hour offset rotation and max 12. No blind retry, no new extractor fixture/code without an eligible real page proving a miss.
- #624 produced one new OG image assignment from an explicitly identified fnnews article; tvdaily page returned no image candidate. This does not establish general extractor failure or justify changing parser behavior.
- Continue preserving 273 unverified legacy shared assignments, query-failure #617 as the only actual 429, all source restrictions, and PR #54/#56 transactional flow.

## 2026-11-28 06:47 KST — Documentation PR completion
- The seven-document update was submitted as PR #84 and CI run #114 (46072826084) completed successfully. Its Unit tests and Validate committed archive data steps both passed.
- PR #84 was merged after those checks, using squash merge. Merge commit / verified main immediately after merge: f2ca4cc33ecde38501a35c7332e6f0584f25a6ce. Post-merge open-PR search returned none.
- This finalization note corrects the interim status in this cycle's checkpoint: PR #84 is merged, not awaiting CI. It was documentation-only; no collector or dataset code was changed.
- Production #624 remains a separate successful schedule run for the prior 20:17 KST slot, delayed by 8h42m27s; cause unknown. The distinct 08:17 KST slot (17 23 * * *) was still in the future at 06:47 KST.

## 2026-11-28 06:47 KST — Final audit correction
- Arithmetic correction: cron minute 11:17:00Z to Actions created_at/run_started_at 19:59:27Z is 8 hours 42 minutes 27 seconds (not 8h42m10s). Run-log startedAt 19:59:31Z is 8h42m31s after the scheduled clock. The slot classification remains unchanged: delayed observed schedule event; delay cause unknown.
- PR #85 CI run #115 (46072938784) passed Unit tests and Validate committed archive data; PR #85 was merged. Main at the start of this correction PR: bfcb34d73e5c05ee8692c12a6500dff2c4375f10. No open PRs were found after the merge.

## 2026-11-28 07:00 KST — Pre-slot live verification
- Re-fetched GitHub main at checkpoint: `39ff7cf62e971e4e61d18ef9bbb1bda7d355fa0c`; it matches the previous handoff SHA. Open PR search returned 0.
- Re-read all seven operating documents from this exact main SHA before recording this checkpoint.
- Current local time was independently checked as 2026-11-28T07:00:51+09:00. The next scheduled slot 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC (`17 23 * * *`) is still future. No success/failure verdict. Workflow currently contains both `17 23 * * *` and `17 11 * * *`; no cron changes.
- Production #624 / Actions run 46060489526 is confirmed separately: Actions event=schedule, created_at/run_started_at=2026-11-27T19:59:27Z; job 140713285787 started 19:59:29Z and succeeded. The exact committed run log `data/run-logs/46060489526.json` records trigger=github_schedule, scheduleExpression=`17 11 * * *`, startedAt=19:59:31.000Z, finishedAt=19:59:52.735Z, status=success, validation.passed=true, Google News 193, Bing News 36, YouTube skipped, queryFailures empty. This is the prior 20:17 KST slot, delayed by 8h42m27s from the cron minute to Actions created_at; cause remains unknown.
- #624 artifact metadata: github-pages artifact 15228811375, 770763 bytes, not expired. Earlier verified SHA-256 remains a4a9101740cc69d85adf4b23e519548f6d483ed8398372fe9673437bbea8d1dd. Job steps configure-pages, upload-pages-artifact, and deploy-pages succeeded. Direct public URL access remains unverified.
- Current main still carries #624 data commit `dd9c7e09cf0297c08befc4a693cd4b27d5b5b9c2` (parent 330b5fb7dbdeef689a5117b087cc1ee42a34a747); the documentation commits after it did not create a new Production/data run.
- Re-read the full discovery Git blob `9059841c0577269da3be828dfa15660b86fd926d` via Git blob API and parsed all 962 records. Current audit: 602 missing thumbnails; 113 explicit HTTPS publisherArticleUrl; 28 missing+explicit HTTPS publisher URLs. The 28 break down into 18 `thumbnailMetaFetch.status=missing` (11 HTTP 200, 7 without status code) and 10 failed (8 HTTP 403/forbidden, 1 HTTP 405/method-not-allowed, 1 HTTP 405/network-error). Exact current `shouldRetryThumbnailFetch` implementation was read from `scripts/collect-news.mjs`: missing=7 days; failed normally=1 day but 405/not-found/forbidden/rate-limited/method-not-allowed=7 days; assigned/found/duplicate-rejected/wrapper-only=30 days. Recomputed at 2026-11-28 07:00 KST: 0 retry-eligible; earliest next eligibility remains `2026-12-01T06:57:55.671Z`. No blind requests.
- Quality metrics generated 2026-11-27T19:59:41.083Z: 962 candidates (774 article, 188 video); 113 explicit publisher URLs; 360 assigned thumbnails (273 unverified legacy, 77 OG, 8 twitter:image, 1 link:image_src, 1 twitter:image:src); 602 missing; 84 verified Haewon articles; 62 verified Haewon article previews; RSS image candidates 0; 87 meta-only comparisons; review 493 eligible/0 reviewed/precision null.
- #624 collection-status is YouTube-only and has no networkRequests field; do not infer 0 requests. videos.json still 20; YouTube Atom and Data API remain disabled; no YOUTUBE_API_KEY workflow injection. Query-failure history contains only the actual #617 HTTP 429 (runId 45916213360); no synthetic failures.
- Recursive-improvement state is exploratory: 6-query rotation pack 1/6, cumulative candidates 962, current-run candidates 193, 20 video records; 0 human-reviewed relevance labels, precision null, no automatic strategy promotion. Keep query-pack rotation only; preserve candidates.
- No code/data changes are justified before the next slot: retry eligibility is zero and no concrete eligible-page extractor miss exists. Preserve 273 legacy shared thumbnails, PR #54/#56 transactional save/move/restore, all source restrictions, and no Google News wrapper decoding/access bypass.
- Android Chrome real-device QA and direct public Pages URL access remain unverified. This checkpoint PR updates documentation only; merge only after PR CI and committed-data validation both pass.

## 2026-11-28 07:14:52 KST — Live pre-slot checkpoint
- Re-queried local time: 2026-11-28T07:14:52+09:00. The 08:17 KST / 2026-11-27 23:17 UTC slot (17 23 * * *) is still future; keep pending. No cron edits.
- Re-fetched live main from GitHub: 96b6b9a46ab2fca0ad8b41d80c2874d6146949d0; repository default branch is main. Open PR search returned 0. PR #87 is merged at this SHA; CI #117 / run 46074127871 passed both Unit tests and Validate committed archive data.
- Re-read all seven operating documents at this exact main SHA before this update.
- Latest Production in the current Actions run list remains #624 / 46060489526; no newer Production run is present. #624 is the distinct prior 20:17 KST delayed schedule run: event=schedule, created_at/run_started_at=2026-11-27T19:59:27Z; exact run log records trigger=github_schedule, expression=17 11 * * *, startedAt=19:59:31.000Z, finishedAt=19:59:52.735Z. Delay from 11:17:00Z cron minute to Actions start is 8h42m27s; cause unknown. Do not conflate with the future 08:17 slot or infer #614/#622.
- #624 job 140713285787 succeeded. Unit tests/data validation and collection/deployment workflow step succeeded; Pages configuration, artifact upload and deploy steps all succeeded. Artifact 15228811375 (github-pages) is 770,763 bytes and not expired. Previously verified SHA-256: a4a9101740cc69d85adf4b23e519548f6d483ed8398372fe9673437bbea8d1dd. Direct public URL access remains unverified.
- #624 run log/data state remains: Google News 193, Bing News 36, YouTube skipped, queryFailures empty; 226/226 tests and committed archive validation passed; data commit dd9c7e09cf0297c08befc4a693cd4b27d5b5b9c2. No new Production means no new full discovery-blob audit was required this checkpoint.
- Last full discovery audit remains 962 records (774 articles, 188 videos), 113 explicit HTTPS publisherArticleUrl, 602 missing thumbnails, 28 missing+explicit URL; assigned 360 (273 legacy shared), 84 verified Haewon articles, 62 article-image previews, RSS image candidates 0, meta-only 87, review 493 eligible / 0 reviewed / precision null. Last exact retry audit: 0 eligible, earliest next eligibility 2026-12-01T06:57:55.671Z. No blind retry or speculative extractor change.
- Quality/improvement state remains exploratory: query pack 1/6, cumulative candidates 962, current run candidates 193, videos 20, human-reviewed relevance 0, precision null, no automatic strategy promotion. Current workflow schedule entries verified as 17 23 * * * and 17 11 * * *.
- Preserve YouTube Atom/Data API disablement and no YOUTUBE_API_KEY injection; no networkRequests inference from collection-status; only actual #617 HTTP 429 in failure history; no JYP/NMIXX Gallery/Notice collectors, no broadcaster collector/auto-classification, no Google News wrapper decoding/access bypass; preserve 273 legacy assignments and PR #54/#56 transactional save/move/restore.
- No code/data change is justified: the next slot is pending, no newer Production exists, retry eligibility is zero, and no concrete eligible-page extractor miss is evidenced. Android Chrome real-device QA and public Pages direct access remain unverified.
- This checkpoint is documentation-only across the seven operating documents. Merge only after PR CI and committed-data validation both pass.

## 2026-11-28 08:20 KST — Post-slot live verification
- Re-fetched live main from GitHub: 45f400154ecb073d31dd28ad626df6c254d27313. Re-read all seven operating documents at this exact SHA before this checkpoint. Open PR search returned 0.
- Current time is 2026-11-28 08:20 KST. The 08:17 KST / 2026-11-27 23:17 UTC schedule slot (cron 17 23 * * *) has elapsed.
- Queried GitHub Actions filtered to event=schedule: 19 runs returned; newest remains Production #624 / 46060489526, created_at/run_started_at=2026-11-27T19:59:27Z. No schedule run after the target 23:17:00Z slot was observed at this checkpoint. This is recorded as "slot elapsed; matching run not observed", NOT as a failed run, dropped schedule, or confirmed GitHub omission. Recheck later for delayed arrival. No run-log for the target slot is available because no matching Actions run is currently visible.
- Workflow file at current main still contains cron expressions 17 23 * * * and 17 11 * * *; no changes made.
- Distinct prior Production #624 remains: Actions event=schedule; run-log trigger=github_schedule, scheduleExpression=17 11 * * *, startedAt=2026-11-27T19:59:31.000Z, finishedAt=19:59:52.735Z. This belongs to the prior 20:17 KST slot and started 8h42m27s after its cron minute; delay cause unknown. Do not conflate with 08:17 slot or infer #614/#622 retroactively.
- #624 remains successful: 226/226 tests, committed data validation passed, Google News 193, Bing News 36, YouTube skipped, queryFailures empty. Data commit dd9c7e09cf0297c08befc4a693cd4b27d5b5b9c2. Pages artifact 15228811375, 770763 bytes, not expired; known SHA-256 a4a9101740cc69d85adf4b23e519548f6d483ed8398372fe9673437bbea8d1dd. Configure/upload/deploy succeeded; direct public URL access remains unverified.
- No newer Production means the prior full discovery audit remains the latest: 962 records (774 articles, 188 videos), 113 explicit HTTPS publisherArticleUrl, 602 missing thumbnails, 28 missing+explicit URL; 360 assigned (273 legacy shared), 84 verified Haewon articles, 62 article-image previews, RSS image candidates 0, meta-only 87, review 493 eligible / 0 reviewed / precision null. Do not claim a new audit was performed.
- Last exact retry audit remains 0 eligible, earliest next eligibility 2026-12-01T06:57:55.671Z. Preserve 1/7/30-day policy, six-hour offset rotation and max 12; no blind retry or speculative extractor change.
- Recursive improvement remains exploratory: query pack 1/6, cumulative candidates 962, current run 193, videos 20, human-reviewed relevance 0, precision null, no automatic strategy promotion.
- Preserve YouTube Atom/Data API disablement and no YOUTUBE_API_KEY injection; no networkRequests inference; only actual #617 HTTP 429 in query-failure history; no JYP/NMIXX Gallery/Notice collectors, broadcaster collectors or broadcaster-official auto-classification, Google News wrapper decoding/access bypass; preserve 273 legacy shared thumbnails and PR #54/#56 transactional save/move/restore.
- Android Chrome real-device QA and public Pages direct access remain unverified. No code/data change justified because no new Production, no retry-eligible targets, and no evidenced eligible-page extractor miss.
- This checkpoint is documentation-only across all seven operating documents. Merge only after PR CI and committed archive data validation both pass.


## 2026-11-28 08:42 KST — Delayed-schedule recheck and operating checkpoint
- Re-queried local time: 2026-11-28T08:42:29+09:00. Re-fetched the live `main` branch ref from GitHub: `37daaefd22bc574b80553a529ca2ae13e7cb76b4`; repository default branch remains `main`. Open PR search returned 0 before this documentation branch was opened.
- Re-read all seven operating documents at this exact main SHA before editing.
- Queried GitHub Actions `event=schedule` through the Actions runs API: `total_count=19`. The newest schedule run remains Production #624 / run `46060489526`, created_at/run_started_at `2026-11-27T19:59:27Z`. No schedule run after the 2026-11-27 23:17:00Z / 2026-11-28 08:17 KST slot is present in the returned schedule-run list at 08:42 KST. Record only as "slot elapsed; matching run not observed"; do not label it failed, dropped, omitted, or a confirmed scheduler incident. No cron changes.
- Current `.github/workflows/collect-and-deploy.yml` was fetched from main. Its schedule expressions remain exactly `17 23 * * *` and `17 11 * * *`.
- Keep #624 separate from the 08:17 slot. #624 is Actions `event=schedule`, created_at/run_started_at `2026-11-27T19:59:27Z`; its persisted run log `data/run-logs/46060489526.json` records `trigger=github_schedule`, `scheduleExpression=17 11 * * *`, `startedAt=2026-11-27T19:59:31.000Z`, `finishedAt=2026-11-27T19:59:52.735Z`. This is the prior 20:17 KST / 11:17 UTC schedule execution, with Actions creation 8h42m27s after the cron minute; cause unknown. Do not infer anything retroactively about #614 or #622.
- Rechecked #624 job logs and steps: job `140713285787` succeeded; 226 tests passed, 0 failed; committed archive validation passed; source outcomes were Google News RSS success / 193 items, Bing News RSS success / 36 items, NMIXX YouTube skipped / 0 items; queryFailures is empty. The run committed data as `dd9c7e09cf0297c08befc4a693cd4b27d5b5b9c2`.
- #624 Pages artifact remains `15228811375`, `770763` bytes, SHA-256 `a4a9101740cc69d85adf4b23e519548f6d483ed8398372fe9673437bbea8d1dd`. Configure Pages, artifact upload, and deploy steps succeeded. Direct public Pages URL access remains unverified.
- PR #89 is confirmed merged at `2026-11-27T23:22:19Z`, merge/main SHA `37daaefd22bc574b80553a529ca2ae13e7cb76b4`. Its CI #119 / run `46082095163` passed Unit tests and Validate committed archive data. No new Production has appeared since #624; therefore no fresh discovery-data audit or new dataset metrics are claimed.
- The last full discovery audit remains historical only: 962 records (774 articles, 188 videos), explicit HTTPS publisherArticleUrl 113, missing thumbnails 602, missing+explicit URL 28, assigned thumbnails 360 (273 legacy shared), verified Haewon articles 84, article-image previews 62, RSS image candidates 0, meta-only 87, review 493 eligible / 0 reviewed / precision null. Do not describe these as a new 08:42 audit.
- Last exact retry audit remains 0 eligible, earliest next eligibility `2026-12-01T06:57:55.671Z`. Preserve missing 7-day, failed general 1-day, specified 405/not-found/forbidden/rate-limited/method-not-allowed 7-day, and assigned/found/duplicate-rejected/wrapper-only 30-day backoff; preserve six-hour offset rotation and max 12. No blind retry. Only an evidenced extractor miss on an actually retry-eligible publisher article justifies a fixture, test, or code change.
- Recursive improvement remains exploratory: query pack 1/6, cumulative candidates 962, current run candidates 193, videos 20, human-reviewed relevance 0, precision null, no automatic strategy promotion.
- Preserve YouTube Atom/Data API disablement and no YOUTUBE_API_KEY injection; do not infer zero network requests from collection-status; preserve only the real #617 HTTP 429 in query-failure history; no JYP/NMIXX Gallery/Notice collectors, no broadcaster collector or broadcaster-official auto-classification, no Google News wrapper decoding/access bypass; preserve all 273 legacy shared thumbnails and PR #54/#56 transactional save/move/restore.
- Android Chrome real-device QA and direct public Pages URL access remain unverified. No code/data change is justified at this checkpoint: no new Production, no retry-eligible target, and no evidenced eligible-page extractor miss.
- This cycle is documentation-only across all seven operating documents. The checkpoint is on a branch/PR; merge only after the PR verification workflow reports both Unit tests and Validate committed archive data successful. Report docs, code, tests, Production, data, artifact, Pages, and Android QA separately.


## 2026-11-28 08:57 KST — Post-slot schedule recheck
- Current local time was checked as `2026-11-28T08:57:53+09:00`. Live GitHub `main` ref was re-fetched and resolved to `470d81003e130f841a81b8edab0a8689a78624ff`; this was not assumed from the prior conversation. Open PR count before this checkpoint branch was created: 0.
- Re-read all seven operating documents at this exact main SHA before edits.
- GitHub Actions `event=schedule` API returned `total_count=19`; newest remains Production #624 / run `46060489526`, created_at/run_started_at `2026-11-27T19:59:27Z`. No schedule run after the 2026-11-27 23:17:00Z / 2026-11-28 08:17 KST slot is present as of 08:57:53 KST. Record only "slot elapsed; matching run not observed"; do not claim failure, dropped event, omission, or scheduler incident. No cron changes.
- Workflow `.github/workflows/collect-and-deploy.yml` was re-read at main: schedule expressions remain exactly `17 23 * * *` and `17 11 * * *`.
- The latest Production run in the recent Actions list remains #624; no newer Production `push`, `schedule`, or `workflow_dispatch` run was observed. Therefore do not perform or claim a new full discovery audit.
- #624 was independently rechecked: Actions event=schedule; created_at/run_started_at `2026-11-27T19:59:27Z`; persisted run log `data/run-logs/46060489526.json` blob `71a8d6ded07b368d22ad0fc7168cea97705d51d0`; run-log trigger `github_schedule`; scheduleExpression `17 11 * * *`; startedAt `2026-11-27T19:59:31.000Z`; finishedAt `2026-11-27T19:59:52.735Z`. It is the distinct previous 20:17 KST / 11:17 UTC slot execution, with Actions creation 8h42m27s after that cron minute; cause remains unknown. Do not infer #614/#622 retroactively or conflate them with the 08:17 slot.
- #624 job `140713285787` completed successfully; committed archive validation passed with no errors; Google News RSS success / 193 items; Bing News RSS success / 36 items; NMIXX YouTube skipped / 0 items; queryFailures empty. Data commit remains `dd9c7e09cf0297c08befc4a693cd4b27d5b5b9c2`.
- Pages artifact remains `15228811375`, name `github-pages`, size `770763` bytes, not expired. Previously verified SHA-256 `a4a9101740cc69d85adf4b23e519548f6d483ed8398372fe9673437bbea8d1dd`; configure/upload/deploy steps had succeeded. Direct public Pages URL access remains unverified.
- PR #90 remains merged; CI #120 / run `46084057990` passed Unit tests and Validate committed archive data. Current main remains `470d81003e130f841a81b8edab0a8689a78624ff`.
- Last full discovery audit is historical only: 962 records (774 article, 188 video), explicit HTTPS publisherArticleUrl 113, missing thumbnails 602, missing+explicit URL 28, assigned thumbnails 360 (273 legacy shared), verified Haewon articles 84, article-image previews 62, RSS image candidates 0, meta-only 87, review 493 eligible / 0 reviewed / precision null. These are not new 08:57 metrics.
- Last retry audit remains 0 eligible; earliest next eligibility `2026-12-01T06:57:55.671Z`. Preserve existing backoff: missing 7 days; failed general 1 day; 405/not-found/forbidden/rate-limited/method-not-allowed 7 days; assigned/found/duplicate-rejected/wrapper-only 30 days; six-hour offset rotation; max 12. No blind retry. Only a demonstrated extractor miss on a genuinely retry-eligible publisher page justifies a fixture/test/code change.
- Exploratory recursive improvement remains: query pack 1/6, cumulative candidates 962, current run candidates 193, videos 20, human-reviewed relevance 0, precision null; no automatic strategy promotion.
- Preserve all project constraints: YouTube Atom and Data API disabled; `videos.json` 20; never inject `YOUTUBE_API_KEY`; do not infer zero network requests because `collection-status` lacks `networkRequests`; preserve only real #617 HTTP 429 in query-failure history; no JYP/NMIXX Gallery/Notice collectors; SBSKPOP ZOOM ownership unverified; no broadcaster collector or broadcaster-official auto-classification; no Google News wrapper decoding/access bypass; preserve all 273 legacy shared thumbnails and PR #54/#56 transactional save/move/restore.
- Android Chrome real-device QA and direct public Pages URL access remain unverified. No code/data change is justified: no new Production, no retry-eligible target, no evidenced eligible-page extractor miss. This cycle is documentation-only across all seven operating docs; merge only after PR CI passes both Unit tests and Validate committed archive data. Report docs, code, tests, Production, data, artifact, Pages, and Android QA separately.


## 2026-11-29 — Execution approval semantics
- The user explicitly authorized that saying “진행해” or pressing the assistant's next-development button means approval to execute the active development cycle, including necessary commits, PR creation, verification, and merging of in-scope PRs. Do not ask for a redundant merge approval for those in-scope changes.
- This is not blanket approval for unrelated PRs or unrelated destructive operations. Preserve existing explicit project constraints, especially the 273 legacy shared thumbnail assignments and the no-bypass/no-paid-core-dependency rules.
- Code can usually be reverted with a revert commit/PR; production side effects and data changes may need separate recovery. Continue to preserve data and report rollback limits honestly.


## 2026-11-29 — Enable verified Newsis entertainment RSS
- Decision: enable the official Newsis entertainment RSS feed as an independent publisher source after live XML verification in Production #630.
- Accept only relevant Haewon/NMIXX entries with explicit HTTPS article URLs on Newsis-owned hosts. Record source/feed/article/publisher-host provenance separately from Google and Bing metrics.
- RSS image candidates may be assigned only after bounded HTTPS HEAD validation confirms image/* and a Newsis-owned HTTPS final host. Reuse existing retry/backoff state, no GET fallback, no blind retry, no image-body download, and no overwrite of duplicate or legacy shared images.
- This does not authorize YouTube Atom/API collection, broadcaster-official classification, Google News wrapper decoding, or other publisher collectors without equivalent evidence.


## 2026-11-29 — Aggregate-only Production log summaries
- Decision: Production console output for thumbnail enrichment must contain aggregate counters only. Do not serialize the full archive array or per-item result objects into Actions logs.
- Per-item publisher/article/image provenance remains in validated data files. The console log should contain no `items` or `results` arrays.
- PR #103 implemented the final fix; 250/250 CI tests passed. Production #633 verified the emitted summary has only aggregate keys and is approximately 1.4 KB.


## 2026-11-29 — Mobile touch target baseline
- Adopt 44px minimum height for interactive controls used in mobile archive browsing and review: navigation links, quick filters, type/source/date/search controls, category/relevance selectors, pagination, review inputs/buttons, and photo import/export controls.
- Preserve horizontal scrolling for the sticky archive navigation on narrow screens; do not force all nav items to wrap into multiple rows.
- Validate the CSS contract with Node tests. Automated CSS assertions are not equivalent to Android Chrome rendering or touch QA; keep real-device status unverified until actually tested.
- Do not alter article records or thumbnails as part of this UI-only change. Preserve all 273 legacy shared assignments.


## 2026-11-29 — Bounded feed redirect diagnostics
- For failed Google/Bing RSS requests, persist only the normalized final response hostname and `redirected:true` when applicable. Never persist full response URLs, query strings, tokens, cookies or response bodies.
- Do not automatically retry HTML responses or change user-agent/query behavior based on a single event. No access-limit bypass. Production #635 showed HTTP 200 `text/html`, final host `www.bing.com`, redirected true for one Bing query; cause remains unconfirmed. Collect more evidence before changing feed request behavior.
- Preserve append-only query-failure history. Keep Google/Bing/Newsis freshness and candidate metrics separate. Exclude samples whose run-log and persisted source counts disagree (e.g., #632 Google 2 vs 0).
- Mobile baseline: 44px minimum interactive targets shipped in PR #105; automated CSS tests do not replace Android Chrome touch QA. Keep real-device status unverified until tested.
- Preserve 640 missing thumbnails, 273 legacy shared assignments and all existing retry cooldowns.


## 2026-11-29 09:48 KST — Source metrics and mobile focus
- Decision: a Production sample is valid for source comparisons only when each source total agrees with its current run-log source row and Google/Bing per-query candidate sums. PR #108 enforces this in post-run validation. Keep #632 excluded due Google 2 vs 0 discrepancy.
- Decision: keep Google, Bing and Newsis measurements separate; use disjoint freshness buckets (<=7d, 8–30d, 31–90d, >90d) plus unique URL and newly saved counts. Two new samples #636/#637 passed with no query failures; do not claim the intermittent Bing HTML issue is solved.
- Decision: global `:focus-visible` outline complements, but does not replace, 44px mobile touch targets. PR #109 shipped and passed CSS regression CI.
- Decision: no thumbnail retries while 0 of 31 missing explicit-URL records are eligible; next eligibility begins `2026-12-01T06:57:55.671Z`. Preserve the 273 legacy shared assignments exactly; no wrapper decoding or access bypass.
- Android Chrome device QA and direct public Pages visual verification remain unverified until performed in a real session.


## 2026-11-29 — Skip navigation, async decoding and retry threshold
- Decision: add a skip-to-main link because the archive had no keyboard bypass for repeated header/navigation. PR #111 shipped with 259/259 tests.
- Decision: set async image decoding alongside existing lazy loading across dynamic image lists; regression test covers every current lazy image assignment. PR #112 final CI passed 260/260. This is an optimization hint, not a measured performance claim.
- Decision: keep Google/Bing/Newsis metrics source-separated and require run-log/status/per-query agreement. #638 and #639 are valid; #632 remains excluded (Google 2 vs 0).
- Decision: #638/#639 each had Google 2 unique, Bing 20 unique (0/3/5/12 freshness), Newsis 1 unique, zero failures and 3 newly saved records. No Bing HTML redirect reproduced in these samples.
- Decision: 31 explicit-URL missing thumbnail records (12 failed, 19 missing) were re-evaluated with actual cooldown policy; 0 eligible on 2026-11-29. Next eligibility begins `2026-12-01T06:57:55.671Z`. No early retries.
- Decision: preserve the exact 273 legacy shared image assignments. The discovery blob SHA is unchanged through #639.
- Android Chrome physical-device QA remains unverified. Do not equate static tests or Pages deploy with actual touch/visual verification.


## 2026-11-29 — Tighten same-element image decoding regression
- Decision: replace the 100-character lookahead with a same-element assertion matching each lazy-loading variable to its own immediately following async-decoding assignment. Add a negative fixture proving a different element's decoding hint does not pass.
- Rationale: arbitrary lookahead can accidentally accept a neighboring image's assignment. Current runtime code was already correct; this improves test specificity without changing behavior.
- PR #114 CI #171 passed 261/261 and committed-data validation, then merged as a06b5878fe047c5aab17c186ca1862832e13adae.
- Decision: do not force a Production run by making unrelated changes. #638/#639 remain the valid baseline; collect two more samples from subsequent actual Production runs. #632 remains excluded for the Google 2-vs-0 mismatch.
- Decision: do not retry the 31 explicit-URL thumbnail candidates before 2026-12-01T06:57:55.671Z UTC. Preserve the 273 legacy shared image IDs and URL exactly.
- Android Chrome physical-device QA remains unverified.


## 2026-11-29 — Production #640 decisions
- Accept #640 as one valid post-#639 sample because Actions event=schedule, run-log trigger=github_schedule, exact scheduleExpression `17 23 * * *`, successful validation, and run-log/source/per-query candidate totals agree.
- Keep #638/#639 as baseline and #632 excluded for Google 2-vs-0 inconsistency.
- Keep Google/Bing/Newsis separate. #640 freshness buckets (<=7d / 8–30d / 31–90d / >90d): Google 0/8/0/0; Bing 1/5/10/21; Newsis 1/0/0/0. Do not change search strategy from only one additional sample; compare at least one more valid Production first.
- #640 fetched 46; dedup comparison 46→38 (8 collapsed); uniqueIncoming 39; added 4; query failures 0. Keep per-query unique counts distinct from globally deduplicated URL totals.
- Explicit HTTPS missing-thumbnail cohort increased 31→32 because of one new OSEN article; the response was HTTP 200 with no image candidate. No retry before 2026-12-01T06:57:55.671Z UTC. Later use actual shouldRetryThumbnailFetch and current metadata; preserve cooldowns, six-hour offset rotation and max 12.
- Exact legacy comparison between #639 and #640 found 273/273 identical record IDs and the same single shared image URL. Never change them.
- Android Chrome QA and direct Pages rendering remain unverified; successful Pages deploy steps are not visual/device QA.


## 2026-11-29 — Video/fancam thumbnail provenance audit
Decision: video thumbnail assignment requires an explicit HTTPS YouTube URL in public metadata (watch, youtu.be, shorts or embed) and a thumbnail URL that matches the extracted video ID. Generic Google-hosted wrapper images and publisher article OG images do not qualify as video thumbnails. Do not decode opaque Google News wrappers, scrape access-restricted pages or turn search-result titles into guessed video IDs. Keep YouTube Data API search disabled unless separately reviewed and explicitly configured by the user.

- Live main at cycle start: `71f3a649fdb882eeca3f03dae40af803ca073869`; latest verified Production remains #640 (Actions run `46221737424`), successful tests/collection/archive validation/Pages deployment. Artifact `15293922408` (876,684 bytes). No newer Production run was present in the inspected Actions list.
- Re-read all seven canonical operating documents before changes. Open PRs #92, #93 and #94 remain open and are not part of this change; do not auto-merge them.
- Fresh audit of main data: `data/videos.json` has 20/20 stored videos with HTTPS YouTube thumbnail URLs matching their video IDs. This is the official/archive video pipeline, not the separate unresolved fancam-discovery list.
- `data/discovery.json` has 188 video-like discovery candidates: 187 Google News results and 1 Maeil Business article. None has an explicit HTTPS YouTube watch/shorts/embed URL or youtu.be URL in `url` / `publisherArticleUrl`. Therefore no video ID is available to derive or validate a video-specific thumbnail.
- Of those 188 candidates, 96 have no thumbnail URL; 91 reuse the same legacy Google-hosted image URL (the existing 273-record shared image group); 1 has an MK article OG image, not a confirmed YouTube video thumbnail. None of these is accepted as a verified fancam thumbnail. The 273 legacy shared assignments remain unchanged.
- Root cause is not merely missing frontend rendering: the unresolved-candidate UI intentionally excludes explicit YouTube URLs from this list and currently displays title/provenance only. The collector only promotes explicit HTTPS YouTube URLs. YouTube Data API search remains disabled; no API key was supplied. Google News opaque wrapper decoding, redirect-token extraction and access-control bypass remain prohibited.
- Added a distinct `videoThumbnailAudit` metric to separate stored-video YouTube-thumbnail matching from unresolved discovery-video candidates, missing image URLs, repeated unverified shared images and other unverified candidate images. The discovery quality panel now displays these separate counts and explains that wrappers are not decoded. Added a regression test fixture. This is diagnostics/UI transparency, not a new image fetcher and not a claim that new fancam images have been collected.
- Thumbnail retry gate remains `2026-12-01T06:57:55.671Z UTC`; do not retry earlier. Preserve per-record cooldowns, six-hour offset rotation, max 12 and the 273 legacy shared image assignments.
- Real Android Chrome QA and direct public Pages visual inspection remain unverified. CI, static source inspection and Pages deployment are reported separately.


## 2026-11-29 — Decision: no guessed fancam thumbnails
Keep YouTube Data API search disabled until separately reviewed and configured by the user. A Google News result title mentioning YouTube/fancam is only a discovery candidate, not an explicit video URL. Do not extract IDs from opaque wrappers, scrape access-restricted YouTube pages, or attach publisher article OG images as video thumbnails. Require explicit HTTPS video URL and ID-matching YouTube thumbnail before marking a fancam thumbnail verified.
- PR #117 (`feat: audit video and fancam thumbnail provenance separately`) merged as `cc2543f654fa3296ece42d361ed12fdd94dbb1f4`. Final PR CI #175 / run `46227835576` passed 262/262 unit tests and committed archive data validation. The new UI diagnostic also explicitly distinguishes article OG images from video thumbnails.
- Production #641 / run `46227866077` completed successfully at Actions level; run-log status is `partial`, validation passed with no validation errors, and the GitHub Pages deploy step succeeded. Production data commit/latest main: `88f6e910dd4f7bf01e348b6a30c21c19fcbc2afe`.
- Pages artifact `15296512713`, 889701 bytes, SHA-256 `bd0115614918cfff236dcabbc1dac31d0cd97ba8621b2dd0306b16a33f08d54b`. Workflow reports Pages deployment success. Direct public URL visual rendering and physical Android Chrome QA remain unverified.
- #641 source metrics: Google News 6/6 successful queries, 10 candidates, freshness buckets <=7d / 8–30d / 31–90d / >90d = 0/10/0/0; Bing 4/6 successful queries, 29 candidates, buckets 1/3/10/15, with two HTML responses (HTTP 200, content-type text/html, final host `www.bing.com`, redirected=true, retryAttempted=false); Newsis 1/1 successful, 1 candidate, buckets 1/0/0/0. Run-log and persisted source/per-query metrics agree; validation passed. Overall fetched 40, uniqueIncoming 36, added 2, dedup comparison 40→35.
- #640 remains the first additional sample after #639: Google 8 (0/8/0/0), Bing 37 (1/5/10/21), Newsis 1 (1/0/0/0), failures 0, fetched 46, uniqueIncoming 39, added 4, dedup 46→38. #641 is the second additional valid-but-partial sample. Do not change search strategy based on one clean and one partial sample; continue monitoring Bing same-host HTML failures. #632 remains excluded for Google 2-vs-0 mismatch.
- Latest video thumbnail audit: `videos.json` 20/20 stored videos have HTTPS YouTube thumbnails matching their video IDs. Discovery contains 188 video-like candidates (187 Google News, 1 Maeil Business), 0 explicit HTTPS YouTube URLs, 96 without any thumbnail URL, 91 with the same unverified Google-hosted image, and 1 with a Maeil article OG image (not a video thumbnail). Quality metrics now expose these as `videoThumbnailAudit`; the 188 candidates remain unresolved until explicit public YouTube URLs are present.
- Global article thumbnail audit remains 367/1009 assigned, 642 missing, 95 unique thumbnail URLs; the 273-record legacy shared image group is byte-for-byte unchanged (same 273 IDs and same URL before/after #641).
- 32 missing records still have explicit HTTPS publisher article URLs (12 failed, 20 missing). Do not retry before `2026-12-01T06:57:55.671Z UTC`; afterward use actual `shouldRetryThumbnailFetch`, per-record cooldowns, six-hour offset rotation and max 12. The other 610 missing records remain ineligible absent explicit article URLs or permitted source evidence.
- Open PRs #92, #93 and #94 remain open and were not merged. Android Chrome physical-device QA remains unverified.


## 2026-11-29 — Decision: source-scope run-log counts
Confirmed by #641 persisted run-log and `scripts/run-log.mjs`: legacy `counts` are YouTube collector counts only; YouTube Atom is disabled, so these are zero even when news candidates were fetched. Keep the legacy field for compatibility but label its scope and add a separate news metrics object. Do not aggregate source candidate totals into one number or conflate fetched, uniqueIncoming and deduplicationComparison; they are distinct measurements.

- Cycle start main was live-confirmed as `75afc91570ac5ad002a818e0886c63878b450343`; this matches the user-supplied baseline. Seven canonical operating documents were fetched/read at that exact SHA before any edits. Current branch is based on that main.
- Latest Production is #641 / run `46227866077`, event `push`, run-log trigger `github_push`, completed Actions success with validation passed and Pages deploy success. Latest scheduled Production is still #640 / run `46221737424`, event `schedule`, trigger `github_schedule`, exact cron `17 23 * * *`. The next schedule is `17 11 * * *` at 2026-11-29 20:17 KST; at this checkpoint it has not run yet. Do not classify it early or force a run.
- #640 remains the clean sample: Google 8, Bing 37, Newsis 1, zero query failures, fetched 46, uniqueIncoming 39, added 4, dedup 46→38. #641 remains a valid partial sample: Google 10, Bing 29, Newsis 1, fetched 40, uniqueIncoming 36, added 2, dedup 40→35. Bing had two failures, each HTTP 200 `text/html`, final host `www.bing.com`, `redirected=true`, `retryAttempted=false`. Preserve both samples; no search strategy change before another observation.
- Current #641 run-log bug confirmed in code and persisted record: top-level `counts` are copied from the YouTube Atom collector's `collection-status.json`, not the news collector. Because YouTube Atom is policy-disabled, #641 reports `counts.discovered/accepted/duplicates=0` while the separate news status correctly reports fetched 40, uniqueIncoming 36, added 2 and dedup 40→35. The source rows already report Google/Bing/Newsis independently. This makes the generic count scope ambiguous and hides useful news totals in the run log.
- Active code PR `fix/run-log-news-summary-20261129` adds `countsScope` to identify the legacy `counts` as YouTube collector counts, adds a separate `news` summary (fetched, uniqueIncoming, added, dedup comparison), bumps new run logs to schema 1.1.0 while retaining validation compatibility with historical 1.0.0 records, and adds regression coverage. PR/CI status must be verified before merge. Because script/schema/test paths are not ignored by the production workflow, merge is expected to trigger a real push Production; use that run to observe whether the two Bing HTML failures recur. Do not call it a scheduled sample.
- Current discovery remains 1,009 candidates; 188 video-like candidates; 0 direct HTTPS YouTube URLs even after recursive scan of every nested field; 96 have no thumbnail URL, 91 share the same unverified Google-hosted image, and 1 is an article OG image. Stored videos remain 20/20 with ID-matching YouTube thumbnails. YouTube Atom/Data API remain disabled; no guessed IDs, wrapper decoding, scraping or access bypass.
- Explicit-article-URL missing-thumbnail cohort remains 32 (12 failed, 20 missing). The earliest eligibility instant remains `2026-12-01T06:57:55.671Z`; do not run `shouldRetryThumbnailFetch`-driven network retries before that instant. The newest OSEN record has its own seven-day cooldown through `2026-12-06T03:44:56.188Z`. The other 610 missing records remain ineligible absent permitted explicit article URLs.
- Compared current discovery with #640's discovery blob: the 273 legacy shared-image IDs and exact URL are unchanged, 273/273, zero mismatches. Never alter those records.
- PR #92 and #93 are seven-document historical checkpoint PRs with stale base SHAs; PR #94 is a nine-file conversation protocol/docs proposal with a stale base SHA. All remain open and unmerged; review separately, do not auto-merge or rebase them into this cycle.
- Android Chrome physical-device QA and direct public Pages visual rendering remain unverified. Production #641 Pages artifact `15296512713`, 889701 bytes, SHA-256 `bd0115614918cfff236dcabbc1dac31d0cd97ba8621b2dd0306b16a33f08d54b`; workflow deploy step succeeded.


## 2026-11-29 — Decision after Production #642
- PR #119's source-scoped run-log correction is accepted and deployed. Do not reinterpret legacy `counts` as all-news totals; use `countsScope` and `news` in 1.1.0 records.
- #642 is a clean push Production after #641's partial push. Two Bing HTML failures from #641 did not recur; #642 had Bing 6/6 and zero query failures. This is one clean observation, not evidence to change the query pack or claim permanent resolution. Keep #640 scheduled, #641 partial push and #642 clean push distinct.
- Keep the next scheduled slot at 20:17 KST under the existing cron; do not manually dispatch a Production merely to manufacture a sample.

- PR #119 merged as `62eb09deeaa54c558831f72b6e583196fe0f725f`; exact PR CI #177 / run `46239296919` passed 263/263 unit tests and committed-data validation. It validated 213 run-log entries, including all historical 1.0.0 records and new 1.1.0 format.
- Follow-on Production #642 / run `46239335964` completed with Actions success, validation passed, and Pages deployment success. It is a `push` run caused by PR #119, not a scheduled sample. Data commit/latest main: `38757ad5bcd5707eabc9007ab408159fd850b5dc`.
- New run-log `data/run-logs/46239335964.json` is schema 1.1.0: `countsScope=nmixx-youtube`, YouTube `counts` remain 0 because Atom is disabled, while independent `news` reports fetched 46, uniqueIncoming 40, added 4, dedup comparison 46→39 (7 collapsed). Google/Bing/Newsis source rows are 10/35/1. This confirms the new metrics are not conflated.
- #642 source metrics: Google 6/6 queries, 10 candidates, freshness <=7d / 8–30d / 31–90d / >90d = 0/9/1/0; Bing 6/6 queries, 35 candidates, freshness 1/6/11/17; Newsis 1/1, 1 candidate, freshness 1/0/0/0. Query failures 0. #641's two HTTP 200 `text/html`, `www.bing.com`, `redirected=true` failures did NOT recur in #642. #642 is one clean push observation; do not infer the issue is permanently resolved or change search strategy. Latest scheduled run remains #640; next schedule slot is 2026-11-29 20:17 KST (`17 11 * * *`).
- Comparison preserved: #640 scheduled clean = Google 8 (0/8/0/0), Bing 37 (1/5/10/21), Newsis 1 (1/0/0/0), failures 0, fetched 46 / uniqueIncoming 39 / added 4 / dedup 46→38. #641 push partial = Google 10 (0/10/0/0), Bing 29 (1/3/10/15), Newsis 1 (1/0/0/0), two Bing HTML failures, fetched 40 / uniqueIncoming 36 / added 2 / dedup 40→35. #642 push clean = Google 10 (0/9/1/0), Bing 35 (1/6/11/17), Newsis 1 (1/0/0/0), no failures, fetched 46 / uniqueIncoming 40 / added 4 / dedup 46→39. Keep event types separate and maintain #640/#641 as baselines.
- Latest archive: 1,010 discovery records; 367 assigned thumbnails, 643 missing, 95 unique thumbnail URLs; 273 dominant shared-image records. Exact 273 legacy IDs and URL are unchanged from #641, 273/273, zero mismatches.
- Video audit unchanged: 188 video-like discovery candidates, 0 explicit HTTPS YouTube URLs even after recursive nested-field scan, 96 missing thumbnail URLs, 91 same unverified Google-hosted image, 1 article OG image. Stored videos 20/20 have matching YouTube thumbnails. No new fancam thumbnail was acquired.
- Explicit-article-URL missing-thumbnail cohort remains 32 (12 failed, 20 missing); earliest eligibility `2026-12-01T06:57:55.671Z UTC`. No retries were run before the gate. Newest OSEN item remains on its own seven-day cooldown through `2026-12-06T03:44:56.188Z UTC`. Preserve per-record cooldowns, six-hour offset rotation and max 12. Other 610 missing items remain ineligible absent permitted explicit article URLs.
- Production #642 Pages artifact `15301071616`, 904433 bytes, SHA-256 `692a9a6aac5624f9206dcd672974b446786cc89f34e8ddb1ed0c47cf6d04f3d0`; configure/upload/deploy steps succeeded. Direct public Pages visual inspection and Android Chrome physical-device QA remain unverified.
- PR #92/#93/#94 remain open/unmerged and are not merged by this cycle; #92/#93 are old seven-doc checkpoint PRs, #94 is a nine-file conversation-protocol proposal, all with base SHAs behind current main. Review/rebase separately; do not auto-merge.

## 2026-11-29 — Recursive public-metadata video URL audit cycle
- Cycle started from main `19b44ae5be5d2752412c03d224262d50d52d5d1b`; the live default branch was independently resolved with GitHub as the same SHA. Seven operating documents were read from main before this cycle's changes.
- Production #640 remains the scheduled-clean baseline; #641 remains push-partial with two Bing HTTP 200 text/html responses from www.bing.com and redirected=true; #642 remains push-clean with Bing 6/6 and zero query failures. Keep all three distinct. #642 is one clean observation only; do not change search strategy or infer permanent resolution.
- #642 persisted run-log `46239335964` is schema 1.1.0, trigger `github_push`, countsScope `nmixx-youtube`; separate news summary agrees with news-collection-status: fetched 46, uniqueIncoming 40, added 4, dedup comparison 46→39. Source rows are Google 10, Bing 35, Newsis 1; Google 6/6, Bing 6/6, Newsis 1/1, zero query failures. It is not a scheduled sample.
- Next 20:17 KST scheduled slot is still pending at this checkpoint; do not dispatch a manual Production. After the slot, accept it as scheduled only when Actions event is `schedule`, persisted run-log trigger is `github_schedule`, and scheduleExpression is exactly `17 11 * * *`. The available commit-run connector does not provide a repository-wide schedule listing, so absence cannot be inferred from an empty PR-run query.
- Existing video audit: 188 discovery candidates, 0 direct HTTPS YouTube URLs in the recorded audit, 96 without thumbnail URLs, 91 repeated unverified Google-hosted images, 1 article OG image; archived videos 20/20 have ID-matching YouTube thumbnails. The code previously checked only top-level `url` and `publisherArticleUrl`, while the project requirement is to continue checking permitted nested public metadata. PR #121 adds a bounded-depth recursive scan of complete string URL values, accepts only the existing strict HTTPS YouTube-video validator, and reports additional-metadata matches separately. It does not extract URLs from prose, decode Google News wrappers, guess IDs, scrape, or bypass access controls. Regression tests cover nested valid URLs, opaque wrappers, and insecure HTTP URLs. PR #121 CI is pending exact-head verification at this checkpoint.
- Keep the 32 explicit publisher-article URL thumbnail candidates on hold until `2026-12-01T06:57:55.671Z UTC`; thereafter use actual `shouldRetryThumbnailFetch`, per-record cooldowns, six-hour offset rotation and max 12. OSEN remains ineligible before `2026-12-06T03:44:56.188Z UTC`. Preserve all 273 legacy shared thumbnail IDs and URLs exactly.
- PR #92/#93/#94 were reviewed separately as documentation-only historical proposals. Their exact heads have successful historical PR CI (#122/#142/#145 respectively), but all remain open/unmerged and their bases are stale relative to current main. Do not merge, rebase, or combine them automatically.
- Production #642 Pages artifact `15301071616`, 904433 bytes, SHA-256 `692a9a6aac5624f9206dcd672974b446786cc89f34e8ddb1ed0c47cf6d04f3d0`; deploy job and Pages deploy step succeeded. Direct public Pages visual inspection and Android Chrome physical-device QA remain unverified.

Decision: improve audit coverage only; do not alter source search strategy, collection scope, retry timing, legacy thumbnail assignments, or YouTube API/Atom policy.

## 2026-11-29 — PR #121 merged; post-merge observation pending
- PR #121 merged by squash as `d137dde7ae589a5f8ae900a4b5c3fe9bf2ffd150`. Exact final head `869a7dc283d026582514bda187cd39afff2a5708`; PR CI #186 / run `46240082720` completed successfully: Unit tests 264/264, Validate committed archive data passed. Initial CI #185 exposed a test-fixture classification mistake; the fixture was corrected before the successful exact-head run.
- The code now recursively checks complete string values in nested public discovery metadata (bounded depth 12) with the existing strict HTTPS YouTube-video URL validator. Additional-metadata matches are reported separately. It does not parse URLs from prose, decode Google News wrappers, infer IDs, scrape, or bypass access controls.
- The current persisted `data/quality-metrics.json` is still generated at `2026-11-29T07:44:20.270Z` by Production #642 and therefore does not yet contain the new nested-metadata metric. Latest persisted Production evidence remains #642 / run `46239335964`, a `push` run. No post-merge Production run-log, data commit, or Pages artifact has been verified yet; do not claim the new metric is deployed until a later real Production confirms it.
- #642 run-log 1.1.0 remains internally consistent: countsScope `nmixx-youtube`; news fetched 46, uniqueIncoming 40, added 4, dedup 46→39; Google/Bing/Newsis 10/35/1; Google 6/6, Bing 6/6, Newsis 1/1; zero query failures. #640 scheduled clean, #641 push partial, #642 push clean remain distinct; no search strategy change.
- The next 20:17 KST scheduled slot is pending, not forced. After the slot, verify Actions event `schedule`, run-log trigger `github_schedule`, and exact scheduleExpression `17 11 * * *` together. If no accessible schedule listing exists, record that observability limitation rather than inferring no run.
- Video baseline remains 188 candidates and zero direct HTTPS YouTube URLs in the last persisted audit; 96 missing thumbnails, 91 repeated unverified Google images, 1 article OG image; archived videos 20/20 ID-matching thumbnails. The merged code's new nested-field result awaits Production regeneration.
- Keep 32 explicit publisher-article URL thumbnail candidates held until `2026-12-01T06:57:55.671Z UTC`; after that, only actual `shouldRetryThumbnailFetch`, individual cooldown, six-hour offset and max 12. OSEN stays held until `2026-12-06T03:44:56.188Z UTC`. Preserve the exact 273 legacy shared thumbnail IDs/URLs.
- PR #92/#93/#94 remain separate, open and unmerged; do not rebase or merge them automatically. Their historical exact-head PR CI runs #122/#142/#145 succeeded, but those checks do not make the stale-base proposals current-main verified.
- Production #642 Pages artifact `15301071616`, 904433 bytes, SHA-256 `692a9a6aac5624f9206dcd672974b446786cc89f34e8ddb1ed0c47cf6d04f3d0` remains the latest verified artifact. Direct public Pages visual inspection and Android Chrome physical-device QA remain unverified.

Decision: do not manually dispatch Production merely to imitate the scheduled slot. Wait for the real cron event; use a separately evidenced push run only if the workflow actually creates one.

## 2026-11-29 — Production #643 verified after PR #121
- Latest main at documentation checkpoint: `9dd5c207d5201a195d91b679cb09a425520ef9e0`. PR #121 code merge is `d137dde7ae589a5f8ae900a4b5c3fe9bf2ffd150`; documentation correction PR #122 is merged as the current main ancestor. PR #122 CI #187 / run `46240203984` passed Unit tests 264/264 and committed archive validation.
- Production #643 / run `46240124074` is confirmed by persisted run-log `data/run-logs/46240124074.json`: schema 1.1.0, trigger `github_push`, status success, countsScope `nmixx-youtube`, separate news fetched 48, uniqueIncoming 41, added 3, dedup comparison 48→40 (8 collapsed). Source rows Google 7, Bing 40, Newsis 1. Query failures 0. This is a push Production, not the 20:17 scheduled run.
- Cross-check with `news-collection-status.json`: Google 6/6 successful queries and 7 candidates; Bing 6/6 and 40 candidates; Newsis 1/1 and 1 candidate. News summary 48/41/3 and dedup 48→40 agrees with run-log 1.1.0. YouTube collector remains skipped/disabled and legacy counts remain scoped to `nmixx-youtube`.
- New `quality-metrics.json` generated at `2026-11-29T07:54:48.014Z` now includes `explicitYoutubeUrlCandidatesInAdditionalMetadata=0`. It confirms 188 video candidates, 0 direct HTTPS YouTube URLs across nested public metadata, 0 matching direct URL candidates, 96 missing thumbnails, 91 repeated unverified Google images, 1 article OG image, and stored videos 20/20 with matching YouTube thumbnails. This is the first persisted Production result for the recursive audit merged in PR #121.
- Production #643 run job `verify-collect-deploy` succeeded, including Test/collect/validate/commit, Pages configure, artifact upload and Deploy to GitHub Pages. Artifact `15302001147`, 920828 bytes, SHA-256 `499ffdd48c07107ecfe0d436cfe819cbaab7ff4d635db28b840917b6cc74c52a`; artifact head SHA is PR #121 merge `d137dde7ae589a5f8ae900a4b5c3fe9bf2ffd150`.
- Production #643 `changedPaths` do not include `data/discovery.json`; this run did not alter discovery records or the 273 legacy shared thumbnail IDs/URLs. Preserve them exactly.
- Baselines remain separate: #640 scheduled clean, #641 push partial with two Bing HTTP 200 text/html responses from www.bing.com and redirected=true, #642 push clean with Bing 6/6 and zero failures, #643 push success. #642/#643 are not scheduled samples; no search strategy change.
- Next 20:17 KST scheduled slot remains pending at this checkpoint. Do not force a run. After the slot, require Actions event `schedule`, run-log trigger `github_schedule`, and scheduleExpression `17 11 * * *` to agree. Keep the scheduled-run listing observability limitation explicit if the repository-wide Actions list is unavailable.
- Thumbnail retry gates remain unchanged: 32 explicit publisher-article URL candidates only after `2026-12-01T06:57:55.671Z UTC`, with actual `shouldRetryThumbnailFetch`, per-record cooldown, six-hour offset rotation and max 12. OSEN remains held until `2026-12-06T03:44:56.188Z UTC`. No retries before eligibility.
- PR #92/#93/#94 remain separate, open and unmerged; no auto-rebase or merge. Android Chrome physical-device QA and direct public Pages visual inspection remain unverified.

Decision: retain existing search pack and retry policies; the new nested audit returned zero and does not justify broader collection or API activation.


## 2026-11-29 — Operational direction reset
- Prioritize completing the existing archive UI and data/UI separation before expanding isolated collector fixes.
- Adopt one GitHub Actions scheduled run per hour at UTC minute 17 (`17 * * * *`). The five-minute external scheduler and Cloudflare gateway are removed from the active plan.
- Add optional Gemini 3.8 Flash structured review using only the existing approved discovery feed results and public metadata. Do not enable Google Search grounding in the free-tier setup; do not describe Gemini as a full-web crawler.
- Gemini output is advisory: candidate relevance/category/summary, duplicate suggestions, up to eight search-query suggestions and at most one limited policy proposal. Only a deterministic validator may write a sanitized report to `data/gemini-review.json`; no automatic canonical-record or policy promotion yet.
- Isolate `GEMINI_API_KEY` to the Gemini-only workflow step. Missing key or Gemini failure must not stop deterministic collectors or Pages deployment.
- Record Actions queue wait as `queueDelayMs` from workflow run `created_at` to actual start when available. This is queue wait, not the entire cron delivery delay.
- No live API call, hourly scheduled sample, PR CI result, Production run or new Pages artifact is confirmed by this branch-only change.


## 2026-11-29 — PR #124 merge decision and status
- PR #124 was merged after exact-head PR CI #192 passed Unit tests and committed-data validation. Merge/main SHA: `4c749bf7dd75edf45b1c785daae0b9ed5565d1e8`.
- Keep the hourly cron `17 * * * *`; do not reintroduce a five-minute external scheduler.
- Gemini API integration remains optional and key-gated. No secret or live call is confirmed. Gemini currently reviews RSS-discovered candidates and suggests search terms; it is not a full-web crawler.
- Do not mark Production, Pages deployment, first scheduled hourly sample, or mobile QA complete until separately verified.


## 2026-11-29 — Production #644 result
- Production #644 (`46241432758`) succeeded on `push`, with Pages deploy step success. This confirms the merged workflow can run deterministic collection and deploy; it does not confirm the hourly schedule.
- Data commit `da99eb3d210b114e142b270c5cbadf906c3357ca`; Pages artifact `15301944218` (946,627 bytes, SHA-256 `cc2d4ecf018c021e62ce7135759572bea7ed8535eb13631175f20c3a4d36943a`).
- Observed queue wait: 5 seconds; workflow duration: 17.111 seconds. News: 48 fetched, 42 unique incoming, 4 added; Google 11, Bing 36, Newsis 1; zero query failures.
- Gemini was safely skipped because `GEMINI_API_KEY` is absent. Do not enable any paid fallback or claim live Gemini use.


## 2026-11-29 — Gemini-free production core
- Core Production must be fully functional without Gemini. Remove API invocation and secret dependency from `collect-and-deploy.yml`; retain Gemini scripts/prompts only as optional future/manual tooling.
- Keep GitHub Actions hourly schedule `17 * * * *`; no external five-minute scheduler.
- Preserve single concurrency group `haewon-archive-pages` with `cancel-in-progress: false`.
- Record end-to-end duration after Pages deployment, queue wait from GitHub run creation to first step, deployment outcome, and sanitized failure logs. Failure log persistence uses a clean worktree and up to three push attempts to avoid mixing uncommitted collector data into the failure commit.
- Existing archive data and collection policies are unchanged. No data file is modified by the implementation branch.


## 2026-11-29 — Gemini-free rollout results
- PR #125 and #126 are merged; CI #201 passed 284/284 and CI #202 passed 285/285, with archive-data validation passing in both.
- Latest main checkpoint `2d776c657fe2c59bd44633e6c259c93829c0a687`.
- Production no longer depends on Gemini or an AI API key. Gemini files remain optional only.
- Production #645 and #646 push runs both deployed Pages successfully. Queue waits 4s/5s; total durations 37.751s/36.927s. #645 source result partial due one Google HTTP 429; #646 all enabled RSS sources succeeded.
- Hourly cron remains `17 * * * *`, but no post-rollout schedule event is yet visible. Multiple true schedule samples remain a release gate.
- Data/UI separation now has a dedicated JSON loader module. Existing videos/photos and thumbnail assignments are preserved; do not delete or rewrite the 273 legacy shared-image mappings.

 
## 2026-11-29 22:45 KST — Hourly schedule observability checkpoint
- Re-read all seven operating documents and refreshed GitHub state. Latest main at cycle start: `4d7c5b1c832c7bfd296f095df45eddfd5d175609`. Open PR #92/#93/#94 remain open and untouched.
- The live Production workflow currently declares hourly cron `17 * * * *`, not the older once-daily `17 11 * * *`. Therefore any post-rollout scheduled run must match Actions `event=schedule`, persisted run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`. The requested 20:17 KST slot is an hourly occurrence of that cron, not evidence that the old daily expression is still active.
- The connected GitHub tools can fetch known run IDs but do not expose repository-wide Actions run listing by event. Direct Actions web-page inspection also failed. Recent main commit history shows no persisted run-log/data commit after Production #646 at 2026-11-29T08:35:03.927Z; this is not proof that no scheduled Actions event occurred. No post-hourly-rollout schedule run is verified in this checkpoint. Do not infer absence or success; keep it unverified until an actual run ID and event metadata can be inspected.
- Historical scheduled run #640 / `46221737424` remains a pre-hourly baseline: trigger `github_schedule`, scheduleExpression `17 23 * * *`, status success. It does not validate the new hourly cron.
- Production #645 / run `46243071434` is a push run, status partial: schema 1.1.0, countsScope `nmixx-youtube`, news fetched 44, uniqueIncoming 39, added 3, dedup 44→38; Google 8 (one HTTP 429 for “Haewon radio appearance”), Bing 35, Newsis 1. Query failures 1; validation passed; Pages deployment succeeded; queue delay 4,000 ms; end-to-end duration 37,751 ms. Data commit `65432d12107208e381b1e3ffd530bf846cecd89d`; Pages artifact `15303225731`, 958,338 bytes, SHA-256 `d25a8ca3f6e5ae199da692e4bd6a7f845f3a7b202885a1417ac80cb997bcd85a`.
- Production #646 / run `46243242548` is a push run, status success: schema 1.1.0, countsScope `nmixx-youtube`, news fetched 48, uniqueIncoming 42, added 3, dedup 48→41; Google 11, Bing 36, Newsis 1; zero query failures; validation passed; Pages deployment succeeded; queue delay 5,000 ms; end-to-end duration 36,927 ms. Data commit `14c43bd23b6aa78bad918a40ef65f6c86234dbac`; Pages artifact `15303230970`, 958,668 bytes, SHA-256 `a12d18bf07f7bbeb2612fe64ca902f66741d28979d2de946d14efcb6679d6d26`.
- #646 run-log news summary matches `news-collection-status.json`: collectedAt `2026-11-29T08:34:31.514Z`, fetched 48, uniqueIncoming 42, added 3, dedup 48→41; Google/Bing/Newsis candidates 11/36/1 and query success 6/6, 6/6, 1/1. Quality artifact generated `2026-11-29T08:34:34.956Z`: video candidates 188, direct HTTPS YouTube URLs 0, nested additional-metadata URLs 0, missing thumbnails 96, repeated unverified Google image 91, article OG image 1, archived videos 20/20 ID-matching.
- Both #645 and #646 Actions jobs completed successfully through Pages deploy and run-log finalization. #645 discovery diff contains no thumbnail-related changes; #646 did not modify `discovery.json`. Preserve the 273 legacy shared thumbnail ID/URL assignments exactly.
- Production core remains Gemini-free; the workflow does not require a Gemini key or invoke Gemini. Keep deterministic collection and hourly cron as the core.
- 32 explicit publisher-article URL thumbnail candidates remain ineligible until `2026-12-01T06:57:55.671Z UTC`; afterward use actual `shouldRetryThumbnailFetch`, per-record cooldown, six-hour offset rotation and max 12. OSEN remains ineligible until `2026-12-06T03:44:56.188Z UTC`. At this checkpoint neither gate has opened; do not retry.
- PR #92/#93/#94 were reviewed separately: #92 and #93 each change the seven operating documents; #94 changes nine documentation/protocol files. No review submissions or inline review threads were present in the current review queries. All remain open, with stale bases recorded in prior checkpoints. Do not merge or rebase automatically.
- Direct public Pages visual inspection and Android Chrome physical-device QA remain unverified. Artifact upload/deploy step success is not equivalent to visual QA.
- Documentation-only checkpoint branch; no collector, cron, data, retry, thumbnail, source strategy, or archive record changes. Workflow push path ignores Markdown files, so this documentation PR is not intended to trigger Production.


## 2026-11-30 18:16 KST — First post-hourly schedule evidence

- Re-read all seven operating documents from the verified main line. Main at cycle start was `0c4032c99711bf36966838abc45bd8d005ea2856`; live main advanced through three Production schedule runs and their log-finalization commits to `d7a24929e7ec52c6475189f90d5065d603803270`.
- Repository-wide Actions run listing is now accessible through the GitHub Actions runs collection. This supersedes the earlier checkpoint's tool-visibility limitation. Actions metadata confirms Production #647/#648/#649 each has `event=schedule`; each persisted run-log independently confirms `trigger=github_schedule` and `scheduleExpression=17 * * * *`.
- Preserve run classifications: #640 (run `46221737424`) is a pre-hourly schedule using `17 23 * * *`; #641–#646 are push runs; #647–#649 are true post-rollout hourly-expression schedule events. Do not count #645/#646 as schedule samples.
- Verified scheduled sample metrics (all three Actions jobs concluded success; archive validation and Pages deploy steps succeeded):
  | Production / run | Log status | Queue | Duration | Google / Bing / Newsis items | News fetched / unique / added | Dedup comparison |
  |---|---:|---:|---:|---:|---:|---:|
  | #647 / `46286905354` | partial | 5,000 ms | 47,011 ms | 44 / 40 / 0 | 84 / 73 / 19 | 84→73 (11 collapsed) |
  | #648 / `46321800635` | partial | 5,000 ms | 37,457 ms | 43 / 38 / 0 | 81 / 74 / 3 | 81→72 (9 collapsed) |
  | #649 / `46352203809` | success | 6,000 ms | 44,094 ms | 3 / 35 / 0 | 38 / 30 / 2 | 38→30 (8 collapsed) |
- Query outcomes: Google 6/6 for all three; Bing 5/6, 4/6, then 6/6; Newsis feed request 1/1 for all three (zero Newsis candidate items). #647 had one Bing query failure and #648 had two. Both were HTTP 200 but `text/html`, final host `www.bing.com`, redirected=true, responseFormat=html, retryAttempted=false. #649 had no query failures. Keep these as source-format failures; do not treat HTTP 200 as RSS success and do not add redirect decoding, scraping, retries, or access-control bypass. For #648 retain `uniqueIncoming=74` and dedup comparison after=72 as distinct reported fields; do not silently reconcile them.
- Run timestamps were #647 `2026-11-29T16:57:56Z`, #648 `2026-11-29T23:10:09Z`, #649 `2026-11-30T04:16:36Z`. These are separated by about 6h12m and 5h06m, not consecutive hourly observations. The latest repository-wide Actions run listing at 18:16 KST had #649 as its newest Production run; no later Production run was present. The expected 14:17–17:17 KST slots after #649 therefore have no corresponding run in that listing. The requested 20:17, 21:17 and 22:17 KST observations are still future at this checkpoint. Do not claim hourly reliability yet.
- Data commits: #647 `52f3e02ce86040c2739647ec79bcff56905ceda7`; #648 `73c01e0c55e1e16ebdc437cd6942a69e86d42dd8`; #649 `dbabc8bb06583d1214014813dfd08830f22c4568`. Run-log finalization commits: #647 `8073163fd928e657f35dc5868a1ea56f11754d1e`; #648 `2d9f7f229430e4ed5da53269b4098de5bac0b685`; #649 `d7a24929e7ec52c6475189f90d5065d603803270` (current main).
- Pages artifacts and verified ZIP SHA-256: #647 artifact `15320406753`, 977,619 bytes, `98506e1dff5b4919070317138ebf044052576c9320a6835f1f7a6c873a787202`; #648 artifact `15334690455`, 977,296 bytes, `2c7b871b388c23919b45be2fd6643e5ad2927f334171322417a74b05a9612ba1`; #649 artifact `15346078759`, 977,257 bytes, `c0a7c5b5000e8193d3e0bd8615733f453f01e779dd1f9026c6d50c7e09b9843e`. Each Production job's upload, deploy and run-log finalization steps succeeded.
- Current discovery data has 1,027 records (1,011 at the #647 baseline), 368 thumbnail-bearing and 659 missing. Current videoThumbnailAudit: 189 discovery video candidates; explicit HTTPS YouTube URLs 0; nested additional-metadata URLs 0; unresolved missing thumbnails 97; repeated unverified wrapper thumbnails 91; provenance images 1; archived videos 20/20 with matching YouTube thumbnails.
- Compared discovery data at the #647 baseline with current main: all 1,011 common records have unchanged `thumbnailUrl` and unchanged `thumbnailMetaFetch`. The legacy shared image group remains exactly 273 records with the same 273 IDs and URL. Sixteen new discovery records were added; no existing thumbnail assignment or metadata-fetch state changed.
- The 32 designated publisher-article thumbnail candidates remain globally ineligible before `2026-12-01T06:57:55.671Z UTC`; OSEN remains ineligible before `2026-12-06T03:44:56.188Z UTC`. No manual retry was run. When the gate opens, use the real `shouldRetryThumbnailFetch` helper and each record's cooldown; current helper windows are 30 days for assigned/found/duplicate-rejected/wrapper-only, 7 days for missing and selected permanent-like failures (405/forbidden/not-found/rate-limited), and 1 day for other failures. Keep the six-hour offset rotation (`Math.floor(Date.now()/21600000)`) and maximum 12 attempts. Do not retry early.
- Production remains Gemini-free; workflow cron remains `17 * * * *`. PR #92/#93/#94 remain open and untouched; do not merge or rebase them. Direct public Pages visual inspection and Android Chrome physical-device QA remain unverified even though the deployment steps and artifacts succeeded.


## 2026-11-30 19:06 KST — Full Actions inventory and pre-observation checkpoint

- Live main at cycle start and after verification remains `51e1d3ccee02e6a19819ab31d500fe13c14fcc14`. All seven operating documents were re-read from main before this checkpoint.
- Queried all 885 repository Actions runs across 9 pages (100 per page except final 85); 885 unique run IDs were returned. Latest overall run is PR verification #204 (run ID `46392230762`, event `pull_request`, success, head `389b9dee72ac36eeb844ea5ae718d8c003e0a40b`, created `2026-11-30T09:37:08Z`). Latest Production run remains #649 (run ID `46352203809`).
- Full Production run inventory confirms #640 is the pre-hourly schedule using old expression `17 23 * * *`; #641–#646 are push; #647/#648/#649 are schedule. No Production run newer than #649 appears in all 885 Actions records.
- Current workflow cron was read from `.github/workflows/collect-and-deploy.yml`: `17 * * * *`. Gemini-free Production remains in place.
- Re-verified #649 run metadata: Actions event=schedule, completed success; run-log `trigger=github_schedule`, `scheduleExpression=17 * * * *`, queued `2026-11-30T04:16:30Z`, started `04:16:36Z`, finished `04:17:20.094Z`, queueDelayMs=6,000, durationMs=44,094. News fetched=38, uniqueIncoming=30, added=2, dedup=38→30 (8 collapsed). Google 3, Bing 35, Newsis 0; queryFailures empty. Validation passed and deployment outcome success. Workflow job's collection, validation, artifact upload, Pages deploy and run-log finalization steps all succeeded.
- #649 Pages artifact `15346078759`, name `github-pages`, 977,257 bytes, created `2026-11-30T04:17:02Z`, not expired. Artifact SHA-256 previously verified as `c0a7c5b5000e8193d3e0bd8615733f453f01e779dd1f9026c6d50c7e09b9843e`. Deployment-step success is confirmed; direct public Pages visual QA remains unverified.
- At this checkpoint, local time source returned `2026-11-30T19:06:30+09:00`. Therefore requested 20:17, 21:17 and 22:17 KST cron slots are all still in the future. Do not mark them as missing, successful, or failed yet. Re-query the complete Actions list after each slot, match Production workflow `event=schedule`, and inspect corresponding run-log `trigger=github_schedule` plus exact expression `17 * * * *`. A push or PR run is never a schedule sample.
- PR #92/#93/#94 are still open, unmerged, and untouched. Their heads remain #92 `77a22fd2be82665684be6d401e31c086b1d440e0`, #93 `72330ce466e684e3135f3838bd7847c57c8645a8`, #94 `79e00d01f8325374b9ad23005279382dba2dc4eb`.
- Current latest committed data still reports videoThumbnailAudit 189 candidates, direct HTTPS YouTube URLs 0, nested additional-metadata URLs 0, missing thumbnails 97, repeated unverified wrapper thumbnails 91, provenance image 1, archived videos 20/20 matching. Legacy shared thumbnail group remains 273 IDs/URLs; the #647→current comparison showed no changes to any of the 1,011 pre-existing thumbnailUrl or thumbnailMetaFetch fields.
- Retry gates remain closed at 19:06 KST: 32 designated candidates are not eligible before `2026-12-01T06:57:55.671Z UTC`; OSEN is not eligible before `2026-12-06T03:44:56.188Z UTC`. No retry was attempted. After each gate opens, use actual `shouldRetryThumbnailFetch`, each record's cooldown, six-hour offset rotation and max 12. Do not override the gates.
- Physical Android Chrome QA and direct public Pages visual inspection remain unverified; no physical-device or browser visual session was performed in this cycle.


## 2026-11-30 19:09 KST — PR #129/#130 merge verification and full Actions refresh

- Live main immediately before this documentation checkpoint: `2d3fb4da1d51f1ebc4c3b5b5ff03613d3c3488d4` (PR #130 merge). All seven operating documents were re-read from this main.
- Re-fetched all repository Actions pages after PR #129 and #130 CI completed: 887 unique run IDs across 9 pages (8×100 + final 87). Latest overall Actions run is PR verification #206 (run ID `46397235719`, event `pull_request`, success, exact head `98dd0aa864dd51ebcc97a8477107ce655fdf16d9`). Latest Production remains #649 (run ID `46352203809`, event `schedule`, success). There is no later Production event in the complete 887-run inventory.
- PR #129: exact head `421b5b0a28d54f37d0125cb29154be96b6bb8bc2`; CI #205 / run ID `46397074066` succeeded, Unit tests 285/285, fail 0, Validate committed archive data succeeded (1,027 discovery candidates; 220 schema-valid run logs; 64 source summaries and 41 checked links). Squash merge SHA `035a77bdcf219f9c1a3b1cacc1367c7efd2a0c77`.
- PR #130: exact head `98dd0aa864dd51ebcc97a8477107ce655fdf16d9`; CI #206 / run ID `46397235719` succeeded, Unit tests 285/285, fail 0, Validate committed archive data succeeded (1,027 discovery candidates; 220 schema-valid run logs; 64 source summaries and 41 checked links). Squash merge SHA `2d3fb4da1d51f1ebc4c3b5b5ff03613d3c3488d4`.
- Final live main after those merges is `2d3fb4da1d51f1ebc4c3b5b5ff03613d3c3488d4`. Cron is still `17 * * * *`. PR #92/#93/#94 remain open, unmerged and untouched.
- Local time at this refresh was `2026-11-30T19:09:38+09:00`. Requested schedule slots 20:17, 21:17 and 22:17 KST have not yet occurred. Keep them pending; after each slot re-read all Actions pages and require Production event=schedule plus run-log trigger=github_schedule and scheduleExpression=17 * * * *. If absent, record the slot as no run observed, without inferring cause. Never count push or pull_request runs as schedule evidence.
- Latest Production #649 details remain: queueDelayMs 6,000; durationMs 44,094; Google/Bing/Newsis items 3/35/0; fetched 38; uniqueIncoming 30; added 2; dedup 38→30; validation and Pages deployment success. Pages artifact `15346078759`, 977,257 bytes, SHA-256 `c0a7c5b5000e8193d3e0bd8615733f453f01e779dd1f9026c6d50c7e09b9843e`.
- Thumbnail retry gates remain closed: 32 candidates before `2026-12-01T06:57:55.671Z UTC`, OSEN before `2026-12-06T03:44:56.188Z UTC`. No retry attempted. After the gates, require actual `shouldRetryThumbnailFetch`, per-record cooldown, six-hour offset and max 12.
- Preserve 273 legacy shared thumbnail IDs/URLs and all 1,011 existing discovery records' `thumbnailUrl` and `thumbnailMetaFetch` fields. Current videoThumbnailAudit: 189 candidates, direct URL 0, nested URL 0, missing 97, repeated unverified wrapper 91, provenance image 1, archived videos 20/20 matching.
- Direct public Pages visual QA and Android Chrome physical-device QA remain unverified; no real browser or physical-device session was performed.


## 2026-11-30 19:49 KST — PR #131 merge, 888-run inventory and pre-slot checkpoint

- Live GitHub main was re-read and matches `105a6b44150fb677177caeed9e78b60a23f6b9b7`. PR #131 is merged at this exact SHA. PR #129/#130/#131 are merged; PR #92/#93/#94 remain open and untouched (no auto-merge, rebase, or branch update).
- All seven operating documents were fetched from main before this checkpoint. Current repository Actions inventory was paged through all 9 pages: pages 1–8 each returned 100 runs and page 9 returned 88; 888 unique run IDs total. Latest overall run is PR verification #207 (run ID `46397522472`, event `pull_request`, success, exact head `28a70134fc3737c0f45944ab74d0837e8f9f71bb`). It is not a Production schedule sample.
- PR #129 CI #205 / run `46397074066` and PR #130 CI #206 / run `46397235719` passed 285/285 and committed archive validation before their merges. PR #131 exact head `28a70134fc3737c0f45944ab74d0837e8f9f71bb`; CI #207 / run `46397522472` completed successfully. Its job log confirms Unit tests 285/285 (0 failures) and Validate committed archive data passed: 1,027 discovery candidates and 220 schema-valid run logs. PR #131 merge SHA is `105a6b44150fb677177caeed9e78b60a23f6b9b7`.
- The full 888-run inventory contains no Production run newer than #649. Production #649 (run ID `46352203809`) remains event=schedule, conclusion=success. Its run-log `data/run-logs/46352203809.json` confirms `trigger=github_schedule`, `scheduleExpression=17 * * * *`, queued `2026-11-30T04:16:30.000Z`, started `04:16:36.000Z`, finished `04:17:20.094Z`, queueDelayMs=6,000, durationMs=44,094. News fetched=38, uniqueIncoming=30, added=2, deduplicationComparison 38→30 (8 collapsed). Google/Bing/Newsis source outcomes are success/success/success with itemsSeen 3/35/0; queryFailures is empty. Validation passed and deployment outcome is success.
- Production #649 data refresh commit is `dbabc8bb06583d1214014813dfd08830f22c4568`; finalized run-log commit is `d7a24929e7ec52c6475189f90d5065d603803270`. Run-log file blob SHA is `5478cb4d1c9a06862ca689ed2e729f48550a7deb`. Workflow steps for collection, validation, artifact upload, Pages deploy and run-log finalization all succeeded.
- Pages artifact #649: ID `15346078759`, name `github-pages`, 977,257 bytes, created `2026-11-30T04:17:02Z`, not expired at inspection; digest SHA-256 `c0a7c5b5000e8193d3e0bd8615733f453f01e779dd1f9026c6d50c7e09b9843e`. Cron workflow file still contains exactly `17 * * * *`; Gemini-free Production is unchanged.
- At 19:49 KST the requested 20:17, 21:17 and 22:17 KST slots are still in the future. Keep all three pending. After each slot, re-fetch the complete Actions inventory and require Production event=schedule plus run-log `trigger=github_schedule` and exact `scheduleExpression=17 * * * *`. If no matching run is observed, record only unobserved/not run; do not infer a cause. Exclude push and pull_request events from schedule samples. For each actual schedule compare queueDelayMs, durationMs, per-source outcomes and item counts, fetched/uniqueIncoming/added/deduplicationComparison, validation, Pages deployment and artifact digest.
- Thumbnail gates remain closed: 32 designated candidates cannot be retried before `2026-12-01T06:57:55.671Z UTC`; OSEN cannot be retried before `2026-12-06T03:44:56.188Z UTC`. No retry was attempted. After each gate opens, use actual `shouldRetryThumbnailFetch`, per-record cooldown, six-hour offset rotation and max 12. Preserve the 273 legacy shared thumbnail IDs/URLs and all 1,011 existing records' `thumbnailUrl`/`thumbnailMetaFetch` fields. No data or collector code was changed in this documentation checkpoint.
- Keep prohibitions: no Google News wrapper decoding, scraping, guessed video IDs, or access-limit bypass. Direct public Pages visual QA and physical Android Chrome QA remain unverified because no actual browser/device session was performed.


## 2026-11-30 22:07 KST — schedule slot audit after 20:17 and 21:17

- Re-read all seven operating documents from current main `addfa1ebb6cffe5523abeae1ef36751669c56aee` before this audit. GitHub main still matched that SHA at audit start. Open PRs are #92, #93 and #94; all remain open and untouched. No auto-merge, rebase, or branch update was performed. Workflow schedule remains exactly `17 * * * *`.
- Re-fetched the entire Actions inventory through every page: 9 pages (8×100 + 90), 890 unique run IDs. Latest overall run #209 / `46404264117` is `pull_request`, success, exact head `0dc20726a91d28bca01ea4d7e6a6f0df07e9a521`; it is not a Production schedule sample. Latest Production run remains #649 / `46352203809`, event=`schedule`, success. No Production schedule run exists in the complete inventory for the requested 20:17 or 21:17 KST slots as of 22:07 KST; record both as not observed/not run, with cause unknown. The 22:17 KST slot is still in the future and remains pending. Do not infer why any slot is absent.
- Only actual `event=schedule` Production records were used for the comparison below; push and pull_request records are excluded. The three latest available schedule records are #647, #648 and #649. #647 (run `46286905354`): queued 2026-11-29T16:57:51Z, started 16:57:56Z, finished 16:58:43.011Z; queueDelayMs=5,000, durationMs=47,011; Google success 44 items, Bing partial 40 items (one query failure; HTTP 200 text/html from www.bing.com, redirected), Newsis success 0; fetched=84, uniqueIncoming=73, added=19, deduplicationComparison before=84/after=73/collapsed=11; validation passed; Pages deployment success.
- #648 (run `46321800635`): queued 2026-11-29T23:10:04Z, started 23:10:09Z, finished 23:10:46.457Z; queueDelayMs=5,000, durationMs=37,457; Google success 43 items, Bing partial 38 items (two query failures; HTTP 200 text/html from www.bing.com, redirected), Newsis success 0; fetched=81, uniqueIncoming=74, added=3, deduplicationComparison before=81/after=72/collapsed=9; validation passed; Pages deployment success.
- #649 (run `46352203809`): queued 2026-11-30T04:16:30Z, started 04:16:36Z, finished 04:17:20.094Z; queueDelayMs=6,000, durationMs=44,094; Google success 3 items, Bing success 35 items, Newsis success 0; fetched=38, uniqueIncoming=30, added=2, deduplicationComparison before=38/after=30/collapsed=8; queryFailures empty; validation passed; Pages deployment success. Across these three actual schedule samples, Google success 3/3, Bing success 1/3 (partial 2/3), Newsis success 3/3 (zero items in all three). Nmixx YouTube collector was skipped in all three run logs; do not count it as a source failure.
- Production #649 data commit `dbabc8bb06583d1214014813dfd08830f22c4568` contains refreshed collection/discovery/improvement/news/quality/run-log data. Final timing/run-log commit `d7a24929e7ec52c6475189f90d5065d603803270` updates the finalized run log. Run-log file blob SHA: `5478cb4d1c9a06862ca689ed2e729f48550a7deb`. No newer Production run or data-refresh commit was found in the full Actions inventory at this checkpoint.
- Pages artifact #649: `github-pages`, artifact ID `15346078759`, 977,257 bytes, not expired at inspection; SHA-256 `c0a7c5b5000e8193d3e0bd8615733f453f01e779dd1f9026c6d50c7e09b9843e`. Production #649 job steps for collection, validation, artifact upload, Pages deployment and run-log finalization all succeeded.
- Retry/data protections unchanged: 32 thumbnail candidates remain blocked until `2026-12-01T06:57:55.671Z UTC`; OSEN remains blocked until `2026-12-06T03:44:56.188Z UTC`. Do not retry before those exact gates. Afterward require actual `shouldRetryThumbnailFetch`, per-record cooldown, six-hour offset rotation and max 12. Preserve all 273 legacy shared thumbnail IDs/URLs and the 1,011 existing records' `thumbnailUrl`/`thumbnailMetaFetch` fields. No archive data or collector code was changed during this documentation audit.
- Gemini-free Production and hourly cron are unchanged. No Google News wrapper decoding, scraping, guessed video IDs, or access-limit bypass. Direct public Pages visual QA and physical Android Chrome QA remain unverified because no actual browser/device session was performed.


## 2026-12-01 08:13 KST — full Actions audit after 20:17/21:17/22:17 slots

- Re-read all seven operating documents from the live main before this checkpoint. GitHub main before this documentation branch was `1684383f97cf67634188b319675b63e04c8198e1`; its parent data-refresh commit is `af67dbea25ad34d727e5f9e259f86798c3616d19`. Current main at audit time was `1684383f97cf67634188b319675b63e04c8198e1`, the Production #650 run-log finalization commit.
- Queried the complete repository Actions inventory through all 9 pages: pages 1–8 returned 100 runs each and page 9 returned 94; 894 unique run IDs, matching GitHub's total_count=894. The three requested Korea-time Production schedule slots 20:17, 21:17 and 22:17 KST on 2026-11-30 have no matching `event=schedule` Production runs in the complete inventory. Record each as not observed/not run; cause unknown. Do not infer a cause. Push and pull_request runs are excluded from scheduled evidence.
- The next observed Production schedule run is #650 / run ID `46453864987`, event=`schedule`, status=completed, conclusion=success, created `2026-11-30T15:44:54Z` (2026-12-01 00:44:54 KST), head `9352e31d962ccf32742096793ca514b5cffb3179`. Do not assign it to one of the missing 20:17/21:17/22:17 slots: the run log does not contain a nominal scheduledAt field. Its persisted log `data/run-logs/46453864987.json` verifies `trigger=github_schedule` and exact `scheduleExpression=17 * * * *`.
- Production #650 run-log: startedAt `2026-11-30T15:44:58.000Z`, finishedAt `2026-11-30T15:45:40.343Z`, queueDelayMs=4,000, durationMs=42,343, status=partial, mode=production. News source outcomes: Google success 19 items; Bing partial 33 items (one query failure, query `오해원 방송`, HTTP 200 but text/html from `www.bing.com`, redirected; no retry attempted); Newsis success 1 item. NMIXX YouTube source was skipped and is not a source failure. News totals: fetched=53, uniqueIncoming=49, added=13, duplicates=4; deduplicationComparison before=53, after=48, collapsed=5. Validation passed with no errors. Per-query news collection recorded six query metrics; Google query candidates=19, Bing candidates=33, Newsis publisher candidates=1.
- Production #650 job `141971401892` completed successfully. Unit tests, collection, validation, Pages artifact upload, Pages deployment and run-log finalization all succeeded. Data-refresh commit: `af67dbea25ad34d727e5f9e259f86798c3616d19`. Run-log finalization commit / current main: `1684383f97cf67634188b319675b63e04c8198e1`. Changed data paths were collection-status, discovery, improvement-cycle, news-collection-status, quality-metrics, query-failure-history and run-logs.
- Pages artifact #650: ID `15395755864`, name `github-pages`, 1,022,750 bytes, not expired at inspection; GitHub artifact digest `sha256:6535d8dd11e753ad12fa32927f4b41efb4e84d2648eacd680885643c9ed91667`. The job's Deploy to GitHub Pages and artifact upload steps both succeeded. This verifies the workflow deployment, not a direct visual/browser inspection of the public site.
- Current quality metrics report 1,038 discovery candidates; videoThumbnailAudit: 190 discovery video candidates, 0 explicit YouTube URL candidates, 0 nested explicit URL candidates, 98 unresolved missing thumbnails, 91 unresolved repeated unverified thumbnails, 1 unresolved provenance image, and 20/20 archived videos with matching YouTube thumbnails. The prior baseline was 189 candidates / 97 missing; keep the new observed metrics distinct rather than treating the one-record increase as a retry result.
- Thumbnail protections remain in force. The 32-candidate retry gate is `2026-12-01T06:57:55.671Z UTC`; OSEN remains blocked until `2026-12-06T03:44:56.188Z UTC`. No designated video-thumbnail retry was initiated in this audit. After each gate, use actual `shouldRetryThumbnailFetch`, each record's cooldown, six-hour offset rotation and max 12; do not override. Production #650's five thumbnail enrichment attempts belong to news-article metadata enrichment, not the designated 32 video-thumbnail retry set. Preserve the 273-record legacy shared-thumbnail group and the 1,011 pre-existing records' `thumbnailUrl` / `thumbnailMetaFetch` fields; this audit did not manually edit those records.
- Gemini-free Production and cron `17 * * * *` remain unchanged. PR #92/#93/#94 remain open and unmerged; no auto-merge, rebase, or branch update was performed. Public Pages direct visual QA and physical Android Chrome QA remain unverified because no actual browser/device session was performed.


## 2026-12-01 — post-Production #650 preservation comparison

- Compared `data/discovery.json` at pre-Production main `9352e31d962ccf32742096793ca514b5cffb3179` (blob `9217e20fd055a06a5d3719bdcac0f7a454859d58`) with the post-Production #650 dataset (blob `4077da36dbcad31979756ac29d015c3472d682bf`).
- Previous dataset: 1,027 records. Current dataset: 1,038 records. All 1,027 previous IDs remain; 11 records were added; 0 were removed.
- Across all 1,027 shared records, `thumbnailUrl` and `thumbnailMetaFetch` are byte-for-byte value-equivalent (0 changed records). This includes the 1,011 user-designated existing records.
- The legacy shared-thumbnail group remains exactly 273 records with the same URL and the same 273 record IDs. The Production refresh did not alter that legacy group.
- These are verified field-level comparisons, not assumptions based only on the collector's no-delete policy.

## 2026-12-01 — Metadata-only video URL extraction and Newsis diagnostics

- Decision: recognize literal HTTPS YouTube URLs embedded in public metadata text/HTML, in addition to complete URL-valued fields. This closes a metadata-parsing gap without following redirects or decoding opaque Google News wrappers.
- Boundary: a Google News wrapper, URL-encoded destination, title suffix, or bare https://youtu.be source-domain hint is not a video URL. Only a complete valid YouTube URL with a valid video path/ID is accepted.
- Decision: Newsis RSS relevance is based on visible text in title and description after removing HTML markup and URLs. Record title/description matches and image signals across direct publisher items; exclude unrelated articles from Haewon candidates.
- Search decision: dedicate one existing six-query rotation pack to photo/fansite discovery and two Newsis-specific public search queries. Keep the total at 36 unique phrases and do not add direct crawling.
- Preservation: do not edit discovery/video archive data or existing thumbnail assignments in this feature. Preserve the 273-record shared-image group.


## Decision — preserve existing thumbnail metadata (2026-12-02)

- Existing discovery records are immutable with respect to `thumbnailUrl` and `thumbnailMetaFetch` during routine collection. The incoming duplicate may add other provenance/search metadata but may not replace these two fields on an existing ID.
- Thumbnail enrichment must receive a protected-ID set derived from the pre-run discovery dataset. Both publisher-RSS image validation and article OpenGraph enrichment must skip protected IDs.
- Before writing `data/discovery.json`, compare every pre-run ID's exact field presence and values for `thumbnailUrl` and `thumbnailMetaFetch`; abort the run if any change or deletion is detected. New IDs remain eligible for normal enrichment.
- Production #653 demonstrated why this is required: four old fetch timestamps changed and one previously empty thumbnail URL was assigned. Preserve this exception in history; do not retroactively call it unchanged.
- Preserve the 273-record legacy shared-image group. No automatic delete or group rewrite is permitted.

## 2026-12-02 — existing thumbnail metadata immutability

- Live main at cycle start: `46750e8cf7390d59cc97d018fc87cdfd2024692c`. PR #92/#93/#94 were rechecked OPEN and left untouched. Full Actions inventory: 909 runs across 10 pages (9×100 + 9); no 2026-12-02 17:17 KST scheduled run can be claimed yet because audit time was 08:23:43 KST. The slot is future; verify later with event=`schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`.
- PR #142 is merged at `a2d16ff71ea0f455f32f0c19dc8288c10bb03b99`; exact-head CI #46603576023 passed 291/291 Unit tests and Validate committed archive data. Production #653 / run `46765642204` is `event=push`, success, not a schedule sample. Data commit `068a626afa75797cfb41b356b5e926a4bcf584e6`; Pages artifact `15550901068`, 1,050,263 bytes, SHA-256 `7ed6b2a219b650506854ecc38d2d3cc96b49ec45a7e8acb87e7ce97cd04531b1`.
- Production #653 was partial: Google 1 candidate with four HTTP 429 query failures, Bing 19, Newsis RSS 100 direct HTTPS articles / 0 relevant candidates. Newsis title matches 0, description matches 0, excluded unrelated 100; 100 RSS items carried 130 direct image signals, but these are not 130 relevant photo candidates. `searchPack=4`, not the dedicated photo pack. Photo-query yield and photo-specific source-host diversity remain unmeasured.
- Video metrics remain 190 discovery video candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified thumbnails; archived videos 20/20 retain matching YouTube thumbnails. Overall verified publisher-host diversity is 58; this is not a photo-only host metric.
- Field-level diff for Production #653 showed four pre-existing `thumbnailMetaFetch.fetchedAt` refreshes and one previously empty `thumbnailUrl` assignment. Thus the previous claim that all existing thumbnail metadata was unchanged is false; record this as a preservation exception. The 273-record shared-image group remains the protected legacy group and must not be deleted or rewritten.
- New fix branch `fix/preserve-existing-thumbnail-metadata-20261202`: make prior `thumbnailUrl` and `thumbnailMetaFetch` authoritative during duplicate merges; pass existing IDs as protected IDs to both publisher RSS and OpenGraph thumbnail enrichment; add a runtime field-level invariant before writing discovery data; expose preservation counts in `news-collection-status.json`; add regression tests. This protects all pre-existing discovery IDs, including the 273 shared-image records, while allowing enrichment of genuinely new records. Verify exact-head CI before any merge.
- Not yet verified: PR/CI/merge/Production for this fix; next 17:17 KST schedule execution; new photo pack results; photo-specific host diversity; any explicit YouTube URL recovery; direct browser and Android visual QA.


## Verification result — immutable thumbnail fields

- PR #143 merged at `98ac65399f6d8ffa82a6e05bce34f50ca159943`; exact-head CI #46769526283 passed 294/294 and archive validation.
- Production #654 invariant checked all 1,042 existing discovery records with 0 changed `thumbnailUrl`/`thumbnailMetaFetch` fields. The discovery blob SHA stayed identical across the run. Historical Production #653 mutations remain documented as a prior exception, not silently rewritten.
- Existing records are protected by ID during both RSS image verification and article metadata enrichment. Merge semantics preserve even intentionally empty legacy thumbnail URLs and metadata.

## 2026-12-02 — PR #143 merged and preservation verified

- PR #143 (`fix: preserve existing thumbnail metadata across discovery refresh`) merged by squash as `98ac65399f6d8ffa82a6e05bce1af39357f8781b`. Exact-head CI #46769526283 passed 294/294 Unit tests and `Validate committed archive data` at HEAD `010052e93cd147b3b2ac56e42be34f50ca159943`.
- Production #654 / run `46769597717` completed successfully. It was `event=push` with persisted run-log `trigger=github_push`; do not count it as a scheduled sample. Data commit `dea4addd48e0a3904c38080d48a04139f3cd996e`; run finalization commit `9cb4376150b291ae916cc21a39d0b4b557f075a6`.
- Pages artifact `15551637843` (`github-pages`), 1,057,421 bytes, SHA-256 `809fc77ab19ba90cda277c282cfb10d48d313a9f313a83c2f1ad53035791b892`; upload, metadata wait, deploy and finalization steps all succeeded.
- Runtime preservation invariant reports `checkedRecords=1042`, `changedRecords=0`, `protectedExistingIds=1042`, fields `thumbnailUrl` and `thumbnailMetaFetch`. The `data/discovery.json` blob is byte-identical before/after Production #654: `056784168006b2d1f1b5d54eecb1e607e1e38c06`. The 273-record legacy shared-image group remains `assignments=273`; automatic deletion/replacement remain false. This proves the historical #653 exception did not recur in #654; it does not retroactively erase the four metadata timestamp changes and one URL assignment in #653.
- Production #654 collection status success: Google 2, Bing 19, Newsis 0; fetched 21, unique 19, added 3. Newsis feed 100 direct HTTPS items, 0 relevant candidates, title matches 0, description matches 0, 100 excluded unrelated items and 130 raw image signals. `searchPack=4`; photo pack was not run. Photo-specific query yield/host diversity remain unverified.
- Video: 190 discovery candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified; archived videos 20/20 have matching thumbnails. Overall publisher-host count 58 is not a photo-specific host-diversity measure.
- At audit time 2026-12-02 08:25 KST, the requested 17:17 KST slot was still future. Record it as not yet observed, not failed and not successful. Verify later only with Actions `event=schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`.
- Open PR #92/#93/#94 remain untouched. Direct browser visual QA and Android physical-device QA remain unverified.

## 2026-12-02 — dedicated photo-pack schedule selection

- Keep the six-query photo pack at `SEARCH_PACKS[3]`.
- Run it only for the Production schedule event at KST hour 17 when the workflow's exact schedule expression is `17 * * * *`. This isolates the target 17:17 KST slot and avoids running the photo pack on every afternoon hourly schedule or on push events.
- All other scheduled/push runs continue the date/slot-based rotation across the five non-photo editorial packs.
- Do not count an external search-engine preview as a Production execution. Photo source-host diversity must be measured from the actual run's query results and photo/image provenance, not the overall article host count.
- This change does not alter cron, source permissions, thumbnail assignment policy, or archive data.

## 2026-12-02 — PR #145 and Production #655 verification

- PR #145 merged as `f0f67b6f3630f3441208aa743764003f6a4f048b`. Final exact-head CI was run #229 / `46774677321` at HEAD `3a322b47a5ea762783e2c135596d09e281f4ad2c`: 296/296 Unit tests passed and committed archive validation passed. The first CI attempt at earlier HEAD failed one new test due to an over-escaped Newsis hostname regex; the test was corrected and the later exact-head run passed.
- Production #655 / run `46774739323` succeeded with Actions event=`push`; persisted run-log trigger=`github_push`. Data commit `4a07ff03d076d1c90ed5b8785584dd6fd4d7568b`; finalization commit `e36007a405244f6d60847bcf219d64358d729cbe`.
- Pages artifact `15554240814` (`github-pages`), 1,065,638 bytes, SHA-256 `eb9231d61325b63aa00facdd9664bc6c46f7f080f5cac2dcd5819cd7bb7cb4da`; all Production job steps including Pages deploy and run-log finalization succeeded.
- Production #655 remained on `searchPack=4`; photo pack index 3 was not executed. Newsis feed: 100 direct HTTPS items, 0 relevant candidates, 0 title matches, 0 description matches, 100 excluded unrelated items, 129 raw image signals. Raw image signals are not relevant photo candidates.
- Video audit: 190 discovery candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified thumbnails; archived videos 20/20 retain matching thumbnails.
- Preservation invariant: 1,042 existing records checked, 0 changed `thumbnailUrl`/`thumbnailMetaFetch` fields, 1,042 protected IDs. Discovery Blob SHA remains `056784168006b2d1f1b5d54eecb1e607e1e38c06`; 273 shared-image records remain intact.
- Full Actions inventory after merge: 916 runs across 10 pages (9×100 + 16), 916 unique IDs. Open PR #92/#93/#94 remain open and untouched.
- At 2026-12-02 08:59:57 KST, the target 17:17 KST scheduled run remained in the future. It is NOT OBSERVED, not failed and not successful. Count the photo pack only when Actions event=`schedule`, persisted trigger=`github_schedule`, and scheduleExpression=`17 * * * *` all match.
- Pending: actual 17:17 photo-pack Production run; six per-query candidate/unique-URL metrics; article-host and image-host diversity; relevance review; any explicit YouTube URL recovery.

## 2026-12-02 — verified fancams and official photo-link intake

- Baseline main at cycle start: `98868fb6e80601fd3f27cd006a49dbdf88206a4d`. Full Actions inventory: 917 runs over 10 pages (9×100 + 17), 917 unique IDs. Open PR #92/#93/#94 remain open and untouched.
- Latest completed Production at baseline: #655 / run `46774739323`, event=`push`, persisted trigger=`github_push`, success. It is not a scheduled sample. Data commit `4a07ff03d076d1c90ed5b8785584dd6fd4d7568b`; final run-log commit `e36007a405244f6d60847bcf219d64358d729cbe`; Pages artifact `15554240814`, 1,065,638 bytes, SHA-256 `eb9231d61325b63aa00facdd9664bc6c46f7f080f5cac2dcd5819cd7bb7cb4da`. All Production job steps including Pages deploy and finalization succeeded.
- Root cause confirmed in source: automated YouTube Atom collection remains disabled by `SOURCE_POLICY.md` / `COLLECTION_RULES.md`; YouTube Data API lifecycle is disabled; `data/videos.json` contained 20 records; `data/photos.json` was empty. JYP and Instagram remain manual-link-only. No robots/terms restriction was bypassed and no automated YouTube/JYP scraping was enabled.
- Manually curated seven directly verified broadcaster fancam records from the public verified KBS Kpop and M2 YouTube result pages. `data/videos.json` increases from 20 to 27 (+7); all seven have direct YouTube watch URLs, channel attribution, `origin=broadcaster-official`, and YouTube thumbnail URL patterns. Publication dates are stored at UTC midnight only as date-normalized values; each description explicitly says the exact publication time was not verified.
- Added two manually verified JYP/NMIXX official photo-post links to `data/photos.json` (0→2): Notice #570 (2026-09-30) and #554 (2026-09-29). These are source-page links, not copied image files or embeddable preview assets. JYP remains manual-link-only; no automatic page extraction is authorized.
- Registered `manual-youtube-curation` as `kind=manual-link`, `policy=manual-link-only`; this does not enable YouTube automated collection.
- UI now distinguishes disabled automatic YouTube feed collection from manually curated broadcaster fancams, labels broadcaster-origin videos, removes the incorrect static "0 photo links" statement, and reads measured video-thumbnail response checks from `quality-metrics.json`.
- Quality metrics now HEAD-check every archived video thumbnail URL and report image-content-type success count/rate separately from URL-pattern coverage. This is a real response check; it is not yet measured until the next Production run.
- Added `tests/curated-content.test.mjs` to protect the seven video and two photo-link records, and a quality-metrics test to distinguish successful image responses from non-image/404 results. Exact-head CI and Production verification are pending.
- Still unverified: whether all seven YouTube thumbnail URLs return image content in GitHub Actions, browser rendering on mobile, and whether additional approved public sources can be added without changing protected source permissions.

## 2026-12-02 — PR #147 merged; Production #656 content and thumbnail verification

- PR #147 merged as `24f1f69795e0fdce7a8b06e8d56a84843590f369`. Final exact-head PR CI run #233 / `46779702773` at HEAD `0a24f45565e341d087f90305743b9ddb276c5267`: 300/300 Unit tests passed and Validate committed archive data passed. Earlier CI at HEAD `5d7108a44f5278d61b1bee333ecf3a2009c6ee36` failed because `tests/archive-data.test.mjs` expected 4 fetch calls after `quality-metrics.json` became a fifth optional file; the test was corrected, then exact-head CI passed.
- Production #656 / run `46779780019` completed successfully, Actions event=`push`, persisted run-log trigger=`github_push`. It is not a scheduled photo-pack run. Merge HEAD `24f1f69795e0fdce7a8b06e8d56a84843590f369`; data commit `9ab32965678e5002f73838604295595773860d10`; final run-log commit / current main `fe03c606a2d3ce173007325e7188a859fbdddbae`.
- Pages artifact `15557350209` (`github-pages`), 1,083,551 bytes, SHA-256 `813cecd945dd3c86eda9b6e02438abd2f24677b6c215da6b8255cdc15fbeb92c`. Production job succeeded through artifact upload, Pages deploy and final run-log finalization.
- Persisted archive content: `data/videos.json` contains 27 videos (20 previous + 7 manually curated verified broadcaster fancams); `data/photos.json` contains 2 official JYP photo-post links. The 7 new records are manual curation, not automated YouTube search results. Official YouTube Atom/API collection remains disabled by policy; Production #656 source `nmixx-youtube` outcome was skipped.
- Actual YouTube thumbnail HTTP response check: 27/27 unique URLs returned HTTP 200 with `image/jpeg`; success rate 100%; 0 broken, 0 non-image, 0 unreachable, 0 rate-limited. All 27 archived videos have matching YouTube thumbnail URL IDs. This verifies HTTP image responses, not a human visual comparison of each image's content.
- Photo entries are link-only records to official Notice #570 (2026-09-30) and #554 (2026-09-29). No image binaries were copied/rehosted; no JYP scraping or preview embedding was enabled. The website's photo-post list now has two original-source links, not two locally displayed photo previews.
- Newsis on Production #656: 100 direct HTTPS feed items, 0 relevant candidates, 0 title/description matches, 100 excluded unrelated items, 125 raw image signals. Raw signals are not relevant Haewon photos. Active `searchPack=4`; the six-query photo pack (index 3) was not executed. The target 17:17 KST schedule remains NOT OBSERVED until an Actions `event=schedule`, run-log `trigger=github_schedule`, and exact `scheduleExpression=17 * * * *` all match.
- Preservation: current `data/discovery.json` SHA remains `056784168006b2d1f1b5d54eecb1e607e1e38c06`, unchanged from the prior verified baseline; 1,042 discovery records remain. Quality metrics still report the 273-record legacy shared-image group, with automatic deletion/replacement false.
- Full Actions inventory after Production #656: 920 runs across 10 pages (9×100 + 20), 920 unique IDs. Open PR #92/#93/#94 remain open and untouched.
- Still unverified: direct visual browser/mobile QA; photo preview assets/embedding permission; automated YouTube search remains unavailable under current source policy; no automatic new video or photo ingestion occurred in Production #656.


## 2026-12-02 — Keep automated YouTube collection disabled; expand manual verified links
- Decision: retain the existing source policy. Do not re-enable NMIXX/broadcaster Atom feeds or YouTube page scraping; the public robots rules and Terms do not establish permission for this archive's automated collector.
- Decision: keep YouTube Data API search disabled until a compliant 30-day data refresh/deletion lifecycle is implemented and reviewed.
- Approved within existing manual-link policy: add four individually verified broadcaster fancam records from verified KBS Kpop and M2 channels. Archive count increases from 27 to 31; artist-official remains 20 and broadcaster-official becomes 11.
- No photo preview URL was added. JYP Notice #570 exposes CloudFront original-image links, but their observed size and the absence of a documented preview derivative/embedding permission are insufficient to treat them as preview assets.
- No change to protected source/security policy, workflow schedule, permissions, secrets, or automated source allowlist.


## 2026-12-02 — Production #657 outcome and preservation
- PR #149 merged after exact-head CI #234 passed 300/300 tests and committed archive validation.
- Production #657 Actions completed successfully and Pages deployed, while the run log is correctly classified as `partial` due to three Bing RSS HTTP 200 HTML redirects. Preserve this distinction; do not count HTML as RSS success.
- The new archive baseline is 31 videos: 20 artist-official and 11 broadcaster-official. All 31 unique YouTube thumbnail URLs passed HTTP 200 image/jpeg checks (100%).
- Discovery data remains 1,042 records with the 273-record shared legacy thumbnail group unchanged. No existing `thumbnailUrl` or `thumbnailMetaFetch` records were intentionally modified.
- No YouTube automated-access permission or JYP photo preview permission was added. Keep both source boundaries unchanged.
- 17:17 KST photo-only schedule observation remains outstanding; do not substitute Production #657 push run.


## 2026-12-02 — Do not misclassify earlier schedule run; add diagnostic-only Bing telemetry
- Run #651 is a genuine scheduled Production run with all three metadata identifiers (`event=schedule`, `trigger=github_schedule`, `scheduleExpression=17 * * * *`), but it started at 15:56 KST on 2026-12-01 and used the previous brand/editorial pack. It does not satisfy the requested post-17:17 KST photo-pack sample.
- At 10:42 KST on 2026-12-02, today's 17:17 KST run is still in the future. No schedule, cron, or collection policy change is approved or made.
- Decision: add only diagnostic fields to future Bing HTML failure records: response path (without query), response body byte count, SHA-256 digest, and allowlisted coarse challenge markers. Do not store response bodies, retry, proxy, change user-agent, or bypass access controls.
- Decision: retain JYP photo links as link-only. No provider-approved derivative/embedding permission was established from official Notice/Gallery pages.
- Keep 273 legacy shared image assignments and all 1,042 existing `thumbnailUrl`/`thumbnailMetaFetch` values protected. No protected data or source-policy changes in this branch.


## 2026-12-02 — Production #658 verification and pending photo run
- PR #151 merged only after exact-head CI #236 passed 302/302 tests and archive validation. Production #658 and Pages deployment succeeded; sanitized run log is `success`.
- Production #658 used the non-photo search pack. It cannot satisfy the photo-only measurement requirement even though its Newsis RSS contained 124 raw image signals; zero were relevant Haewon candidates.
- No photo preview URL added. Official JYP Notice/Gallery pages do not provide a documented reuse permission or distinct approved preview derivative in the evidence reviewed.
- Preserve `data/discovery.json` unchanged (1,042 records, SHA `056784168006b2d1f1b5d54eecb1e607e1e38c06`), including 273 shared legacy image records and all existing `thumbnailUrl`/`thumbnailMetaFetch` values. The file has 1,007 thumbnailUrl properties and 968 thumbnailMetaFetch properties; preserve both populated and absent states.
- At 10:51 KST today's 17:17 KST schedule was still future. Do not change cron or policy to manufacture a sample.
- Static artifact source is present and deployed, but visual screenshot failed; browser QA remains unverified.


## 2026-12-02 — Compliant Haewon video discovery path (PR preparation)
- Revalidated baseline: main parent used for this branch is `9a1f3897393d9f5a0c563719ef5bf4e973fd3620`; current archive baseline is 31 video records, 31/31 unique YouTube thumbnail URLs HTTP 200 `image/jpeg`, 2 official JYP photo source links, 1,042 discovery records and 273 protected shared-image records.
- Root cause remains unchanged: YouTube Atom/API automated collection is disabled under the existing source policy. No YouTube page scraping, hidden endpoint, API, proxy, user-agent change or access-control workaround was introduced. Protected `SOURCE_POLICY.md`, `COLLECTION_RULES.md`, `SECURITY_POLICY.md` and Gemini rules were not modified.
- Added an experimental six-query Haewon/NMIXX fancam search pack using only the already-configured Google News RSS and Bing News RSS discovery workflow. Exact direct HTTPS YouTube URLs are accepted only when explicitly disclosed in Bing RSS item metadata; Google News wrapper URLs are not decoded.
- Direct YouTube and youtu.be URLs are now classified as video destinations, not publisher article pages. This prevents publisher-thumbnail enrichment from fetching YouTube watch pages. Candidate videos remain unverified until review.
- The existing cron `17 * * * *` is unchanged. The exact 17:17 KST scheduled run remains the six-query photo pack; a separate 08:17 KST scheduled run selects the video pack. `workflow_dispatch` gains an optional `search_pack=video` choice for a bounded manual video-candidate run.
- No new video/photo records have been written by this branch yet. The 31-video baseline, 273 shared-image group and all existing `thumbnailUrl`/`thumbnailMetaFetch` values remain untouched. Actual candidate yield, unique video IDs, relevance and thumbnail HTTP results await a Production run.
- JYP photo posts remain link-only: no provider-documented preview derivative and reuse permission were established. The 17:17 KST photo sample has not yet occurred at this checkpoint; do not substitute a push run or earlier scheduled run.
- Branch: `feat/bing-rss-haewon-video-discovery-20261202`. PR, exact-head CI, merge, Production, data commit, Pages artifact and live visual QA are pending.


## 2026-12-02 — PR #153 / Production #659 final checkpoint
- PR #153 merged as `a0656809bf5b4934aee12defaadf7ecfd69d5f2b`. Exact PR HEAD `e25dc6879422f374be82aeb048d1062eae71f7a8`; exact-head CI #241 / run `46792704843` passed 305/305 tests and committed archive validation (31 videos, 2 photos, 1,042 discovery records).
- Production #659 / run `46792784620` was a `push` event, not a scheduled photo or video run. Workflow conclusion was success; run-log status was `partial`. Data commit `65b42c8f4dce123b4b9a4b500e3f3ccf218dc0dc`; final run-log commit/current main at this checkpoint `3ca45bb84ead28f339f57245928ce88486ea25f6`.
- Pages artifact `15562571905`: 1,111,615 bytes, SHA-256 `502ea42dd295534108245d223f4b9d6dd379476221ed6973d9888253c51cf083`; Upload Pages artifact and Deploy Pages steps succeeded.
- Production #659 selected search pack index 4, not video index 6 or photo index 3. Google News RSS: 2 candidates. Bing News RSS: 10 candidates, 1/6 successful queries and 5/6 failures. All five failures were HTTP 200 `text/html` from `www.bing.com/news/search`, 361 bytes, identical SHA-256 `67168c0a5fb64075b2f1922cd5adc20e6ea4f6c83c404707be1807f453f651ec`; coarse response markers were empty. No retry, proxy, user-agent change or bypass was attempted. Exact cause remains unclassified.
- Newsis RSS: 100 feed items, 100 direct HTTPS publisher links and 125 raw image signals, but 0 relevant Haewon candidates. Do not equate raw feed/image volume with relevant photo candidates.
- No new video IDs were captured: `data/videos.json` remains 31 records. The production status reported 2 added incoming candidates, but `data/discovery.json` remained 1,042 records with unchanged SHA `056784168006b2d1f1b5d54eecb1e607e1e38c06`; investigate the metric-vs-persisted-data meaning before treating those 2 as saved records. Existing 273 legacy shared-image assignments, 1,007 `thumbnailUrl` properties and 968 `thumbnailMetaFetch` properties remain unchanged.
- The new video pack has not yet run in Production. The separate 08:17 KST scheduled pass and manual `workflow_dispatch` choice `search_pack=video` are available; actual direct-URL yield, relevance and resulting thumbnail HTTP status remain unverified. Newly found videos remain unverified until reviewed. YouTube Atom/API collection remains disabled.
- The existing hourly cron `17 * * * *` is unchanged. Today's 17:17 KST photo-only scheduled run is still pending at this checkpoint; no qualifying run with `event=schedule`, `trigger=github_schedule`, and `scheduleExpression=17 * * * *` has yet been observed. Do not substitute Production #659.
- Photos remain 2 official JYP source links with no provider-approved preview derivative. No photo preview URL or source-policy change was made.
- Actions inventory: 932/932 unique runs across 10 pages. PR #92/#93/#94 remain open with original head SHAs `77a22fd2be82665684be6d401e31c086b1d440e0`, `72330ce466e684e3135f3838bd7847c57c8645a8`, and `79e00d01f8325374b9ad23005279382dba2dc4eb`; none was modified.
- Static `index.html` and `js/app.js` were inspected. The public Pages URL `https://uforpel.github.io/haewon-archive/` remained inaccessible to the independent web verifier, so live desktop/mobile visual QA is still unverified despite successful artifact deployment.
- Seven operating documents and SESSION_LOG now record this evidence. Protected source/collection/security/Gemini policies and existing archive data were not changed by PR #153.


## 2026-12-02 — Video dispatch and persistence checkpoint
- No source-policy or YouTube collection-gate change. Keep YouTube Atom disabled; the bounded video pack must rely only on permitted RSS metadata and explicit direct HTTPS YouTube URLs.
- Record `news.added` separately from persisted discovery growth. For Production #659, `news.added=2` did not correspond to a changed discovery file: 1,042 records and SHA `056784168006b2d1f1b5d54eecb1e607e1e38c06` remained unchanged. Root cause unresolved; do not reinterpret the two as saved records.
- No verified video-only dispatch or qualifying 17:17 photo schedule has been observed in this checkpoint.
## 2026-12-02 — Search context, persisted-addition metrics and protected legacy fields
- Decision: `getDailySearches()` defaults are environment-independent. Production entrypoints pass `GITHUB_EVENT_NAME`, `GITHUB_EVENT_SCHEDULE`, and `GITHUB_EVENT_INPUTS_SEARCH_PACK` explicitly. This prevents manual video dispatch inputs leaking into tests.
- Decision: `news.added` is the number of newly persisted Discovery records after merge/deduplication. `news.newUrlCandidates` records distinct incoming URLs not previously present. Do not equate the two.
- Decision: for protected records, preserve exact presence/value of `thumbnailUrl` and `thumbnailMetaFetch`. Optional-property absence is part of the legacy data contract.
- PR #156, #157 and #158 were merged only after exact-head CI passed. PR #92/#93/#94 remain open and untouched.
- Production #663 validated the revised behavior: 5 new URL candidates, 2 persisted additions, Discovery 1,053. The protected 1,042-record baseline and 273-record shared-thumbnail group remain intact.


## 2026-12-02 — Dedicated video schedule dispatch
- Decision: retain the hourly production cron `17 * * * *` without modification and add a separate daily scheduler at `17 23 * * *` UTC (08:17 KST). The scheduler sends an explicit `workflow_dispatch` input `search_pack=video` to the existing collector workflow.
- Rationale: the collector previously selected scheduled packs from the KST hour at job execution. Delayed GitHub schedule starts can make execution hour differ from intended slot; an explicit dispatch input makes video-pack selection deterministic.
- Scope: no changes to YouTube API/Atom gates, source policy, archive schema, existing video/photo/discovery records, or protected thumbnail fields. New dispatcher requires `actions: write` only to dispatch the existing workflow.
- Implementation branch: `fix/reliable-video-schedule-dispatch-20261202`; exact-head CI and production verification pending. PR #92/#93/#94 untouched.


## 2026-12-02 — Video dispatcher merge outcome
- PR #160 merged as `b9829d5aa8af0182411a266eefd94dd477edae8d` after exact-head CI #248 passed 311/311 tests and archive validation.
- Dedicated daily dispatch workflow is now on main for 08:17 KST; hourly `17 * * * *` production cron remains unchanged. First dispatch is pending.
- Production #665 / `46814664764` passed including Pages deploy, but it was a push/editorial pack 5 run, not a video dispatch. It persisted zero new Discovery records; archive remains 31 videos, 2 photos and 1,054 Discovery records.
- PR #92/#93/#94 remain untouched. Do not claim end-to-end video discovery until the scheduled dispatch and persisted video delta are observed.


## 2026-12-02 — Video/photo ingestion and thumbnail health improvement (PR pending)
- Live main at cycle start: `bd99b300de109e2e579b1e02ec38b2fe09b29c70`. Open PR #92/#93/#94 unchanged. Actions fully paged: 945 unique runs over 10 pages (667 push, 248 pull_request, 28 schedule, 2 workflow_dispatch); latest Production #665 was push-triggered, not the new dedicated video dispatch. The new 08:17 KST dispatcher merged at 14:06 KST on Dec 2, so first scheduled execution is Dec 3 08:17 KST. The Dec 2 17:17 KST photo slot is still pending at the time of this cycle.
- Found that the photo search pack only writes RSS items into discovery; it did not create a review queue or add approved photo links. Added `scripts/collect-photo-candidates.mjs` and `data/photo-candidates.json`: only Haewon-relevant items with photo signals and explicit HTTPS publisher article URLs are captured, marked `pending-review`; Google News opaque wrappers are excluded and curated `photos.json` is never auto-mutated by this script.
- Added `scripts/audit-video-thumbnails.mjs` and `data/video-thumbnail-health.json`: checks HTTPS ytimg host, HTTP status, final HTTPS URL and image content type; bounded concurrency 4; caches successful/failed checks for 7 days; records per-video status without failing collection on an individual thumbnail issue. New videos are checked immediately in the next Production run.
- Added four public-index video candidates to `data/videos.json` and `data/discovery.json`: `6-PP7-SWpE8`, `UzG-_hkOMio`, `APeuy3anC0E`, `AjnhBQezdRY`. Their preview images were visually inspected and show MBCkpop/M2/GOOD K broadcaster watermarks. The uploader channel IDs were not independently verified, so all four remain `origin=unverified`; no broadcaster trust is inferred from a watermark. One existing video candidate was already present and was not duplicated.
- Added one current public photo-article link to `photos.json`: SBS Star, 2026-12-02 Haewon airport photo article. Existing JYP official photo links were preserved.
- Branch `feat/video-photo-candidate-ingestion-20261202` adds the new scripts to the Production workflow and package scripts, preserves candidate channel labels during Discovery-to-video sync, and adds unit/workflow tests. Branch data baseline becomes 35 videos, 1,058 Discovery records and 3 curated photo links; thumbnail HTTP status remains pending until the new Production audit runs.
- No YouTube Data API or Atom feed enabled. PR #92/#93/#94 remain untouched. Exact-head CI, merge, Production and Pages verification pending.


## 2026-12-02 — Production #666 preservation failure and repair branch
- PR #161 merged at `86c3d11c92ee84e63d436af769ca86a736ac8d89`; exact-head CI #250 / run `46822848515` passed 317/317 tests and archive validation.
- Production #666 / run `46822907465` failed during `collect-news` at `assertExistingThumbnailFieldsPreserved`; Pages deployment was not reached. The failure run log `data/run-logs/46822907465-attempt-1-failure.json` was successfully committed to main and artifact `15576625724` uploaded.
- Root cause: one new direct video candidate was added as a separate Discovery record whose normalized title matched a pre-existing Google News wrapper record. The title-first deduplicator merged the two and removed one existing record ID, triggering the preservation invariant. No evidence indicates any legacy thumbnail URL was rewritten; the run stopped before the Discovery file write.
- Repair branch `fix/preserve-discovery-thumbnail-baseline-20261202`: remove the duplicate Discovery row while retaining the explicit YouTube URL and candidate provenance as nested `publicVideoCandidates` metadata on the existing wrapper record. Update `resolveYoutubeCandidates` to read nested candidate metadata directly, without inheriting the wrapper's thumbnail or decoding its opaque URL. This preserves the old record and its thumbnail fields while still allowing the direct URL to sync into `videos.json`.
- New regression test covers nested candidate resolution. PR #92/#93/#94 remain untouched. Repair CI and a clean Production/Pages rerun are pending.


## 2026-12-02 — Verified video/photo intake, PR #161–#163, Production #667–#668
### Implementation and CI
- PR #161 merged as `86c3d11c92ee84e63d436af769ca86a736ac8d89`; exact-head CI #250 / run `46822848515`: 317/317 tests passed, archive validation passed.
- Production #666 / run `46822907465` initially failed because a direct YouTube candidate duplicated a pre-existing Google News wrapper title and the title-first merge dropped one protected Discovery ID. Failure log `data/run-logs/46822907465-attempt-1-failure.json` was committed; failure artifact `15576625724`.
- PR #162 merged as `360c4d2d782125fd0fe40e652d539423ecb15906`; exact-head CI #253 / run `46823367143`: 318/318 tests passed, archive validation passed. Direct video candidate now lives in nested `publicVideoCandidates` metadata on the existing wrapper record; no opaque wrapper decoding and no deletion of the protected record.
- PR #163 merged as `cf857b410de2549c05be1553a1457f10b70246fc`; exact-head CI #254 / run `46823810239`: 318/318 tests passed, archive validation passed. Added verified OSEN and ChosunBiz photo article links for 2026-12-02; both existing JYP links preserved.
### Production and content state
- Production #667 / run `46823434229` succeeded including Pages deployment. It executed an editorial push pack, not a scheduled video/photo pack. It verified 35/35 video thumbnails with HTTP 200 and `image/jpeg`; photo candidate queue: 27 pending review. Discovery 1,057; videos 35; curated photos 3. News: 30 fetched, 27 unique incoming, 3 new URL candidates, 0 added; Bing only 3/6 queries succeeded due 200 text/html redirects to `www.bing.com/news/search`.
- Production #668 / run `46823879581` succeeded including Pages deployment. Artifact `15575629477` (`github-pages`, 1,154,841 bytes). News: 47 fetched, 42 unique incoming, 5 new URL candidates, 1 added; Google 8 candidates, Bing 39 candidates and 6/6 successful queries; Newsis feed successful but no relevant candidates. Curated photo links now 5; photo candidate queue 28 pending review; videos 35; Discovery 1,058. Thumbnail health remains 35/35 HTTP 200 `image/jpeg`, 0 failures. The 273 protected shared-image records remain unchanged.
- Four new video candidates are retained as `origin=unverified` because thumbnail watermarks do not independently verify uploader channel IDs. IDs: `6-PP7-SWpE8`, `UzG-_hkOMio`, `APeuy3anC0E`, `AjnhBQezdRY`. Videos remain 20 artist-official, 11 broadcaster-official and 4 unverified.
### Schedule evidence and pending checks
- Existing hourly cron remains `17 * * * *`. Contract test confirms only `event=schedule`, KST hour 17 and exact schedule expression `17 * * * *` select the photo pack; KST hour 8 with the same expression selects the video pack.
- The 2026-12-02 17:17 KST photo schedule has not occurred at this checkpoint (local checkpoint ~15:21 KST); no claim of a live photo schedule execution. Verify the exact event/trigger/expression and photo-candidate delta after 17:17 KST.
- Dedicated video dispatcher is merged at `.github/workflows/video-dispatch.yml` with `17 23 * * *` UTC (08:17 KST), but no dispatcher run has yet appeared in Actions. First post-merge run is due 2026-12-03 08:17 KST; verify downstream `workflow_dispatch` input `search_pack=video`, then compare persisted Discovery and video deltas.
- Actions inventory fully paged: 952 unique runs across 10 pages (669 push, 253 pull_request, 28 schedule, 2 workflow_dispatch). PR #92/#93/#94 remain open and untouched at original HEADs `77a22fd2be82665684be6d401e31c086b1d440e0`, `72330ce466e684e3135f3838bd7847c57c8645a8`, `79e00d01f8325374b9ad23005279382dba2dc4eb`.
- Main at this checkpoint before this documentation-only update: `781e5696bbd5f60f58bc953df285423d9df8c429`. Next improvement: surface the 28 pending photo candidates in a review UI, promote only source-verified entries to `photos.json`, and expand video candidates without promoting unverified channels.


## 2026-12-02 — Avoid duplicate video-pack execution at 08:17 KST (PR pending)
- Final code review found that the hourly `17 * * * *` schedule also selected `SEARCH_PACKS[6]` at KST hour 8, while the dedicated 08:17 KST dispatcher separately sent `workflow_dispatch search_pack=video`. Both could therefore launch the same video pack in one slot.
- Branch `fix/avoid-duplicate-video-pack-schedule-20261202` removes the KST-hour-8 scheduled-event override. The hourly schedule continues its normal rotating editorial pack at 08:17 KST; only the dedicated workflow_dispatch with explicit `search_pack=video` selects the video pack. The exact 17:17 KST photo schedule (`event=schedule`, KST hour 17, `17 * * * *`) remains unchanged.
- Added a regression test asserting the hourly 08:17 schedule is neither photo nor video pack, while explicit video workflow_dispatch selects pack 6. PR/CI/merge/Production verification pending. This correction is intended to avoid duplicate video collection at the first post-merge 08:17 KST run.


## 2026-12-02 — PR #164 merged: single explicit video pass at 08:17 KST
- PR #164 merged as `88fb75b90236badeb9b75dc0abaa81689fea4f15`; exact-head CI #256 / run `46824530360` passed 318/318 tests and committed archive validation.
- Root cause corrected: the hourly schedule previously selected video pack 6 at KST hour 8 while the dedicated dispatcher also dispatched video pack 6. Now the hourly 08:17 KST schedule remains on rotating editorial search; only the dedicated `workflow_dispatch` input `search_pack=video` selects video pack 6. The 17:17 KST photo-only condition is unchanged.
- Production #669 / run `46824603847` completed successfully, including Pages deployment. Pages artifact `15576652917` (`github-pages`, 1,164,268 bytes). Run-log: editorial pack 5, 46 fetched, 41 unique incoming, 3 new URL candidates, 0 added; Google 10 candidates and Bing 36 candidates, both six queries successful, Newsis feed successful but no relevant candidate count. Discovery 1,058; videos 35; curated photos 5; photo candidates 28 pending review.
- Video thumbnail audit: 35/35 HTTP 200, `image/jpeg`, 0 failures. Four new video records remain `unverified`; 273 protected shared-image records unchanged.
- Actions fully paged after merge: 957 unique runs across 10 pages (671 push, 256 pull_request, 28 schedule, 2 workflow_dispatch). No post-merge video dispatcher run observed yet.
- Current local checkpoint 2026-12-02 15:27 KST: today's 17:17 KST photo run is still in the future; verify actual `event=schedule`, `trigger=github_schedule`, `scheduleExpression=17 * * * *` and `searchPack=3` after it occurs. The first dedicated video dispatcher is due 2026-12-03 08:17 KST; verify downstream `workflow_dispatch` input `search_pack=video` and confirm the hourly editorial run did not also select video pack 6.
- Main before this documentation-only update: `28663e2c848a5bdac76d0a50144358c1a783eb7f`. PR #92/#93/#94 remain open at their original HEADs and untouched.


## 2026-12-02 — Photo candidate review UI and one source-verified promotion (PR pending)
- Starting main `b09fd90f128fccdf1aa89bcadc1bbfa9cbf3ea09`; PR #164 is merged as `88fb75b90236badeb9b75dc0abaa81689fea4f15`. Its guard keeps the hourly 08:17 KST run on the normal editorial rotation; only explicit `workflow_dispatch search_pack=video` selects the video pack. PR #92/#93/#94 remain open and untouched at their original HEADs.
- Actions fully paged: 957 unique runs / 10 pages (671 push, 256 pull_request, 28 schedule, 2 workflow_dispatch). Latest Production #669 / run `46824603847` succeeded, with successful Pages deployment and artifact `15576652917` (1,164,268 bytes). Production data baseline: Discovery 1,058; videos 35 (20 artist-official, 11 broadcaster-official, 4 unverified); curated photos 5; photo candidates 28 pending; video thumbnails 35/35 HTTP 200 `image/jpeg`, 0 failures; 273 protected shared-image Discovery records unchanged.
- Source verification: Newsen article `https://www.newsen.com/news_view.php?uid=202612020719453510` opened successfully and its article text identifies Haewon in the 2026-12-02 Gimpo Airport departure coverage. The article page includes photo attachments; its representative image URL `https://photo.newsen.com/news_photo/2026/12/02/202612020719453510_1.jpg` was opened successfully. Added one link-only curated entry `newsen-20261202-haewon-airport`; no image file was copied. The matching candidate is marked `published`, preserving its record and audit note. Other 27 candidates are not promoted without independent article/photo verification.
- Added `js/photo-candidate-review.mjs`, `js/photo-candidate-review-ui.mjs`, tests, a mobile-responsive review section, filters for pending/reviewed/published/all, live browser thumbnail load status, source links and duplicate detection against `photos.json`. Review labels stay in browser localStorage and do not silently publish or modify repository data.
- 2026-12-02 16:30 KST checkpoint: today's 17:17 KST photo schedule has not yet occurred; no live photo schedule claim. The first post-merge 08:17 KST video dispatcher is due 2026-12-03; no downstream `workflow_dispatch search_pack=video` execution observed yet. Both require post-execution verification of event, trigger, exact schedule expression and persisted data deltas.
- PR, exact-head CI, merge, Production and Pages for this feature remain pending at documentation checkpoint.


## 2026-12-02 — PR #165 merged; photo review UI live in Production #670
- PR #165 merged as `5bcf5f2f2f4baf53252102e505649b13d2220442` from exact head `f169eeeb3ad3b4fd19c83b35ac8fa94695cb0174`. Exact-head CI run #258 / `46834185252`: 321/321 unit tests passed; committed archive validation passed. First CI #257 / `46834071472` failed only because `tests/curated-content.test.mjs` still expected 5 curated photo entries; corrected expected count to 6 and reran the full exact-head CI successfully.
- Production #670 / run `46834290132` succeeded; run log `data/run-logs/46834290132.json` records `trigger=github_push`, validation passed, deployment outcome success. Pages artifact `15581476230` (`github-pages`) is 1,175,666 bytes; Deploy Pages step succeeded.
- Production #670 news collection: 53 fetched, 47 unique incoming, 5 new URL candidates, 1 added; Google 10, Bing 43, Newsis 0, no query failures. Discovery rose 1,058→1,059. Curated photos 5→6. Photo candidate queue 28→29 (28 `pending-review`, 1 `published`). Videos remain 35: 20 artist-official, 11 broadcaster-official, 4 unverified. Video thumbnails 35/35 HTTP 200 `image/jpeg`, zero failures. Protected 273 shared-image Discovery records unchanged.
- PR #165 added mobile-responsive photo candidate review UI: pending/reviewed/published/all filters; source links; actual browser thumbnail load success/failure display; duplicate URL protection; local-only review labels (no silent publication). One Newsen 2026-12-02 Haewon airport photo article was source-verified; representative image URL opened successfully; only the article URL was added to `photos.json`, no image file copied. Matching candidate marked published. Two other candidate URLs already in curated photos are shown as registered by UI URL matching; remaining candidates stay pending.
- Actions fully paged after Production #670: 960 unique runs / 10 pages (672 push, 258 pull_request, 28 schedule, 2 workflow_dispatch). Latest schedule run #46810659596 was at 2026-12-02T04:33:02Z (13:33 KST), not today's 17:17 slot. Latest workflow_dispatch #46806238064 was at 03:56:30Z (12:56 KST), before PR #164 merged; no post-merge 08:17 KST dedicated video dispatch or downstream `workflow_dispatch search_pack=video` observed.
- At 2026-12-02T07:39:14Z (16:39:14 KST), today's 17:17 KST photo schedule (`event=schedule`, `trigger=github_schedule`, `scheduleExpression=17 * * * *`) had not run yet. Verify exact event/trigger/expression, photo search pack, and persisted candidate/photo delta after 08:17Z. The first dedicated video dispatch after PR #164 is due 2026-12-03 08:17 KST; verify downstream input `search_pack=video` and confirm hourly editorial schedule did not select video pack 6.
- Main after Production run-log finalization: `6a5997e7532b095c7007403cd57c2c1a1210783d`. PR #92/#93/#94 remain open and untouched at original HEADs `77a22fd2be82665684be6d401e31c086b1d440e0`, `72330ce466e684e3135f3838bd7847c57c8645a8`, `79e00d01f8325374b9ad23005279382dba2dc4eb`.


## 2026-12-02 — PR #166 publisher-date correction; Production #671 verified
- PR #166 merged as `c7c3bdde9b0323e95fd9aa16387f492529a36712`; exact-head CI #259 / run `46834959718`: 322/322 unit tests passed, committed archive validation passed. The change preserves the original Bing RSS timestamp separately and uses the publisher's verified timestamp for the Newsen photo candidate.
- Newsen source page displays `2026-12-02 07:19:51 KST` (UTC `2026-12-01T22:19:51.000Z`). Candidate `publishedAt` now uses this verified time; `rssPublishedAt=2026-12-01T09:18:00.000Z` preserves the stale RSS value for audit, with `dateVerifiedAt` and `dateSource=newsen-original-article`.
- Production #671 / run `46835048448` succeeded, including Pages deployment. Pages artifact `15580894636` (`github-pages`) is 1,180,965 bytes; run log `data/run-logs/46835048448.json` records validation and deployment success. News: 47 fetched, 43 unique incoming, 3 new URL candidates, 0 added; Google 10, Bing 37, Newsis 0, no query failures. Discovery 1,059; videos 35; curated photos 6; photo candidates 29 (28 pending-review, 1 published). Video thumbnails 35/35 HTTP 200 `image/jpeg`; 273 protected shared-image records unchanged.
- Latest main after Production run-log finalization: `d816880e2650d385022cba1e88b2e5151dcd7953`.
- At `2026-12-02T07:44:43Z` (16:44:43 KST), today's 17:17 KST photo schedule had not yet run. Latest schedule run remained #46810659596 at 13:33 KST; the exact required future photo run must show `event=schedule`, `trigger=github_schedule`, `scheduleExpression=17 * * * *`. Latest workflow_dispatch #46806238064 at 12:56 KST predates PR #164; no post-merge dedicated video dispatcher or downstream `search_pack=video` execution observed. The dedicated dispatcher is due 2026-12-03 08:17 KST.
- PR #92/#93/#94 remain open and untouched at their original HEADs.


## 2026-12-02 — Photo candidate review prioritization (PR #167)
- Re-read all seven operating documents and rechecked live main, open PRs, Actions inventory, latest Production run and Pages artifact. Current main at initial checkpoint: `254ed1a25466702d96ba466e4f72c25125c5b5ab`.
- PR #165 (`5bcf5f2f2f4baf53252102e505649b13d2220442`) had already merged a mobile source-aware photo candidate review UI. It loads candidate and curated-photo data, distinguishes pending/browser-reviewed/published, shows source article and image preview load status, and deliberately keeps browser review labels local-only; it does not silently write or promote photos.
- Current persisted data: Discovery 1,059; videos 35 (20 artist-official, 11 broadcaster-official, 4 unverified); curated photos 6; photo candidates 29 (28 pending-review, 1 published). Candidate thumbnail URL presence: 25/29; 4 have no preview URL. The 29 candidates include stale 2022–2024 records as well as 12 records dated 2026-12-01; do not delete or auto-promote stale candidates.
- Production #671 / run `46835048448` succeeded; run log records 47 news items fetched, 43 unique incoming, 3 new URL candidates, 0 added, Google 10 / Bing 37 / Newsis 0, no query failures, validation passed, Pages deployment success. Pages artifact `15580894636` is 1,180,965 bytes. Video thumbnail audit remains 35/35 HTTP 200 `image/jpeg`; 273 protected shared-image records unchanged.
- Actions inventory fully paged: 962 unique runs across 10 pages (673 push, 259 pull_request, 28 schedule, 2 workflow_dispatch). Open PRs are #92/#93/#94 only; all remain at original HEADs `77a22fd2be82665684be6d401e31c086b1d440e0`, `72330ce466e684e3135f3838bd7847c57c8645a8`, `79e00d01f8325374b9ad23005279382dba2dc4eb`.
- PR #167 adds two non-destructive review filters: recent 30 days and HTTPS preview available; visible candidates sort newest-first. It preserves pending/reviewed/published/all filters and local-only review state. Tests cover 30-day boundary, future/invalid dates, HTTPS preview filtering and counts. No automatic promotion or archive data mutation. Exact-head CI and merge remain pending.
- At 16:47 KST, the 2026-12-02 17:17 KST photo schedule is still in the future. Prior schedule run #664 at 13:33 KST is not evidence for the photo pack. Verify after 17:17 with event=schedule, trigger=github_schedule, scheduleExpression=`17 * * * *`, KST hour 17 and photo pack index 3. Dedicated video dispatcher at 08:17 KST is due 2026-12-03; verify downstream workflow_dispatch input `search_pack=video`.
- PR #92/#93/#94 remain untouched. Next priority after #167: verify photo schedule's actual persisted candidate delta, then assess source-backed photo candidates for safe promotion one by one; do not bulk-promote unverified links.


## 2026-12-02 — Two verified photo links with source-hosted previews (PR pending)
- Search and opened the publisher articles and their representative image links for OSEN `G1112917612` (2026-12-02 08:45) and XportsNews `2224936` (2026-12-02 07:23). Both article text identifies Haewon at the 2026-12-02 Gimpo Airport departure; both representative HTTPS image URLs returned actual image content when opened. The images are not copied or re-hosted.
- PR branch `feat/verified-photo-previews-20261202` adds two link-only curated entries to `data/photos.json`, with source article URL, date, attribution note and optional HTTPS `thumbnailUrl`. The photo list UI renders source-hosted previews when present and safely removes failed preview images. Older entries without thumbnails remain valid.
- Extended both mirrored photo-link normalizers to accept optional HTTPS-only preview URLs and added tests rejecting HTTP and javascript image URLs. Exact-head CI, archive validation, merge and Production/Pages checks pending.
- Starting curated photo count before this change: 6. This branch proposes 2 additional source-verified articles (8 total if CI and Production pass). Existing 273 protected Discovery image records, all video records and all pending photo candidates remain untouched.
- PR #167 was merged as `32bde2beb197edc49e60048bfe7da0c39c5c28ac`; exact-head CI #268 / run `46836352199` passed 323/323 tests and committed archive validation. Production #672 / run `46836431125` was in progress at the time of this note.
- PR #92/#93/#94 remain untouched. Next schedule check: today's 17:17 KST photo run must show exact `event=schedule`, `trigger=github_schedule`, `scheduleExpression=17 * * * *` and actual photo-pack selection; do not treat the 13:33 KST hourly run as the photo pack.


## 2026-12-02 — PR #167/#168 merged; Production #672/#673 verified
### Code and CI
- PR #167 merged as `32bde2beb197edc49e60048bfe7da0c39c5c28ac`. Exact-head CI #268 / run `46836352199` passed 323/323 tests and committed archive validation. Photo review UI now has `최근 30일` and `미리보기 있음` filters, newest-first ordering, and existing pending/reviewed/published/all filters; browser review remains local-only.
- PR #168 merged as `d72c84bb88063b46403e1105dd5f2e631e1107ec`. Exact-head CI #273 / run `46837258225` passed 325/325 tests and committed archive validation. Added optional HTTPS-only `thumbnailUrl` to photo schema and validator; photo list now displays publisher-hosted previews.
- PR #168's first CI attempts exposed two real gaps: curated-content test still expected 6 photos after adding 2 (updated to 8), and schema rejected `thumbnailUrl` (updated archive-record schema and added tests). Final exact-head CI passed; earlier failures are retained in Actions history, not hidden.
### Source-verified photo intake
- Added two individually verified 2026-12-02 photo links with publisher-hosted image URLs: OSEN `G1112917612` (08:45) and XportsNews `2224936` (07:23). Both article text identifies Haewon at Gimpo Airport and representative image URLs returned image content. No image bytes copied or re-hosted.
- Curated photo entries increased from 6 to 8; 2 entries now have HTTPS previews. Existing 6 records preserved. Photo candidates remain 29 total (28 pending-review, 1 published); no bulk promotion.
- Discovery 1,059; videos 35 (20 artist-official, 11 broadcaster-official, 4 unverified); video thumbnail audit 35/35 HTTP 200 `image/jpeg`, 0 failures; 273 protected shared-image records unchanged.
### Production and Pages
- Production #672 / run `46836431125` succeeded, including Pages deploy; artifact `15582801193` (`github-pages`) was 1,188,178 bytes. News 47 fetched, 42 unique incoming, 3 new URL candidates, 0 added; Google 10, Bing 37, Newsis 0; no query failures.
- Production #673 / run `46837403523` succeeded, including Pages deploy and finalized run log. Artifact `15581394379` (`github-pages`) was 1,194,181 bytes. News 46 fetched, 41 unique incoming, 3 new URL candidates, 0 added; Google 8, Bing 38, Newsis 0; no query failures; validation passed.
- GitHub Pages deploy step and artifact are confirmed successful. Direct page fetch via the web preview tool was inaccessible, so no separate browser rendering claim is made.
### Schedule and protection
- Actions fully paged: 978 unique runs across 10 pages (675 push, 273 pull_request, 28 schedule, 2 workflow_dispatch).
- At approximately 17:01 KST, today's 17:17 photo schedule was still pending. The latest schedule run #664 at 13:33 KST is not evidence of the photo pack. After 17:17 verify `event=schedule`, `trigger=github_schedule`, `scheduleExpression=17 * * * *`, KST hour 17 and photo pack index 3, then compare photo-candidate and curated-photo deltas.
- No post-merge dedicated video dispatcher run observed; next due 2026-12-03 08:17 KST. Verify the dispatcher and downstream `workflow_dispatch` input `search_pack=video`.
- PR #92/#93/#94 remain open and untouched at original HEADs `77a22fd2be82665684be6d401e31c086b1d440e0`, `72330ce466e684e3135f3838bd7847c57c8645a8`, `79e00d01f8325374b9ad23005279382dba2dc4eb`.
- Main after Production #673 run-log finalization: `ddbbb276007e56917969f0203878910d6367a36f`.

## 2026-12-02 — Dedicated photo search-pack dispatch
- Decision: separate the 17:17 KST photo pack from the hourly editorial rotation, using a dedicated scheduled dispatcher that passes `search_pack=photo` to the Production collector.
- Rationale: GitHub's hourly schedule may be delayed; selecting the pack from the current KST hour can make the intended photo slot ambiguous. An explicit workflow-dispatch input plus a persisted run-log field makes the pack verifiable.
- The hourly collector continues its editorial rotation; the photo pack is selected only by `workflow_dispatch` with the validated input `photo`. Video remains separately dispatched with `video`.
- This does not claim GitHub schedule punctuality or new photo acquisition. Verify actual Actions event, dispatch input, run-log field, data deltas, and Pages deployment after the workflow is merged.

## 2026-12-02 — Photo dispatcher merged and first Production after merge
- PR #170 merged as `9c744e352868563526f0abf849dea228f7b05274`; final exact-head CI #284 / run `46841505014` passed.
- Production #674 / run `46841564161` completed successfully as a push-triggered editorial run (`searchPack=5`), with 48 fetched, 43 unique incoming, 3 new URL candidates, 0 added; Google 8, Bing 40, Newsis 0; Pages artifact `15584913920` deployed successfully.
- This is not evidence that the photo dispatcher has executed. The next expected photo slot is 2026-12-03 17:17 KST; verify the dispatcher schedule event and downstream `workflow_dispatch` input/run-log `searchPackInput=photo` before claiming success.

## 2026-12-02 — Explicit video/photo dispatcher and artifact evidence gates

- Keep dedicated dispatchers separate from the hourly editorial schedule. Video is an explicit `workflow_dispatch` input `video` mapped to pack index 6; photo is input `photo` mapped to pack index 3.
- A dispatcher is verified only with two independent records: its own `event=schedule` run at the requested slot, and downstream Production `event=workflow_dispatch` with the exact input plus matching run-log `searchPackInput`. A push-triggered Production is never a substitute.
- Static tests and workflow guard permit an explicit workflow_dispatch from `github-actions[bot]` while blocking bot push loops; do not claim actual bot execution until a downstream run's actor is verified.
- PR #172 fixes stale failure artifact leakage by restricting the uploaded path to the current run ID and attempt. Production #675 confirms the failure artifact steps were skipped on success.
- No photo candidate is promoted without individual review. Preserve all 273 protected legacy shared-image records.

## 2026-12-02 — Dispatcher evidence rule reaffirmed
- A dedicated dispatcher counts as verified only when its own run is observed with event=schedule and its cron context, AND a distinct downstream Production run is observed with event=workflow_dispatch, exact input, matching run-log searchPackInput and matching pack index.
- A push-triggered run or the ordinary hourly Production schedule cannot substitute for either dedicated dispatcher.
- Explicit workflow_dispatch is permitted for github-actions[bot] while bot push-loop is blocked; actual bot dispatch remains unverified until actor metadata is observed on a real downstream run.
- Keep photo candidates review-only and preserve the 273 legacy shared-image records.


## 2026-12-02 19:28 KST — Live preflight before dedicated dispatcher slots

### Baseline and protection
- Live main at preflight: `9f8c7f569707ee2e04715fce0eea691653d366d4`. Repository is public; default branch `main`.
- All open PRs were enumerated: #92 HEAD `77a22fd2be82665684be6d401e31c086b1d440e0`, #93 HEAD `72330ce466e684e3135f3838bd7847c57c8645a8`, #94 HEAD `79e00d01f8325374b9ad23005279382dba2dc4eb`. All three remain open and were not modified.
- Actions were paged to completion: 995 runs over 10 pages (pages 1–9: 100 each; page 10: 95). Event totals: push 677, pull_request 288, schedule 28, workflow_dispatch 2. Every observed run actor was `UForPel`.
- All 28 schedule runs belong to `.github/workflows/collect-and-deploy.yml`; no video/photo dispatcher run is present. Latest hourly schedule run #46810659596 was created 2026-12-02T04:33:02Z. It is not evidence for either dedicated dispatcher.

### Dispatcher configuration and future execution
- Video workflow `.github/workflows/video-dispatch.yml`: cron `17 23 * * *` UTC (08:17 KST), dispatches `collect-and-deploy.yml` with `search_pack=video`.
- Photo workflow `.github/workflows/photo-dispatch.yml`: cron `17 8 * * *` UTC (17:17 KST), dispatches `collect-and-deploy.yml` with `search_pack=photo`.
- Both requested executions are future relative to this preflight (2026-12-03 08:17 and 17:17 KST). Neither dispatcher event=schedule nor downstream Production event=workflow_dispatch has occurred yet. Do not simulate either with a manual dispatch or count a push run as evidence.
- Production workflow guard is present: `github.actor != 'github-actions[bot]' || github.event_name == 'workflow_dispatch'`. This statically permits explicit workflow_dispatch by the bot while blocking bot push-loop runs. Actual bot dispatch is unverified.
- The two historical workflow_dispatch runs are #46806238064 (run #660, actor UForPel, failure) and #44209032164 (actor UForPel, success). No `github-actions[bot]` workflow_dispatch is observed.
- Failure #46806238064 failed in the collection/test step; its persisted failure run-log reports `WORKFLOW_STEP_FAILED`, validation false, and deployment `not-reached`. The Pages steps were skipped. This is not a dedicated dispatcher execution.

### Latest Production, artifact and visual QA
- Latest Production #675 / run `46849902466`: event=push, actor `UForPel`, conclusion success, HEAD `f90f824be0f2b12650c5b8fe2db354a20018886f`. Job and collection, validation, run-log finalization, Pages artifact upload, and Deploy to GitHub Pages steps succeeded; failure-log steps were skipped.
- Run-log `data/run-logs/46849902466.json` records `trigger=github_push`, success, validation passed, no query failures, and deployment success. Artifact `15588428007` (`github-pages`, 1,210,882 bytes) exists.
- No direct browser/mobile visual inspection was performed; visual QA remains unverified.

### Data baseline and protection
- Main data blob SHAs: discovery `9d9178e3f87cc6bd55ef5a0e1bf39fc3459cc227`; photo-candidates `3e7d73458c30459035c52df12502dc6031859ea6`; photos `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`; videos `058db69343c9b27b3875b7327a7557a015cd858`; news status `dfa6460ba26b942fa3d92d02b9ff34c81d8f4218`; improvement cycle `7cc993e9104c55881e6f3822cb12dbafea41365c`.
- Counts: discovery 1,059 records / 1,059 unique URLs; videos 35 unique IDs (20 artist-official, 11 broadcaster-official, 4 unverified); photo candidates 29 (28 pending-review, 1 published); curated photos 8.
- Discovery contains a largest shared-thumbnail group of exactly 273 records. It remains protected; no deletion, merge, or promotion was performed.
- Current news collection status is editorial pack 5; improvement-cycle packIndex=5 and nextDayPackIndex=6. It is not evidence for video pack index 6 or photo pack index 3.
- Next required independent checks: video dispatcher event=schedule + exact cron, downstream Production event=workflow_dispatch + actor + input `video` + run-log `searchPackInput=video` + pack index 6; photo equivalent with `photo`, `searchPackInput=photo`, pack index 3 and `news-collection-status.searchPack=3`. Compare actual before/after data, tests, validation, data commit, run-log, artifact and deploy for each run separately.

### Scope of this preflight
- No collector, cron, source policy, data, photo review status, or production workflow was changed. This is an evidence/documentation checkpoint only.
- Browser visual QA, future dispatcher runs, downstream bot actor, and their data deltas remain pending/unverified.


## 2026-12-02 19:41 KST — Second live preflight for 2026-12-03 dispatcher slots

### Current repository baseline
- Live `main` SHA: `0f0cd942a36102ffd3641819be88fe1c56cf284e` (verified from Git ref). Latest commit is the documentation-only squash merge of PR #175.
- Open PRs: #92 HEAD `77a22fd2be82665684be6d401e31c086b1d440e0`, #93 HEAD `72330ce466e684e3135f3838bd7847c57c8645a8`, #94 HEAD `79e00d01f8325374b9ad23005279382dba2dc4eb`. All remain open and untouched.
- Seven operating documents were reread from current main: PROJECT_MEMORY, CHATGPT_OPERATING_RULES, DECISIONS, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS.

### Complete Actions inventory
- Enumerated every page through the first empty page: pages 1–9 contain 100 each, page 10 contains 96, page 11 contains 0. GitHub reports 996 total workflow runs; exactly 996 were retrieved.
- Event counts: `pull_request=289`, `push=677`, `schedule=28`, `workflow_dispatch=2`. Every run actor in the complete inventory is `UForPel` (996); no `github-actions[bot]` run is present.
- The 28 schedule runs are the hourly Production workflow; no `video-dispatch.yml` or `photo-dispatch.yml` scheduled run is present. No dedicated dispatcher schedule event and no downstream bot workflow_dispatch can be claimed.
- Both historical workflow_dispatch runs were manual/user-actor runs, not bot dispatch. The prior failed run #46806238064 remains documented with `WORKFLOW_STEP_FAILED` and deployment not reached.

### Dedicated dispatcher configuration and pack contract
- Video dispatcher workflow blob `92ec2bdb1b86f8711904a2312608788447a8f8be`: exact cron `17 23 * * *` UTC (08:17 KST); explicit downstream input `search_pack=video`; token permission `actions: write`.
- Photo dispatcher workflow blob `436506b649d320ae3484555d587512a91ad8030f`: exact cron `17 8 * * *` UTC (17:17 KST); explicit downstream input `search_pack=photo`; token permission `actions: write`.
- Production keeps hourly schedule `17 * * * *`; bot guard is `github.actor != 'github-actions[bot]' || github.event_name == 'workflow_dispatch'`. Static contract test explicitly covers bot dispatch allowed / bot push loop blocked. This verifies the guard code, not an actual bot event.
- `scripts/collect-news.mjs` declares `PHOTO_SEARCH_PACK_INDEX=3` and `VIDEO_SEARCH_PACK_INDEX=6`, selecting those only for `eventName='workflow_dispatch'` plus matching `searchPackInput`. `tests/recursive-improvement.test.mjs` asserts photo index 3 and video index 6; `tests/workflow-contract.test.mjs` asserts each dispatch workflow's exact cron and explicit input. `scripts/run-log.mjs` persists `searchPackInput` only for workflow_dispatch with valid rotating/photo/video input.
- Current production data is not either dispatcher result: `data/news-collection-status.json.searchPack=5`, `data/improvement-cycle.json.cycle.packIndex=5`, `nextDayPackIndex=6`. No current evidence supports photo pack 3 or video pack 6 having run.
- Both requested KST slots (2026-12-03 08:17 and 17:17) remain future relative to this preflight at 2026-12-02 19:41 KST. Do not manually dispatch as a substitute; independently verify each scheduled dispatcher and downstream Production tomorrow.

### Production, data commit, Pages
- Latest Production remains #675 / run `46849902466`, event=`push`, actor=`UForPel`, HEAD `f90f824be0f2b12650c5b8fe2db354a20018886f`, success. The PR #175 markdown-only merge does not trigger Production because markdown paths are ignored.
- Production #675 steps succeeded: test/collect/validate/commit, Pages configuration, artifact upload, artifact metadata wait, Deploy to GitHub Pages, run-log finalization. Artifact `15588428007` named `github-pages`, 1,210,882 bytes, not expired.
- Its `data/run-logs/46849902466.json` reports `trigger=github_push`, status success, validation passed, deployment success, 48 news fetched / 44 unique incoming / 3 new URL candidates / 0 added; changed paths exclude videos.json and photos.json. This run is not dispatcher evidence.
- Latest data commit touching `data/videos.json` is `ea119edd3ee99e47d0aa726c131e66813de642f7` at 2026-12-02T06:17:27Z. Latest photo data commit is `d72c84bb88063b46403e1105dd5f2e631e1107ec` at 2026-12-02T08:00:26Z. Latest news-status data commit is `67037a63ce31e8230b211a351452b5ec7c6511c0` at 2026-12-02T09:20:22Z.
- Current data baseline: videos 35 unique IDs/URLs (20 artist-official, 11 broadcaster-official, 4 unverified; sourceId counts nmixx-youtube 20, news-discovery-youtube 4, manual-youtube-curation 11); discovery 1,059 unique URLs; photo candidates 29 unique IDs/URLs (28 pending-review, 1 published); curated photos 8. No new dispatcher data delta exists yet.
- Discovery's largest shared thumbnail group remains exactly 273 records; preserve all. Do not auto-register pending photo candidates.
- GitHub API Pages configuration endpoint was not accessible through the available read path; rely only on verified Production deploy step and artifact for deployment claim. Public-site browser visual inspection was not performed; visual QA remains incomplete.

### Next independent evidence required
- Video: dispatcher own run event=schedule, cron expression `17 23 * * *`; downstream Production event=workflow_dispatch, actor, `search_pack=video`, run-log `searchPackInput=video`, improvement-cycle packIndex 6. Compare videos.json IDs/URLs/sourceIds/classification counts before/after, duplicate counts, tests, validation, run-log, data commit, artifact and Deploy step.
- Photo: dispatcher own run event=schedule, cron expression `17 8 * * *`; downstream Production event=workflow_dispatch, actor, `search_pack=photo`, run-log `searchPackInput=photo`, improvement-cycle packIndex 3 and `news-collection-status.searchPack=3`. Compare discovery/photo-candidates/photos URL and duplicate deltas, pending-review vs published counts, tests, validation, run-log, data commit, artifact and Deploy step.
- Actual `github-actions[bot]` workflow_dispatch success and a real bot push-loop blocked outcome remain unverified. Browser/mobile visual QA remains unverified.

### Scope
- Documentation-only preflight. No production workflow, cron, collector, search policy, data file, candidate review state, or protected PR was changed.


## 2026-12-02 22:20 KST — Third live preflight before 2026-12-03 dispatcher slots

### Verified repository baseline
- Live main: `b5b3e40de20d931bf5575cf6055e3674d3878d83` (matches the user-provided checkpoint). The latest commit is the docs-only merge of PR #176; exact PR-head verification was CI run #46863949500 on `c9fe85b2533a24153094c5c6372280ebb1995aa7`, conclusion success. No code or data change is made in this preflight.
- Open PRs #92/#93/#94 remain open and untouched: #92 `77a22fd2be82665684be6d401e31c086b1d440e0`, #93 `72330ce466e684e3135f3838bd7847c57c8645a8`, #94 `79e00d01f8325374b9ad23005279382dba2dc4eb`.
- Seven operating documents were reread from main: PROJECT_MEMORY, CHATGPT_OPERATING_RULES, DECISIONS, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS.

### Actions inventory and dispatcher status
- Fully enumerated Actions pages 1–11: 1–9 = 100 each, page 10 = 97, page 11 = 0; GitHub total = 997 and retrieved = 997. Event counts: pull_request 290, push 677, schedule 28, workflow_dispatch 2. All 997 actors are UForPel.
- All 28 schedule runs belong to `.github/workflows/collect-and-deploy.yml` (hourly Production), not either dedicated dispatcher. The two workflow_dispatch runs are also Production and actor UForPel; #46806238064 failed and #44209032164 succeeded. No `github-actions[bot]` run exists in this inventory.
- Video dispatcher configuration: `.github/workflows/video-dispatch.yml`, cron `17 23 * * *` UTC (08:17 KST), downstream `search_pack=video`, actions:write. Photo dispatcher: `.github/workflows/photo-dispatch.yml`, cron `17 8 * * *` UTC (17:17 KST), downstream `search_pack=photo`, actions:write. These are configured, but neither 2026-12-03 slot has occurred as of 22:20 KST on 2026-12-02.
- Production keeps cron `17 * * * *`; bot guard is `github.actor != 'github-actions[bot]' || github.event_name == 'workflow_dispatch'`. Static contract tests cover allowed bot workflow_dispatch and blocked bot push, but neither actual bot event has been observed. Do not substitute a push/manual run for the future scheduled dispatcher evidence.
- Pack contract in `scripts/collect-news.mjs`: Photo index 3, Video index 6, only explicit workflow_dispatch inputs select these packs. Tests assert the indices and dispatcher contracts. `scripts/run-log.mjs` persists `searchPackInput` only for valid workflow_dispatch inputs.
- Current `data/news-collection-status.json.searchPack=5`; `data/improvement-cycle.json.cycle.packIndex=5`, `nextDayPackIndex=6`. Neither proves the future photo/video pack execution.

### Latest Production baseline (not dispatcher evidence)
- Latest Production #675 / run `46849902466`: event=push, actor=UForPel, HEAD `f90f824be0f2b12650c5b8fe2db354a20018886f`, conclusion success. Job `verify-collect-deploy` succeeded. Test/collect/validate/commit, Pages configuration, artifact upload, metadata wait, Deploy to GitHub Pages and run-log finalization steps all succeeded.
- Run-log `data/run-logs/46849902466.json`: trigger=github_push, status success, validation passed, deployment success; news fetched 48 / unique incoming 44 / new URL candidates 3 / added 0. This run must not be treated as video/photo dispatcher evidence.
- Pages artifact `15588428007`, `github-pages`, 1,210,882 bytes, not expired. GitHub Pages configuration API read was unavailable through the current connector; deploy step and artifact are the verified claims. No browser-capable navigation/screenshot tool is available in this session, so browser/mobile visual QA remains unverified (not performed).

### Data baseline and protections
- Blob SHAs: discovery `9d9178e3f87cc6bd55ef5a0e1bf39fc3459cc227`; photo-candidates `3e7d73458c30459035c52df12502dc6031859ea6`; photos `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`; videos `058db69343c9b27b3875b7327a7557a015cd858`; news status `dfa6460ba26b942fa3d92d02b9ff34c81d8f4218`; improvement cycle `7cc993e9104c55881e6f3822cb12dbafea41365c`.
- Videos: 35 unique IDs/URLs; origin counts artist-official 20, broadcaster-official 11, unverified 4; sourceId counts nmixx-youtube 20, manual-youtube-curation 11, news-discovery-youtube 4. Photo candidates: 29 unique IDs/URLs, 28 pending-review and 1 published. Curated photos: 8. Discovery: 1,059 records/unique URLs; largest shared-thumbnail group = 273.
- Latest commits touching videos `ea119edd3ee99e47d0aa726c131e66813de642f7` (2026-12-02T06:17:27Z), photo candidates/discovery `220c8f8be9202bacc055d6ac29a9d58e06ef8a7f` (2026-12-02T07:44:18Z), photos `d72c84bb88063b46403e1105dd5f2e631e1107ec` (2026-12-02T08:00:26Z). No post-slot data delta exists yet.
- Preserve all 273 legacy shared-thumbnail records. Keep all pending photo candidates pending; never auto-register unreviewed photos.

### Next verification gates
- Video (2026-12-03 08:17 KST): independently prove dispatcher event=schedule and cron `17 23 * * *`; downstream Production event=workflow_dispatch, actor=github-actions[bot], input `search_pack=video`; run-log `searchPackInput=video`; pack index 6. Separately inspect test, validation, run-log finalization, data commit, artifact and Deploy step; compare video IDs/URLs/sourceIds/origin counts.
- Photo (2026-12-03 17:17 KST): independently prove dispatcher event=schedule and cron `17 8 * * *`; downstream Production event=workflow_dispatch, actor=github-actions[bot], input `search_pack=photo`; run-log `searchPackInput=photo`; pack index 3 and `news-collection-status.searchPack=3`. Separately inspect test, validation, run-log finalization, data commit, artifact and Deploy step; compare discovery/candidate/photo URLs and review states.
- Actual bot dispatch pass and bot push-loop prevention remain unverified; static guard is verified only. Browser/mobile visual QA remains unverified. The next cycle must not claim future runs or visual QA before evidence exists.

### Scope
- This is a documentation-only preflight. No collector, cron, workflow, source policy, data, photo review status, or protected PR was changed.


## 2026-12-03 08:42 KST — Live dispatcher verification checkpoint

### Repository and Actions evidence
- Live `main` was re-read and is `1df61dce904ff2ff54fe0dad68a4ce284cf8fa69`, matching the requested baseline.
- The repository-wide Actions inventory was paged through all 10 populated pages: 998/998 runs. Event totals: `pull_request=291`, `push=677`, `schedule=28`, `workflow_dispatch=2`.
- All 28 observed `schedule` runs are `.github/workflows/collect-and-deploy.yml`; the latest is Production #664 / run `46810659596` at `2026-12-02T04:33:02Z`. No run for `video-dispatch.yml` or `photo-dispatch.yml` appears in the complete inventory. Both observed `workflow_dispatch` runs also belong to Production and were actor `UForPel`. No `github-actions[bot]` actor appears in the 998-run inventory.
- Video dispatcher configuration is present with exact cron `17 23 * * *` UTC and downstream input `search_pack=video`. At this 08:42 KST check, its 08:17 KST slot had passed, but there was no dispatcher `event=schedule` run and no downstream Production `event=workflow_dispatch` evidence. Record this as **not observed / unverified at check time**, not success and not a proven permanent scheduler failure. No push or manual dispatch was substituted.
- Photo dispatcher configuration is present with exact cron `17 8 * * *` UTC and downstream input `search_pack=photo`. Its 17:17 KST slot is still in the future; record it as **pending**, not failed. Do not substitute push or manual dispatch.
- The production workflow's static guard remains `github.actor != 'github-actions[bot]' || github.event_name == 'workflow_dispatch'`. The guard code exists, but actual bot dispatch success and an actual bot push-loop block are not proven by runtime events.

### Latest Production / Pages baseline (not dispatcher evidence)
- Latest Production is #675 / run `46849902466`, event `push`, actor `UForPel`, HEAD `f90f824be0f2b12650c5b8fe2db354a20018886f`, conclusion success. It is not evidence for either dedicated dispatcher.
- Its job passed `npm test` (329/329, 0 failures), collection and validation. The data commit was `67037a63ce31e8230b211a351452b5ec7c6511c0`; run-log finalization commit was `892dc1e490a127946e0ef7b63a545515cb129f62`. Run-log `data/run-logs/46849902466.json` records `trigger=github_push`, `status=success`, validation passed, `searchPack` 5, and `added=0`.
- Pages artifact `15588428007` (`github-pages`, 1,210,882 bytes) exists and is not expired at this check. The Production job's Configure Pages, Upload Pages artifact, and Deploy to GitHub Pages steps succeeded. This is deployment evidence, not browser visual QA.
- No real browser/screenshot interaction tool is available in this session; browser/mobile visual QA is **unverified**, not completed.

### Data baseline and preservation
- Current data blobs are unchanged from the pre-slot baseline: discovery `9d9178e3f87cc6bd55ef5a0e1bf39fc3459cc227`; videos `058db69343c9b27b3875b7327a7557a015cd858`; photo candidates `3e7d73458c30459035c52df12502dc6031859ea6`; photos `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`; news status `dfa6460ba26b942fa3d92d02b9ff34c81d8f4218`; improvement cycle `7cc993e9104c55881e6f3822cb12dbafea41365c`.
- Videos: 35 records, 35 unique IDs and URLs; `sourceId`: nmixx-youtube 20, manual-youtube-curation 11, news-discovery-youtube 4; `origin`: artist-official 20, broadcaster-official 11, unverified 4. No video IDs, URLs, sourceIds or origin counts changed in this checkpoint.
- Discovery: 1,059 records and 1,059 unique URLs. The protected shared-thumbnail group remains exactly 273 records with its original shared URL. No deletion, merge or reassignment occurred.
- Photo candidates: 29 records and 29 unique URLs; 28 `pending-review`, 1 `published`. Curated photos: 8. No candidate was promoted automatically and no photo URL/review state changed.
- Current `news-collection-status.searchPack=5` and improvement-cycle `packIndex=5`; neither proves video pack 6 or photo pack 3. No data commit or data delta attributable to either requested dispatcher exists at this checkpoint.

### Scope and next gate
- This was a read-only verification checkpoint before the Photo slot. No code, workflow, cron, source policy, archive data, candidate review state, or protected PR #92/#93/#94 was changed.
- After 17:17 KST, independently verify Photo dispatcher `event=schedule`, exact cron, downstream Production `event=workflow_dispatch`, actor `github-actions[bot]`, input `search_pack=photo`, run-log `searchPackInput=photo`, pack index 3 and `news-collection-status.searchPack=3`; separately inspect tests, validation, finalization, data commit, artifact and Deploy step, then compare actual data deltas. Recheck Video later only if a genuine scheduled event appears.


## 2026-12-03 10:12 KST — Photo dispatcher pre-slot checkpoint

### Time gate
- The user's local time is 2026-12-03 10:12 KST. The dedicated Photo slot is 17:17 KST (08:17 UTC), therefore it is in the future by 7 hours 5 minutes.
- This is a **pre-slot baseline only**. Do not label the Photo dispatcher successful or failed yet. Do not use push or manual workflow_dispatch as a substitute. Verify only after the scheduled slot has elapsed and genuine GitHub schedule evidence is available.

### Live repository and protected PRs
- Live main was re-read from GitHub and remains `c7f5238373e1d7269a630a13e9835e95941989da`, matching the requested starting SHA.
- All seven operating documents were read from main before this checkpoint.
- All 999 Actions runs were paged across 10 pages. Event counts: `pull_request=292`, `push=677`, `schedule=28`, `workflow_dispatch=2`. No run path for `.github/workflows/photo-dispatch.yml` or `.github/workflows/video-dispatch.yml` exists in the inventory. The latest run at check time is PR verification #46997499764; latest Production remains #675 / `46849902466`, a push by `UForPel`, not Photo dispatcher evidence.
- PR #92, #93, #94 remain open and were not modified.
- Live Photo workflow config SHA `436506b649d320ae3484555d587512a91ad8030f`; exact schedule cron `17 8 * * *` UTC (17:17 KST); downstream command explicitly passes `search_pack=photo`. This verifies static configuration only, not runtime dispatch.
- Live Video workflow config SHA `92ec2bdb1b86f8711904a2312608788447a8f8be`; no need to recheck Video unless a genuine delayed Video schedule event appears.

### Immutable pre-slot data baseline (main)
- `data/discovery.json`: blob SHA `9d9178e3f87cc6bd55ef5a0e1bf39fc3459cc227`; 1,059 records, 1,059 unique URLs. The legacy shared-thumbnail URL group remains exactly 273 records.
- `data/photo-candidates.json`: blob SHA `3e7d73458c30459035c52df12502dc6031859ea6`; 29 records, 29 unique URLs; 28 `pending-review`, 1 `published`.
- `data/photos.json`: blob SHA `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`; 8 curated photo records, 8 unique URLs.
- `data/news-collection-status.json`: blob SHA `dfa6460ba26b942fa3d92d02b9ff34c81d8f4218`; `searchPack=5`, not the expected Photo pack index 3. No Photo dispatcher run has been observed yet.
- No new Photo URL, candidate status change, curated photo addition, or 273-record protected-group change is attributable to this future slot at 10:12 KST. Pending-review items must never be auto-promoted.

### Required post-slot proof (not yet available)
After 17:17 KST, find a genuine dispatcher run with `event=schedule`, exact cron `17 8 * * *`, then connect its dispatch action to downstream Production with `event=workflow_dispatch`, actor `github-actions[bot]`, input `search_pack=photo`, and run-log `searchPackInput=photo`. Verify pack index 3 and `news-collection-status.searchPack=3`. Separately verify that Production's tests, archive validation, final run-log finalization, data commit, Pages artifact, and Deploy to GitHub Pages all succeeded. Compare post-run discovery/candidate/photo URLs and reviewStatus against the exact blob SHAs above. Check bot push-loop protection only from actual runtime event evidence. Browser visual QA remains unverified unless performed in a real browser.

### Current disposition
- Photo: **pending future schedule**, not pass/fail.
- Dispatcher/downstream/actor/input/run-log/pack-index: **not yet observed**.
- Production run-specific tests, validation, finalization, data commit, artifact and deploy: **not applicable yet; no dispatcher Production exists**.
- Browser QA: **unverified**.
- This checkpoint makes no code, workflow, cron, archive-data, photo-review, or protected-PR changes.


## 2026-12-04 16:28 KST — Photo schedule pre-check, freshness filter, Production #695

### Repository and protected scope
- Audit began from requested main `4a34aeb8a7cc22ff38f9af6b89cac3f6f534f3d5`; after the independent UI PR and Production finalization, current main is `b424829e27749e1851ca3254d9999ab87e9061d7`.
- Full Actions inventory: 1,076 runs across 11 pages (100 × 10 + 76). Production workflow `422009245`: 695 runs; Monitor `440380276`: 0 runs; Photo dispatcher `438050386`: 1 run; Video dispatcher `437883834`: 1 run.
- Open PRs remain #182, #180 (draft), #94, #93, #92. None was edited, rebased, closed, or merged. PR #198 is the only PR merged in this cycle.
- No paid API, paid hosting, subscription, new RSS source, access-limit bypass, manual dispatch, or YouTube automated collection was introduced. YouTube Data API and Atom remain disabled by source policy.

### Photo dispatcher: schedule event confirmed, cron alignment not confirmed
- Dispatcher #47284428630 is a completed `event=schedule` run, created `2026-12-04T06:50:13Z` (15:50:13 KST), at head `f4d86b9a6a1825ae85ed789e9bb385946c75ad9a`.
- The workflow file at that exact run head contains cron `17 8 * * *` UTC (17:17 KST). The run was created 86 minutes 47 seconds before that nominal slot. Its job log confirms successful execution of `gh workflow run collect-and-deploy.yml ... -f search_pack=photo`, but does not expose the schedule string that caused the event. The early timestamp is a real mismatch; its cause is **UNCONFIRMED**. Do not attribute it to ordinary GitHub schedule delay or infer an alternate cron without evidence.
- Downstream Production #47284439574 is `event=workflow_dispatch`, actor `github-actions[bot]`, run #694, successful. Its run-log has `searchPackInput=photo`; at the exact data commit `f3113dd7e2a479b233e1e68eca541ce46540e25d`, `news-collection-status.searchPack=3` and `improvement-cycle.cycle.packIndex=3`, with the six photo queries. This proves the selected photo pack, but does not fix the dispatcher's early schedule timestamp.
- At 16:28:46 KST, the expected 17:17 KST slot was still in the future. It remains **PENDING**, not pass or fail. Do not substitute manual dispatch.

### Monitor workflow
- Monitor `440380276` is active, created `2026-12-04T11:28:11+09:00`, and its current workflow file schedules `47 * * * *` UTC with read-only `actions: read` / `contents: read` permissions.
- No run with workflow ID `440380276` appears in the complete 1,076-run Actions inventory. There is no monitor output. The reason it has not run is **UNCONFIRMED**; do not infer a cause from its active state alone.

### Photo candidate freshness UI improvement
- PR #198 adds a `30일 이전` filter and per-card freshness label alongside the existing `최근 30일` filter. It reuses the existing 30-day boundary; it adds no new age policy, removes no candidates, and does not alter review state or curated data. Invalid/future dates are labeled as requiring date verification rather than historical.
- Exact-head CI run #47289052072 for `bed1054799acc8065ca548116f02a1520aa24e91`: 346/346 tests passed, 0 failed; committed archive-data validation passed. PR #198 merged as `0ce88f869e5ed110e19c4726f7de044e0219f8e5`.

### Production #695 and Pages
- Production run #47289243142 is a successful `event=push` run on merge head `0ce88f869e5ed110e19c4726f7de044e0219f8e5`; tests 346/346, validation passed, queue delay 4,000 ms, duration 43,034 ms.
- Data commit: `33858b4047bc32cbf947ec75fe409eed1805e890`. Pages artifact #15819151553, 1,423,424 bytes, SHA-256 `e4d68915f791d6341d94c5ccabb42dd0e17b97929f100146754ee6a06edf0c8c`. Deploy to GitHub Pages succeeded. Final run-log #47289243142 is schema 1.2.0, status success; finalization commit/current main `b424829e27749e1851ca3254d9999ab87e9061d7`.
- This later push-triggered Production run selected editorial pack index 4 (`news-collection-status.searchPack=4`); do not confuse it with Photo run #694, whose historical data commit proves pack index 3.

### Content and preservation audit
- Compared with pre-Photo data commit `43d75e921c9f2a54da6af95599437a7887dc98d6`: discovery 1,321 → 1,443 (+122); existing `thumbnailUrl` changes 0; `thumbnailMetaFetch` changes 0; exact 273-record legacy shared-thumbnail ID set unchanged. One pre-existing discovery row changed only `candidateSources` and `thumbnailMetaCandidates`.
- Photo candidates 34 → 38 (+4): one new record dated 2026-12-02 and three historical records dated 2023/2022; all four remain `pending-review`. Existing candidate statuses changed 0. Current candidate set: 18 within the existing 30-day window, 20 older than 30 days.
- Curated photos remain 8; videos remain 35. Four explicit YouTube URLs found in discovery metadata already exist in `data/videos.json`; no new video record was added. Production #695 added 0 new discovery records.
- Current Newsis RSS diagnostic: 100 feed items, 0 relevance matches, 0 candidates. Image metadata alone is not relevance evidence; keep the current source and relevance rules.
- Current data blobs for `photos.json`, `photo-candidates.json`, `videos.json`, and `discovery.json` are unchanged between Photo data commit `f3113dd...` and current main after Production #695.

### Next gate
- After 17:17 KST, recheck the Photo dispatcher for an actual schedule event aligned to cron `17 8 * * *`; verify timestamp, downstream `workflow_dispatch`, bot actor, `search_pack=photo`, run-log, pack index 3, tests, validation, data commit, artifact and Pages deployment independently.
- Keep the 15:50 KST run as a separate unexplained mismatch unless GitHub evidence identifies its cause. Continue investigating the Monitor's missing executions without changing permissions or adding write actions.
- Preserve #182/#180/#92/#93/#94, 273 legacy records, existing candidate review states, and all source restrictions.


## 2026-12-04 16:31 KST — Dedicated dispatcher early-event corroboration

- Additional read-only comparison found the Video dispatcher #47214131672 is also a completed `event=schedule` run. Its exact run-head workflow `3973368dc8b3e68860489d34cbe8a5b1f374e212` configures cron `17 23 * * *` UTC (08:17 KST on 2026-12-04), while GitHub records the run at `2026-12-03T22:08:06Z` (07:08:06 KST), 68 minutes 54 seconds before the nominal slot.
- Downstream Production #47214150199 is `event=workflow_dispatch`, actor `github-actions[bot]`, and its successful run-log records `searchPackInput=video`.
- Together with Photo dispatcher #47284428630 (15:50:13 KST versus 17:17 KST, 86 minutes 47 seconds early), this establishes that both dedicated dispatchers have observed early schedule-event timestamps. It does **not** establish why. Preserve the cause as **UNCONFIRMED**; do not change cron, infer a timezone transformation, or replace schedule evidence with manual dispatch.
- GitHub's public Actions documentation notes schedule events may be delayed or dropped during high load; that guidance does not explain these earlier-than-cron timestamps. See https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows.
- The 2026-12-04 17:17 KST Photo slot remains pending as of 16:31 KST.

## 2026-12-06 — External-trigger and Gemini feasibility clarification
- Historical decisions 6–7 (2026-11-19) recorded a preference for an external scheduler and a five-minute target. The later active operating plan in `AUTOMATION_PLAN.md` (2026-11-29) supersedes that direction for the current implementation: GitHub Actions hourly schedule, Gemini-free core, and no external scheduler.
- The 2026-12-06 user question asks whether an external signal can be built; it is a feasibility question, not approval to replace the active architecture. No external scheduler or gateway is authorized/implemented by this entry.
- A future external-trigger proposal may be reconsidered explicitly. It must be a lightweight signal gate with deduplication/cooldown and must not turn each heartbeat into a full crawl; GitHub Actions queue/concurrency still prevents guaranteeing five-minute completion.
- Gemini API integration is not suitable for this public archive: the Additional Terms effective 2026-03-23 require API users to be 18+ and prohibit use as part of services directed to or likely accessed by under-18s. Do not integrate it or attempt an age/account workaround. Keep the archive Gemini-free and deterministic.
- Preferred current direction: improve approved public-metadata collection, retries/backoff, scheduling observability, deduplication and human review without a paid dependency.

## 2026-12-06 — Free external RSS signal gate approved for design only

- Approved: document a Cloudflare Workers Free 15-minute signal gate, with a possible later 5-minute cadence gated by seven days of measured success.
- Existing hourly GitHub Actions Production remains the authoritative full collector and deployment. The signal gate must never invoke the full Production workflow for each heartbeat; a separate bounded metadata-ingestion workflow is a later phase.
- Gemini API is excluded. Only existing explicitly allowed RSS metadata may be read. No new source permissions, crawler, wrapper decoding, rate-limit bypass, media mirroring, or automated review-state promotion.
- Design uses one SQLite-backed Durable Object for transactional state/lease/outbox; Workers KV is not the correctness lock because it is eventually consistent. GitHub Actions shared concurrency protects repository writes.
- The existing Cloudflare Worker and workflow remain dry-run-only. This decision does not authorize Cloudflare account changes, secret setup, deployment, live polling, or production dispatch.
- Design reference: `EXTERNAL_SIGNAL_GATE_DESIGN.md`.


## 2026-12-06 — Mock-only RSS signal coordinator implementation

- Implemented the Worker adapter and Durable Object coordinator as isolated mockable code, with 19 unit tests. The current collector's exact seven SEARCH_PACKS are the only query terms allowed; source IDs and Google/Bing RSS endpoint paths are validated; 401/403/404 disable a feed for human review.
- The Worker scheduled handler and DO HTTP entrypoint remain disabled. No Wrangler binding/migration/cron, Cloudflare deployment, account or secret change, live RSS poll, GitHub dispatch, or repository data write is authorized by this implementation.
- Production hourly schedule and haewon-archive-pages concurrency are unchanged. The separate ingestion workflow and real Production-busy GitHub API adapter remain future work after dry-run validation.
- Targeted local tests passed 19/19; exact-head CI remains pending.


## 2026-12-06 — SQLite-backed DO compatibility and least-privilege design

- Confirmed from current Cloudflare documentation that Workers Free supports only SQLite-backed Durable Objects; async KV methods and `storage.transaction()` are supported, but the legacy transaction callback object is obsolete. Coordinator code is updated to use `state.storage` directly inside transactions and has a SQLite-style mock test.
- Confirmed GitHub App workflow dispatch requires repository `Actions: write`; workflow-run listing requires `Actions: read`. Since write includes read, use one repository-scoped `Actions: write` permission only (plus implicit Metadata read). Do not grant Contents, Workflows, Administration, Secrets or Pages; do not use a PAT. The separate future ingest workflow uses a scoped GITHUB_TOKEN for contents/pages/id-token operations.
- 15-minute phase remains no-write dry-run only. Require 7 days of measured CPU/dispatch/outbox/429/Production-serialization evidence and account-specific Free quota verification before any activation.
- A separate `rss-signal-ingest.yml` is designed as workflow_dispatch-only, bounded metadata input, shared Production concurrency, deterministic dedupe, discovery-only data write, Pages deploy and success-only outbox acknowledgement. It must never dispatch the full Production collector or alter photo/video review states.
- Identified unbounded Durable Object failure-event retention as a pre-activation blocker; define bounded retention/compaction and integrity digest before live polling.
- No runtime, binding, migration, cron, account, secret, App, live request, dispatch, workflow or data change is authorized/performed by this decision.


## 2026-12-06 — PR #208 merge and post-merge verification

- PR #208 (`fix: align RSS coordinator with SQLite-backed Durable Objects`) merged by squash as `8af684097b5269bdddc515f66d5600e13ac0dc13`; final PR head was `cc01bf6102e2f7381283983b760e74e1d16888de`.
- Exact-head CI run #47624016056 completed successfully on that exact SHA. The `test-and-validate` job, Unit tests step and committed archive-data validation all passed.
- Current main was re-fetched as `8af684097b5269bdddc515f66d5600e13ac0dc13`. Post-merge compare from the previous main contains only the 11 expected documentation/code/test paths; no data files, Production workflow, Wrangler config, binding, migration, Cron or deployment workflow changed.
- The new PR's merge did not trigger Production: latest Actions inventory still shows exact-head PR verification #47624016056 as the newest run, while latest Production remains #707 / #47605873436. That scheduled run's Actions job, tests, validation, data commit and Pages deploy succeeded; run-log status remains `partial` due two Bing redirected-HTML responses. Pages artifact #15969531441 (1,512,506 bytes) remains present and unexpired.
- Open PRs #182/#180/#94/#93/#92 remain open and untouched. The 273 legacy shared-image records, thumbnail metadata and photo/video review states were not modified; no data paths were part of PR #208.
- The new RSS Worker/DO remains mock-only and disabled: no Cloudflare account access, Wrangler binding/migration/Cron, Worker deployment, GitHub App installation, secret, real RSS poll, dispatch, ingestion workflow or archive data write occurred. The existing Worker config and hourly Production cron `17 * * * *` are unchanged.
- Remaining pre-activation blockers: define bounded failure-event retention/compaction with integrity digest; verify actual Cloudflare Free account usage and remaining Cron Trigger capacity; then obtain separate approval for any binding/secret/deployment and run a 7-day 15-minute no-write dry-run. Do not activate the incremental ingestion workflow before those gates.


## 2026-12-06 — Bounded failure audit implementation and Free-plan budget

- Reconfirmed latest main `540ae70f438c53a79a6f6ff837e8e37dd3a466b1`, read all seven operating documents, inspected the coordinator/tests, Wrangler config and Production workflow. Current Actions inventory is 1,118 runs across 12 pages; protected PRs #182/#180/#94/#93/#92 remain open.
- Implemented `failure-audit:v1`: cumulative SHA-256 chain, monotonic sequence, previous digest, maximum 128 retained detailed events, retained-window predecessor digest and verifier. Appending fails closed if the current summary is invalid. New failures no longer create unbounded `failure:<source>:<timestamp>:<count>` keys.
- Existing legacy failure keys are deliberately untouched. No retroactive deletion or rewrite occurs; any future legacy-key migration must inventory and hash all legacy entries first and preserve an anchored manifest.
- Added Mock tests for legacy-key preservation, bounded 128-event retention, chain verification after compaction, tampering/rollback detection, fail-closed append and conservative three-feed SQLite row-operation ceilings.
- Cloudflare official docs checked 2026-12-06: Workers Free 100k requests/day, 10 ms CPU per HTTP/Cron invocation, 128 MB, 50 subrequests/request, 5 Cron Triggers/account; DO Free SQLite-only, 100k requests/day, 13k GB-s/day; SQLite 5m rows read/day, 100k rows written/day, 5 GB total account storage. Current DO limits FAQ states 1 GB per DO on Free (10 GB Paid), stricter than the generic table's 10 GB row; planning uses 1 GB/object and 5 GB/account.
- 15-minute estimate: 96 ticks/day; 96 DO requests/day; at most 288 RSS fetches/day; conservative 3 x 8s sequential fetch duration gives 2,304 active seconds/day, about 288 GB-s/day at 128 MB (2.22% of 13k GB-s/day). Conservative tested storage budget 40 reads/20 writes per tick = 3,840 reads/day / 1,920 writes/day (0.0768% / 1.92% of Free daily row quotas). This is a model, not live telemetry.
- No account-specific quota, Cron occupancy, CPU, GB-s, or storage metrics were accessible. No Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, live polling, dispatch, archive data or review state was changed.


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


## 2026-12-07 — Independent checkpoint publisher recovery (design + Mock only)

- Main baseline re-fetched at `70ca26acdc80bbe61453a6d17765333da2938db9`; requested starting SHA `016919a3e8f61d115f571ec0810c8a3cbabbf931` is its ancestor by 10 commits. Those intervening commits are archive data/run-log refreshes and were preserved as the PR branch was rebased onto the current main tree.
- Extended `cloudflare/digest-checkpoint.mjs` with publisher retry state, bounded exponential backoff/Retry-After handling, attention escalation without dropping pending checkpoint, same-parent candidate coalescing, checkpoint freshness/missing/event-window detection, full history verification and pre/post append-only prefix checks.
- The publisher remains a pure adapter contract. No actual network publisher or Cloudflare runtime was connected. Exact checkpoint replay handles ambiguous success; a pending candidate may only be coalesced while retaining the last published parent, never by chaining from an unpublished candidate.
- Append adapter now requires `readLatest`, `readHistory` and atomic `appendIfCurrent`; it validates the full chain and verifies that old entries remain unchanged after append. Optional independent `trustedHeadDigest` detects tail truncation. Without an independently sourced pin, a consistently lying adapter cannot be proven append-only by client logic; provider controls remain part of the trust boundary.
- Publication defaults are pure logic only: 60s exponential retry base, 6h backoff cap, Retry-After cap 24h, attention after 8 failures (pending remains), 24h publication interval + 6h grace, and 128 maximum unanchored events. These are not a Cron/runtime configuration or quota statement.
- Added 13 Mock tests; PR #210 `failure-audit:v1` and `cloudflare/rss-signal-coordinator.mjs` are unchanged. No archive data, thumbnail metadata, review status or legacy image record was touched.
- No Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, external publisher, live RSS polling or dispatch. Actual Free quota and account usage remain unverified.


## 2026-12-07 — PR #214 merge closure and post-merge verification

- PR #214 merged by squash as `8e69b2ed9a85237eb369443fbaa32c08631d7382`; exact PR HEAD `8f92776b4262c1167542c596c069e5bf467b24bd`.
- Exact-head CI run #47819917726 completed successfully on that exact PR HEAD: 394/394 tests passed, 0 failed; committed archive-data validation passed. The PR adds 13 tests over the prior 381-test baseline.
- Post-merge main re-fetched at `8e69b2ed9a85237eb369443fbaa32c08631d7382`. PR #214 changed only `cloudflare/digest-checkpoint.mjs`, its tests, the checkpoint design and the seven operating documents. It did not change `cloudflare/rss-signal-coordinator.mjs`, PR #210's bounded audit, archive data, Worker entrypoints, Wrangler config, workflows, bindings, migrations, Cron or deployment settings.
- The user-specified prior main `016919a3e8f61d115f571ec0810c8a3cbabbf931` is an ancestor of the pre-PR main `70ca26acdc80bbe61453a6d17765333da2938db9` by 10 commits; those intervening commits were preserved, including the latest data/run-log refresh. The PR merge adds one commit on top of that main.
- Full Actions inventory at verification: 1,137 runs across 12 pages; event totals pull_request=373, push=695, schedule=58, workflow_dispatch=11. These are inventory counts, not claims that all historical runs succeeded.
- Latest Production run #712 / run ID `47748253061` was `workflow_dispatch`, success; run-log `data/run-logs/47748253061.json` records `searchPackInput=video`, `status=success`, validation passed and deployment success. Its data commit is `034a056cefc7e87ef68ac15389d0849b90dbf774`. Latest scheduled Production in the inspected run list was `47743092073`, success. Pages artifact `16027879457` (`github-pages`) is 1,586,472 bytes and unexpired.
- Read-only schedule-gap monitor run `47800946631` failed with exit code 2 after reporting `status=gap`; this is a separate monitor alert, not PR CI or Production failure. Its schedule gap was not modified by this PR.
- Protected PRs #182/#180/#94/#93/#92 remain open and untouched. PR #214 changed no data paths, so the 273 legacy shared-image records, existing thumbnail metadata and all review states remain unchanged.
- Cloudflare Worker/DO runtime remains inactive: existing Worker guard requires an explicit enable flag and binding; DO fetch returns 423. This PR did not touch either entrypoint or Wrangler configuration. No Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, external publisher, live polling or dispatch was used. Actual Free quota and account usage remain unverified.
- The publisher remains pure logic + Mock. No external checkpoint has been published; append-only guarantees still depend on a separately administered provider and, for cryptographic tail-truncation detection, an independently sourced trusted-head digest.


## 2026-12-14 — Independent trusted-head Merkle record
- Adopt versioned trusted-head envelope with domain-separated Merkle leaves/nodes, full-prefix root verification, latest-leaf inclusion proof, previous trusted-head digest and atomic append contract.
- Recovery fails closed for missing/invalid anchor, rollback and divergence; local-ahead state is checkpoint lag. Provider, identity, credentials, quota and deployment remain unactivated.


## 2026-12-14 — Merkle append consistency and trusted-head history
- Retain Merkle v1's duplicate-last tree and trusted-head schema v1. Add a transparent consistency proof carrying the previous leaf prefix plus appended suffix; verify both roots and exact leaf counts. This is O(n), deliberately not described as compact RFC6962.
- Validate trusted-head history as a linked append-only chain before and after CAS. A successful commit with lost acknowledgement is reconciled only after rereading and validating the exact committed record. Competing children of one parent cannot both publish.
- No external storage/provider, Cloudflare account, credentials, binding, migration, Cron or deployment is enabled. Actual Free quota/usage unverified.

- History verification accepts the candidate checkpoint chain and verifies every historical trusted-head root against the exact prefix length recorded by that head. The same binding is required for pre-CAS validation, lost-race rereads and post-CAS validation.
- Exact PR #217 HEAD `cd02997c21dba6dfb83037b3a66f0f66203b5614` passed CI `49232295157` (407/407, committed-data validation success).
