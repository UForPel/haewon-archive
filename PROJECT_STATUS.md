# Live operational status — 2026-12-06

- Live main at audit: `e9e40d99c78d6d8c95b9b948c297e609ec3f5510` (updated by `github-actions[bot]` after Production run #47576276713).
- Production #47576276713 was a real `event=schedule` run and completed tests (348/348), collection, validation, data commit, Pages artifact and deployment successfully. Its run-log is `data/run-logs/47576276713.json`; it records `scheduleExpression=17 * * * *`, queue delay 4 seconds, no Google/Bing query failures, and Newsis RSS success.
- This success does not establish schedule stability: the previous scheduled Production run was #47530438081 at 2026-12-05T14:25:19Z; the next was #47576276713 at 2026-12-05T22:20:04Z, a 7h54m45s interval despite the hourly cron.
- Monitor #47599870875 (real `event=schedule`, 2026-12-06T02:45:51Z) executed its read-only check and deliberately exited 2 because the latest Production schedule was 4h25m old, beyond the 90-minute threshold. This is a detected schedule gap, not a Monitor runtime crash. Earlier Monitor runs #47568177144 and #47520744008 also detected gaps.
- Latest inspected Photo dispatcher #47546177190 was a real `event=schedule` with `scheduleExpression=17 8 * * *`, but its `created_at=2026-12-05T17:09:32Z` was 8h52m32s after that day's nominal 08:17Z slot. It dispatched Production #47546185465 as `workflow_dispatch` by `github-actions[bot]`; the run-log confirms `searchPackInput=photo`, 19 newly added discovery candidates, 42 photo candidates and 41 pending review. The dispatcher worked, but its timing was delayed.
- Current main Production workflow has hourly schedule, push and explicit workflow_dispatch inputs. The active plan in `AUTOMATION_PLAN.md` remains Gemini-free core and excludes external schedulers; external polling is only a proposal, not implemented or approved.
- `scripts/gemini-review.mjs` exists as an optional bounded analysis client (up to 40 existing discovery candidates). The current `.github/workflows/collect-and-deploy.yml` contains no Gemini step or `GEMINI_API_KEY` reference; `data/gemini-review.json` is absent on main. Therefore Gemini is not active in Production and the existing script is not an external discovery crawler.
- Google Gemini API Additional Terms effective 2026-03-23 require API users to be 18+ and prohibit using the API as part of a website/application/service directed to or likely accessed by under-18s. Given this public fan archive's likely audience, do not integrate Gemini API into this service or propose an age/account workaround. Use a Gemini-free deterministic collector instead.
- Cloudflare Workers Free plan currently documents up to 5 Cron Triggers per account, 100,000 requests/day and 10 ms CPU per Cron Trigger. A tiny trigger gateway could technically support a 5-minute signal, but would still dispatch into GitHub Actions queue/concurrency and would not guarantee a completed 5-minute collection. This is a proposal only; no Cloudflare account or Worker has been created.
- PR #182, #180, #92, #93 and #94 remain open and unmerged. No protected PR or archive review state was changed by this audit.
- This live section supersedes earlier historical statements in this file that describe the initial twice-daily/limited-source baseline. Preserve those earlier entries as history.

# Project status

Last updated: 2026-12-06

## Governance documentation update (2026-11-19)
- Added protected `SECURITY_POLICY.md` and `COLLECTION_RULES.md`.
- Added initial `SEARCH_STRATEGY.md` and `CLASSIFICATION_RULES.md`, with tightly limited future mutable sections.
- Added `POLICY_CHANGELOG.md`.
- Added `schemas/archive-record.schema.json` and `schemas/run-log.schema.json` as contracts.
- Updated `GEMINI.md`, `PROJECT_MEMORY.md` and `AUTOMATION_PLAN.md` to enforce proposal-only Gemini behavior and trusted-workflow validation.
- `scripts/validate-data.mjs` now enforces `archive-record.schema.json` for every video and photo-link record. `run-log.schema.json` is now enforced for generated logs. The collector workflow emits a log on successful runs; failure-path logging remains incomplete.

## Schema validation implementation (2026-11-19)\n- Added `scripts/json-schema.mjs`, a dependency-free validator for the JSON Schema subset used by this repository (local `$ref`, `oneOf`, types, required/properties, additionalProperties, lengths, patterns, formats, enums/constants and array limits).\n- Added `tests/json-schema.test.mjs` for valid video/photo records and invalid types, URLs, dates, extra fields and incomplete objects.\n- Existing `validatePhotoEntries` checks remain in place, with schema validation layered on top.\n- Existing video IDs are also checked for duplicates.\n- Runtime test and Actions result must be confirmed from the latest run before marking this as tested.\n\n## Automation status — NOT IMPLEMENTED
- No external scheduler, trigger gateway, Gemini API integration, five-minute workflow, automated fan-video collector, automated photo crawler or policy updater exists.
- Existing scheduled workflow remains twice daily (UTC 23:17 and 11:17).
- Gemini must not modify app code, workflows, tests, schemas, validators, protected security/source policies or secrets.
- The current official YouTube Atom-feed collector is still the only automated collection source.

## Current inspected data and source state
- `data/videos.json`: 17 accumulated video records at inspection time.
- `data/photos.json`: empty array at inspection time.
- `data/sources.json`: NMIXX official YouTube public feed is enabled for automated collection; JYP official website and NMIXX Instagram are manual-link-only.
- Official YouTube feed returns up to 15 newest entries per fetch; it is not general fan-video search.

## Existing application implementation
- Mobile-first static archive UI
- Official NMIXX YouTube public Atom feed collector
- Video-ID deduplication and newest-first ordering
- Keyword-based Haewon relevance hint
- Unified search across video and photo-link metadata
- Type/source/date filters and expandable detail panels
- Photo source-link registration form with browser-local drafts
- JSON import/export for photo metadata
- HTTPS URL validation, duplicate URL checks, strict date checks and field-length validation
- GitHub Actions tests, collection, validation, data commit and Pages deployment

## Existing limitations
- Photo entries contain metadata and original post URLs only; original image binaries are not copied.
- Browser-local photo drafts are not shared across devices/visitors.
- No automated photo crawling exists.
- Automated video source is the official NMIXX YouTube public Atom feed only.
- Relevance is a keyword hint, not visual or human verification.
- The feed's 15-entry window cannot reconstruct content that disappears before collection.

## Verification notes
- A prior documentation push workflow run was observed successful: https://github.com/UForPel/haewon-archive/actions/runs/44413072002
- A later bot commit refreshed collection status only; this does not establish that the new governance documents or schemas are enforced at runtime.
- Re-check the latest Actions run after this documentation update. Do not assume the public UI is visually verified by a documentation-only commit.

## Next
1. Add validation for the future run-log schema when machine run logging is implemented.
2. Add a dry-run-only collection/run-log contract before integrating Gemini.
3. Verify Gemini API capabilities, current quotas and data terms from Google documentation.
4. Verify external scheduler and secure dispatch design before selecting or enabling it.


## Verified operational improvements (2026-11-20)
- Run #95 succeeded: tests, collection, archive validation, run-log generation/validation, commit and Pages deployment.
- Run #96 succeeded after changing workflow concurrency to `cancel-in-progress: false`; active runs are no longer cancelled by newer runs in the same concurrency group. Queue behavior still needs observation under repeated triggers.
- Latest collector observed 15 valid feed items, 0 additions, 17 total records. This is a successful no-new-item run, not a content-growth milestone.
- Operational run-log counts still need refinement; duplicate/rejected semantics and failure-path logging remain open.


## Discovery deduplication and category refinement — 2026-11-23
- Confirmed CI #292 and #293 success; #291/#288 failures were classifier regressions and their follow-up correction passed.
- Inspected the live discovery dataset (381 records): found 4 exact normalized-title duplicate groups (8 records) among the sampled full dataset scan. This is a conservative exact-title grouping signal, not fuzzy semantic deduplication.
- Added `groupDiscoveryDuplicates()`: normalize punctuation/case, merge only sufficiently long exact normalized titles, keep short/generic headlines separate, select a representative by relevance then recency, and expose duplicate/source counts.
- Category quality: prefer title matches before cleaned RSS description fallback to reduce publisher boilerplate overriding the article title.
- UI integration and regression tests are being committed separately. CI is required before declaring this fully verified.
- CI #294 failed during Pages deployment because the deploy step reported zero artifacts after upload had succeeded; logs show an artifact API/deployment lookup issue, not unit-test failure. #295 succeeded after syntax correction.
- Commits: `f3b5b791` (initial classifier/dedupe implementation, subsequently syntax-corrected in `c47041a6`); test/UI commits pending CI.


### Verification update — 2026-11-23
- Dedupe test commit: `3c5ad0ca`; UI grouping commit: `76b48d2c`.
- CI #297 on UI commit succeeded: unit tests, data collection/validation, artifact upload and Pages deployment all completed successfully.
- CI #296 on test-only commit had unit tests pass but Pages deployment failed after upload with the same transient artifact lookup error; #297 subsequently completed full success.
- Dedupe groups are now wired into article candidate rendering; count reflects grouped entries and cards indicate duplicate record/source counts. Exact normalized title grouping only; no fuzzy matching.


## 2026-11-23 follow-up: multi-label categories and dedupe precision
- Duplicate grouping keys: normalized exact long headline across sources; canonicalized URL for short/generic titles. URL cleanup strips tracking parameters, lowercases host, and removes fragment.
- Group representative: relevance score then publication/discovery recency; groups expose duplicate count and unique source count.
- Classification is now multi-label for matching title terms (event/brand/official/interview/performance). Description fallback only when the title yields no category, to reduce RSS boilerplate false positives. Videos remain a separate type.
- UI filters accept a selected category among multiple tags and cards show all category tags.
- CI #305 failed: extra closing brace in classifier module caused SyntaxError in discovery-search test import. Corrected in commit `f9922745`; CI #306 pending at time of update. Latest test assertion correction commit `210365c2` also pending verification.
- Commits: classifier `d129f87d`, test `43bce472`, UI `037b3c7f`, syntax fix `f9922745`, assertion fix `210365c2`.


## 2026-11-23 — Duplicate precision and metadata completeness
- Latest checks confirmed CI #307 and #308 completed successfully; #305 was a known syntax failure before correction and #306 succeeded after the brace fix.
- New dedupe behavior now prioritizes canonical URL identity over title, preventing URL-identical records with different headline text from splitting. Tracking parameters and fragments are removed; long normalized title grouping remains the fallback when URL is unavailable.
- Added metadata-completeness assessment (0–100) based on presence of descriptive title, source, valid URL, date, and thumbnail. This is explicitly a metadata completeness score, not a factual reliability or trust score.
- UI now displays completeness score alongside the existing relevance score. Test coverage includes canonical URL precedence and completeness tiers.
- Commits: code `c1b4691d`, tests `35d43ddb`, UI `8797a57d`. CI #309/#311 are in progress or pending at documentation time; verification for these latest changes is not yet claimed.


## 2026-11-23 — Collection and content quality dashboard
- Confirmed prior document runs #307 and #308 successful; prior follow-up #313 also successful.
- Added `scripts/quality-metrics.mjs` and `npm run quality`; CI generates `data/quality-metrics.json` and audits a bounded sample (12 discovery candidates, article URL and thumbnail where present) to avoid unbounded external requests.
- Metrics include per-source RSS/YouTube collection success, candidate counts, fetched/unique/added counts, duplicate counts before merge and current grouping reduction, URL/date/thumbnail field coverage by source, category counts, human-reviewed category agreement when labels exist, broken-link sample results, and missing-thumbnail count.
- UI dashboard shows collection success, source success rates, candidate totals, link audit counts, thumbnail missing count, and current duplicate grouping. Added validation for the generated metrics file and tests for summaries/link audit failures.
- Latest data snapshot at CI #333: Google News RSS 4/4 query success (100%); YouTube feed success (1/1); 19 archived videos; 473 discovery candidates; 100% URL/date field coverage and 0% thumbnail coverage for the Google News candidates; 12 link checks with 0 broken links; category counts video 139, news 280, interview 24, brand 12, performance 16, event 3, official 2. Classification accuracy is unmeasured because there are 0 human-reviewed labels; no accuracy claim is made. Current exact-title/URL duplicate grouping collapsed 0 candidate records in this snapshot.
- Development failures #321–#328 were traced to syntax issues introduced in dashboard/test edits (literal escaped newline and malformed test assertion), plus browser-only document access in the test import. These were corrected; #329 and #330 succeeded, and #333 succeeded after UI corrections. The #333 CI run verified the latest dashboard source-success display and full workflow.
- Commits: quality script `f03356b0`, script correction `dbbc319a`, bounded audit `432c8fef`, tests `3fd0b7a3`, package command `80552ff6`, review-label baseline `31422316`, UI metrics `48408cd3`, UI region `6c076851`, workflow `b12463d5`, validation `ceeeb378`, duplicate metric `5c457ea2`, test fix `708d1101`, dashboard metrics `d3d1133a`, browser guard `2e9380e6`, dashboard newline fix `7c191aa4`, source success rate code `c6260636`, test `73828c4c`, UI `77ac618f`, UI syntax correction `19852148`.


## 2026-11-23 correction — Link audit interpretation and final CI retry
- The quality report now explicitly separates hard broken links (HTTP 404/410), rate limits (429), and other unreachable/network/server errors; transient rate limiting is not mislabeled as a broken URL. The dashboard shows non-broken access errors separately.
- CI #338 succeeded after the quality-metrics script correction and generated the current quality report. Snapshot: 12 sampled candidate URLs, 0 broken, 0 rate-limited, 0 other unreachable; 473 discovery items have missing thumbnail URLs. This sample is bounded and not a full-site link scan.
- CI #343 attempt 1 passed unit tests and all collection/validation/data-commit steps but Pages deployment failed due temporary artifact lookup (0 artifacts). Attempt 2 reran the job and passed tests/collection/validation, but deployment failed because rerun created two artifacts named `github-pages`; this is a workflow rerun artifact collision, not a code/test failure. A clean new run is triggered by this documentation commit to verify the full deployment path.


## 2026-11-24 — RSS thumbnail recovery, dedupe and expanded link sample
- News RSS thumbnail extraction now checks `media:thumbnail`, `media:content`, image `enclosure`, and image markup in the decoded description (including common lazy-loading attributes and `srcset`). Only HTTPS candidates are accepted; logo/icon-like paths are skipped. Historical candidates are not retroactively enriched by this parser.
- News candidate merging now canonicalizes URL keys: hostname case/www, fragment and common tracking parameters are normalized, and query parameters sorted. The original display URL is preserved. It does not fuzzy-merge unrelated headlines.
- Link audit increased from 12 to 40 discovery records, with up to 5 concurrent requests and 3.5-second timeouts to keep the audit bounded. Audit results are sample-based, not a full crawl.
- Added tests for thumbnail metadata, description markup, unsafe/logo candidates, parser integration, and tracking-parameter deduplication; quality test asserts sampled record count.
- Classification accuracy remains unmeasured until human review labels are added; this cycle does not fabricate accuracy.
- Latest CI after all commits must be inspected before declaring the cycle verified.


## 2026-11-24 — RSS thumbnail backfill and headline deduplication cycle
- Re-inspected the live dataset: 585 discovery records, 0 thumbnails (0%); Google News RSS rows had 100% URL/date coverage. Existing metrics still reflect a snapshot before the new enrichment logic.
- Google News RSS payloads do not reliably include thumbnails; research confirms RSS image metadata is generally absent, so publisher-page metadata is a free but best-effort fallback. See [Google News RSS limitations](https://cloro.dev/blog/google-news-rss/) and [RSS image troubleshooting](https://hushread.com/blog/rss-feed-images-not-showing).
- Implemented bounded publisher-page Open Graph/twitter image extraction for missing Google News candidates, max 12 attempts per run, 3 concurrent requests, 5-second timeout. Backfill selection rotates every 6 hours and writes recovered thumbnails back to existing discovery records. Existing thumbnails are preserved; failed fetches do not drop candidates.
- Collector now merges long normalized exact headlines before opaque Google News URL tokens and merges thumbnail/date/description metadata into existing records. Short/generic headlines fall back to canonical URL dedupe.
- Quality metrics now expose thumbnail enrichment attempts/found/missing/failed, exact normalized headline groups and before/after duplicate collapse, and exact single-label classification agreement plus per-category review counts. Human review remains zero until actual labels are entered.
- UI shows duplicate merge before/after and thumbnail-enrichment outcomes.
- CI verification is pending for the latest commit; see Actions. Earlier attempts during this cycle failed due an undefined thumbnail-enrichment variable, which was corrected. Do not treat the latest run as complete until final test/deploy status is checked.


### Actual data effect — verified 2026-11-23 23:41 UTC
- Discovery candidates: 616.
- Thumbnails: 84/616 (14%), up from 0% at baseline. The latest run's bounded enrichment returned 12/12 images (0 missing, 0 failed); publisher-page extraction is best-effort and the backfill will continue rotating through missing records.
- Incoming duplicate merge: 210 fetched rows → 194 after dedupe, 16 collapsed (latest snapshot). Canonical title/URL aliases prevent duplicate URL validator failures.
- Link audit: 40 sample candidate records checked; 0 broken, 0 rate-limited, 0 unreachable. This is not a full crawl.
- Human category review: 0 samples; accuracy remains unmeasured.
- Latest CI #381: unit tests, collection, quality generation, archive validation, log validation, and artifact upload passed; GitHub Pages deployment status failed on the platform response. Earlier #377 completed successfully end-to-end. Re-check latest Actions before claiming a full current run.


## 2026-11-24 — Thumbnail URL reuse audit
- Added a quality-metrics audit for normalized exact thumbnail URL reuse and image-host distribution; this detects literal URL reuse only and does not claim visual duplicate detection.
- Dashboard now reports thumbnail coverage, unique URLs, repeated URL groups/items, and top image hosts.
- Tests added for URL fragment normalization, repeat detection, missing URLs and host breakdown.
- Code/test/UI commits: `0540ab7d`, `9f3d3ee8`, `ccd7fe75`. CI must validate this cycle before it is marked verified.


## 2026-11-24 — Thumbnail quality response checks (in progress)
- Added bounded HEAD sampling of distinct thumbnail URLs, checking response status and `Content-Type`; non-image responses, broken (404/410), unreachable, and 429 are separated.
- Added heuristic flags for reused thumbnail URLs, logo/icon-like path names, and small-size URL hints. These are triage clues only; no visual classifier is implemented, and article relevance cannot be verified from URL metadata alone.
- Actual dataset anomaly from the current quality snapshot: 144 candidate records share a single thumbnail URL (`lh3.googleusercontent.com`), with 474 records missing thumbnails. This suggests the current enrichment pipeline may repeatedly assign the same image; the URL audit exposed it, but the image must be inspected before declaring it a bad image.
- CI issue observed: run #388 reached deployment but failed because `deploy-pages` could not find the `github-pages` artifact. Tests and earlier steps were successful. New audit code is being validated after syntax fixes; do not mark this cycle complete yet.


## 2026-11-24 — Thumbnail quality audit & Pages retry fix
- Quality audit sample (CI #401): 1 distinct thumbnail URL checked; HTTP 200, `image/png`. Dataset snapshot: 168 thumbnail assignments across 618 candidates use the same URL (167 repeated assignments); 450 candidates have no thumbnail. This confirms a URL reuse anomaly, not visual proof of wrong content.
- URL heuristics flag repeated URLs; path-name and small-size hints are implemented but no visual classifier. Article/image relevance remains unverified.
- Unit tests passed in CI #401 attempt 1 and attempt 2. Collection, metrics, validation, and artifact upload also succeeded.
- Pages deploy failed because artifact name `github-pages` was duplicated across workflow attempts. Workflow now uses an attempt-specific artifact name and matching deploy input (`github-pages-${{ github.run_attempt }}`) to make retries deterministic. CI for this pipeline fix is pending.


## 2026-11-24 — Thumbnail concentration follow-up (audit, not root-cause fix)
- Current main dataset is 618 candidates: 192 have thumbnails, 426 are missing, and all 192 assignments point to one exact URL. This is a newer snapshot than the previous 168/450 report; counts changed during collection.
- Eight inspected sample records have different video/article titles and Google News redirect URLs but the same stored image URL. This confirms the dataset-level concentration, not the image's visual relevance.
- Collector review: no dedicated thumbnail URL cache was found in the checked collector path; RSS extraction takes the first eligible image candidate; OG enrichment only runs on missing thumbnails and also accepts the first eligible OG/Twitter image. Merge preserves an existing thumbnail first and only uses incoming when the prior value is empty, so it does not normally overwrite a non-empty thumbnail. The current sample does not contain raw RSS response snapshots, so whether upstream RSS supplies one shared image or OG enrichment is responsible cannot be conclusively reproduced yet.
- Added concentration metrics (dominant URL count/share and warning) plus tests; dashboard displays a warning without claiming visual classification. Code/test/UI commits: 203105ff, 57f4f75e, adc19bb7.
- Pages CI runs #402/#404 both failed at deployment: upload logged artifact name `github-pages-1`, but deploy-pages reported 0 matching artifacts. Workflow now restores the standard `github-pages` artifact name/input. This correction is not yet verified by a successful Pages deployment.
- Next root-cause step: capture raw RSS and enrichment HTML for a controlled sample, record thumbnail provenance, then compare RSS media candidates vs OG metadata and persisted merge values before changing extraction logic.


## 2026-11-24 — Persistent UI action inventory
- User explicitly called out button/action omission. Added `BUTTONS_AND_ACTIONS.md` as a permanent inventory of existing controls and mandatory behavior/testing checks.
- Added regression assertions in `tests/index-structure.test.mjs` for main button markup and pagination/import control presence. Dynamic category/pagination behavior still needs module-level behavior tests and live visual/tap verification.
- Operating rules now require checking and updating button inventory during UI work. This is a requirement/guardrail update, not a claim of new UI buttons being added.


## Thumbnail enrichment duplicate-image safeguard (2026-11-24)
- Collector now rejects a thumbnail assignment when its normalized HTTPS URL is already assigned to another existing record or another record enriched in the same run. Existing records are preserved; this guard is non-destructive and applies only to new enrichment assignments.
- Enrichment outcome distinguishes raw metadata images found from images actually assigned and duplicate-image rejections. This prevents 'found' from overstating usable distinct assignments.
- Code commit: 231f7c91; test commit: 8a5c8a6d; metrics/status commits: 5ee77c62, 45f3097d, 437fa274.
- Research-informed rationale: closed-loop coding-agent literature emphasizes executable feedback and revision; this change is bounded and testable rather than adopting speculative autonomous behavior. See the 2026 self-evolving coding-agent survey and empirical software-agent trajectory study.
- Limit: existing repeated thumbnail assignments are not automatically removed. Image similarity across different URLs is not detected. CI validation is pending.


## Verification update — thumbnail duplicate assignment safeguard (2026-11-24)
- CI #430: unit tests passed; YouTube/news collection, dedupe, improvement cycle, quality generation and data/log validation passed. Pages deployment failed at deploy-pages artifact lookup (upload succeeded, API returned zero matching artifacts).
- Live generated metrics: enrichment attempted 12, found 11 metadata image URLs, assigned 0, duplicateRejected 11, failed 1. This means the guard successfully prevented 11 repeated assignments but did not improve thumbnail coverage; existing data still has 273 records sharing one URL and 345 missing thumbnails.
- UI does not yet display the found/assigned/rejected distinction; metrics are in generated JSON. Next UI/UX improvement is to surface these outcomes and investigate provenance, not inflate coverage.


## Thumbnail provenance and dashboard — 2026-11-24
- Added RSS candidate source tracking: `media:thumbnail`, `media:content`, `enclosure`, RSS-description HTML. Article metadata candidates record `og:image`, `twitter:image`, or `twitter:image:src`. Candidate list is bounded to 8 and HTTPS-only; logo/icon-like URLs remain excluded.
- New enrichment records include thumbnail source and candidates. Run status retains up to the bounded 12 recent attempts with candidate URL/source, assignment state, and status. Raw error messages are excluded from public provenance status.
- Quality metrics expose source counts (`thumbnailProvenance.assignedBySource`) and per-attempt provenance. Dashboard now shows found vs assigned vs duplicate rejected vs missing/failed and source host/type details.
- Existing records are not retroactively changed: latest data has 619 candidates, and all 619 report unknown provenance. This is an honest legacy-data limitation, not a missing new feature.
- CI #447 passed unit tests, collection, improvement cycle, quality metrics, validation, data/log checks, and Pages deployment. Run: https://github.com/UForPel/haewon-archive/actions/runs/45305421956. Live UI visual/mobile check was not completed; web page open returned an inaccessible/internal error.
- Latest enrichment: 12/12 metadata URLs found, 0 assigned, 12 duplicate-rejected; all candidate URLs were the same Google-hosted image. Thumbnail coverage remains 273/619 and missing 346; concentration remains 44%.
- Research reviewed: IPTC MetaWatch provenance rationale (https://metawatch.iptc.org/about/) and recent software-agent process discipline/verification work (https://arxiv.org/abs/2606.22678; https://arxiv.org/abs/2610.39468). Applied bounded provenance and test/CI feedback; did not treat agent papers as image-quality evidence.


## Thumbnail provenance cycle — verified 2026-11-24
- Collector provenance labels: RSS media tags (media:thumbnail, media:content, enclosure), RSS description HTML, article meta (og:image, twitter:image, twitter:image:src). Candidate lists bounded to 8; HTTPS only; obvious logos/icons excluded. New thumbnail assignment stores source and candidate metadata. Merge preserves provenance; public run status exposes bounded results without raw error strings.
- Metrics/UI: quality report exposes source counts and bounded attempt details; dashboard shows attempted/found/assigned/duplicate-rejected/missing/failed, legacy source counts, recent candidate source and host. No new buttons; BUTTONS_AND_ACTIONS.md updated.
- Latest run #450 success: tests, collection, improvement cycle, metrics, archive/run-log validation and Pages deploy. https://github.com/UForPel/haewon-archive/actions/runs/45305590376. Run #448 had a Pages deploy failure after tests/data validation passed; subsequent #450 succeeded.
- Latest data: 619 candidates; 273 thumbnail records; 346 missing; 1 unique thumbnail URL; 273 records share it (44%). Enrichment: 12 attempted, 9 found, 0 assigned, 9 duplicate-rejected, 3 failed. Every recent found candidate was the same Google-hosted og:image. All 619 existing records have thumbnailSource=unknown because historical source provenance was not saved.
- Research references: IPTC MetaWatch provenance/metadata-loss context https://metawatch.iptc.org/about/; engineering process verification references RigorBench https://arxiv.org/abs/2606.22678 and Soei https://arxiv.org/abs/2610.39468. These do not directly prove image relevance; they support provenance and verification design.
- Live page visual/mobile inspection was not completed: web open returned an inaccessible/internal result. CI deploy success is not a visual inspection.


## Pages artifact lookup race — 2026-11-24
- Deploy logs showed upload succeeded and artifact ID was issued, but deploy-pages immediately queried metadata and found 0 artifacts. Subsequent REST query confirmed the artifact existed for that same run. This is an artifact-metadata visibility race, not an upload failure.
- Workflow updated to upload-pages-artifact v4 and adds a bounded 10-second metadata wait before deploy-pages. CI #455 verified the updated workflow and Pages deployment succeeded: https://github.com/UForPel/haewon-archive/actions/runs/45306133839.
- Latest metrics from #455: 12 attempted, 12 image URLs found, 0 assigned, 12 duplicate rejected, 0 failed; 619 candidates, 273 thumbs, 346 missing, 1 unique URL, dominant share 44%, provenance unknown for all legacy records.

## Thumbnail candidate comparison — 2026-11-24
- Implemented pure article-level comparison module `js/thumbnail-comparison.mjs`: pairs RSS candidates stored on discovery items with OG/Twitter candidates from enrichment results by article ID; reports source counts, host counts, shared URL overlap, RSS-only/meta-only/both-source counts, and found/assigned rate.
- Quality metrics now add `thumbnailCandidateComparison` and `thumbnailReview`. The review groups preserve article ID/title/original URL/current thumbnail/source and are explicitly non-destructive: no automatic deletion or replacement.
- Discovery quality UI renders candidate comparison summary, source/host counts and repeated-thumbnail review groups. Existing 273 repeated URL records are not changed.
- Added 3 module tests; isolated Node test execution passed (3/3). Full repository suite, CI and Pages deployment still pending. UI/mobile manual inspection not performed.


## Article-level thumbnail comparison — verified 2026-11-24
- Implemented `js/thumbnail-comparison.mjs`; per article ID it compares stored RSS candidates with OG/Twitter candidates from the enrichment result. It reports source and host counts, overlap, RSS-only/meta-only/both, metadata-found and assigned counts, and found-to-assigned rate.
- `scripts/quality-metrics.mjs` emits comparison and non-destructive repeated-thumbnail evidence groups. `js/discovery-view.mjs` displays comparison totals/source/hosts and expandable evidence links (current image URL plus up to 30 article links per group). No automatic image deletion/replacement.
- Fresh generated metrics: 12 compared articles, 0 RSS candidates, 12 metadata-only, 0 both-source, 0 shared RSS/meta URLs; 12 metadata candidates found, 0 assigned (0%). All 12 candidates use one Google-hosted URL. RSS candidate arrays are absent from legacy records; the collector can preserve candidates on new incoming records, but a longer data accumulation period is required for a representative comparison.
- Re-review group: 1 repeated URL, 273 article records with source URLs preserved. Manual visual relevance and rights review is still required.
- Tests: full CI run #469 passed unit tests and all collection/metrics/validation/Pages steps. Run: https://github.com/UForPel/haewon-archive/actions/runs/45313154823. Live mobile visual verification not performed.
- A prior #467 run failed due to an incorrect module import extension in quality-metrics; corrected in #468. #468 passed; #469 is the end-to-end success on final UI changes.
- Research: Media RSS distinguishes item-level thumbnail metadata and can carry multiple candidate resources; RSS enclosure is generic attached media. Official sources: https://www.rssboard.org/media-rss and https://www.rssboard.org/rss-specification. This supports candidate provenance comparison but not image relevance itself. Image licensing/credit metadata preservation: https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata.


## Thumbnail candidate persistence — 2026-11-24
- Collector now persists article metadata candidate arrays on the selected enrichment records, including duplicate-rejected candidates; the dashboard comparator can read this per-record evidence. RSS candidates and metadata candidates remain separate.
- Quality metrics now expose unique-thumbnail assignment rate and unique-image coverage alongside URL repetition/concentration. These measure URL uniqueness, not visual relevance, rights, or source trust.
- Existing records were not deleted or auto-replaced. The 273-record repeated URL remains in the review evidence list.
- Tests added for persistence and comparison; local test execution unavailable in this session. Final CI/Pages run is pending verification.
- Google News redirect use is limited to ordinary public redirect-following requests; no opaque redirect decoding or access-control bypass is added. Resolved publisher URLs are not yet retained.

## Recursive improvement cycle — 2026-11-24 continuation
- Candidate persistence, URL uniqueness metrics and dashboard were committed previously. This continuation corrected escaped-newline syntax in js/thumbnail-comparison.mjs and scripts/quality-metrics.mjs (commits 843a490 and b24bd71). Post-update GitHub fetch confirms both files contain no literal escaped-newline sequences.
- Local tests, Actions status, deployed Pages and visual/mobile checks remain unverified. Local clone failed because github.com DNS was unavailable. Actions page fetch was blocked.
- RSS candidates cannot be reconstructed for historical records; trust/visual accuracy requires human review labels before any score is published.
## Recursive improvement cycle — 2026-11-24 (CI repair and collection verification)
- Run #487 failed: `scripts/quality-metrics.mjs` line 83 contained a newline inside a single-quoted string. Corrected in `91d48b9`.
- Run #488 then surfaced two missing backwards-compatible fields in thumbnail URL audit (`repeatedUrlGroups`, `repeatedItems`). Restored in `0fded07`.
- Run #489 passed: 86/86 unit tests; YouTube/news collection, metrics, data validation, run-log generation/validation, data commit, Pages artifact and Pages deployment all succeeded. https://github.com/UForPel/haewon-archive/actions/runs/45319384393
- Generated snapshot: 620 candidates, 273 with thumbnail, 347 missing; 1 unique thumbnail URL shared by 273 records. New article metadata evidence persisted for 12 sampled records, but 0 RSS candidates, 12 metadata-only, 0 assignments, 12 duplicate rejections (same `lh3.googleusercontent.com` URL).
- Candidate persistence is verified, candidate diversity and article-specific relevance are not. No image records were deleted or auto-replaced. A labeled human review process is still needed before publishing suitability accuracy.

## RSS image candidate extraction and human review — 2026-11-24
- [x] Extend RSS extraction to Media RSS thumbnail/content, image Enclosure, description HTML and content:encoded image markup.
- [x] Extend article-page extraction to OG/Twitter (including secure_url), link rel=image_src, itemprop=image and JSON-LD image/thumbnailUrl/contentUrl.
- [x] Persist per-article candidate source/priority and fetch provenance; merge candidate arrays instead of dropping later evidence.
- [x] Add aggregate live RSS response diagnostics (item counts and image-bearing tag counts only; raw feed bodies are not stored).
- [x] Add article-level candidate review UI and browser-local labels with JSON import/export.
- [x] Add candidate suitability precision and selected-thumbnail precision metrics; both remain unmeasured until labels are entered.
- [x] Preserve repeated legacy thumbnail URLs; no automatic delete or replacement.
- [ ] Confirm current full CI and Pages deployment on the latest code.
- [ ] Use the next successful collection to inspect rssImageSignals and compare actual RSS image tags/candidates with article metadata candidates.
- [ ] Obtain human review labels before reporting suitability precision; do not call this classifier accuracy.
- [ ] Inspect deployed mobile UI, keyboard focus and label persistence/export/import.

### Verification and repair notes
- #493 and #490 succeeded before this implementation batch, including Pages deployment.
- #500–#510 included failed test runs caused by malformed escaped line breaks/regex in collector changes; #509 also exposed a test fixture count expectation error. These were identified from Actions logs and corrected in later commits.
- At this checkpoint #514 was running tests and #516 was queued. Do not treat these as passed.
- Historical baseline: 620 articles; 273 thumbnail URLs assigned; 347 missing; 1 URL shared by 273 articles; 0 persisted RSS candidate articles; 12 metadata candidate sets. The new live RSS tag diagnostics have not yet run successfully.
- Browser-local review labels are not a shared backend. JSON export/import is the current free static-site persistence path.


## Live RSS diagnosis and Google News wrapper isolation — 2026-11-24
- [x] Run the new RSS image-signal diagnostics against actual Google News RSS responses.
- [x] Confirm 227 live RSS items contained 0 Media RSS thumbnail/content tags, 0 image Enclosure tags, 0 content:encoded entries, 0 description image tags and 0 image-bearing items.
- [x] Confirm 12 metadata fetches stayed on news.google.com, returned the same generic OG image and did not reach publisher article pages.
- [x] Quarantine wrapper-only metadata as google-news-wrapper:og:image; keep it as evidence, exclude it from publisher metadata comparisons and automatic thumbnail assignment.
- [x] Verify run #521: unit tests, collection, data validation, data commit, Pages artifact and Pages deployment succeeded.
- [ ] Verify latest metadata-host provenance commit with pending Actions #525.
- [ ] Gather human review labels and measure candidate/selected-thumbnail precision; no image suitability accuracy is available yet.
- [ ] Manually inspect deployed mobile review controls and browser-local label export/import.
- [x] Preserve the 273-item repeated URL group without automatic deletion or replacement.

### Current evidence
- RSS: 227 items, 0 image-bearing structures, 0 RSS image candidates.
- Metadata: 12 attempts, 0 publisher candidates, 0 assignments, 12 wrapper-only; final response host news.google.com for all 12.
- Historical archive: 620 items, 273 with thumbnails, 347 without; one URL repeated 273 times.
- Browser-local review labels are not shared across devices; JSON export/import is the current static-site persistence mechanism.


## Explicit publisher URL gating, source provenance and review metrics — 2026-11-24
- [x] Parse and preserve RSS source URL separately from article URL.
- [x] Only accept a direct HTTPS article link/GUID outside Google wrapper domains as publisherArticleUrl.
- [x] Fetch article metadata only for explicitly identified publisherArticleUrl; do not fetch Google News wrappers or publisher homepages.
- [x] Preserve sourceUrl, publisherArticleUrl, final response URL/host, metadata candidate source and priority.
- [x] Preserve source and metadata provenance across archive merges.
- [x] Add article-card provenance status and source-site link.
- [x] Add review JSON schema validation, localStorage persistence, import/export and persistent repository JSON input for metrics.
- [x] Wire candidate and selected-thumbnail precision into quality metrics without colliding with repeated-image review-group data.
- [x] Verify Actions #537: 112/112 tests, collection, validation, data commit and Pages deployment succeeded.
- [ ] Manually inspect deployed mobile UI and click through review/save/import/export in a real browser.
- [ ] Gather human labels; current eligible=285, reviewed=0, precision=unmeasured.
- [x] Preserve the legacy 273-record repeated URL group without deletion or replacement.

### Latest measured evidence
- RSS items=173; sourceUrl items=173; explicit publisherArticleUrl items=0.
- RSS image signals=0 for Media RSS, image Enclosure, content:encoded and description image tags.
- Metadata enrichment attempts=0 because no explicit article URLs were present; wrapper URL fetches are not attempted.
- Archive=620 items; 273 with thumbnails; 347 missing; one URL repeated 273 times.
- Review metrics=285 eligible article/image candidates; 0 reviewed; 0% coverage; precision=null.


## 2026-11-24 — Bing News RSS source expansion and review workflow
- [x] Rechecked main and Actions #538 baseline; #538 succeeded on commit 2236088, followed by the automated data commit.
- [x] Added Bing News RSS as a parallel public discovery source. Four of four query feeds succeeded in the measured run.
- [x] Only accept an HTTPS article URL explicitly exposed by Bing's ordinary `url` query parameter; never decode Google News wrapper tokens or infer URLs from text.
- [x] Persist discovery wrapper URL, candidate source, publisherArticleUrl, publisherHost, optional sourceUrl and metadata final-host evidence separately.
- [x] Add source-level and host-level article URL provenance metrics, including separate historical wrapper-only metadata hosts.
- [x] Add article URL provenance to the quality summary and preserve Google/YouTube metric ordering.
- [x] Add a review queue shortcut; selecting a label auto-clicks the existing save action and the next-unreviewed action scrolls to the candidate row.
- [x] Add Bing parser/provenance tests; Actions #543 passed 116/116 tests, collection, validation, data commit and Pages deployment.
- [x] Keep JSON import/export validation and round-trip tests green.
- [ ] Manually verify deployed mobile rendering, localStorage persistence and actual file picker/download round-trip in a real browser; CI unit tests do not verify these interactions.

### Latest measured evidence (Actions #543)
- Bing News RSS: 4/4 queries successful; 41 RSS candidates; 35 article-level HTTPS URLs retained in discovery data.
- Archive: 655 discovery items; 35 items with explicit publisherArticleUrl; 35 Bing-origin items.
- Thumbnail enrichment: 12 attempts; 10 assigned; 1 missing; 1 failed.
- Thumbnail audit: 292/655 items have a thumbnail; 20 unique thumbnail URLs; one legacy URL remains repeated 273 times.
- Candidate/image suitability precision remains unmeasured until human labels are submitted.
- No destructive merge, deletion or replacement of the legacy repeated-URL group.


## 2026-11-24 — Restore persistent one-tap conversation continuation
- [x] Confirmed operating rules required a ChatGPT follow-up button, but the exact reusable prompt and explicit control inventory entry were not persisted together.
- [x] Recorded button label, surface, behavior, full prompt payload and omission-prevention rule in `CHATGPT_OPERATING_RULES.md` and `BUTTONS_AND_ACTIONS.md`.
- [x] This control is a ChatGPT conversation action, not an archive website button.
- [ ] Verify documentation commit's Actions/Pages run; actual button must be rendered in the assistant's next substantial project response.


## 2026-11-24 — Review queue implementation correction
- [x] Rechecked Actions #545: all 116 tests passed; collection, data validation, data commit, Pages artifact upload and deployment all succeeded.
- [x] Verified latest main data commit `cf3eb2f` after the workflow's automated refresh.
- [x] Found a real integration defect: `js/review-workflow.mjs` contained a review shortcut, but `index.html` did not load that module. The previously reported "next unreviewed" control was therefore not present in the deployed app.
- [x] Moved the queue behavior into the already-loaded `js/discovery-view.mjs` module and made it search all currently filtered/sorted items, not only the visible page.
- [x] Consolidated candidate enumeration and added pure tests for HTTPS filtering, duplicate image candidates, cross-page navigation and completed review labels.
- [ ] Run CI and verify the new deployed UI. Real browser interaction and localStorage/file-picker testing remain pending unless an actual browser becomes available.


## 2026-11-24 — Cross-page review queue deployed; public RSS source audit
- [x] Actions #546 passed 119/119 tests, collection, validation, data commit and Pages deployment.
- [x] Code commit `8f348f2` implemented cross-page review queue in the actual loaded discovery view; latest automated data commit is `b675a1c173a664bb12772cefe834d384129b6927`.
- [x] Latest data: 657 discovery records; 35 explicit HTTPS publisher article URLs; 40 Bing RSS candidates across 4/4 successful Bing queries.
- [x] Thumbnail baseline unchanged: 299/657 have thumbnails; 27 distinct thumbnail URLs; one URL is assigned to 273 records. Latest enrichment sample: 9 attempts, 0 candidates found/assigned, 5 missing, 4 failed.
- [x] Audited official publisher RSS landing pages: SBS News and Sports Khan expose RSS directories; MK exposes an entertainment/culture feed; ETNews exposes section feeds but its published endpoints are HTTP. The SBS page limits RSS to personal non-commercial use; Sports Khan describes personal reading and warns against public redistribution without rights-holder permission.
- [x] Decision: do not add these feeds to the public repository until direct item URL behavior and reuse permissions are verified. Listing a feed endpoint is not proof that item-level URLs/images can be republished.
- [x] Bing News RSS remains a best-effort free discovery source, not a guaranteed/versioned API. Accept only explicitly exposed HTTPS article URL values and preserve the wrapper as provenance; no Google opaque token decoding.
- [x] Open Graph protocol documents `og:image` and optional image metadata, but it does not guarantee that every publisher page exposes a usable image. Current sample found 0 candidates in 9 attempts; distinguish missing metadata from failed fetches.
- [x] Added a static integration regression test to ensure the review queue remains wired to the module actually loaded by `index.html`.
- [ ] Real-browser visual/mobile rendering, localStorage persistence across reload, and actual file-picker/download JSON round-trip remain unverified; web retrieval is not a substitute for browser interaction.


### Official RSS candidate inventory (checked 2026-11-24)
| Publisher | Official feed endpoint | Evidence / constraint | Decision |
|---|---|---|---|
| SBS News entertainment | `https://news.sbs.co.kr/news/SectionRssFeed.do?sectionId=14&plink=RSSREADER` | Official RSS directory; personal non-commercial use only | Do not redistribute feed content on public archive until scope is clarified |
| Sports Khan entertainment | `https://sports.khan.co.kr/rss/entertainment` | Official RSS directory; personal subscription purpose; public sharing requires rights-holder permission | Not integrated |
| Maeil Business culture/entertainment | `https://www.mk.co.kr/rss/30000023/` | Official RSS directory lists the feed; feed-specific reuse terms and item URL semantics not verified | Hold for permission and XML validation |
| ETNews latest | `http://rss.etnews.com/Section901.xml` | Official directory lists HTTP feed endpoints | Do not use HTTP feed in the HTTPS-only collection pipeline |

Official source directories: SBS `https://news.sbs.co.kr/news/rss.do`, Sports Khan `https://sports.khan.co.kr/rss`, MK `https://www.mk.co.kr/rss/`, ETNews `https://www.etnews.com/rss/`.
The directory pages prove that feed endpoints are published, not that each RSS item's link is a direct HTTPS publisher article URL or that image/content republication is permitted. Item-level XML and reuse permissions remain unverified.


## 2026-11-24 — Final verification after Actions #548
- [x] Actions #548 completed successfully: 120/120 tests, public data collection, validation, data commit and Pages deployment.
- [x] Documentation commit: `f3057c6968dd480784f75908f851fc5e96075388`; latest automated data commit after #548: `0162f3dbf580e5c06265ef18820c941d613ed65e`.
- [x] Latest measured dataset: 658 discovery records; 36 explicit HTTPS article URLs; 36 Bing-origin items; 41 Bing RSS candidates; 4/4 Bing queries successful.
- [x] Latest thumbnail metrics: 299/658 records have thumbnails; 27 unique thumbnail URLs; one URL appears on 273 records.
- [x] Latest metadata enrichment: 10 attempts; 0 found; 0 assigned; 7 missing; 3 failed.
- [x] Human review metrics: 362 eligible image candidates; 0 reviewed; coverage 0%; precision remains null/unmeasured.
- [ ] Real browser/mobile rendering, localStorage persistence after reload, and actual JSON file-picker/download round-trip remain unverified.

## 2026-11-24 — Metadata retry and host diagnostics cycle
- Latest baseline before this change: 659 discovery items, 300 thumbnails, 28 distinct thumbnail URLs, dominant URL used by 273 items; 37 explicit HTTPS publisher article URLs and 41 Bing RSS candidates from 4/4 successful queries.
- Google News RSS contributed 172 items with source-site metadata but 0 item-level publisher article URLs and 0 RSS image signals. The sourceUrl is a publisher/site URL, not an article URL; no inference or wrapper decoding is allowed.
- Actions #551 passed its Unit tests, collection, bounded improvement, quality generation, validation, data commit, Pages artifact upload and deployment.
- The new collector records fetch status code, stable error class, final article URL/host and timestamp. It now backs off: missing metadata 7 days; forbidden/not-found/rate-limited 7 days; transient network/server errors 1 day; found/assigned/duplicate-rejected/wrapper-only 30 days.
- Latest #551 enrichment attempted 3 URLs and all 3 returned HTTP 403 (x.com, famtimes.co.kr, bntnews.co.kr); these are now classified as forbidden and deferred for 7 days rather than retried each run.
- Historical publisher metadata records show 27 found results with matching article-level thumbnail provenance; host metrics now count these legacy successful assignments rather than incorrectly reporting 0%.
- Added per-publisher diagnostics to the quality report and UI: attempts, metadata found, assigned, missing, failed, duplicate-rejected, error classes, and final redirect hosts.
- Open Graph official protocol specifies og:image as basic metadata and allows multiple image values, but it is publisher-supplied metadata, not a guaranteed universal extraction endpoint. Source: https://ogp.me/ (checked 2026-11-24; authoritative protocol, limited to markup semantics).
- Browser rendering, responsive/mobile appearance, localStorage persistence across reload, and real file-picker/download round-trip remain unverified. Static module integration tests do not replace a real browser test.
## 2026-11-24 — Actions #552 verified improvement checkpoint
- Actions #552 run ID 45397522807 completed successfully: 125/125 tests, public YouTube/news collection, bounded improvement cycle, quality report, validation, data commit, Pages artifact upload and deploy all passed.
- Feature commit: 98552aa57eaecafab672dd68107cc324d45032f3. Automated data commit after #552: 08df9d43500aaef04c20fe4f1051fb5fab68c0d4.
- Data baseline after #552: 662 discovery records; 38 explicit HTTPS publisher article URLs (38 Bing-origin); 41 Bing RSS candidates; 4/4 Bing queries successful.
- Thumbnail baseline after #552: 301/662 records have thumbnails; 29 unique thumbnail URLs; dominant repeated URL still appears on 273 records. This is +1 thumbnail and +1 unique URL versus the pre-cycle baseline (300/659, 28 unique); the repeated group was not deleted or merged.
- Latest enrichment cycle: 1 attempt, 1 metadata candidate found, 1 assigned, 0 missing, 0 failed. The newly assigned item is an explicitly linked Sports Khan HTTPS article with an HTTPS og:image candidate.
- The three prior HTTP 403 failures were not re-requested on #552 because the new seven-day forbidden backoff applied. This demonstrates the retry policy is active; it does not prove those publishers will become accessible later.
- Cumulative historical host diagnostics are now displayed with candidate discovery rate, assignment-after-discovery rate, error classes and final redirect hosts. Do not mistake historical host aggregates for this run's one-item sample.
- Human review remains 0/369 candidates (0%); image relevance precision remains unmeasured. Browser rendering, mobile appearance, localStorage reload and actual JSON file picker/download round-trip remain unverified.
## 2026-11-24 — Actions #553 final verification
- Actions #553 run ID 45397817669 succeeded: 126/126 tests; YouTube and news collection, bounded improvement cycle, quality generation, validation, data commit, Pages artifact upload and deploy all succeeded.
- UI diagnostic rate display commit: cce994fe0b8deed8d33517332bd25af40bd7a1ea. Automated data commit after #553: 1907407858f6774979a232d0a0751ce906deb88c.
- Latest data: 664 discovery records; 38 explicit HTTPS publisher article URLs, all from Bing News RSS; 40 Bing candidates; 4/4 Bing queries successful.
- Latest thumbnail audit: 301/664 have thumbnails; 29 unique thumbnail URLs; the same legacy URL remains assigned to 273 records. Compared with #552, 2 records were added but no new thumbnail was assigned.
- #553's enrichment sample made 0 new attempts because all eligible targets were still inside their retry windows. This is the intended backoff behavior, not a collection failure.
- Human review: 369 eligible candidates, 0 reviewed, 0% coverage; precision remains unmeasured.
- Per-host metrics include historical results. Google News has 12 wrapper-only metadata fetches, which remain excluded from article URL inference. The 273 repeated image records remain preserved for human review.
- Actions confirms Pages deployment step succeeded. Interactive browser rendering and manual mobile/localStorage/file-picker checks remain unverified; the public page could not be independently rendered by the available text-only web viewer.
## 2026-11-24 — Actions #554 final check
- Actions #554 run ID 45398079496 completed successfully: 126/126 tests, collection, improvement cycle, quality generation, validation, data commit and Pages deployment all passed.
- Final automated data commit after #554: 0046bb119be9d31b6702c0a80c43228d1752bae8.
- Final data: 664 discovery items; 38 explicit HTTPS publisher article URLs (38 Bing-origin); 41 Bing candidates; 4/4 Bing queries successful.
- Final image audit: 301/664 records have thumbnails; 29 unique URLs; dominant legacy URL remains assigned to 273 records.
- Final review audit: 369 eligible candidate labels, 0 reviewed, 0% coverage; precision is null/unmeasured.
- Enrichment made 0 attempts in #554 because eligible targets remained within retry windows. This is expected backoff behavior.
- Browser visual/mobile rendering, localStorage reload and real file-picker/download round-trip remain unverified.
## 2026-11-24 — Actions #555 final data diagnosis
- Actions #555 run ID 45398346939 succeeded: 126/126 tests; collection, quality generation, validation, data commit and Pages deployment all passed.
- Latest automated data commit: a469c116f6b0f4c3b5ae6f5d4cd7906d580ab010.
- Latest data: 665 discovery records; 38 explicit HTTPS publisher article URLs; 38 Bing-origin article records; Bing News RSS 3/4 successful queries and 30 candidates. The failed Bing query '해원 엔믹스' returned a non-RSS body ('Bing RSS 응답이 아닙니다'); Google News RSS remained 4/4 successful.
- Google RSS diagnostics: 328 item records, 325 site-level sourceUrl values, 0 item-level publisherArticleUrl values, and 0 media:thumbnail/media:content/enclosure/description/content:encoded image signals. Do not treat sourceUrl as a direct article URL or infer an image URL.
- Latest thumbnail audit: 301/665 with thumbnails, 29 distinct URLs, one Google-hosted URL reused on 273 records; 364 records have no thumbnail. Human review remains 0/369 (0%); precision unmeasured.
- Latest enrichment attempted 0 URLs because the retry backoff excluded all eligible targets. No new thumbnails were assigned in #555.
- Deduplication report for this run: 358 incoming items to 316 normalized candidates (42 collapsed). This is candidate-level deduplication, not deletion of archive history.
- The Bing non-RSS response is recorded as a source-specific transient response-format failure. Retry only on a later scheduled cycle; do not switch to wrapper decoding or bypass access controls.

## 2026-11-24 — Repeated-thumbnail review and URL provenance hardening
- Recomputed the live main data baseline before implementation: 665 discovery records; 301 records with thumbnails; 29 distinct thumbnail URLs; one dominant URL used by 273 records (41% of all candidates); 364 records without thumbnails.
- The dominant 273-record group is not merely a generic repeated URL statistic: all 273 rows are Google News RSS records, all have no publisherArticleUrl, no thumbnailSource, no thumbnailProvenance, no metadata-fetch evidence and no article-specific image candidate. Preserve them as unresolved legacy assignments; do not infer image origin, relevance, or rights.
- Human review baseline: 369 eligible image candidates, 0 reviewed, 0% coverage; candidate and selected-thumbnail precision remain unmeasured.
- Latest RSS sample: 172 Google News RSS items, 172 site-level sourceUrl values, 0 item-level publisher article URLs, 0 RSS media/enclosure/description image signals. The site URL is not an article URL. Latest Bing collection sample was 4/4 queries successful, 40 Bing candidates, and 38 explicit HTTPS publisher article URLs retained in the cumulative archive.
- Static source inspection found a discovery-view render bug: render() referenced q outside the scope where q was declared. The count update now reads the current search field directly; a regression test guards against the out-of-scope reference.
- Added a dedicated repeated-thumbnail review disclosure panel. It shows the shared preview once, exposes per-article title/source/link and independent labels, supports search and next-unreviewed navigation, and never applies a label to every article in the group.
- Hardened news-to-video synchronization: accept only explicit HTTPS YouTube URLs present in publisherArticleUrl or url metadata on recognized YouTube hosts. Do not fetch or follow Google News wrapper URLs to infer a destination. Existing videos remain intact; this only restricts new additions.
- Commits: 6e7b612045dbd63f87d326ae5efdf334cdcdb2e6 (review UI, helper, tests, styles); b9f8ac9063f1769c2fc743b033a20cd716760a25, 159a8890a76e299fafa739c1c89cf7847f5ac9b5, and 379d5e3757f4b33406bfb78aff91c0aeb9a82b9d are the URL-policy implementation and corrective follow-ups; the final source state is at 379d5e3.
- Actions #557 initially passed its Unit tests, collection, discovery, validation and quality steps, but its final data-commit step was still running at this checkpoint. Actions #560 for the final explicit-URL code state was pending. Do not claim either final run or Pages deployment succeeded until the run records confirm it.
- Research checked 2026-11-24: MDN documents native details/summary disclosure behavior and keyboard activation; W3C WCAG 2.2 focus-order guidance says focus order must preserve meaning and operability; GitHub's Pages deployment guide describes the artifact-upload/deploy workflow. These are authoritative platform/accessibility references, not proof of this app's live rendering or conformance.
- Browser rendering, responsive/mobile layout, actual localStorage reload, and real JSON file-picker/download behavior remain unverified. The text-only web viewer could not open the deployed Pages URL.


## Final verification update — Actions #557 and #560 (2026-11-24)
- Actions #557 run ID 45402689201 completed successfully: 130/130 tests; collection, validation, operational run log, data commit, Pages artifact upload and Pages deployment all succeeded. Its data commit was b5a2468e1f2067ef0f5d5cc43bb9bbc60ac95b36.
- Actions #557's Google News RSS requests returned HTTP 503 for all 4 queries. Bing News RSS succeeded 4/4 with 41 candidates. This was recorded as a transient source-specific response failure; no access workaround or wrapper decoding was attempted.
- Actions #560 run ID 45403295725 completed successfully on the final explicit-URL code state: 131/131 tests, 0 failures; collection, validation, data commit, Pages artifact upload and deployment all succeeded. Its data commit was 4f0e17feea00adcf0398fdf4e3da7c8ef3842777.
- #560 recovered Google News RSS to 4/4 successful queries. It returned 172 items with 172 site-level source URLs, 0 explicit publisher article URLs, and 0 RSS image signals. Bing was 4/4 with 41 candidates; total fetched 213, unique 193, and 4 additions.
- The current measured image baseline remains 665 discovery items, 301 thumbnails, 29 unique URLs, 273 uses of the dominant legacy URL, and 364 missing thumbnails. Enrichment attempted 0 URLs because all eligible URLs remained within retry windows; this is expected backoff, not a fetch failure.
- Human review remains 0/369 (0%); selected-thumbnail precision and candidate precision are unmeasured. The new group UI makes review easier but does not fabricate labels.
- Pages deployment is verified by Actions #560. Live visual/mobile rendering, localStorage reload and actual file-picker/download behavior remain unverified.


## Latest data and deployment checkpoint — Actions #562 (2026-11-24)
- Latest inspected main before this documentation checkpoint: d2b1a624e0666d677f07fdfd0b9e3cd985910904.
- Actions #562 run ID 45404066050 completed successfully: 131/131 tests, 0 failed; collection, validation, data commit, Pages artifact upload and Pages deployment all succeeded.
- Latest data: 666 discovery records; 301 thumbnail-bearing; 29 distinct thumbnail URLs; dominant legacy URL on 273 records; 365 records without thumbnails.
- Human review remains 0/369, 0% coverage; candidate and selected-thumbnail precision are still unmeasured.
- Google News RSS succeeded 4/4 and returned 260 items. 258 had site-level sourceUrl; 0 had direct publisher article URLs; 0 had image-bearing RSS signals. Bing succeeded 4/4 with 41 candidates. Combined collection: 301 fetched, 275 unique, 6 additions.
- Cumulative explicit HTTPS publisher article URLs remain 38, all from Bing News RSS metadata. Do not infer direct article URLs from Google News source-site links.
- Thumbnail enrichment attempted 0 URLs because the eligible URLs remained inside retry windows. This is expected backoff, not a fetch failure.
- The repeated-image panel and explicit-URL-only video resolver are included in the successfully deployed Pages artifact. Manual browser/mobile, localStorage and JSON transfer checks remain unverified.


## 2026-11-25 — Metric integrity and explicit article URL coverage (implementation pending CI)
- Main head before this change: c125d24b0c44dc0245893a13aeb0c97c4ebfcbc6; latest data snapshot: 666 discovery records.
- Verified Actions #562 (run ID 45404066050) directly: job succeeded; all 19 steps succeeded, including 131/131 tests, collection, quality metrics, validation, data commit, Pages artifact upload and deployment. Artifact `github-pages`: 389,175 bytes, SHA-256 f518a69cf916e8ceabf4badfe23599a63baa29f4702b4bdb4659f2f505d78a7a.
- Explicit HTTPS publisher article URLs: 38/666 (5.7%), all Bing News RSS. Google News RSS sample: 260 items, 0 direct publisher article URLs and 0 image-bearing RSS structures. Old URL coverage counted discovery wrapper links and was not article URL coverage.
- Thumbnails: 301/666; 273 use one exact legacy URL; 365 missing. The 273 repeated records have no source/provenance evidence and remain untouched.
- Corrected metric design: separate assigned thumbnails, unverified legacy assignments and missing thumbnails; source rows distinguish discovery-link coverage from explicit publisher article URL coverage.
- Research checked 2026-11-25: RSS 2.0.11 canonical spec (2009-03-30): https://www.rssboard.org/rss-specification ; Media RSS 1.5.1 (2009-12-11): https://www.rssboard.org/media-rss ; GitHub Actions workflow-run API docs: https://docs.github.com/en/rest/actions/workflow-runs?apiVersion=2026-03-10 ; GitHub Pages deployment guide: https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically . RSS/Media RSS are authoritative format specifications but do not guarantee a publisher supplies item-level article/image metadata. CI success does not establish browser correctness.
- Browser/mobile rendering, keyboard focus, localStorage reload and file-picker round-trip remain unverified. New metric changes require their own green Actions run.


## 2026-11-25 — Actions #566 recovery and measured baseline
- Main at run start: `bb9c6e0053b317810209ab3fd3df3d4dd6c3cdd6`; Actions #566 / run ID `45490686021` completed successfully. All 19 operational steps succeeded; 133/133 unit tests passed; YouTube and RSS discovery succeeded; quality report and archive validation passed; data commit, Pages artifact upload and Pages deployment succeeded.
- Data commit produced by the run: `e5df579c40eabd338b870cc3d98141f4dba67a20`. Pages artifact: 406,791 bytes; SHA-256 `f1bfd91de4ca73a1a164938f759c79fe67699b364f13f9420d99d4eb42d99ef4`.
- Baseline comparison (#562): explicit HTTPS publisher article URLs 38/666 (5.7%) -> 53/682 (7.8%), +15 records and +2.1 percentage points. Google News still 0/629 explicit publisher URLs; all 53 explicit URLs are from Bing News RSS metadata. No wrapper decoding or redirect following was used.
- Thumbnails: 301/666 -> 312/682 (+11); coverage 45.2% -> 45.7%. Missing: 365 -> 370 because the archive grew by 16 items. Verified provenance: 39/312 (37 og:image, 2 twitter:image; 12.5%, rounded 13%); unverified legacy remains 273. Dominant repeated image remains 273 records; 1 repeated URL group, 40 unique thumbnail URLs. No old image was deleted or automatically replaced.
- Bounded enrichment: 12 attempts, 11 assigned, 1 failed; candidate metadata and final hosts retained. Response audit sampled 12 unique URLs: 11 valid image responses and 1 HTTP 404. These are a small sample, not a relevance-precision estimate. Human review remains pending; repeated group is marked review-required.
- Root cause of #564 failure: stale UI structural assertion expected removed label `기존 이미지 출처 기록`. PR #2 updated it to assert `썸네일 출처 검증`, `출처 미확인 레거시`, and `썸네일 없음`; #566 confirms 133/133.
- Additional log defect found in run `45490686021`: GitHub push trigger was normalized to `unknown`. This change maps it to `github_push`, extends the JSON schema and tests it. Run log only identifies the YouTube collector as a source; news-source outcomes remain in `data/news-collection-status.json` and are not conflated with the YouTube record.
- Browser validation: Pages deployment succeeded, but a real browser session/mobile visual, keyboard, localStorage and file-picker round-trip were not available; a web text fetch of the Pages URL was inaccessible, so do not claim browser verification.
- Research basis unchanged: RSS 2.0.11 and Media RSS 1.5.1 are format specifications; their optional metadata does not guarantee article/image availability. GitHub Actions/Pages results are authoritative for workflow/deployment status, not UI behavior.


## 2026-11-25 — Run-log trigger correction merged; CI pending
- PR #3 merged as `6e8e527f71be330dd38da169fc1f48153f724b4b`: GitHub push events now map to `github_push`; schema enum and regression test updated.
- Actions #566 verified the preceding main revision end-to-end (133/133 tests, collection, validation, data commit, 406,791-byte Pages artifact and successful deployment). It predates PR #3, so it does not verify the new trigger test.
- Actions #567 / run ID `45491071500` verified the PR #3 merge commit: 133/133 tests, all 19 workflow steps and Pages deployment succeeded. The persisted run log records `trigger: github_push`.


## 2026-11-25 — Post-fix verification and second enrichment pass
- Actions #567: run ID `45491071500`, head `6e8e527f71be330dd38da169fc1f48153f724b4b`; completed success. 133/133 tests passed; YouTube and RSS discovery, improvement cycle, quality report, archive validation, log validation, data commit, artifact upload and Pages deployment all succeeded.
- Persisted run log confirms `trigger: github_push`, `status: success`, validation passed.
- Pages artifact: 411,213 bytes; SHA-256 `d2e6843218154b1574aa946d681a34061d454643a1483c69462fe18add4b80ba`.
- Latest metrics after #567: 682 records; explicit publisher HTTPS article URLs 53 (7.8%), Google News 0/629; thumbnails 315 (46.2%), missing 367, unverified legacy 273, verified provenance 42 (40 og:image, 2 twitter:image; 13% of assigned); unique image URLs 43. The 273 repeated image group remains review-required.
- Latest bounded metadata enrichment: 3/3 assigned, 0 failures. This is a bounded sample, not a representative precision estimate. The earlier #566 pass was 11/12 assigned, 1 failure.
- PR #4 documentation-only merge occurred after #567's workflow head; it did not change runtime code. Current main includes its documentation changes.


## 2026-11-25 — Reading-view cleanup (PR validation pending)
- Latest inspected main before UI work: `5e37b22a87e5f4ffb10426abdaa3f97778bb1e18`; latest observed Actions #569 succeeded (133/133 tests and Pages deploy). This is CI/deployment evidence only, not visual confirmation.
- User feedback identified a product-level failure: article cards exposed internal relevance/completeness scores, URL provenance and per-item image review controls inline; the quality dashboard rendered dense technical diagnostics in the reading flow. The documented ChatGPT continuation action was also omitted from the actual response.
- Implemented on branch `ux/presentation-cleanup`: concise article cards show title/category/source/date; per-article candidate review, global review tools and technical quality diagnostics are collapsed by default; raw RSS source links and internal scores are removed from the public card.
- Added structural regression checks for collapsed disclosures and clean card content. Pending PR/Actions/Pages verification; real browser/mobile appearance and interaction remain unverified.
- Honest scope: this improves presentation, not the underlying content coverage. The 273-record repeated legacy thumbnail group remains unverified and is not deleted or relabeled.


## 2026-11-25 — Article discovery reading quality correction (PR/CI pending)
- Verified base main before this cycle: `cf732a816e0ea645df8b52160f32434ea60043b3`. PR #6 is merged as `89d6ecf`. Actions #570 and #571 both completed successfully; each ran 134/134 tests (0 failures), and all workflow steps including data validation, data commit and Pages deployment succeeded. #571 head: `3fbfc6ea10096b711bdf9b3bddc476a02e25dae3`.
- Actual dataset audit (699 discovery candidates): 514 classified as article candidates and 185 as video/fancam candidates. Title keyword matches: 426 article candidates mention Haewon/해원; 440 mention NMIXX/엔믹스. These are deterministic title-match counts, not human relevance-accuracy estimates.
- 644/699 descriptions contain RSS HTML markup and a URL-bearing anchor. The old card renderer assigned the raw description to `textContent`, which explains the visible HTML/URL clutter. The article list also mixed 185 video/fancam candidates into the news section. The category renderer was defined but never called, leaving the category controls unmounted.
- Thumbnail audit: 316/699 have a thumbnail URL, but 273 share one unverified legacy Google-hosted URL with no per-article provenance. Only 43 assignments have recorded `og:image`/`twitter:image` provenance. The repeated 273 assignments are now hidden in the public card preview (not deleted or relabeled); their records remain available for review.
- Implemented on `ux/article-reading-filter`: sanitize titles/descriptions into plain text (strip HTML tags and embedded URLs); separate video candidates from article cards; default the article list to title-matched Haewon items; add NMIXX-related and all-article scopes; mount category filters; hide the unverified shared legacy thumbnail from per-article previews; add relevance counts to generated quality metrics; improve mobile filter touch targets.
- Regression tests cover text sanitization, relevance scopes, video/article separation, metrics, mounted category controls and hidden unverified shared thumbnails.
- Pending: PR Actions and Pages deployment for this branch. Real browser/mobile appearance, keyboard operation and link behavior remain unverified. No claim of visual QA is made.


## 2026-11-25 — Verified-original-URL default (PR/CI pending)
- Latest deployed main before this refinement: Actions #574, 138/138 tests, all collection/validation/data-commit/Pages-deploy steps successful; post-run data commit `8ea01f32315855e2672c7b2f8b9635e0698c905b`.
- Recounted the 699-record dataset after #574: 514 article candidates, 185 video candidates; 54 article candidates have explicit publisher HTTPS URLs; 48 of those have Haewon/해원 in the title. The wider title-only scopes remain 426 Haewon and 440 NMIXX article candidates.
- Changed the default article scope from all 426 Haewon title matches to the 48 Haewon articles with an explicitly recorded, valid HTTPS publisher article URL. Broader candidate scopes remain available as separate controls; no records are deleted.
- Added URL validation rejecting HTTP, root-only, credential-bearing and Google wrapper URLs from the verified default scope. Generated quality metrics now distinguish verified publisher articles and verified Haewon articles.
- Pending PR/Actions/Pages validation. Browser/mobile visual checks remain unverified.


## 2026-11-25 — Verified-article thumbnail coverage metric (PR/CI pending)
- Latest deployed main: Actions #577, 139/139 tests passed; all collection, validation, data commit, artifact upload and Pages deployment steps succeeded. Run head `5e1671d260930dbddb3f75091fcc45260072ef5f`; data refresh commit `e6811cbe4652c60931971f74ae210701df8d10c5`. Pages artifact: 424,033 bytes.
- Latest data: 701 candidates; 515 article candidates and 186 video candidates; 55 article candidates have explicit publisher HTTPS URLs; 49 have Haewon/해원 in the title and pass the verified-URL scope.
- Among the 49 default-scope Haewon articles, 39 have an HTTPS thumbnail with recorded `og:image` or `twitter:image` provenance; 10 do not. This is provenance coverage, not a visual relevance judgment.
- Overall thumbnail assignments: 317/701; 273 remain one shared unverified legacy URL; 42 `og:image` + 2 `twitter:image` are provenance-known; 384 records have no thumbnail. The shared 273 remain suppressed in article previews but retained in data.
- Added generated metrics for provenance-backed thumbnail coverage within verified publisher articles and verified Haewon articles, and exposed those counts in the collapsed diagnostics. Tests added.
- PR/Actions/Pages validation for this metric addition is pending. Browser/mobile visual verification and human relevance labels remain outstanding.


## 2026-11-25 — Verified article thumbnail provenance metrics deployed
- PR #9 merged: `4e37a7e41a2d4e834f81e283248d7c061dd2f28a`.
- Actions #578 completed successfully: 139/139 tests passed, 0 failures; RSS/YouTube collection, quality metrics, archive/run-log validation, data commit, Pages artifact and Pages deployment all succeeded.
- Data refresh commit after the run: `373b72bb6e2c5b73faa13e3ab44c210ec4da642f`. Pages artifact: 425,550 bytes.
- Latest quality report: 701 candidates; 515 articles; 186 video candidates; 55 verified publisher articles; 49 verified Haewon-title articles; 43 verified publisher articles with provenance-backed thumbnails; 39 verified Haewon articles with provenance-backed thumbnails.
- Overall thumbnails: 317 assigned, 384 missing; 273 shared unverified legacy assignments remain suppressed from individual card previews; source provenance is 42 og:image + 2 twitter:image. Overall provenance coverage is 14%.
- The default article view is the 49 verified Haewon publisher articles. Wider Haewon/NMIXX/all-article scopes remain available.
- The run log records `github_push`, success and passed validation, but its `sources` array still only describes YouTube; news results remain in the separate news status file. This operational-log gap remains open.
- Browser/mobile visual QA and human relevance/thumbnail labels remain unverified. Source provenance does not prove visual relevance.


## 2026-11-25 — Operational run log source coverage (PR/CI pending)
- Latest main before this change: `c2b9707d0549b8fb881cb6f534146b3dd2f2faf0`; Actions #579 passed 139/139 tests and deployed Pages.
- Confirmed defect: `data/run-logs/<runId>.json` listed only `nmixx-youtube`, even though the same workflow also ran Google News RSS and Bing News RSS. Detailed RSS outcomes existed only in `data/news-collection-status.json`.
- Implemented on `ops/include-news-sources-in-run-log`: run log now records separate `nmixx-youtube`, `google-news-rss`, and `bing-news-rss` source outcomes and item counts. Overall status becomes partial if one source fails while another succeeds; error codes are sanitized constants.
- Added tests for complete, partial and mixed source outcomes. PR/Actions/Pages validation pending.


## 2026-11-25 — RSS source outcomes now included in operational logs
- PR #11 merged as `f86d3f72325873d0f6ffa25ffb4f6f20722e2abd`.
- Actions #580 completed successfully: 142/142 tests passed; all collection, quality, validation, data-commit, artifact-upload and Pages-deployment stages succeeded.
- The persisted `data/run-logs/45508560515.json` now records all three sources: NMIXX YouTube (15), Google News RSS (73), Bing News RSS (32); all three succeeded and validation passed.
- Latest data commit: `92eb392cf8db69d0b6769528302df33dd2d30d65`.
- Content baseline remains 701 candidates: 515 articles, 186 videos, 55 verified publisher articles, 49 verified Haewon articles, 39 verified Haewon articles with provenance-backed thumbnails. Thumbnail state: 317 assigned, 384 missing, 273 unverified shared legacy assignments retained but hidden from article previews.
- Browser/mobile visual QA and human relevance/thumbnail labels remain unverified.


## 2026-11-25 — Conversation continuation action regression
- Reaffirmed the mandatory bottom-of-response ChatGPT action label **🔄 연구 기반 재귀개선 계속하기**.
- User-typed messages and corrections must not suppress the action. The action submits the full reusable recursive-improvement prompt from `CHATGPT_OPERATING_RULES.md`; a textual label alone is insufficient.
- The requirement was already present in operating guidance; this update addresses the failure to render the action in the actual assistant response. Documentation commit: `653405c1f422e53d67cf43ea13250d6abe7332d9`; follow-up session-log commit is being recorded separately. Verify Actions/Pages for the resulting commits.



## 2026-11-25 — Fresh audit: main, PR queue, Actions and Pages

- Re-read GitHub state. Main remains `37998b31b12b2eb9980cff6df616b2f677a10de6`. No PR was merged or closed in this audit.
- Production Actions run #587 (run ID `45556461352`) used workflow head `d85484c426ef0f67e3a3ddf16da76276315664e1`; all 19 substantive steps succeeded: tests, YouTube/RSS collection, discovery sync, improvement cycle, quality metrics, both validations, data commit, Pages configuration, artifact upload and Pages deploy. The run produced a 434,230-byte Pages artifact. Its successful deploy step is not independent browser/mobile QA.
- Current production workflow still uses checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v4 and deploy-pages@v4. PR #26 proposes Node24-compatible pinned releases; production migration is not yet verified.
- Latest main quality data: 707 candidates (521 articles, 186 videos), 61 publisherArticleUrl values, 321 assigned thumbnails, 273 shared legacy assignments retained, 386 missing thumbnails, 49 unique thumbnail URLs. Of the 61 publisher URLs, 3 are X/social URLs; PR #27 is still unmerged. The current run's metrics show 60 verified publisher articles and 51 verified Haewon articles, so social URL exclusion has not reached production.
- The 273 repeated legacy assignments remain preserved and excluded from individual article preview; do not delete or bulk-replace them.
- PR #25–#28 remain open, each 0 commits behind main. Their passing runs are temporary push-triggered read-only snapshot runs, not PR-event checks: #25 144/144, #26 142/142, #27 147/147, #28 145/145. PR #28 live public RSS sample: Google 57 items (57 source URLs, 0 publisher article URLs, 0 image signals); Bing 36 items (36 explicit article URLs, 0 image signals); 93 fetched, 85 unique, 8 duplicates, 2 additions. This demonstrates missing feed-provided image metadata, not a parser failure.
- PRs #13–#16 are 8 commits behind main; #20/#22–#24 are 6 commits behind. PR #14 is mergeable=false and its 8-file diff is documentation-only. Main's 8 intervening commits changed BUTTONS_AND_ACTIONS.md, PROJECT_STATUS.md and SESSION_LOG.md, overlapping PR #14's edits to all three; do not merge the stale branch wholesale.
- Pages API read was rejected by the GitHub connector, so Pages configuration is verified by the workflow step, not by an independent API read. Mobile browser, visual layout, keyboard and deployed content QA remain unverified.
- Official GitHub notice: Node 20 was removed from Actions runners on 2026-09-23; JavaScript actions now run on Node 24. Keep PR #26 as a production compatibility gate. Source: https://github.blog/changelog/2026-09-23-node-20-is-no-longer-available-in-github-actions/


## 2026-11-25 — Late-session live audit
- Main remains 37998b31b12b2eb9980cff6df616b2f677a10de6. Main workflow still uses checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v4 and deploy-pages@v4.
- PRs #13–#30 are open and unmerged. Ahead/behind main: #13 59/8; #14 134/8; #15 3/8; #16 13/8; #20 17/6; #22 13/6; #23 15/6; #24 9/6; #25 17/0; #26 8/0; #27 19/0; #28 4/0; #29 7/0; #30 19/0. PR #14 remains mergeable=false; do not merge its stale documentation branch wholesale.
- PR #30 head 243a676b730772bbf74fec2827b9fe6f17f1d06f received genuine pull_request run #45570252997; checkout, setup, unit tests and archive validation succeeded. The workflow is not active on main until approved and merged.
- Production run #587 / #45556461352: 142/142 tests; collection, quality, validation, data commit, Pages configuration, 434,230-byte artifact upload and deploy step succeeded. Artifact SHA-256 8ffb3b7cbb28e53622ee348bddc50a8264a8cc5f270d81feb1a93bc0742bb6df. Browser/mobile QA remains unverified.
- The exact Sportskeeda article URL was re-opened on 2026-11-25 and returned HTTP 405. PR #25 tests simulate 405 and assert method-not-allowed, seven-day backoff, article retention and no method fallback; latest PR head has no genuine PR-event run.
- PR #26 snapshot #45564928105 passed 142 tests and validation, but did not exercise production Pages deployment. Its Node24-compatible action pins remain a proposal pending approval.
- PR #27 head fb531e4a4d22ed050f0b6242e76fec2d0550f74f is 19 ahead/0 behind. Push snapshot #45616074455 passed 148/148 and validation; it is not a PR-event run or production result. The Bing X-status fix preserves the candidate but excludes publisherArticleUrl and metadata enrichment.
- PR #28 live Google/Bing RSS sample has zero image signals. Parser support cannot create absent feed metadata. Preserve all 273 shared legacy thumbnails.
- Production data remains 707 candidates, 61 publisherArticleUrl values including 3 X/social URLs, 60 verified publisher articles, 51 verified Haewon articles, 321 thumbnail assignments (273 shared legacy), 386 missing and 49 unique thumbnail URLs. Human image labels remain zero.
- No PR merged; main data and deployment were not changed by this audit.

## 2026-11-26 — Latest main, production and PR re-audit
- Current main: `3c93903c6e37839fd69e0a1a74851a3dac3e6174` (`data: refresh archive discovery and improvement cycle`). The data commit was produced by scheduled production run `45695468167`, whose workflow source SHA was `37998b31b12b2eb9980cff6df616b2f677a10de6`.
- Production run #45695468167: 142/142 tests, 0 failures; YouTube 15 items, Google RSS 135, Bing RSS 34; 24 new news candidates; metadata enrichment attempted 12, assigned 8, failed 3, missing 1. Validation, data commit, Pages configuration, 446,580-byte artifact upload and deploy step all succeeded. Artifact SHA-256 `ea394ffa5add0d8ffc8bdfc88673b145cf64fc6d7ebbb9870badc5ffe8d50bcc`.
- Main workflow still references checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v4 and deploy-pages@v4. The actual production job emitted a Node.js 20 deprecation warning: these actions target Node20 but are forced to run on Node24. The run still succeeded. GitHub announced Node20 removal on 2026-09-23; do not describe the existing deployment as Node24-native.
- Latest production data: 729 candidates; 543 articles; 186 videos; 77 verified publisher articles; 67 verified Haewon articles; 55 publisher articles and 48 Haewon articles with provenance-backed thumbnails; 329 thumbnail assignments; 400 missing; 57 unique thumbnail URLs. Of the 329 assignments, 273 are the same unverified legacy URL. Human image labels remain 0; visual precision is unmeasured.
- Latest Google RSS diagnostics: 101 items, 98 site-level source URLs, 0 explicit publisher article URLs, 0 image signals. Bing RSS produced 34 candidates; the prior PR #28 sample (36 items) also had 0 image signals. PR #28 parser fixture tests are not proof of live feed image availability.
- All 14 currently open PRs remain unmerged. Current main comparison ahead/behind: #13 59/9, #14 134/9, #15 3/9, #16 13/9, #20 17/7, #22 13/7, #23 15/7, #24 9/7, #25 19/1, #26 8/1, #27 19/1, #28 4/1, #29 13/1, #30 19/1. PR #14 remains mergeable=false; do not merge its stale docs branch wholesale.
- PR #30 genuine pull_request run #45570252997 passed 142/142 tests and archive validation. It ran on a merge commit based on the previous main SHA 37998b31, not latest 3c93903. Its read-only workflow is not yet on main; it is not yet a shared CI gate for other PRs.
- No PR merged and no new source was added. Browser/mobile visual QA remains unverified.

## 2026-11-26 — Focused PR findings
- PR #25 latest head includes a further compatibility fix: seven-day backoff now also recognizes persisted `statusCode:405` even where the old record still says `errorCode:network-error`. This covers the current Sportskeeda diagnostic record. Commits: `3911e6238c0d352ab2aa2b78ea0216549a8d3e69`, `b152ebc4a291b824b6aef6dc3fc782b5f1412967`. A regression test covers day 1, day 6 and day 7. No PR Actions run exists for the latest head; test execution remains unverified.
- PR #26 action pins were checked against upstream action.yml and commit objects: checkout v7.0.1, setup-node v7.1.0, configure-pages v6.0.0, upload-pages-artifact v5.0.0, deploy-pages v5.0.1; JavaScript actions use Node24 and the upload composite uses upload-artifact v7.0.0 (Node24). Main production has not used these pins.
- PR #27 centralizes social URL rejection for Google/Bing article parsing, merge cleanup, metadata enrichment eligibility, publisher quality metrics and default verified-Haewon view. Main still counts 3 X URLs as publisherArticleUrl values; the PR has no PR-event run. Its earlier push snapshot #45616074455 passed 148/148 plus validation, but that is not a PR run or production evidence.
- PR #28 adds useful Bing RSS image parsing/diagnostics but its standalone patch still sets `publisherArticleUrl: articleUrl` and counts explicit Bing destinations as publisher URLs without the PR #27 social-host predicate. Do not merge #28 alone; port its image parser onto the shared-predicate version or sequence it after #27 with regression tests.
- Source policy remains: only NMIXX official YouTube Atom is automatically allowlisted. SBS RSS terms limit use to personal noncommercial use; Yonhap content terms likewise restrict use to personal/noncommercial, and the Korean Digital News Content Use Rules limit RSS to personal PC use and prohibit public redistribution/re-RSS without permission. No new feed may be added to the public Pages collector without explicit publisher permission.

## 2026-11-26 — Additional quality-audit clarification
- The latest quality report's host summary still classifies Sportskeeda as `network-error`. A previous live fetch of the exact URL returned HTTP 405. The current summary does not expose that record's stored `statusCode`, so do not claim the persisted row definitely contains 405. PR #25's new statusCode fallback protects the legacy row if that field is present; whether a one-time data migration is needed remains unverified.
- The latest thumbnail response audit sampled 12 unique URLs: 11 returned image content and one Sportalkorea image URL returned HTTP 404. This is a small sample, not a global image-validity rate.

## 2026-11-26 — PR #30 refreshed against latest main
- After updating the PR #30 session log, genuine pull_request run #45704287050 checked merge commit `53b3d5b`, which merged PR head `fc619f0e623fdda9931f72e7f59da66c50c76b68` into current main `3c93903c6e37839fd69e0a1a74851a3dac3e6174`.
- The read-only job succeeded: 142/142 tests, 0 failures, and `npm run validate` succeeded. No artifact upload or Pages deployment was attempted.
- PR #30 is still open/unmerged. The shared PR CI workflow remains absent from main until user-approved merge.

## 2026-11-26 — Remaining legacy PR review
- PR #13's seven-dimension article review UI is still not in main. Current production review metrics remain 0 human labels; browser-local thumbnail review labels are not a substitute for article review. Branch is 9 commits behind main and needs a fresh merge-base review.
- PR #16 addresses a real metric ambiguity: current main reports `metaFound:56` from persisted metadata candidates beside `metaAssigned:8` from the latest run, producing a potentially misleading 14% ratio. Its branch adds separate latest-run attempted/found/assigned fields and persisted-thumbnail matching counts. Current main still calls the old two-argument comparison function. Rebase/integrate this after reviewing PR #27's shared URL predicate.
- PR #20 proposes date-first default sorting and explicit unresolved-video filtering. Current main still sorts news by relevance score first, then date; the requested date-first behavior is not deployed. PR #20 is 7 commits behind and should be refreshed before merge.
- PR #22 expands the search vocabulary to 36 terms with four-query run rotation; current production still requests four news queries per run and records searchPack 2. PR #23 adds optional YouTube Data API discovery; it is not active in main and must remain optional, quota-bounded and nonessential to the free core.
- PR #24 is a Cloudflare/GitHub App dispatch dry-run only. It does not implement the external scheduler or automated collection; no App, Worker or secret configuration is active.
- PR #15 is an older read-only PR-CI proposal and is 9 commits behind; PR #30 is the newer tested version. Keep #15 unmerged rather than duplicating the CI gate.

## 2026-11-26 — Live checkpoint and verification results
- Reconfirmed production main: `3c93903c6e37839fd69e0a1a74851a3dac3e6174`; scheduled Production run `45695468167` completed successfully. Its source checkout was `37998b31...`, then the collector committed refreshed data to main. Treat workflow success and current-main identity separately.
- PR #30 read-only verification `45704287050` succeeded on head `fc619f0e...`: unit tests and archive validation passed; it did not collect data, commit data, upload Pages or deploy. Its workflow remains only on the PR branch, not main.
- PR #25 latest code head `b152ebc4...` was tested on isolated branch `verify/pr25-http405-b152ebc4`. First attempt failed because `npm ci` requires a lockfile that this repository does not contain. The corrected read-only run `45718220250` passed 145/145 tests and `npm run validate`; the PR #25 branch itself was not changed by this test harness.
- A fresh HEAD-only thumbnail audit `45718297315` checked 12 unique URLs: 11 image responses, 1 HTTP 404 (Sportalkorea CDN), no unreachable, 429, or non-image successes. Audit workflow is on isolated branch `audit/thumbnail-head-sample-20261126`; no data or Pages writes.
- Current main metrics: 729 candidates (543 articles / 186 videos), 78 publisherArticleUrl values including 3 X URLs incorrectly counted, 329 thumbnail assignments, 57 unique thumbnail URLs, 400 missing. Preserve the 273-record legacy shared-image group. Human review labels remain 0.
- PR #27 social URL predicate and PR #28 Bing image parser are not integrated. PR #28 parser currently assigns an explicit Bing destination to publisherArticleUrl without applying PR #27's social-host predicate; merging independently risks reintroducing X misclassification. Require one combined patch and Bing X profile/post regression tests.
- PR #16's persisted-vs-latest-run metric separation and PR #20's date-first default sorting remain absent from main. Current main still uses relevance-first sorting and ambiguous comparison metrics (persisted metaFound 56 vs latest-run assigned 8). Keep these improvements as separate, testable changes.
- PR #26 Node24 action pinning is separate from PR #30 CI. Main production workflow still uses checkout/setup-node v4, configure-pages v5, upload-pages-artifact v4 and deploy-pages v4; the PR #26 pinned upgrade has not run or deployed.
- No PR merged. No new RSS source added. Browser/mobile visual QA remains unverified.

## 2026-11-26 — Merged code and production checkpoint
- Current main: `1bfb09e4a082188a0e79fe2aa2092cd7089005d8`.
- PR #30 read-only PR CI merged at `a55ec1d3...`; PR #31 combined social-safe Bing RSS, PR #25 HTTP 405 retry, PR #16 metrics and PR #20 date-first discovery merged at `ec20b983...`; PR #26 Node24 Pages action migration merged at `a88e765b...`.
- PR #31 genuine PR CI #45728565226: 158/158 tests, zero failures, validation passed. PR #26 latest-base PR CI #45728849319: 142/142 tests, zero failures, validation passed.
- Production run #45728961571 on the Node24 action pins succeeded: 158/158 tests, collection, validation, data commit, Pages artifact and deployment all succeeded. Node20 deprecation warning absent. Generated data commit `1bfb09e4...`.
- Latest data: 736 candidates (550 articles / 186 videos), 76 explicit publisher article URLs, 65 verified Haewon article candidates, 333 assigned thumbnails, 403 missing, 61 unique thumbnail URLs. The 273 unverified legacy shared-image assignments remain intact.
- Latest thumbnail audit: 12 unique URLs, 11 image responses and one HTTP 404 (Sportalkorea CDN); no non-image successful responses, unreachable URLs or rate limits. This is a small diagnostic sample, not a global rate.
- Latest run metadata enrichment: attempted 0 / found 0 / assigned 0; no new metadata fetches were needed in that run. Persisted candidate metrics remain separately reported.
- Search still uses pack 2, four queries per run: 오해원 방송 (36), 해원 엔믹스 기사 (110), NMIXX Haewon appearance (11), Haewon NMIXX event (19). Candidate counts are per query and overlap is possible; do not sum them as unique global records.
- No new RSS feeds were added. SBS/Yonhap and other publisher feeds remain excluded pending explicit applicable permission. No archive data was bulk-deleted or rewritten to remove the 273 legacy group.
- PRs #15, #16, #20, #25, #27, #28 were closed as superseded by merged PR #30/#31. PR #26 and #31 are merged. PR #29 is the documentation update PR. PR #13, #22, #23 and #24 remain separate future work.
- Browser/mobile visual QA is still not independently verified.

## 2026-11-26 — Query rotation merged and first live measurement
- Current main: `891b2d74c2b30341613e0b49f163e14f0e2b95df`.
- PR #32 merged at `1f7fc3fb624b827e91b2a797d7f4b7f63d2f8b79`: 36 editorial queries across six packs of six, deterministic KST morning/evening rotation, separate video/fancam discovery, and per-query yield/freshness diagnostics. PR #22 is closed as superseded.
- PR #32 genuine PR CI #45729777536 passed 160/160 tests and validation. An intermediate run #45729619855 failed because query URL normalization stripped the potentially meaningful `source` parameter; the filter was narrowed to known tracking parameters and regression tests now preserve content-bearing `source`/ `ref` parameters.
- First Production run using the six-pack query rotation: #45729843156 succeeded with 160/160 tests, collection, validation, data commit and Pages deployment. Node20 deprecation warning absent. Data commit: `891b2d74...`.
- Run used pack index 4 (sixth? zero-based pack 4 = fifth pack) in the KST morning slot. Google RSS returned 54 candidates, Bing RSS 20; 767 total candidates (580 articles / 187 videos), 85 verified publisher articles and 70 verified Haewon article candidates.
- Per-query sample: 오해원 팬미팅 기사 11 candidates / 0 explicit publisher URLs / 36% title-keyword proxy / median lag 13,481.6h; NMIXX Haewon festival 16 / 8 / 38% / 6,593.6h; Haewon stage appearance news 1 / 1 / 100% / 808.1h; 해원 공연 행사 11 / 1 / 64% / 9,304.6h; NMIXX Haewon showcase 13 / 10 / 62% / 9,710.6h; Haewon public schedule 2 / 0 / 100% / 38,497.8h. Title-keyword match is only a relevance proxy, not human-confirmed precision.
- One pack is only an initial sample. Do not prune or promote query packs based on this single run. Compare at least two more distinct packs and multiple cycles for unique yield, overlap, explicit publisher URL rate and publication lag.
- Thumbnail assignments 340, missing 427, unique URLs 68; 273 legacy shared-image assignments remain unchanged. Latest 12-URL response sample still has 11 image responses and one Sportalkorea HTTP 404; no unreachable, rate-limited or non-image successful responses.
- This run's metadata enrichment attempted 10, found 7, assigned 7, missing 1, failed 2.
- No new RSS feed source was added. SBS/Yonhap are still only discovery candidates via existing search providers; no publisher RSS feed allowlist expansion.
- PR #14 closed as superseded by docs PR #29; PR #22 closed as superseded by PR #32. PR #13, #23 and #24 remain separate.
- Mobile/browser visual QA remains unverified.

## 2026-11-26 — Human review and bounded publisher audit merged
- Current main: `48c0963e683c8e40e5454860e919d8439922a5f8`.
- PR #34 merged: Production `push: main` ignores Markdown-only changes; twice-daily schedule, manual workflow_dispatch and read-only PR CI remain enabled. This prevents docs-only merges from repeating a full collection and deployment.
- PR #35 merged: local seven-dimension article review UI, per-dimension summaries, legacy thumbnail evidence audit and bounded publisher accessibility audit. PR #13 is closed as superseded.
- Production run #45730919483 after PR #35 succeeded: 173/173 tests, validation, data commit, Pages artifact and deployment; Node20 deprecation warning absent. Generated data commit `48c0963...`.
- Current archive: 795 candidates (608 articles / 187 videos), 87 explicit publisher article URLs, 71 verified Haewon article candidates, 342 assigned thumbnails, 453 missing, 70 unique thumbnail URLs. The 273 unverified legacy shared-image assignments remain untouched.
- Legacy group audit: 273 assignments; 0 records with explicit publisherArticleUrl; 199 have sourceSiteUrl; 0 have explicit alternative thumbnail candidates; metadata outcome is not-attempted for all 273. No evidence justifies automatic replacement or deletion.
- Publisher accessibility audit: rotating HEAD-only sample of 12 out of 71 verified Haewon article URLs; 10 HTTP responses, 2 blocked (403), 0 paywall, 0 not-found, 0 uncertain. No GET fallback or access-control bypass.
- Thumbnail response sample: 12 unique URLs; 11 image responses and one HTTP 404 (Sportalkorea CDN); no unreachable, 429 or non-image successful responses.
- Six-pack query rotation remains at pack index 4 in the two latest push-triggered runs; these are repeated same-slot samples, not independent packs. Latest query rows: 54 candidates across six queries, with explicit publisher URL rates from 0% to 100% and very wide publication lag. Wait for the next scheduled KST evening slot (pack 5) before comparing a distinct pack.
- Human review UI stores labels in browser localStorage only. JSON export/import is manual; labels are not automatically uploaded or committed. Actual mobile visual QA is still unverified.
- No new RSS feed sources were added. SBS/Yonhap remain excluded as direct feeds pending explicit applicable permission.
- Only PRs #23 (optional YouTube API search) and #24 (Cloudflare/GitHub App dry-run) remain open. No API key, external app secret or paid service was configured.

## 2026-11-26 — Latest cycle record
- Main at start of cycle: `dde9b465...`; latest main after merges and production data commit: `891b2d74c2b30341613e0b49f163e14f0e2b95df`.
- PR #32 merged: 36 unique editorial search phrases across six packs, twice-daily KST rotation, query-level diagnostics. PR CI #45729777536 passed 160/160; Production #45729843156 passed 160/160, collection, validation, data commit and Pages deployment.
- First sample pack index 4: 54 Google RSS and 20 Bing RSS candidates; archive 767 candidates (580 articles, 187 videos), 85 verified publisher articles and 70 verified Haewon candidates. Query-level quality indicators are provisional; title-keyword match is not human-reviewed precision.
- Thumbnail state: 340 assigned, 427 missing, 68 unique URLs; 273 legacy shared-image assignments preserved. Latest 12-URL response sample: 11 image responses and one Sportalkorea HTTP 404.
- No new publisher RSS source. SBS/Yonhap direct feeds remain excluded pending explicit applicable permission.
- Mobile/browser visual QA remains unverified.
- **Required response invariant:** every completed cycle must end with the clickable “🔄 재귀개선 계속하기” action defined in BUTTONS_AND_ACTIONS.md. A manually typed user continuation does not waive this requirement.


## 2026-11-26 — Live repository audit and publication-freshness improvement
- Verified current main SHA: `68b467748d524d437d75ed5de33adbd4ced5e6c4`; no open PRs at audit time.
- Latest Production run #599 (`45732608330`) succeeded through tests, collection, data validation/commit and GitHub Pages deployment. Latest PR verification run #41 (`45742755947`) succeeded on the continuation-button documentation branch.
- Current production data at collection time: 797 discovery candidates; latest news pass fetched 76 candidates and added 4. Google RSS: 55 items, 0 explicit publisher article URLs and 0 image signals. Bing RSS: 21 items, 21 explicit publisher URLs and 0 image signals. Existing 273-record shared-thumbnail group remains preserved.
- Per-query publication-lag medians ranged from 808.5 to 38,498.2 hours in the current sample. This demonstrates a material freshness-measurement gap; title keyword match is only a proxy and must not be described as relevance precision.
- Implemented on a review branch: mutually exclusive publication-age buckets (within 7 days, 8–30 days, 31–90 days, over 90 days, unknown, future) and 7-/30-day candidate rates per query. This is diagnostic only: it does not delete or filter historical candidates.
- Verified: PR #41 merged; PR CI #42 passed 190/190 tests and archive validation. Production #600 passed collection, data validation/commit, Pages artifact upload and deployment. Mobile visual QA remains separate and unverified.
- Automation remains GitHub Actions twice daily. Cloudflare dispatch is dry-run-only; no external scheduler is active. No paid service, new publisher RSS source, external contact or secret transfer was used.


## 2026-11-26 — Publication freshness diagnostics verified in Production
- PR #41 merged successfully as `fa4c91474e6edee71c8b3416e569bf5b3cef98a4`; latest main data commit is `4643892a7d1a293adaafe8d7c926011b0027fd5e`.
- Genuine PR run #42 (`45748429788`) passed 190/190 tests, 0 failures, and `npm run validate` confirmed the current archive. PR #41 was mergeable and merged after CI success.
- Production run #600 (`45748513047`) succeeded end-to-end: tests, one collection pass, validation, data commit, Pages artifact upload and Pages deployment. Run log is schema-valid and records 23.7 seconds duration.
- Production sample pack 5: 69 incoming candidates, 62 unique URLs, 23 newly added; 6/6 Google and 6/6 Bing queries succeeded. Current archive: 818 discovery candidates, 187 discovery-video candidates and 20 official-feed video records.
- Freshness results: 0/69 within 7 days; 8/69 (11.6%) within 30 days; 15/69 in days 31–90; 46/69 older than 90 days; 0 unknown and 0 future dates. This confirms that search-result freshness is a real limitation; it does not establish low relevance or justify destructive filtering.
- Google RSS: 27 items, 0 explicit publisher article URLs, 0 image signals. Bing RSS: 42 items, all 42 with explicit publisher URLs, 0 RSS image signals. No new publisher feed was added.
- Thumbnail enrichment: 9 attempts, 7 found and assigned, 2 missing, 0 failed. Archive thumbnail state: 349 assigned, 469 missing, 77 unique URLs; all 273 unverified legacy shared-image assignments remain preserved.
- Mobile browser/tap-target/visual QA remains unverified. Deployment success is not a substitute for that review.


## 2026-11-26 — Mobile-friendly human-review queue improvement (PR pending)
- Current main at cycle start: `a3e0bfd6c316ca5f789fa0af75fa7cee071d1167`; open PRs: 0. Latest Actions: PR CI #42 and Production #600 succeeded, but both predate the current docs-only main commits; Production data commit remains `4643892a7d1a293adaafe8d7c926011b0027fd5e`.
- Current review baseline: 75 eligible verified-Haewon article candidates; `data/relevance-reviews.json` is empty (`[]`); human-reviewed relevance precision remains unavailable. Review labels stay browser-local and require manual JSON export/import.
- Chosen bottleneck: make the existing seven-dimension human review queue practical on a phone by filtering incomplete records and jumping to the next incomplete article. No automatic upload or public-label publication is introduced.
- Implemented on branch `feat/review-queue-mobile-20261126`: pure queue helpers, pending-only filter, next-pending navigation, and automatic removal from the pending view when all seven dimensions are complete. Uncertain is a valid explicit judgment and counts as reviewed, not as positive relevance.
- PR CI, archive validation, merge and post-merge Production/Pages verification pending. Mobile visual/tap-target QA remains unverified until a real browser check.
- No candidate deletion, RSS expansion, external contact, paid dependency, secret transfer or change to the 273 legacy thumbnail group.


## 2026-11-26 — Review queue PR merged; Production verification running
- PR #42 merged successfully as `753b4323c4712c7a5580d336b30240894cca73c0`.
- Genuine PR CI #43 (`45751819231`) passed 192/192 tests, zero failures; archive validation passed with 818 discovery candidates, 20 official video records, 6 query metrics, 0 relevance-review labels and 172 schema-valid run logs.
- Production run #601 (`45751857291`) was triggered by the code merge and is currently in progress. Collection/data commit/Pages deployment are not yet confirmed.
- Mobile real-device QA remains unverified.


## 2026-11-26 — Review queue Production #601 verified
- PR #42 merged as `753b4323c4712c7a5580d336b30240894cca73c0`; PR CI #43 (`45751819231`) passed 192/192 tests, zero failures, and archive validation.
- Production #601 (`45751857291`) completed successfully: 192/192 tests, YouTube/news collection, validation, data commit, Pages artifact upload and deployment. Generated data commit: `45af9e62b6b06da3abf99399897c5c6f0b186475` (parent: PR merge SHA).
- Latest main after documentation checkpoint: `50786b74664a7cf680f008ac6b905cd3904823f7`; generated data commit is an ancestor. Open PRs: 0.
- Production data: 855 discovery candidates (668 article / 187 video); 76 verified Haewon article candidates; 98 verified publisher article candidates; 351 thumbnail assignments, 504 missing, 79 unique URLs. The 273 legacy shared-image assignments are still preserved.
- Run #601 news sample: 94 fetched / 88 unique / 39 added; Google and Bing each completed all 6 query requests. Pack 5 had 0/94 within 7 days and 7/94 within 8–30 days; 70/94 were older than 90 days. Do not infer relevance precision from title proxies or change pack selection from this single run.
- Metadata enrichment attempted 2, assigned 2, missing 0, failed 0. Thumbnail response audit: 11/12 image responses, one Sportalkorea 404.
- Review labels remain 0 in repository; the new pending-only/next-pending controls are deployed, but the real mobile visual/tap-target QA remains unverified. Public-site web preview could not be fetched by the research browser; Actions deployment success is confirmed.


## 2026-11-26 — Review queue auto-advance (PR #43 pending)
- Live baseline rechecked: main `9beb7c115af632679d916c600a7be872f74ba2fc`; zero open PRs before this cycle. Latest known production checkpoint remains #601 with generated data commit `45af9e62b6b06da3abf99399897c5c6f0b186475`; the latest Actions run list could not be retrieved through the available GitHub connector in this cycle, so no newer run is claimed.
- Follow-up diagnosis: after the final one of seven review dimensions is completed in pending-only mode, the row is removed by a full render but focus is not advanced. This interrupts consecutive mobile review.
- PR #43 adds deterministic next-pending selection, advances after completion, wraps to the first remaining pending article, and announces the all-complete state. Labels remain localStorage-only with manual JSON import/export.
- Added regression tests for forward progression, wraparound and empty queue. PR CI/archive validation and merge remain pending at this checkpoint; real mobile/device QA remains unverified.
- No data files, sources, secrets, legacy thumbnails or collection behavior changed. No paid service, automatic upload or new RSS source was added.


## 2026-11-26 — PR #43 merged; Production #602 running
- PR #43 merged successfully as `c77d605cde6eac9476f7d187f77ac6c9c646adee`.
- PR CI #47 (`45752743361`) passed on the final PR head `4a2e4557d6081ec17dc9453833a9b9263a55185c`: 193/193 tests and archive validation passed.
- Production run #602 (`45752794835`) is running on main SHA `c77d605cde6eac9476f7d187f77ac6c9c646adee`. Collection/data commit/Pages deployment are not yet verified at this checkpoint.
- Open PRs: 0. Real mobile visual/device QA remains unverified.


## 2026-11-26 — PR #43 and Production #602 fully verified
- PR #43 merged as `c77d605cde6eac9476f7d187f77ac6c9c646adee`; PR CI #47 passed 193/193 tests and archive validation.
- Production #602 (`45752794835`) completed successfully on the merge SHA: 193/193 tests, collection, validation, generated data commit, Pages artifact upload and Pages deployment.
- Generated data commit: `96a79935d85f23b17887b3ab20b95b780f1ab234`. Pages artifact ID `15086646238`, size 563,048 bytes, SHA-256 `f300b9b7537d901a53d56374aac7a8d0eeaf4d7987047be01c6f615f17b6538b`; deployment created for `c77d605cde6eac9476f7d187f77ac6c9c646adee`.
- Production dataset: 856 candidates (669 articles / 187 videos), 99 verified publisher articles, 76 verified Haewon articles; 352 thumbnail assignments, 504 missing, 80 unique URLs. All 273 legacy shared-image assignments remain unchanged.
- News collection: 99 fetched / 92 unique / 3 added; six of six queries succeeded on Google and Bing. Google RSS had 56 items but zero explicit publisher article URLs and zero image signals; Bing RSS had 43 explicit publisher URLs but zero image signals. Thumbnail enrichment attempted 1 and assigned 1.
- Final main after documentation checkpoints: `dd06a9638e8bf4e7365e1b66e21f4dedd08ed6f5`; open PRs: 0. Real mobile visual/device QA remains unverified.


## 2026-11-26 — Mobile review accessibility and safe backup (PR #44)
- Baseline main at cycle start: `3d35001afe150e352769e95b269ff3195cdb7a57`; open PRs 0. Production #602 succeeded; generated data commit `96a79935d85f23b17887b3ab20b95b780f1ab234`; Pages artifact `15086646238` was uploaded and deployment created for the PR #43 merge SHA.
- Rechecked PR #43 auto-advance code in main and current archive data: 856 candidates, 76 verified Haewon articles, 0 committed human-review labels; 352 assigned thumbnails, 504 missing; 273 legacy shared-thumbnail assignments preserved.
- Repository has Node's built-in test runner only (`node --test`), no Playwright/Puppeteer dependency or browser-test config. Avoid adding a paid or unnecessary browser dependency. CSS/UI contract tests do not substitute for real device QA.
- PR #44 adds 44px minimum review control targets, narrow-screen layout, visible keyboard focus, transactional localStorage writes, and clearer JSON import/export success/failure messages. Imports remain schema-validated and browser-local; no automatic upload.
- PR CI #48 passed 195/195 tests, zero failures, and archive validation (856 candidates, 20 videos, six query metrics, zero human labels, 174 schema-valid run logs). PR #44 merge and subsequent Production/Pages verification pending at this checkpoint.
- Real Android/mobile visual and touch QA remains unverified.


## 2026-11-26 — PR #44 and Production #603 verified
- PR #44 merged as `a81bbdbded2841aa9c45beaa74c5c98b22ae7891`; PR CI #51 (`45753687344`) passed 195/195 tests, 0 failures, and archive validation.
- Production #603 (`45753737275`) completed successfully on merge SHA `a81bbdbded2841aa9c45beaa74c5c98b22ae7891`: tests, collection, validation, data commit, Pages artifact upload and Pages deployment all succeeded.
- Generated data commit `7753a02be1ad512a44348b67e483ee75038c6b7a`. Pages artifact `15086806938`, 568,237 bytes, SHA-256 `4c8191bd6feb35c6b183cec17297922e265f9b3b0e9e166373031a2b0591571b`; deployment created for merge SHA.
- Production data: 856 candidates (669 articles / 187 videos), 76 verified Haewon articles; 352 assigned thumbnails, 504 missing, 80 unique thumbnail URLs. The 273 legacy shared-image assignments remain unchanged.
- News run: 74 fetched / 67 unique / 2 added; Google and Bing 6/6 queries each. Google RSS 32 items / 0 explicit publisher article URLs / 0 image signals; Bing 42 items / 42 explicit publisher URLs / 0 image signals. Thumbnail enrichment attempted 0 and assigned 0.
- Review labels remain 0; real Android/mobile viewport, touch and visual QA remains outstanding. No browser automation dependency was added.
- Latest main after data commit: `7753a02be1ad512a44348b67e483ee75038c6b7a`; no open PRs.


## 2026-11-26 — Review JSON safeguards and compact queue (PR candidate)

Baseline main 8eca12b0f2ca032b58135d206a1141dbaa49c8a4; open PRs 0. Production #604 (45759271205) passed 195 tests, collection and validation. Generated data commit fbfaa5512ebff0c93db70ff11d7ee9bb4ad01b54. Pages artifact 15088809574, 571098 bytes, SHA-256 a4b872c7a4b335b6d6dc8344f1e408a72bb03babc77d164988e6e2162857df8d; Pages deployment reported success for 8eca12b0f2ca032b58135d206a1141dbaa49c8a4. Data: 856 candidates, 76 verified Haewon articles, 0 human labels, 352 thumbnails assigned / 504 missing; 273 legacy shared-image assignments retained. Production #604 news: 67 fetched / 60 unique / 2 added; Google and Bing each 6/6 queries. Google RSS 26 items, 0 explicit publisher URLs, 0 image signals. Bing RSS 41 items, 41 explicit publisher URLs, 0 image signals. Thumbnail enrichment 0 attempted / 0 assigned.

PR candidate adds pure Node JSON export/merge helpers, round-trip and invalid-import tests, and collapsed per-article review disclosures. Next-pending opens the selected disclosure before focus/scroll.

No Playwright/Puppeteer dependency, backend, automatic review-label upload, new RSS source, query-pack edit or bulk thumbnail operation.

Real Android/mobile visual, touch, focus and download/import QA remains unperformed and must not be inferred from CI.


## 2026-11-26 — PR #45 merged and Production #605 verified
- PR #45 merged as ec6b056fb7abe4c1a4e0cefb9aa295353bb1bdba. Its final genuine PR CI run 45761773556 passed 199/199 tests, 0 failures, and archive validation (856 discovery candidates). An earlier CI attempt failed because imported labels replaced entire existing rows; the merge helper was corrected to merge per dimension, preserving untouched fields, and the rerun passed.
- Production #605 run 45761832690 succeeded end-to-end on merge SHA ec6b056fb7abe4c1a4e0cefb9aa295353bb1bdba: 199/199 tests, collection, validation, generated data commit, Pages artifact upload and Pages deployment.
- Generated data commit e923ffa726fd0d942155645660ba5a9786afad11. Pages artifact 15089978823, 573273 bytes, SHA-256 8ba6e1492ea761a0d99332600865eb404b9d39e46cf5684c84fac5b596b9f072. Deployment created for merge SHA and reported success.
- Latest data: 856 candidates (669 articles / 187 videos), 76 verified Haewon articles, 0 committed human labels, 352 assigned thumbnails / 504 missing; 273 legacy shared-image assignments remain unchanged. Thumbnail provenance: 72 OG:image, 5 twitter:image, 1 link:image_src, 1 twitter:image:src and 273 unverified legacy assignments. No legacy replacement/deletion.
- Production #605 news: 94 Google and 38 Bing RSS items seen; 6/6 queries succeeded on each provider; 94 fetched / 87 unique incoming / 2 added. RSS image diagnostics: Google 56 items, 0 explicit publisher URLs, 0 image signals; Bing 38 explicit publisher URLs, 0 image signals. Thumbnail enrichment 0 attempted / 0 found / 0 assigned.
- PR #45 adds validated JSON export/import round-trip helpers, merges per dimension while preserving unrelated local labels, filters imported IDs to eligible articles, and collapses review rows by default. Next-pending opens the active row before focus/scroll. Labels remain localStorage-only; JSON transfer is manual.
- No browser automation dependency, backend, automatic upload, new RSS source, search-pack modification or thumbnail reassignment was added. No actual Android/mobile QA was performed. Node tests and Pages deployment are not device QA.
- Next manual Android Chrome pass: narrow viewport; expand/collapse row; tap seven selects; use next-pending and verify open/focus/scroll; refresh to verify persistence; export and re-import JSON; confirm per-dimension merge and no network upload. Do not clear storage to simulate quota errors.


## 2026-11-26 — Thumbnail missing-source breakdown from all 856 discovery records
- Parsed the current main data/discovery.json blob directly and counted all 856 records: exactly 504 have no thumbnail URL. By discovery source: Google News RSS 480; Bing News RSS 24; other sources 0.
- Google 480: 468 are metadata not-attempted with no explicit publisher article URL; 12 are wrapper-only with no publisher article URL. The Google wrapper is not decoded or treated as an article/image source.
- Bing 24: 13 metadata status missing (6 HTTP 200 with no image candidate and 7 with no recorded response code); 10 failed metadata attempts with an explicit publisher article URL (8 HTTP 403 forbidden, 1 HTTP 405 method-not-allowed, 1 HTTP 405 network-error); 1 failed HTTP 403 with no publisher article URL.
- These figures explain the present data gap without assuming the articles have no images on their publisher pages. The 13 missing/10 failed Bing outcomes are metadata-fetch results, not visual suitability judgments.
- Separate assignment state: 352 thumbnail URLs assigned, comprising 273 unverified legacy shared-image assignments and 79 provenance-backed assignments (72 og:image, 5 twitter:image, 1 link:image_src, 1 twitter:image:src). All 273 legacy assignments remain untouched; their audit still reports 0 publisher article URLs, 199 site-level source URLs and 0 alternative candidates.
- No automatic replacement/deletion, wrapper decoding, access-control bypass, new RSS source or search-pack change was made. Continue evaluating only explicitly supplied HTTPS image candidates and preserve source provenance.


## 2026-11-26 — Explicit storage-failure behavior test (PR candidate)
- Rechecked main at `c6d297622a8a5c2022bd852c5b8661e58b6c10f8`: 0 open PRs; latest Production #605 run `45761832690` completed successfully on merge SHA `ec6b056fb7abe4c1a4e0cefb9aa295353bb1bdba`; latest generated data commit remains `e923ffa726fd0d942155645660ba5a9786afad11`; Pages artifact `15089978823` uploaded and deployment reported success. No newer Production run was present at the audit time.
- Re-read all six project documents and inspected deployed review UI/module/tests. The review UI has seven dimension selects plus an additional optional category correction field; rows are collapsed by default, and next-pending opens/focuses the selected row. Labels remain localStorage-only with manual JSON export/import.
- Gap found in test quality: prior storage-failure test only asserted source text, not the behavior of a throwing storage adapter. Added pure helper `persistArticleReviewLabels(storage, key, current, next)` that returns the prior labels unchanged if `setItem` throws, and commits next labels only after storage accepts the serialized value. UI now uses this helper.
- Added deterministic Node tests with a simulated `QuotaExceededError` and a successful storage adapter. This is a storage contract test, not a real Android quota test or browser test. PR CI is pending; do not treat these tests as passed until workflow evidence arrives.
- No Playwright/Puppeteer, backend, automatic upload, new RSS source, search-pack change, collection change or thumbnail mutation. Human review labels remain 0; 273 legacy shared thumbnails remain untouched; 504 missing thumbnails remain as previously diagnosed.
- Actual Android Chrome QA is still outstanding. User can validate collapsed rows, all seven selectors, next-pending focus/scroll, refresh persistence, JSON export/import, and manual network observation in Chrome. No storage clearing or risky quota manipulation is needed.


## 2026-11-26 — PR #46 verification correction
- PR #46 head `46ad9baa0f82877fbcd6b01cef1640da1276bd11` passed the rerun CI #55 (`45778972275`): 201 tests passed, 0 failed; `data/discovery.json` validated with 856 candidates. The earlier CI #54 (`45778885121`) failed only because an existing source-contract assertion still expected the old inline assignment; the assertion was updated to check the extracted transactional helper. PR #46 was squash-merged as `8edb0e1b836061967466d018189292c5f5d5b3b0`.
- Production #606 (`45779027835`) was triggered on merge SHA `8edb0e1b836061967466d018189292c5f5d5b3b0` and was still in progress at this documentation checkpoint. Do not mark its collection, data commit or Pages deployment successful until independently confirmed.
- Storage-failure behavior is now covered by pure Node tests: simulated QuotaExceededError preserves the prior labels; successful storage commits the complete next value. This does not simulate a real phone's browser quota or prove actual Android UX.


## 2026-11-26 — Production #606 final verification
- Production #606 run `45779027835` completed successfully on merge SHA `8edb0e1b836061967466d018189292c5f5d5b3b0`. It ran 201/201 tests, archive validation passed with 856 discovery candidates, generated data commit `78dbc39663e56a9165affb7ddf317cae0ba4b215`, uploaded Pages artifact `15097491496` (584,825 bytes; SHA-256 `71a771fb66b224455312bfe548f6b50dceb1bfc842ebb4508dd2f0a94f71d093`) and Pages deployment reported success for the merge SHA.
- Production run log: 15 YouTube candidates discovered, 0 accepted, 15 duplicates; Google News RSS 71 items, Bing News RSS 40 items; all 6 Google and all 6 Bing queries succeeded. News collection fetched 71, 64 unique incoming, 2 added. Google RSS image signals 0/31; Bing RSS image signals 0/40; thumbnail enrichment attempted 0 / assigned 0. Search pack remains 5.
- Latest data still contains 856 candidates, 352 assigned thumbnails / 504 missing, 273 unverified legacy shared assignments retained, and 79 provenance-backed assignments. Thumbnail review: 482 eligible, 0 reviewed; article human review labels remain 0. No search-pack or thumbnail reassignment change was made.
- PR #46 was merged as `8edb0e1...`; PR CI #55 passed 201/201 tests and validation. The earlier PR CI #54 failure was an outdated source-contract assertion; the assertion was updated and the rerun passed.
- Real Android Chrome visual/touch/focus/refresh/download-import QA remains outstanding. Do not claim it from CI or deployment. Labels remain localStorage-only and manual JSON transfer only; no backend or automatic upload. No Playwright/Puppeteer dependency was added.


## 2026-11-26 — Post-PR #46 verified baseline
- Main: `61c7e63210651a7e86f4e08171833a0f50b49b06`; open PRs: 0 at audit time.
- PR #46 merged as `8edb0e1b836061967466d018189292c5f5d5b3b0`; PR CI #55 passed 201/201 tests and archive validation (856 candidates).
- Production #606 (`45779027835`) independently verified successful through collection, validation, generated data commit `78dbc39663e56a9165affb7ddf317cae0ba4b215`, Pages artifact `15097491496` and successful Pages deployment.
- Current archive: 856 discovery candidates; article review labels 0; thumbnail review 482 eligible / 0 reviewed; 352 thumbnail assignments / 504 missing. Preserve 273 legacy shared-image assignments.
- Current main UI/code contains collapsed review rows, seven review dimensions, next-pending open/focus/scroll, manual JSON import/export, per-dimension merge and transactional storage failure recovery.
- **Android Chrome QA: UNVERIFIED.** No user-reported device checklist was received in this cycle. CI, source inspection and Pages deployment are not device QA.
- Review labels remain localStorage-only with user-initiated JSON transfer; no automatic upload. Search pack 5 unchanged; no new RSS sources or bulk thumbnail changes.


## 2026-11-26 — Review UI failed-write rollback regression
- Fresh baseline main: `f3db7e17606386e04fe43895d4d3b48434ccce5a`; PR #47 merged; 0 open PRs at audit time. Latest PR CI #56 and Production #606 succeeded.
- Production #606 data commit: `78dbc39663e56a9165affb7ddf317cae0ba4b215`; Pages artifact `15097491496` (584,825 bytes; SHA-256 `71a771fb66b224455312bfe548f6b50dceb1bfc842ebb4508dd2f0a94f71d093`); Pages deploy step successful.
- New code finding: if a review field was saved successfully and a subsequent edit failed, the UI could revert to the value captured at initial render rather than the most recently saved value. Correction-category selector had the same stale fallback.
- Fix prepared on `fix/review-ui-rollback-to-latest-saved-label-20261126`: shared `getArticleReviewValue(labels, articleId, field)` reads the last committed label; both selectors now use it after failed writes. Regression covers successful first edit then simulated QuotaExceededError on second edit.
- Data baseline: 856 candidates; 669 article / 187 video; 99 verified publisher articles; 76 verified Haewon; 58 provenance-thumbnail verified Haewon. Article labels 0; thumbnail review 482/0; 352 assigned / 504 missing; 273 legacy shared-image assignments retained.
- Android Chrome QA remains **UNVERIFIED** pending user-reported checklist results. Review data stays localStorage + manual JSON only.

- Validation correction: initial PR CI run `45792852673` executed 202 tests but failed one new source-contract assertion because the test regex was over-escaped; application code and the sequence test logic were not the reported failure. The assertion escaping was corrected in commit `eaf649630c18b8607f4723ea0a2d91995fa698cd`. Re-run CI before merge; do not treat the first run as passed.

## 2026-11-26 — Final outcome: PR #48 and Production #607
- PR #48 (`fix: restore latest saved review values after failed edits`) merged successfully as `f78deda672750ee05ab12e9cb12477e24c304987`. It updates the review UI rollback to read the latest committed in-memory label for all seven dimensions and expectedCategory, with a regression test for successful edit A followed by failed edit B.
- PR CI #62 (`45792986157`) on final PR head `11bb2cb5d0c58a268ce7338285aed490c6db80ef` passed: 202 tests, 202 passed, 0 failed; archive validation passed with 856 discovery candidates, 0 human-reviewed article labels and 179 schema-valid run logs; no review labels were added.
- The earlier PR CI #57 failed only on an over-escaped test source regex. The assertion was corrected and the final #62 run passed. Intermediate superseded runs were cancelled; they are not final CI results.
- Production #607 (`45793067039`) completed successfully on merge commit `f78deda672750ee05ab12e9cb12477e24c304987`: 202/202 tests; collection and archive validation successful; generated data commit `99f86221057a07ca827f538f5dc73143f82809bb`; Pages artifact `15103711890`, 597,338 bytes, SHA-256 `42f7bd9540b7ce086d2eac5baee3f7934dff2a5452c35b241ed4d9fdac80961c`; deployment log explicitly says `Reported success!`.
- Latest generated metrics: 856 candidates (669 articles / 187 videos), 99 verified publisher articles, 76 verified Haewon articles, 58 verified Haewon articles with provenance thumbnails. Thumbnail audit: 352 assigned / 504 missing; 80 unique URLs; 273 legacy shared-image assignments preserved; 482 thumbnail-review eligible / 0 reviewed. Article human review labels remain 0. Google News wrapper-only metadata: 12 candidates, left untouched. No new RSS, no wrapper decoding, no access bypass, no search-pack change, no auto upload, no Playwright/Puppeteer.
- Latest main at this checkpoint is the generated data commit `99f86221057a07ca827f538f5dc73143f82809bb`; open PR search returned 0 after #48 merge. This documentation follow-up is a Markdown-only PR and does not trigger another Production run.
- Android Chrome QA remains **UNVERIFIED** because no user-reported device checklist was received. Pure Node tests, PR CI and Pages deployment do not constitute real-device QA.


## 2026-11-26 — Thumbnail review storage rollback fix (PR #50)
- Fresh baseline main: `88c61699108ec3854c35d23813a4fd4558e73730`; open PRs: 0 before this change. Latest prior PR CI #63 and Production #607 were successful.
- Code change on `fix/thumbnail-review-storage-rollback-20261126`: added `persistThumbnailReviewLabels` and routed individual candidate labels, repeated-image labels and JSON import through a transactional save gate. In-memory labels are replaced only after `localStorage.setItem` succeeds; failed writes retain the prior labels and restore the visible select to its last saved value.
- PR #50 CI #64 (`45794572903`) passed: 205 tests, 205 passed, 0 failed. Archive validation passed: 856 discovery candidates, 0 human article labels, 179 schema-valid run logs, 55 source summaries and 41 links checked.
- This PR does not alter collection, discovery data, RSS sources, search pack, thumbnail assignments or the 273 legacy shared-image records. It does not add a backend or automatic upload; review labels remain localStorage-only with manual JSON transfer.
- PR #50 has not yet been merged at this checkpoint. Production collection, generated-data commit and Pages deployment for this code change are therefore **PENDING** until merge and a separate Production run.
- Android Chrome visual/touch/focus/refresh/download-import QA remains **UNVERIFIED**. Node storage-adapter tests and CI are not device QA.


## 2026-11-26 — PR #50 and Production #608 final verification
- PR #50 merged successfully as `f8d27ee656b20847e293c8cd422b9d9de59ec4a0`; final PR head `7e22a7fdc057b8993881ff202a60cc0493927ca4`.
- Final PR CI #68 (`45794717623`) passed: 205 tests, 205 passed, 0 failed. Archive validation passed with 856 discovery candidates, 0 human article labels, 179 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #608 (`45794790709`) completed successfully on merge SHA. Test/collect/validate/data-commit, Pages artifact upload and Pages deployment steps all succeeded; deployment log explicitly reported `Reported success!`.
- Generated data commit: `d3d44f6252c7cdc8b01266d4779a54d262a8c029`. Pages artifact `15104173207`, 602,298 bytes, SHA-256 `e441ecf28b60a6d85ae6a86649f4083d9140f042e2f85cbd6611142b713d6e05`.
- Latest data metrics: 856 discovery candidates (669 articles / 187 videos), 99 verified publisher articles, 76 verified Haewon articles, 58 verified Haewon articles with provenance thumbnails. Thumbnail assignments 352 / missing 504; 80 unique URLs; 273 legacy shared-image assignments preserved; 79 provenance-backed assignments; 482 thumbnail-review eligible / 0 reviewed; article human review labels 0.
- Production #608: 15 YouTube candidates, 0 accepted, 15 duplicates; Google RSS 71 and Bing RSS 40 items; all 6 queries succeeded for each provider; news fetched 71 / 64 unique incoming / 2 added. Thumbnail enrichment 0 attempted / 0 assigned. No collection coverage or thumbnail gain is claimed from this run.
- The six required continuity documents were updated in PR #50 before merge. This follow-up entry records final Production outcome.
- Android Chrome QA remains **UNVERIFIED**. CI and Pages deployment are not real-device testing.


## 2026-11-26 — Thumbnail next-review queue disclosure fix (PR #52)
- Fresh audit baseline main: `50644f26ee629c240d9e41c1fd119f7df4788c81`; open PRs 0 before this change. Latest PR CI #69 and Production #608 succeeded; Production data commit `d3d44f6252c7cdc8b01266d4779a54d262a8c029`, Pages artifact `15104173207` deployed successfully.
- Current metrics remain 856 candidates, 669 article / 187 video; 352 assigned / 504 missing thumbnails; 80 unique URLs; 273 legacy shared-image assignments preserved; 482 thumbnail-review eligible / 0 reviewed; 76 verified Haewon articles / 0 human article review labels.
- Code finding: the “다음 미검수 후보” queue located the row and attempted scroll/focus, but each candidate's controls are inside a collapsed `details.thumbnail-review-disclosure`. The queue did not set the disclosure's `open` property, so the target controls could remain hidden when focus was attempted.
- PR #52 adds `revealThumbnailReviewRow`, opens the matching disclosure, then defers scroll/focus to the next animation frame. Unit tests cover opening and missing-row cases; integration test asserts open → scroll → focus order.
- Official basis: MDN documents that closed `details` content is hidden and setting `HTMLDetailsElement.open=true` reveals it: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details and https://developer.mozilla.org/en-US/docs/Web/API/HTMLDetailsElement/open
- PR #52 CI and merge are pending at this checkpoint. No Production collection, data commit or Pages deployment has run for this change.
- No collection sources, RSS, review labels, thumbnails, legacy assignments, or storage paths changed. Android Chrome QA remains UNVERIFIED.


## 2026-11-26 — PR #52 and Production #609 final verification
- PR #52 merged as `f9eb50cb35d51427facdbd199f7ac1cdff26a720`; final PR head `736833dfa01e162acec28e6fa0a0b5d7afc6b2ae`.
- Final-head PR CI #74 (`45796812639`) passed: 207 tests, 207 passed, 0 failed. Archive validation passed: 856 candidates at PR CI time, 180 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #609 (`45796902589`) completed successfully on merge SHA; tests/collection/validation/data commit and Pages deployment all passed. Deployment log explicitly reports `Reported success!`.
- Production generated data commit: `5351bc276aa5b1dd5c9286caf9a6156f273318e9`. Pages artifact `15105556263`, 606,867 bytes, SHA-256 `a90856560a15baff8d7c49f51ff75b4e6a1d884a7df195f64276d96b1af3f751`.
- Production #609 run log: 15 YouTube candidates, 0 accepted, 15 duplicates; Google News RSS 71, Bing News RSS 43; run validation passed. Final archive: 857 candidates (670 articles / 187 videos), 352 assigned / 505 missing thumbnails, 80 unique thumbnail URLs; 273 legacy shared-image assignments preserved; 482 thumbnail review candidates / 0 reviewed; article human review labels 0.
- PR #52 is a UI visibility/focus fix only. No sources, RSS, thumbnail assignments, human review labels, or storage destinations changed. No collection improvement or thumbnail gain is claimed.
- Android Chrome QA remains **UNVERIFIED**; Node tests and Pages deployment are not device QA.


## 2026-11-26 — Thumbnail review auto-advance (PR candidate)
- Fresh baseline main: ed6f42d0f44be385b2b8c01b1201b803c93bb5e7; open PRs 0. Latest PR CI #75 succeeded; Production #609 succeeded, generated data commit 5351bc276aa5b1dd5c9286caf9a6156f273318e9, Pages artifact 15105556263.
- Latest production metrics: 857 discovery candidates; 352 thumbnail assignments / 505 missing; 80 unique URLs; 273 legacy shared-image assignments retained; 482 thumbnail review candidates / 0 reviewed; 0 human article relevance labels.
- Bottleneck: the thumbnail queue requires an additional “next pending” button click after every successful manual label save, despite the article review queue already supporting auto-advance.
- Branch feat/thumbnail-review-auto-advance-20261126 updates the existing queue after successful localStorage persistence only. It reuses the existing find-next, open-disclosure, scroll and focus behavior. Failed storage writes do not advance and preserve the prior label.
- Added an integration test that checks advancement is scheduled only after the successful persistence branch. PR CI and archive validation are pending.
- No labels were generated, uploaded or committed; no source/collection/thumbnail data changed. Preserve 273 legacy assignments; no new RSS, wrapper decoding, access bypass or paid dependency.
- Android Chrome QA remains UNVERIFIED until the user reports actual device results.


## 2026-11-26 — PR #54 and Production #610 final verification
- PR #54 merged as 8d2a6534371eaf302d703b98635a4db195dee175. Final-head PR CI #76 (45813584290) passed 208/208 tests, 0 failures; archive validation passed with 857 discovery candidates, 181 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #610 (45813683219) completed successfully on merge SHA 8d2a6534371eaf302d703b98635a4db195dee175. Test/collect/validate/data-commit, Pages artifact upload and Pages deployment steps all succeeded; deployment log explicitly reported “Reported success!”.
- Generated data commit: 46572b91bc23d3b74f91ae9954332858980346cd. Pages artifact 15114537998, 613,063 bytes, SHA-256 4d4bca14325820f3c0a3d83640ef620af86d60e4846438be8c4fad5895995295.
- Production #610 run log: 15 YouTube candidates, 0 accepted, 15 duplicates; Google News RSS 94 items; Bing News RSS 39 items; archive validation passed. Current archive: 857 candidates (670 articles / 187 videos), 352 thumbnails assigned / 505 missing, 80 unique URLs; 273 legacy shared-image assignments retained; 482 thumbnail-review eligible / 0 reviewed; article human relevance labels 0.
- PR #54 changes only browser-local review interaction: after a manually selected label is successfully saved, the next pending candidate is opened, scrolled into view and focused. Failed storage writes preserve the previous label and do not advance. No review labels were created or uploaded.
- No collection sources, RSS, query pack, thumbnail assignments, labels, storage destination or backend changed. No new RSS, wrapper decoding, access bypass, paid service or external transmission. Android Chrome QA remains UNVERIFIED.


## 2026-11-26 — Repeated-image review auto-advance (PR candidate)
- Fresh baseline main 78f0d3854e1338c5a5c94705dc2fc54fbcaf4734; open PRs 0; PR CI #77 and Production #610 succeeded; data commit 46572b91bc23d3b74f91ae9954332858980346cd; Pages artifact 15114537998.
- Latest production: 857 candidates (670 articles / 187 videos), 100 explicit publisher article URLs, 76 verified Haewon articles, 352 thumbnails assigned / 505 missing, 80 unique URLs, 273 legacy shared-image assignments, 482 thumbnail-review eligible / 0 reviewed, 0 article human review labels.
- 273 legacy records have no publisher article URL and no alternative image candidate URLs; 199 do have source-site URLs, which are not substituted for explicit article URLs. Preserve all 273 assignments. 12 Google News wrapper-only metadata entries remain untouched.
- New bottleneck: repeated-image group review did not auto-advance after successful per-article label saves, unlike the single-candidate review queue. PR candidate reuses the existing filtered next-pending action after a successful localStorage write only. Failed writes do not advance.
- Added integration contract. CI/merge/Production/Pages pending. No labels generated/uploaded, no source changes, and no automated image replacement.
- Android Chrome QA remains UNVERIFIED pending user-reported device checklist.


## 2026-11-26 — PR #56 and Production #611 final verification
- PR #56 merged as 747bb2c4be7cc9bb4fdafacfc10a823570d66db1. Final-head PR CI run 45815041255 succeeded: 209/209 tests passed, 0 failed; archive validation passed with 857 discovery candidates, 182 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #611 run 45815117814 completed with workflow conclusion success, but the collection run log status is partial: YouTube 15 seen / 0 accepted / 15 duplicates; Google News RSS 68; Bing News RSS 37 with 5 of 6 Bing queries successful (one query failure). Archive validation passed. Do not describe source collection as fully complete.
- Generated data commit b3091b027e3ea73211b6766c09833ac98916a790. Pages artifact 15115206223, 615,604 bytes, SHA-256 e96baee3a414ea23e335e27710fad205fe5a463845d947d8959804973c985de4. Deployment step succeeded and log reported “Reported success!”.
- Latest metrics generated 2026-11-26T11:57:06Z: 857 candidates (670 articles / 187 videos), 99 verified publisher articles, 76 verified Haewon articles, 100 explicit publisher article URLs, 352 assigned thumbnails / 505 missing, 80 unique URLs, 273 legacy shared-image assignments preserved, 482 thumbnail review candidates / 0 reviewed, 0 article human review labels.
- The 273 legacy assignments have 0 explicit publisher article URLs, 0 alternative thumbnail candidate URLs, and 199 source-site URLs. Source-site URLs are not substituted for article URLs. All 273 remain untouched. The 12 wrapper-only Google News metadata entries remain untouched.
- PR #56 adds success-only auto-advance to the repeated-image review panel, reusing the current filtered next-pending article action. Labels remain per article, local-only; failed writes restore the saved value and do not advance.
- No new RSS/source, no Google News wrapper decoding, no access bypass, no automatic review labels/upload, no paid dependency, no external transmission. Android Chrome QA remains UNVERIFIED; it requires user-reported device results.
- Latest main after data commit: b3091b027e3ea73211b6766c09833ac98916a790. Documentation-only finalization PR follows; it does not trigger another Production collection.


## 2026-11-26 — Bing RSS failure diagnostics (PR candidate)
- Production #611 completed workflow/deployment successfully but the collection log was partial: 5/6 Bing queries succeeded; “Haewon international interview” returned non-RSS content. The saved run data lacks HTTP status and Content-Type, so root cause remains unverified.
- Branch fix/bing-rss-failure-diagnostics-20261126 adds RSS/Atom/HTML/empty/unknown classification and stores only response status, Content-Type and classification for Bing failures. No body, credentials, personal data, or extra retry is stored/sent.
- This is observability, not a claim that the Bing failure itself is fixed. PR CI and a subsequent Production run are pending.


## 2026-11-26 — Persist RSS failure diagnostics end-to-end (PR candidate)
- Production #612 was partial: Google News 3/6 queries succeeded (three HTTP 429); Bing 5/6 succeeded (one non-RSS response); workflow validation and Pages deployment succeeded.
- A follow-up code audit found the first diagnostic patch's metadata was stripped by `main()` when serializing failure arrays. This branch persists the allowlisted fields (query, error, HTTP status, Content-Type, response format) for both Google and Bing failures. Response bodies are never stored; no retries added.
- Added tests for end-to-end collector failure metadata and serializer privacy. PR CI / next Production verification pending.

## 2026-11-26 — PR #59 and Production #613 final verification
- PR #59 merged as 76bcd07a289dac9ef15b77404a72967d586378f8. Final-head PR CI #82 (45816347231) passed 213/213 tests, 0 failures; archive validation passed with 857 candidates, 184 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #613 (45816436196) completed successfully; collection run log status success, validation passed. Google News RSS 6/6 queries succeeded with 98 items; Bing News RSS 6/6 succeeded with 43 candidates; YouTube search 15 candidates / 0 accepted / 15 duplicates. No source query failures occurred in this run.
- Production #613 data commit: 9b47fd4ab2a46163fff794b2dc4e70f892ab0c7f. Pages artifact 15116535964, 622,569 bytes, SHA-256 b4fb09ff5037880f2b44fde3b935a30606ab0fb3004816d1805165dc2c512e8b. Deployment log explicitly reported “Reported success!”.
- The previous Production #612 had Google 3/6 queries fail with HTTP 429 and Bing 1/6 return non-RSS; this subsequent run had 6/6 success for both providers. This shows the earlier failures did not recur in this run, but does not prove their underlying cause or guarantee they will not recur.
- PR #59 also fixed the telemetry serialization gap: the collector's failure metadata is now passed through the status writer. Tests verify HTTP status, Content-Type and coarse response format are retained without storing response bodies. Because Production #613 had no failures, there were no failure rows to inspect in production; end-to-end failure persistence is supported by tests, and should be rechecked on any future failed query.
- Latest metrics generated 2026-11-26T12:05:53Z: 857 candidates (670 articles / 187 videos), 100 explicit publisher article URLs, 76 verified Haewon articles, 352 thumbnails assigned / 505 missing, 80 unique URLs, 273 legacy shared-image assignments, 482 thumbnail-review candidates / 0 reviewed, 0 article human review labels.
- All 273 legacy assignments remain unchanged; 0 have publisher article URLs, 0 have alternative thumbnail candidates, 199 have source-site URLs. 12 wrapper-only Google News metadata entries remain untouched.
- Android Chrome QA remains UNVERIFIED pending actual user checklist results. No labels were generated/uploaded, no new RSS sources added, no wrapper decoding, no access bypass, no paid service or external data transmission.
- Latest code/data main before this documentation-only finalization: 9b47fd4ab2a46163fff794b2dc4e70f892ab0c7f. Documentation-only PR will not trigger another Production run.

 
## 2026-11-27 — Evidence-based thumbnail missing-source diagnostics (PR pending)
- Fresh main at cycle start was `190e106ff83ebd26f61fa09f3e51fe0d79128cde`; Production #614 subsequently generated data commit/main `f2d63d5f6bf9dd4c19c3082f4b83effc3427d8a0`. Current latest metrics: 883 candidates (696 articles / 187 videos), 106 explicit publisher article URLs, 83 verified Haewon articles, 355 assigned thumbnails / 528 missing, 83 unique thumbnail URLs, dominant legacy image 273 assignments (31% of all candidates), 488 review candidates / 0 reviewed.
- Source-level baseline: Google News sourceName has 773 records, 273 already assigned thumbnails and 500 missing; publisher article URL count is 0. Other source rows together have 110 records, 82 assigned and 28 missing. These are current persisted-source labels, not a claim that every Google News URL was independently tested.
- The 273 legacy assignments remain unchanged: 0 explicit publisher article URLs, 0 alternative image candidates, 202 source-site URLs, and all 273 metadata outcomes remain not-attempted. Source-site URLs are not treated as article URLs.
- Selected improvement: add evidence-only missing-thumbnail reason classification and source coverage to quality metrics, then expose counts in the existing read-only quality dashboard. Categories distinguish Google News wrapper without verified publisher URL, no explicit publisher article URL, publisher fetch failure/error code, no image candidate in publisher metadata, candidate found/not assigned, duplicate rejection, and metadata not attempted/unrecorded. No URL/body is copied into the new summary.
- Implemented on branch `feat/thumbnail-missing-source-diagnostics-20261127`: helper/aggregator in `scripts/quality-metrics.mjs`, focused tests in `tests/quality-metrics.test.mjs`, dashboard display in `js/discovery-view.mjs`, and dashboard integration test. PR and CI are pending; this is not merged or Production-verified.
- Production #614 run 45889430699 completed all ten job steps successfully. Generated data commit `f2d63d5f6bf9dd4c19c3082f4b83effc3427d8a0`; Pages artifact 15149979794, 635,720 bytes, SHA-256 `a50dfe36a62cfa85f4b644a20f15ce1b65e535bf4dac56dbd53eb13205f52080`; upload and deployment steps succeeded.
- PR #54 and #56 save handlers were re-read: both call the transactional localStorage helper and advance only inside the success branch; failure restores the previous saved label and does not advance. Existing tests cover the persistence helper and both success-only integration paths. No user labels were generated or uploaded.
- Android Chrome QA remains UNVERIFIED pending the user's actual device checklist. No RSS sources, retries, wrapper decoding, access bypass, paid dependency, external data transfer, or legacy-label mutation.

 
## 2026-11-27 — PR #61 merged; Production #615 and live diagnostics verified
- PR #61 merged successfully as `60af6e3dea0e0732b4d6545882b315fe2cfd40e7`. Final-head PR CI #86 passed 216/216 tests (0 failures); committed archive validation passed with 883 candidates, 186 schema-valid run logs, 57 source summaries and 41 links checked.
- Production #615 (run 45913527537) completed successfully. Production workflow itself ran 216/216 tests and validated 902 discovery candidates, 187 schema-valid run logs, 57 source summaries and 41 checked links. The run log status is success.
- Latest data commit: `57bce05ac0511521c65c5ea27aa38c6a39141cd9`, parent is PR merge commit `60af6e3dea0e0732b4d6545882b315fe2cfd40e7`.
- Pages artifact 15160453872, 645,559 bytes, SHA-256 `a17a0b4d13d9ac6ce1e9366933cb509e06fbf427ae9fa85e29d270a8fc956be3`; artifact upload, Pages deploy and final “Reported success!” all verified.
- Latest metrics generated 2026-11-26T23:53:22.393Z: 902 candidates (715 articles / 187 videos), 106 explicit publisher article URLs, 83 verified Haewon articles, 355 thumbnails assigned / 547 missing, 83 unique image URLs, 273 dominant legacy assignments (30% of all candidates), 488 thumbnail review candidates / 0 reviewed, 0 article human-review labels.
- Current source breakdown: Google News 792 records, 273 assigned and 519 missing; explicit publisher article URLs 0. Among missing Google News records, 507 are explicitly classified as wrapper without publisher article URL and 12 as wrapper-only metadata; 449 have a source-site URL, which is not a publisher article URL. The other source rows total 110 records, with 28 missing.
- Latest missing-reason totals: 507 Google News wrapper without publisher article URL; 12 wrapper-only not followed; 9 publisher fetch failures tagged forbidden; 17 publisher pages with no supported image candidate; 1 method-not-allowed; 1 network error. All 547 missing records received an evidence-based category (0 unclassified). The 9 forbidden rows are a metadata-access outcome, not permission to retry or bypass.
- Current RSS metadata: Google News 224 items / 221 sourceUrl / 0 publisherArticleUrl / 0 image signals; Bing 52 items / 51 explicit publisherArticleUrl / 0 image signals. Both providers had 6/6 successful queries; failedQueries and bingFailedQueries are empty. Production #615 saw 15 YouTube candidates, all 15 duplicates; news collection added 23 candidates. No actual RSS failure occurred, so the persisted failure row path from PR #59 remains covered by tests but has not been exercised by a new production failure.
- The 273 legacy image assignments remain unchanged: 0 publisher article URLs, 0 alternative candidate URLs, 202 source-site URLs; metadata outcome not-attempted for all 273. Do not bulk-label, delete or replace them.
- PR #61 adds only evidence-based aggregate diagnostics and dashboard display; it does not fetch additional URLs or modify collection policies. Android Chrome QA remains UNVERIFIED pending the user's real-device checklist.
- No new RSS sources, wrapper decoding, sourceUrl substitution, blind retries, access bypass, paid services, external data transfer, or automated review labels.

 
## 2026-11-27 — Fan-facing content visibility update (PR pending)
- Current main baseline: `a9b597d5538ee066a1ee69a7902e8e418c2b48df`; Production #615 data commit `57bce05ac0511521c65c5ea27aa38c6a39141cd9`.
- Latest persisted video archive contains 20 NMIXX Official channel videos. Production #615 feed response contained 15 entries, added 0 and retained 20. Optional YouTube Data API search was skipped because `YOUTUBE_API_KEY` is not configured. This is not the total channel upload count.
- Discovery dataset contains 902 candidates (715 article / 187 unresolved video candidate classifications); 187 is not 187 verified video URLs. Google News wrapper video candidates have no explicit YouTube video URL and must remain candidates.
- Standalone photo-post library `data/photos.json` remains empty. There is no automated official SNS/photo-post collector. Existing JYP website and NMIXX Instagram source entries are manual-link-only.
- 61 verified Haewon article records currently have source-provenance-backed image thumbnails. A feature branch now exposes these 61 unique article preview images in a responsive gallery; they are article thumbnails, not standalone official photo posts.
- Branch `feat/fan-facing-discovery-gallery-20261127`: adds top archive navigation, visible image gallery, broader default Haewon article candidate scope, explicit source links, all-page unresolved video candidate pagination, and live video coverage explanation. PR/CI pending.
- YouTube Data API playlist pagination is technically low-quota (playlistItems.list: 1 unit/call; default most-method quota 10,000/day), but Developer Policies require non-authorized API data such as titles/creator names/descriptions to be refreshed or deleted within 30 days. No permanent API backfill is activated until compliant retention/refresh behavior and user choice are established.
- No original photo files are copied, no API key requested, no new RSS feeds enabled, and no legacy image assignments or human labels modified.
- Android Chrome QA remains unverified pending user real-device checklist.

 
## 2026-11-27 — Production #616 and official photo source discovery
- PR #62 merged as `c789b9a7c38241c0d6e893cca11b3e2870276b70`; final-head PR CI #88 passed 218/218 tests and archive validation passed for 902 candidates. Production #616 (run 45915909274) completed successfully; data refresh commit/main `b5ca63188b34fe8b3f3cc5a96912d6d89b96a4ee`.
- Production #616 Pages artifact 15162296412, 657,992 bytes, SHA-256 `9f10b21bc69a27502821925cb476cb9206555cd2d2b552be734065b0c1dfb177`; artifact upload and Pages deployment steps succeeded.
- Latest metrics: 903 discovery candidates (716 articles / 187 unresolved video candidates), 106 explicit publisher article URLs, 83 verified Haewon articles, 61 verified Haewon article images with source provenance, 355 assigned thumbnails / 548 missing, 83 unique thumbnail URLs, 273 legacy shared-image assignments. `data/videos.json` remains 20 NMIXX channel videos; latest official feed fetched 15, added 0. `data/photos.json` remains 0 standalone photo-post records.
- Production #616 collected 5 new news candidates; NMIXX YouTube Atom feed and Google/Bing RSS collection succeeded. The 187 discovery video candidates are not 187 verified YouTube URLs.
- New public official photo source discovered: NMIXX official website Gallery at https://nmixx.jype.com/gallery. Current public page displays 34 gallery pages; official Notice also lists Haewon concept-photo posts. Search/open evidence: https://nmixx.jype.com/gallery and https://nmixx.jype.com/notice. The next PR adds a direct link to this official gallery in the archive.
- PR #63 also aligns `quality-metrics.json` `defaultScope` metadata with the broadened Haewon-candidate default in the public article view. PR/CI pending.
- The official Gallery link is a user-facing route to existing official photos; it does not mean this repository has begun automated photo-post collection. `data/photos.json` stays empty until a permitted public listing/image metadata path is implemented and validated. No image files are copied or rehosted.
- Android Chrome real-device QA remains unverified pending the user's checklist. Preserve 273 legacy thumbnail assignments; no automatic labels, API keys, new RSS feeds or access bypass.

 
## 2026-11-27 — PR #63 merged; official gallery link live; Production #617 diagnostics exercised
- PR #63 merged as `a7d4ae26b154a1219ec4ba34f7d24002d31b20ce`; final-head PR CI #89 passed 218/218 tests, and archive validation passed for 903 discovery candidates, 20 schema-valid videos, 0 photo-post records, 188 run logs, 57 source summaries and 41 checked links.
- Production #617 (run 45916213360) completed its workflow and Pages deployment successfully. Data commit/main: `87e1e859c2762680c13ff4d3c487e158164d86ed`, parent PR merge `a7d4ae26b154a1219ec4ba34f7d24002d31b20ce`.
- Pages artifact 15161774593, 662,120 bytes, SHA-256 `a37263f12ec5d64e78db3439ec16f168ddd5327a251e13f4c862a14cfd58c244`; upload and deployment steps succeeded.
- Latest metrics generated 2026-11-27T00:21:21.098Z: 903 discovery candidates (716 article / 187 unresolved video candidates), 106 explicit publisher article URLs, 83 verified Haewon articles, 61 source-provenance-backed Haewon article images, 355 assigned thumbnails / 548 missing, 83 unique image URLs, 273 legacy shared-image assignments. Videos remain 20; last feed fetched 15 and added 0. Standalone `data/photos.json` remains 0.
- Production #617 Google News RSS returned 5/6 successful queries; Bing RSS 6/6. The one actual Google News failure is persisted in `data/news-collection-status.json`: query `오해원 근황`, HTTP 429, content type `text/html; charset=UTF-8`. This directly exercises PR #59's failure-diagnostic persistence path. Do not retry blindly; leave the failed query recorded and respect rate limiting. Production run log correctly marks Google News partial and overall run partial while validation and Pages deployment succeed.
- The official photo gallery shortcut is now live in the photo/image section: https://nmixx.jype.com/gallery. It opens JYP's public Gallery; the archive still does not automatically copy or collect photo originals. The 61 local cards remain article-image previews, distinct from official photo posts.
- `discoveryRelevance.defaultScope` now reports `haewon-title-match`, aligned with the actual default article UI.
- No API key, new RSS source, external data transfer, wrapper decoding, access bypass, blind retry, auto-review label, or mutation of the 273 legacy image assignments.
- Android Chrome QA remains unverified until the user completes the real-device checklist.

## 2026-11-27 — Official photo permission boundary and video-origin provenance
- Official NMIXX Gallery is publicly viewable (34 pages), but the readable page exposes only generic image items and JYP copyright notice; robots.txt could not be retrieved, and no terms or explicit permission for automated image metadata extraction were verified. Keep JYP Gallery/Notice manual-link-only; do not add a collector, infer image URLs, download/rehost photos, or populate data/photos.json. Article-image previews (61) remain distinct from standalone photo posts (0).
- NMIXX Notice exposes public post number/title/date entries (58 pages), including Haewon concept-photo notices. This is evidence for a useful human-browsable source, not permission to crawl it.
- The persisted 20 video records all originate from the NMIXX artist channel. The public Atom feed currently returns 15 recent entries per observed run; the archive's 20 are accumulated records, not channel-wide coverage. Existing text-keyword relevance is 2/20 and is not human appearance verification. Keep the optional YouTube Data API disabled unless a compliant 30-day refresh/deletion lifecycle is implemented.
- Video provenance is explicit: artist-official, broadcaster-official, or unverified. The NMIXX Atom feed and known channel ID populate artist-official; direct YouTube links discovered in news and non-NMIXX search results remain unverified unless channel identity is independently verified. No broadcaster sources are enabled yet.
- Research leads for later human review: M2, MBCkpop, KBS Kpop, SBSKPOP ZOOM, and ALL THE K-POP. Do not fetch their feeds or add them to the automatic source registry in this cycle. Verify channel ownership, public feed availability, source terms/robots, and Haewon-specific video identity before proposing a collector.
- PR #54/#56 queue contract remains: advance only after successful local persistence; on storage failure restore the prior saved value and do not advance. Integration tests assert success-only scheduling; persistence behavior is separately tested. No review labels are generated, uploaded, or altered.
- Preserve 273 legacy shared-thumbnail assignments, the HTTP 429 diagnostic for query '오해원 근황', and Android Chrome QA as unverified.

## Final verification — Production #618 (2026-11-27)
- PR #64 merged after PR CI #90 passed; merge commit `b5b1a434fb3520617007d67058deddca084dd440`. Production #618 completed successfully: https://github.com/UForPel/haewon-archive/actions/runs/45918702731
- Production run log `data/run-logs/45918702731.json` records status `success`, validation passed with no errors, NMIXX feed 15 entries seen (0 added, 15 duplicates), Google News 329 candidates and Bing 50 candidates. News queries: Google 6/6 and Bing 6/6 successful; 14 discovery candidates added; total candidates 913 (726 article, 187 unresolved video).
- Current metrics: 20 stored NMIXX artist-channel videos, all carrying `artist-official` and the verified NMIXX channel ID; 61 provenance-backed Haewon article-image previews; 0 standalone photo-post records. Thumbnail metrics: 913 records, 558 missing (355 assigned by subtraction); the 273-record shared legacy image group remains `review-required` and unchanged.
- Pages artifact 15163044172, 674154 bytes, SHA-256 `8d2b7058e8fa601c654d2ac6d69edb91b7be3e288a80797376ebdd1729ab6213`; artifact upload and Pages deploy steps both succeeded. The live site URL could not be independently opened/verified in this check. Android Chrome real-device QA remains unverified.
- The earlier Production #617 partial run (run ID `45916213360`) had a Google News query failure: `오해원 근황`, HTTP 429, content type `text/html; charset=UTF-8`; no blind retry was performed. Production #618 later succeeded 6/6. The latest status snapshot is now the successful run and has overwritten the earlier per-query failure detail; the partial run log remains, but append-only per-query failure history is still a follow-up gap to close.
- Latest data commit at the end of Production #618: `553151c75580506ee9518c461aa552d8716807eb`; it is the parent of the documentation-only finalization commit that records this verification.

## 2026-11-27 — Append-only query failure history and source-policy review
- Root cause: `data/news-collection-status.json` is a latest-run snapshot and is overwritten on each collection. Before this change, `data/run-logs/*.json` only stored source-level error codes, so individual failed query/status/content-type details were not durable.
- Add `data/query-failure-history.json` as an append-only event list keyed by runId + sourceId + query. A later successful run adds no deletion/update for an earlier failure; replaying the same run key is deduplicated. The initial backfill records only the confirmed Production #617 Google News failure: query `오해원 근황`, HTTP 429, content type `text/html; charset=UTF-8`, response format `html`, run ID `45916213360`, occurred at the recorded run start time. No Retry-After value was present in the available historical evidence, so it is omitted.
- New Google/Bing failure rows capture Retry-After only when the HTTP response actually supplies that header. Every query is attempted once; `retryAttempted:false` is recorded. No automatic retry/backoff has been introduced. Run logs now include query-level failures and preserve status/content type/format/retry metadata. Production #617 run log is backfilled with its confirmed query failure.
- `validate-data.mjs` validates the append-only history shape and duplicate event keys. Tests cover 429 metadata, one-request/no-blind-retry behavior, history retention after a later success, replay deduplication, and run-log query-level details.
- JYP/NMIXX Gallery and Notice remain manual-link-only. Publicly visible listings are not permission to crawl or reuse images. robots.txt and a content-collection permission/terms basis could not be verified; JYP's public privacy policy is not an image-crawling license. No image collector or hidden endpoint was added. Keep article-image previews (61) separate from standalone photo posts (0).
- Broadcaster research: KBS's own site lists KBS Kpop and KBS published a channel feature; iMBC identifies MBCkpop as its YouTube K-pop channel; MBC PLUS owns the ALL THE K-POP brand and publishes clips with MBC PLUS copyright. MnetPlus content pages refer to M2 YouTube distribution. However, channel IDs, public Atom feeds, each channel's robots/terms, and Haewon-specific individual videos were not all verified. SBSKPOP ZOOM ownership was not established from a first-party source in this pass. Therefore no broadcaster channel is added to `data/sources.json`, and no video is newly marked `broadcaster-official`.
- Preserve 273 legacy shared-thumbnail assignments and PR #54/#56 transactional review queue behavior. Android Chrome real-device QA remains unverified.

## 2026-11-27 — Failure-history serializer correction follow-up
- PR #65 was merged after final-head PR CI #93 passed (219 tests and committed-data validation). Merge commit: `4082f1d51ae037ea9d1a823c91f750f86ecdc984`.
- Production #619 (`45926252892`) ran the collectors, but failed during `validate-data.mjs` at the query-failure-history JSON parse step. Root cause: the serializer wrote the two literal characters backslash+n after the JSON object instead of a real newline. The failed workflow did not commit refreshed data and did not upload/deploy a Pages artifact. Do not report Production #619 as successful.
- Follow-up fix extracts `serializeQueryFailureHistory`, writes a real newline, and adds a test that parses the serialized JSON and distinguishes a real newline from a literal backslash+n. Re-run full PR CI and Production after merge before declaring the history persistence live.
- Main's committed `data/query-failure-history.json` remains valid and still contains the single confirmed #617 429 event; no new failure or Retry-After value is inferred from #619.
- All source-policy decisions remain unchanged: JYP Gallery/Notice manual-link-only; no broadcaster feeds enabled; preserve 273 legacy shared thumbnails and transactional PR #54/#56 review flow. Android Chrome QA remains unverified.

## 2026-11-27 — Production #620 final verification
- PR #66 fixes the failure-history JSON serializer and was merged after final-head PR CI #95 succeeded (220/220 tests plus committed archive validation). Merge commit: `d61bc9aba38d4c8636828df2767bb3a67440be53`.
- Production #619 (`45926252892`) failed during validation because the first serializer emitted a literal backslash+n suffix. It did not commit refreshed data or deploy Pages. This was corrected in PR #66; do not count #619 as a successful deployment.
- Production #620 succeeded end-to-end: https://github.com/UForPel/haewon-archive/actions/runs/45926600456. Collection and archive validation passed; Google News 6/6 queries and Bing 6/6 queries succeeded; NMIXX Atom feed returned 15 entries (0 added, 15 duplicates); Google RSS returned 160 items and Bing RSS 49 items; 5 new discovery candidates were added; cumulative candidates 914 (727 article, 187 unresolved video).
- Run log `data/run-logs/45926600456.json` records status `success`, `queryFailures: []`, validation passed with no errors. The append-only `data/query-failure-history.json` still contains the one backfilled #617 failure (`오해원 근황`, HTTP 429, `text/html; charset=UTF-8`, no Retry-After recorded, no retry attempted). A later success did not erase it.
- Current quality metrics: 107 explicit publisher article URLs, 83 verified Haewon articles, 61 provenance-backed Haewon article-image previews; 20 stored NMIXX artist-channel videos; 0 standalone photo-post records. Thumbnails: 356 assigned, 558 missing, 84 unique image URLs; all 273 legacy shared-thumbnail assignments remain unchanged.
- Production #620 data commit: `ba3f3da5fc6f82580f25dd26177216cfd65108fb`. Pages artifact `15166123904`, 689,587 bytes, SHA-256 `e37e5f81b8bf3349e1dc55ac90af9bcd9a95ec971f13f79874cdc6319e819a31`. Artifact upload and Pages deployment steps both succeeded. The known Pages URL could not be independently opened through the current verifier; report deployment-step success, not independent live-site verification.
- First-party source review: KBS World explicitly references KBS KPOP YouTube distribution; iMBC references the MBCkpop YouTube channel; MBC PLUS's own site identifies ALL THE K-POP and its official clip pages include MBC PLUS copyright; MnetPlus describes selected program simulcasts on M2 YouTube. These sources establish channel/program relationships but do not yet verify stable channel IDs, public Atom feed availability, robots/terms for automated feed collection, or individual Haewon appearances for all five proposed channels. SBSKPOP ZOOM ownership remains unverified. No broadcaster feed is enabled and no item is newly marked `broadcaster-official`.
- JYP Gallery/Notice remain manual-link-only: robots.txt and automated collection permission were not verified. No photo collector, hidden endpoint, image download or rehosting was added. Android Chrome real-device QA remains unverified.

## 2026-11-27 — Multi-event failure-history audit
- Current main checkpoint: `518b464bf0f9943db840a238f4facf6a23f929bd`; no open PRs at audit start. PR #65 and #66 are merged.
- Production #620 is successful and has `queryFailures: []`; the append-only history still has the single confirmed #617 429 event. This validates survival through one successful later run, but not yet two distinct live failure events across separate Production runs.
- Added focused unit coverage for multi-run append semantics, successful-run retention, idempotent replay, different-run same-query events, actual Retry-After header capture, and one-request-per-query behavior. Pending PR CI and live Production #621 confirmation.
- Latest quality baseline: 914 candidates (727 article / 187 unresolved video); 107 explicit publisher article URLs; 83 verified Haewon articles; 61 article-image previews; 20 NMIXX artist-channel videos; 0 standalone photo posts; 356 assigned / 558 missing thumbnails; 84 unique image URLs; 273 legacy shared-thumbnail assignments unchanged.
- Production #620 artifact/deploy steps succeeded; independent live-site and Android Chrome real-device QA are still unverified.

## 2026-11-27 — Production #621 pending checkpoint (13:30 KST)
- Re-read the seven operating/source-policy documents from current main `d4aa61fc43819e1f2b272cc1aade188af3779240`; current open PR count is 0 and latest main is unchanged at this checkpoint.
- Queried the latest 30 Actions runs and verified no Production #621 or later Production run exists yet. Latest production run remains #620 (run 45926600456); #619 (45926252892) is a separate failed run. At 13:30 KST, the next configured schedule `17 11 * * *` UTC is still in the future (20:17 KST). Do not infer or fabricate a #621 result.
- Production #620's committed run log reports success, Google/Bing queries 6/6 each, 5 added candidates, total 914 candidates, and no queryFailures. Its history file still contains only the confirmed #617 Google News 429 event; it has no Retry-After field because no header was observed. This confirms retention through one later successful run, not a second live failure event.
- Re-fetched Production #620 job steps: test/collect/validate/commit, Pages configuration, artifact upload, and deploy-pages all succeeded. The workflow job log reports 220/220 tests and 0 failures (run #620 predates PR #67/#68). Artifact 15166123904 is 689,587 bytes; downloaded ZIP SHA-256 independently recomputed as `e37e5f81b8bf3349e1dc55ac90af9bcd9a95ec971f13f79874cdc6319e819a31`. Public Pages URL could not be opened through the independent web verifier; report deployment-step success, not live-site verification.
- Latest PR CI #97 and #98 both independently logged 222/222 tests, 0 failures, and successful committed-data validation. The serializer real-newline regression, append-only multi-run unit test, Retry-After actual-header-only test, and no-blind-retry fetch-count test all passed in both PR runs.
- Current committed history still has exactly one real event: run 45916213360 / google-news-rss / `오해원 근황` / HTTP 429 / retryAttempted false. No synthetic event was inserted.
- Quality metrics re-read from main: 914 candidates (727 article, 187 video), 107 publisher article URLs, 83 verified Haewon articles, 61 article-image previews, 0 standalone photo records, 356 assigned thumbnails, 558 missing, 84 unique image URLs, and 273 legacy shared assignments.
- Source policy remains unchanged: JYP Gallery/Notice manual-link-only; broadcaster feeds remain disabled; MBCkpop and ALL THE K-POP IDs are provenance leads only, not permission to collect. KBS/M2 exact ID and feed-policy evidence remains incomplete; SBSKPOP ZOOM ownership remains unverified. No item-level broadcaster-official auto-classification.
- No Production dispatch was performed: only read-only workflow inspection is available. Android Chrome real-device QA remains unverified.

## 2026-11-27 — YouTube channel identity and Atom-feed policy recheck
- Verified the M2 YouTube channel page as a verified channel with handle `@MnetM2`, exact channel ID `UCTQVIXvcHrR9jYoJ6qaBAow`, and CJ ENM copyright/identity description. Source: https://www.youtube.com/channel/UCTQVIXvcHrR9jYoJ6qaBAow
- Verified the KBS Kpop handle-to-channel mapping: `@kbskpop` resolves to channel ID `UCeLPm9yH_a_QH8n6445G-Ow`; the channel page title is KBS Kpop. KBS first-party pages already establish KBS Kpop as its official music/YouTube channel. Keep this as identity/provenance only, not a collector permission. Sources: https://www.youtube.com/channel/UCeLPm9yH_a_QH8n6445G-Ow and https://world.kbs.co.kr/service/news_view.htm?Seq_Code=189750&lang=e
- Re-read YouTube's official Terms of Service: section "Permissions and Restrictions" says automated access (robots, scrapers) is not allowed except public search engines acting in accordance with robots.txt or prior written permission; use of Content is limited as described and embeds are the allowed presentation path. Source: https://www.youtube.com/t/terms
- Read YouTube's current robots.txt: it explicitly disallows `/feeds/videos.xml` for `User-agent: *`. Source: https://www.youtube.com/robots.txt
- Direct fetches of candidate Atom URLs were blocked by the current verifier; this is not evidence of feed unavailability. However, the published robots exclusion for `/feeds/videos.xml` is affirmative evidence that the Atom path is not permitted for an ordinary automated collector under the public-search-engine exception. Therefore do not poll YouTube Atom feeds for KBS, M2, MBCkpop, or ALL THE K-POP unless written permission or a clearly applicable authorized API basis is established.
- Exact ID status: KBS Kpop `UCeLPm9yH_a_QH8n6445G-Ow`; M2 `UCTQVIXvcHrR9jYoJ6qaBAow`; MBCkpop `UCe52oeb7Xv_KaJsEzcKXJJg`; ALL THE K-POP `UCPde4guD9yFBRzkxk2PatoA`. These are identity facts only; no broadcaster feed is enabled and no video is auto-labeled broadcaster-official.
- SBSKPOP ZOOM first-party ownership and stable channel ID remain unverified. JYP Gallery/Notice remain manual-link-only due unresolved robots/terms/metadata permission.
- No YouTube API activation: the 30-day refresh/deletion lifecycle requirement remains unmet. No code/source registry change, no automated collection, and no video reclassification was made.


## 2026-11-27 — YouTube Atom collector disabled after policy/code audit
- **Verified policy conflict:** Production #620 (run 45926600456) actually fetched 15 entries from nmixx-youtube; the source registry still had enabled: true, and scripts/collect-youtube.mjs made a direct request to /feeds/videos.xml.
- YouTube's official robots.txt disallows /feeds/videos.xml for User-agent: *; Terms restrict automated access except the robots-compliant public-search-engine case or prior written permission. An official channel identity is not an exception.
- Code change in review: disable all Atom network requests; mark the legacy source policy: disabled and enabled: false; preserve all existing data/videos.json records; keep the pure video merge helper for other permitted workflows.
- YouTube Data API was not used in Production #620: the job log shows YOUTUBE_API_KEY empty and skipped-no-api-key. The workflow previously exposed the secret mapping, so this change removes that secret mapping and hard-disables the API entrypoint until the 30-day refresh/deletion lifecycle is implemented and reviewed.
- Production #620: 220 tests passed at that run's code version; collection log status success; Google News 6/6 and Bing News 6/6; 5 new candidates; 914 total candidates (727 articles, 187 videos); history retained one confirmed #617 429 event.
- #620 data commit: ba3f3da5fc6f82580f25dd26177216cfd65108fb. Artifact 15166123904, 689,587 bytes, SHA-256 e37e5f81b8bf3349e1dc55ac90af9bcd9a95ec971f13f79874cdc6319e819a31. Artifact upload and deploy-pages steps succeeded; independent live-site verification remains unavailable.
- #619 remains a separate failure: run 45926252892 failed at query-failure-history JSON validation due a literal backslash-n serialization defect; no successful data commit or Pages deployment was recorded for #619. PR #66 fixed this before #620.
- Latest main at audit start: ca55d79c0c30e3bc4d401ee1411289629317e31c; open PRs: 0. Production #621 was not present at this check; scheduled run at 20:17 KST was still pending.
- Article-image previews remain 61; standalone photo records remain 0; preserve 273 legacy shared-thumbnail assignments. Android Chrome real-device QA remains unverified.


## 2026-11-27 — Production #621 post-merge verification
- PR #71 merged as 535a3e812a87b6ab145d65eeb8d7fd7c84fdf518 after PR CI #45943174220 passed 223/223 tests and committed-data validation.
- Latest main after Production #621 data commit: bf5e6b925b2c5cae351fc7759b2ae088fce110b6.
- Production #621 run 45943216118 succeeded (push event). It ran 223/223 tests; YouTube Atom collector logged disabled / 0 network requests / 20 historical videos retained. YouTube Data API logged disabled-policy; API secret is no longer injected by the workflow.
- Run log: nmixx-youtube skipped (0 items); Google News and Bing News succeeded; queryFailures empty; 10 new candidates; 922 cumulative candidates. Full validation passed: videos 20, photos 0, run logs 192 valid, query-failure history 1 event.
- The one event remains #617's actual Google News 429 (query 오해원 근황); no second live failure occurred. No synthetic failure or Retry-After value was added.
- Artifact 15173364036 (719,896 bytes), SHA-256 digest 76815c94c3f2cac80dcbe99adc914c395ced735150c97641a181d8a9dc1e860c. Artifact upload and deploy-pages steps succeeded. Public Pages URL could not be independently opened; live-site status is not independently verified.
- Current quality metrics: 922 candidates (735 article, 187 video), 111 publisher article URL items, 84 verified Haewon articles, 62 article-image previews, 0 standalone photos, 359 assigned thumbnails, 563 missing, 273 legacy shared assignments.
- 20:17 KST scheduled run remains pending; #621 was push-triggered. Android Chrome real-device QA remains unverified.


## 2026-11-27 — Scheduled Production #622 verification
- Production #622 run 45943513107 completed successfully (event=schedule), with 223/223 tests, full archive validation, artifact upload and deploy-pages success.
- The run started 05:03:36Z / 14:03:36 KST. This does not match the configured 20:17 KST cron slot (11:17Z); treat #622 as a schedule event with a timestamp discrepancy, not confirmed evidence for the requested 20:17 slot. The 20:17 KST execution remains pending verification.
- YouTube Atom source skipped, 0 network requests, 20 historical video records retained; YouTube Data API disabled-policy. Google News/Bing News successful, queryFailures empty.
- Data commit 9de65fa731e459bf6238b7983169be1788644525. Artifact 15172754616, 724,180 bytes, SHA-256 a3510de9411c6449c2848c0eb231fcdbc408358f872fa28f5c8b2e5a903c1dbb. Deployment steps succeeded; independent public Pages access remains unverified.
- Failure history still contains only the real #617 HTTP 429; no additional failure and no synthetic event. #622 test count 223/223.
- Current #622 metrics: 936 candidates (749 article, 187 video), 111 publisherArticleUrl items, 84 verified Haewon articles, 62 article-image previews, 0 standalone photos, 359 assigned thumbnails, 577 missing, 273 legacy shared assignments.
- PR #73 merged after 223/223 CI; current main at the time of this log update is resolved live in GitHub, not hard-coded into the next prompt. Android Chrome QA remains unverified.

## 2026-11-27 — Schedule trigger observability
- Latest main at audit start: 65d53b239eff93ffbea46b87940af7b4c3c0308e; open PRs 0.
- Production workflow cron: `17 11 * * *` (20:17 KST) and `17 23 * * *` (08:17 KST next day), UTC.
- #614 (20:13:18Z) and #622 (05:03:36Z) are reported as schedule events but their recorded starts do not match either cron instant. Workflow files at both run heads contain the same two expressions. Existing run logs omit `github.event.schedule`; exact trigger expression is not recoverable. Root cause remains unknown.
- #622 fully succeeded: 223/223 tests; archive validation passed; 20 videos retained; 0 Atom network requests; Data API disabled-policy; one actual #617 failure preserved; 936 candidates. Data commit 9de65fa731e459bf6238b7983169be1788644525; artifact 15172754616 digest a3510de9411c6449c2848c0eb231fcdbc408358f872fa28f5c8b2e5a903c1dbb; Pages deploy step succeeded, public URL unverified.
- At 15:00 KST, requested 20:17 KST run is still future. New PR records exact schedule expression for future runs; do not change cron based on unexplained evidence.

## 2026-11-27 — Schedule-expression instrumentation merged; Production #623
- PR #75 merged as `a2eeba7763323ec7ec953c033fc01815cdcace42`; CI #105 passed 226/226 and committed-data validation. Production #623 (45949528329) separately passed 226/226, archive validation, artifact upload and deploy-pages.
- PR #75 adds optional `scheduleExpression` to run-log schema/logger and wires `github.event.schedule` into the Production environment. Existing logs remain valid; push events omit this optional field.
- #623 is a push event, not the 20:17 schedule. Run log has github_push, no scheduleExpression (expected); YouTube Atom disabled, zero requests, 20 stored videos; Data API disabled-policy; Google/Bing successful; queryFailures empty.
- Data commit `c5382d9816e114c565357f0f22eb47e1b7771b0b`; artifact 15176047291 (731041 bytes), SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Deploy step succeeded; live public URL remains unverified.
- Failure history still contains only the real #617 HTTP 429. No new real failure, no synthetic entry.
- #614 and #622 are schedule events with timestamps that do not match the configured UTC cron entries; exact event cron cannot be recovered because older logs omitted github.event.schedule. The next 20:17 KST scheduled run is still pending and must be verified separately.
- Current metrics: 936 candidates (749 articles, 187 videos), 111 publisherArticleUrl items, 84 verified Haewon articles, 62 article-image previews, 0 standalone photos, 359 assigned thumbnails, 577 missing, 273 legacy shared assignments.
- Android Chrome real-device QA remains unverified.

 
## 2026-11-27 19:08 KST — Latest independently checked state
- Main SHA: 63f3c9c2daf0732252ac2c1e330cedaead0daeb5. Open PR/issue search: none. PR #75 and #76 merged.
- PR #76 CI: run 45949751531, 226/226, 0 failures; committed archive data validation passed.
- Production #623 (run 45949528329) was push-triggered, not schedule-triggered. It passed 226/226 tests, committed-data validation, collection and deploy-pages job steps. Data commit: c5382d9816e114c565357f0f22eb47e1b7771b0b.
- Artifact: 15176047291, 731041 bytes, SHA-256 f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7. Pages deployment step succeeded; public URL was not independently accessible to verifier.
- Collection: Google News 99 items; Bing News 31 items; queryFailures empty. YouTube Atom disabled / networkRequests 0 / 20 existing video records retained. Data API disabled and no YOUTUBE_API_KEY passed in the workflow.
- Failure history: exactly one actual #617 HTTP 429 retained; no second live failure and no synthetic event. Android Chrome real-device QA remains unverified.
- 20:17 KST scheduled run remains pending at 19:08 KST. Verify cron expression and timestamps on the next genuine schedule event; do not classify #623 as schedule evidence.

 
## 2026-11-27 21:22 KST — Post-20:17 operational checkpoint
- Latest main at checkpoint start: `ceed2b68e7f3e76a70b1e1740fafa0e41e677230`; PR #77 merged; no open PRs found.
- PR #77 CI #107: 226/226 tests, 0 failures; committed archive validation passed.
- The 20:17 KST / 11:17 UTC slot passed, but no Production #624 or later Production run was found in the live Actions list. Latest Production remains #623 (event=push); the requested schedule is **not observed / unverified**.
- Production #623: 226/226 tests, data validation passed, Google News 99 / Bing News 31, data commit `c5382d9816e114c565357f0f22eb47e1b7771b0b`.
- Artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`; Pages deploy action reported success. Public URL direct open inaccessible to verifier; live site and UI unverified.
- Current metrics: 936 candidates (749 articles, 187 videos); 111 publisher URLs; 84 verified Haewon articles; 62 article-image previews; 0 independent photos; 359 assigned thumbnails; 577 missing; 273 legacy shared assignments.
- Failure history retains only real #617 HTTP 429 (`retryAttempted=false`, no Retry-After) through later successful runs. No second live failure; no synthetic event.
- YouTube Atom disabled, 20 video records preserved, Data API disabled/no workflow key injection. All source-policy boundaries unchanged.
- Android Chrome real-device QA remains unverified. No code change in this checkpoint.

 
## 2026-11-27 22:03 KST — Live checkpoint
- Latest main at start: `933118349f54a07c2bab9a50b6bd6d1ec9794611`; no open PRs before documentation update.
- 20:17 KST schedule: no Production #624 or later present in fresh Actions listing at 22:03 KST. Latest Production remains #623 push; slot unobserved, cause unknown.
- #623: 226/226 tests, archive validation passed, Google News 99 / Bing News 31, data commit `c5382d9816e114c565357f0f22eb47e1b7771b0b`.
- Artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`; Pages configure/upload/deploy steps succeeded. Direct public URL access failed in verifier; live URL/UI unverified.
- Data: 936 candidates (749 articles, 187 videos); 111 publisherArticleUrl; 84 verified Haewon articles; 62 article-image previews; 0 independent photos; 359 assigned thumbnails; 577 missing; 273 legacy shared assignments.
- Feed image evidence: 0 RSS image signals in 68 Google and 31 Bing RSS items; 0 RSS image candidates; enrichment attempts 0 in #623. Comparison 86 meta-only, no RSS candidates. 493 review eligible/0 reviewed; precision null.
- Existing extractor already covers RSS media/enclosure/HTML and publisher OG/Twitter/image_src/itemprop/JSON-LD. No proven defect; no code change. Preserve article relevance and provenance; do not accept arbitrary logos/wrapper images.
- #617 real 429 remains in append-only history. YouTube Atom disabled; 20 videos preserved; no YOUTUBE_API_KEY workflow injection. Android Chrome real-device QA unverified.
- Next scheduled slot 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, expression `17 23 * * *`.


## 2026-11-27 22:10 KST — Live checkpoint
- [x] Recheck live main, open PRs, latest Actions, Production #623, run log, artifact digest, job steps and data commit.
- [x] Re-read all seven canonical documents.
- [x] Parse full discovery.json and calculate exact retry eligibility: 27 missing + explicit publisher URL; 0 eligible at 22:10 KST.
- [x] Confirm #623 is push, not schedule; 20:17 slot remains unobserved, cause unknown.
- [ ] After 2026-11-28 08:17 KST, inspect the next scheduled Production; require event=schedule + trigger=github_schedule + scheduleExpression='17 23 * * *'.
- [ ] Compare Actions created_at/run_started_at with run-log startedAt; verify tests, collection, data commit, artifact digest, Pages deploy and public URL independently.
- [ ] Recompute retry eligibility from full current discovery.json at next data refresh; max 12 targets, no blind retries. Earliest current eligibility: 2026-12-01T06:57:55Z.
- [ ] Add HTML fixture tests only if an eligible actual publisher page demonstrates an extraction gap. Preserve 273 legacy assignments and source policies.
- [ ] Complete Android Chrome QA only after user's direct check.


## 2026-11-27 22:19 KST — Fresh live verification
- Live GitHub main rechecked: `7ac89feae4ac0b18bb3d99319fadd7e52ddab7de`; no open PRs. All seven canonical documents were re-read from this main before this checkpoint. Latest Actions list still contains no Production #624 or later run. The 20:17 KST / 11:17 UTC slot remains unobserved, cause unknown; do not call it a dropped or failed run.
- Current time 2026-11-27 22:19 KST. Next configured slot remains 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, cron `17 23 * * *`; it is still future. Require Actions `event=schedule`, run-log `trigger=github_schedule`, and exact `scheduleExpression=17 23 * * *`; compare Actions `created_at`/`run_started_at` with run-log `startedAt`. No cron change; do not infer historical #614/#622 expression.
- Latest Production remains #623 run `45949528329`, `event=push`, created/run_started `2026-11-27T06:04:22Z`. Run log `data/run-logs/45949528329.json`: trigger `github_push`, startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`, success; Google News 99, Bing News 31, YouTube skipped; queryFailures empty; validation passed. Job `140341900635` success, tests 226/226, fail 0, archive validation success, Pages configure/upload/deploy all success. Data commit `c5382d9816e114c565357f0f22eb47e1b7771b0b`; artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Public Pages URL was retried through the web verifier and remains inaccessible to that verifier; this is not evidence that the site is down. Direct public access remains unverified.
- Fresh full-blob audit of `data/discovery.json` (936 records; Git blob 1,482,894 bytes): 111 explicit HTTPS publisherArticleUrl records; 577 missing thumbnails; 27 records have both missing thumbnail and explicit publisher URL. States: 17 `missing` (10 statusCode 200, 7 no statusCode), 8 `failed/403/forbidden`, 1 `failed/405/method-not-allowed`, 1 `failed/405/network-error`. Applying exact `shouldRetryThumbnailFetch` logic at 2026-11-27 22:19:12 KST yields 0 eligible. Earliest next eligibility is `2026-12-01T06:57:55.671Z` (one record); current six-hour offset is 83138; selected targets 0 of max 12. No network requests were made for this audit.
- Code lines 211–227 in `scripts/collect-news.mjs` confirm 30-day assigned/found/duplicate-rejected/wrapper-only; 7-day missing and 405/forbidden/rate-limited/not-found classes; 1-day general failed; six-hour offset rotation; max 12. No eligible page or concrete extractor miss exists, so no HTML fetch, fixture, extractor code change, blind retry, or speculative change was made.
- Baseline unchanged: 936 candidates (749 articles, 187 videos), 111 publisherArticleUrl, 84 verified Haewon articles, 62 article-image previews, 0 independent photos, 359 thumbnail assignments, 577 missing, 273 legacy shared assignments; RSS image signals/candidates 0, 86 meta-only comparisons, thumbnail review 493 eligible / 0 reviewed, precision null. Preserve all 273 legacy records and PR #54/#56 transactional save/move/restore.
- `data/query-failure-history.json` still has exactly the real #617 HTTP 429; no synthetic events. YouTube Atom disabled, videos.json 20, Data API disabled, workflow has no `YOUTUBE_API_KEY` injection. `collection-status.json` lacks `networkRequests`; `itemsFetched=0` is visible but do not claim measured networkRequests=0. All source restrictions unchanged.
- Android Chrome real-device QA remains unverified pending user check. Public Pages URL verification and Android rendering remain separate from successful deploy steps.


## 2026-11-27 22:19 KST — Checkpoint
- [x] Live main/open PR/Actions checked; all seven docs re-read.
- [x] #623 Production run log, job, tests, data commit, artifact digest and Pages steps rechecked.
- [x] Full discovery.json blob re-parsed; 27 missing + explicit publisher URL, 0 eligible; earliest eligibility 2026-12-01T06:57:55.671Z.
- [x] Retry policy, offset 83138, max 12 confirmed from code; no blind retry.
- [x] Public Pages URL retried; verifier could not access; direct public access remains unverified.
- [ ] After 2026-11-28 08:17 KST, verify schedule event + github_schedule trigger + expression 17 23 * * * and timestamp alignment.
- [ ] Recheck next Production tests, collection, data commit, artifact SHA-256, Pages deployment and public URL independently.
- [ ] Recompute retry eligibility from the next full data blob; do not attempt early retries.
- [ ] Add HTML fixture tests only if an eligible actual publisher page demonstrates a missed metadata image.
- [ ] Android Chrome QA awaits user's direct check.

## 2026-11-27 22:31 KST — Live verification checkpoint
- Live main at start of this cycle: `d0b256db3fa4208112900387a2021683f6abbf71`; latest re-fetch confirmed it remained current. No open PRs.
- Current time is 2026-11-27 22:31 KST. The 20:17 KST / 11:17 UTC Production slot remains unobserved / cause unknown. The next slot is 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, cron expression `17 23 * * *`; it is still in the future. Do not label it success/failure before it runs. Afterward require Actions event=schedule, run-log trigger=github_schedule, exact scheduleExpression, and compare created_at/run_started_at with startedAt. Do not infer #614/#622 expressions or change cron.
- Latest Production remains #623, run `45949528329`, event=push. Actions created_at/run_started_at `2026-11-27T06:04:22Z`; run-log trigger `github_push`, startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`. Job `140341900635` succeeded; 226/226 tests, 0 failures; run-log validation passed. Google News 99, Bing News 31, YouTube skipped, queryFailures empty. Pages configure/upload/deploy steps succeeded.
- Data commit remains `c5382d9816e114c565357f0f22eb47e1b7771b0b`. Pages artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Independent public Pages URL access remains unverified; successful deploy steps are not live-site proof.
- Current main's full Git blob for `data/discovery.json` was parsed: 936 records, 577 missing thumbnails, 111 explicit HTTPS publisherArticleUrl, 27 records with both missing thumbnail and explicit publisher URL. Nested `thumbnailMetaFetch` classes: missing 17 (10 status 200, 7 no status); failed 10 (403/forbidden 8, 405/method-not-allowed 1, 405/network-error 1). Exact 1/7/30-day retry policy yields 0 eligible at 22:31 KST; earliest next eligibility remains `2026-12-01T06:57:55.671Z`. No requests or blind retries were made. The six-hour offset/max-12 policy is unchanged; selected count is 0.
- Quality metrics still show 936 candidates (749 articles, 187 videos), 84 verified Haewon articles, 62 verified Haewon article-image previews, 359 thumbnail assignments, 577 missing, 273 legacy shared assignments; RSS image candidates 0, 86 meta-only comparisons, review 493 eligible / 0 reviewed / precision null. Independent photos remain 0.
- `data/query-failure-history.json` still contains only the real #617 HTTP 429; no synthetic events. YouTube Atom disabled, `videos.json` 20, Data API disabled, no workflow YOUTUBE_API_KEY injection. `collection-status.json` has no `networkRequests` field; do not claim measured networkRequests=0. Preserve all source restrictions, 273 legacy assignments, and PR #54/#56 transactional save/move/restore.
- Android Chrome real-device QA remains unverified until the user checks directly. No code or collection-data change was justified in this cycle.

## Status classification at this checkpoint
- IMPLEMENTED: current static archive and existing collection/review workflows.
- TESTED: Production #623 test suite and committed-data validation passed.
- DEPLOYED: Production #623 Pages artifact and deploy steps succeeded.
- UNVERIFIED: public Pages URL direct access and Android Chrome real-device rendering.
- NOT OBSERVED: the 20:17 KST schedule slot; cause unknown. The next slot has not occurred yet.

## 2026-11-28 06:47 KST — Current verified status
- Main: dd9c7e09cf0297c08befc4a693cd4b27d5b5b9c2 (live GitHub lookup).
- PRs: none open at pre-branch check; current documentation-only PR is created from this SHA and awaits CI.
- Production #624: successful schedule event; Actions event=schedule; run-log trigger=github_schedule; scheduleExpression=17 11 * * *; started 19:59:31Z. This is the prior 20:17 KST slot, observed late by 8h42m27s. Delay cause unknown. It is distinct from the upcoming 08:17 KST slot (17 23 * * *), which was future at 06:47 KST.
- Tests/data validation: 226/226 tests passed, 0 failed; run-log validation passed. Google News 193, Bing News 36, all six queries successful, no queryFailures; YouTube skipped.
- Data: 962 candidates (774 article, 188 video); 113 explicit publisher URLs; 602 missing thumbnails, 28 missing with publisher URL; 360 assigned thumbnails (273 legacy shared); 84 verified Haewon articles; 62 article-image previews; 0 RSS image candidates; review 493 eligible / 0 reviewed / precision null.
- Thumbnail gate: 2 explicit page attempts in #624, 1 OG assignment, 1 no-candidate result. Recomputed retry eligibility at 06:47 KST: 0; earliest next 2026-12-01T06:57:55.671Z. No speculative retry or code change.
- Artifact/Pages: artifact 15228811375, 770763 bytes, SHA-256 a4a9101740cc69d85adf4b23e519548f6d483ed8398372fe9673437bbea8d1dd; configure/upload/deploy succeeded. Public URL direct access unverified.
- Unverified: Android Chrome real-device QA; direct public Pages reachability.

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

## News freshness improvement — proposed on PR
- Latest Production #626 baseline: 44 incoming candidates; 42 unique; 8 new; 0/44 published within 7 days, 2/44 within 30 days, 9/44 within 31–90 days, 33/44 older than 90 days.
- Latest snapshot baseline: 1,004 discovery records; 366 thumbnails (36%); 638 missing; 122 explicit publisher URLs; 31 explicit-URL records without thumbnails. Last run's thumbnail enrichment attempted 0 because current metadata-fetch backoff left no eligible targets.
- Proposed code on a feature branch: apply empirical Google News RSS `when:30d` to the existing Google RSS query string; keep Bing RSS and stored historical candidates unchanged. The status file records the filter for later audit.
- Verification: PR CI #146 (run `46198922035`, job `141146433903`) passed 228/228 unit tests with 0 failures and Validate committed archive data succeeded on code head `dd7849b76cecaa81e27e4bf97110516217906876`. This does not yet verify live Google RSS yield or Production data impact. Do not retry ineligible thumbnail targets or alter the 273 legacy shared thumbnail assignments.


## 2026-11-29 checkpoint — thumbnail wrapper review
- Main includes the Google News `when:30d` change via PR #95. Production #626 predates it; effect remains unmeasured pending the next scheduled Production run.
- Thumbnail baseline: 638/1,004 missing; 593 wrapper records lack explicit publisher URLs; 12 wrapper-only image candidates must remain unassigned pending human review. Retry cooldowns remain in force.
- This branch adds review-only labeling and UI warning; it does not change collectors, network requests, retry policy, archive data, or Pages behavior.


## 2026-11-29 — Google RSS filter measurement checkpoint
- PR #95 merged; Production #627 and #628 both succeeded after the change. Google candidate volume inferred from total fetched minus Bing candidates: baseline #626 25; #627 2; #628 2. Bing counts were 19, 20, 18 respectively.
- Do not interpret aggregate per-query freshness as Google-only: current metric rows combine Google and Bing, and run-log Google itemsSeen previously used combined fetched. PR #98 adds source-separated query metrics and correct Google-only run-log counts; it is observability-only and must not change discovery behavior.
- PR #97 merged; wrapper-only candidate warning is now in main. Production #628 and Pages deployment succeeded, but Android QA not yet done.


## 2026-11-29 latest verified state
- Main: `68e8a44f4bf30e3a18feef7b189f69e1bc5c45e9` (includes Production #629 data commit).
- Merged: PR #95 (Google RSS `when:30d`), PR #97 (wrapper-only thumbnail candidates labeled review-only), PR #98 (Google/Bing source-separated quality metrics and accurate run-log source counts). PR #96 closed unmerged as stale duplicate. PR #94 remains open/unmerged.
- Production #629 / run `46200854177`: success; source-specific Google candidates 2, Bing candidates 20; total fetched 22, unique incoming 19, added 4. Google freshness: 2/2 within 30 days (1 within 7 days, 1 within 8–30 days). Sample is small.
- Thumbnail enrichment attempted 0 due existing eligibility/backoff state; no retries forced. Existing 273 legacy shared thumbnail assignments preserved.
- Newsis official RSS index confirms an entertainment RSS endpoint, but endpoint XML could not be retrieved for schema/image-field verification; do not add it as a collector until verified.
- Execution approval rule: “진행해” or next-development button authorizes necessary in-scope commits, PRs, CI, and merges; no redundant merge confirmation. Unrelated/destructive actions remain out of scope.


## 2026-11-29 — Newsis RSS collector and Production #631
- PR #100 added a read-only live feed probe; Production #630 verified the official Newsis entertainment RSS: HTTP 200, text/xml, RSS, 76 feed items, 76 explicit HTTPS Newsis article URLs, 95 per-item image candidates. Two sampled article pages exposed og:image; two image HEAD checks returned 200 image/jpeg.
- PR #101 added Newsis as an independent third source. Final-head PR CI #46205000043 passed 248/248 tests and committed-data validation; merged as `53547c15104d6158edbec2db10703bfe533ed9fa`.
- Production #631 / run `46205031738` completed successfully at the Actions level; its run-log status is partial because all six Google RSS queries returned HTTP 503. Bing succeeded with 19 candidates; Newsis succeeded with 79 feed items, 79 direct HTTPS article URLs, one relevant candidate, and one RSS image candidate.
- Newsis image HEAD returned 200 image/jpeg and assigned one article-specific preview. RSS-specific thumbnail enrichment: attempted 1, assigned 1. Existing article metadata retry enrichment attempted 0 under cooldown. Existing 273 shared legacy thumbnail assignments remain unchanged; total assigned previews 367, missing 640.
- #630 Google-only sample: 2 candidates, 1 within 7 days and 2/2 within 30 days. #631 Google sample is unavailable (0 candidates because of HTTP 503 failures), not evidence that the recency filter removed all results. Bing remains separate: #630/#631 each 19 candidates, 3 within 30 days, 5 within 31–90 days, 11 older than 90 days.
- #631 fetched 20 candidates across sources, 17 unique incoming, 4 added; total discovery candidates 1,007. Pages artifact `15287416815` uploaded and deployment succeeded. Main at the data commit: `ecf3ddd948037b1e63751e5edad0eceabb01de43`.
- Follow-up: the next successful Google RSS run is needed for another valid freshness sample after #631's HTTP 503. Do not force thumbnail retries or overwrite the 273 legacy assignments.


## 2026-11-29 follow-up — Production #632/#633 and final log verification
- PR #102 merged with project status/session/roadmap/source-policy/memory/decision updates. PR #103 then corrected the remaining console-log issue; final-head CI #46205582869 passed 250/250 tests and archive validation.
- Production #632 / run 46205420272: success; Google 2 candidates (1 within 7 days, 1 within 8–30 days), Bing 19 candidates (3 within 30 days, 5 within 31–90 days, 11 older than 90 days), Newsis 1 candidate. Fetched 22, unique incoming 20, added 3, total candidates 1,007.
- Production #633 / run 46205630392: success; Google 2 candidates (1 within 7 days, 1 within 8–30 days), Bing 19 with the same freshness split, Newsis 1 candidate. Newsis feed returned 80 RSS items and 80 direct HTTPS article URLs. Fetched 22, unique incoming 20, added 3, total candidates 1,007.
- After the #626 baseline (25 Google candidates), successful post-filter runs #630/#632/#633 each returned 2 Google candidates, both within 30 days. #631 had six Google HTTP 503 failures and is excluded from freshness-rate inference. Bing remains independently measured and was not filtered by the Google freshness operator.
- Production #633 verified the console JSON summary is 1,377 characters and contains aggregate counters only—no archive `items` or per-item `results`. Pages artifact 15286579858 uploaded and deployed successfully. Latest data main SHA: `b60b8dda4378e4b1f275c0589c72cfa22f2d321f`.
- Newsis RSS-specific thumbnail attempt was 1/1 assigned in #631; #632/#633 correctly made zero additional attempts because the existing Newsis item already had its verified preview. Legacy shared assignments remain 273; assigned previews 367; missing 640. Android/manual visual QA remains unverified.


## 2026-11-29 — Mobile touch-target improvement in review
- Code branch `ui/mobile-touch-target-qa-20261129` adds a 44px minimum target baseline for the principal mobile navigation, search/filter, pagination, category/relevance and review controls; narrow archive navigation remains horizontally scrollable.
- Regression test `tests/mobile-touch-targets.test.mjs` checks required selector coverage and horizontal scrolling behavior.
- Production #633 remains successful: 1,007 total candidates; source counts Google 2 / Bing 19 / Newsis 1; 22 fetched, 20 unique incoming, 3 added. #632 confirms the same source counts. Google 2/2 within 30 days; Bing 3 within 30, 5 within 31–90, 11 older than 90; Newsis 1 within 7 days.
- Image state: 367 assigned previews, 640 missing, 95 unique thumbnail URLs; 273 legacy records still share one URL. No legacy thumbnail was changed.
- Verification boundary: source-level mobile audit and test implementation are complete; PR CI pending. No actual Android Chrome device session or verified public Pages browser rendering was available. Keep both as unverified.


## 2026-11-29 — Mobile deployment and Bing HTML redirect diagnostics
- PR #105 mobile UI change is merged and shipped: 44px minimum touch targets and narrow-screen horizontal archive nav. CI #159 passed 252/252; Production #634 Pages artifact/deployment succeeded. Static source/CI verified; Android Chrome device QA not performed.
- Source samples #633 and #634 are comparable and successful. #633: Google 2 unique (1 within 7d, 2 within 30d); Bing 19 unique (3 within 30d, 5 within 31–90d, 11 older); Newsis 1 within 7d; fetched 22, unique incoming 20, added 3. #634: Google 2 unique (1 within 7d, 2 within 30d); Bing 20 unique (3 within 30d, 5 within 31–90d, 12 older); Newsis 1 within 7d; fetched 23, unique incoming 20, added 3. #632 excluded for Google because run-log says 2 while persisted source metrics say 0.
- PR #106 added safe feed-response diagnostics and merged at `0c0376aaa0b563b4d0e7544a4c6d9986fdfb53db`; CI #162 passed Unit tests and committed archive validation.
- Production #635 run `46207372787`: overall Actions success, run-log partial, data validation success, Pages deployment success. Google 2 (1 <=7d, 2 <=30d); Bing 12 (1 <=30d, 4 31–90d, 7 >90d), 5/6 queries successful; Newsis 1 <=7d. Fetched 15, unique incoming 14, added 2. Failure `NMIXX Haewon festival` was HTTP 200 text/html with final response host `www.bing.com` and `redirected:true`; exact response page/cause not known.
- Latest data main at cycle end: `b43ef918bd4bf37fe3b86a7d7486bfdd4d69eb84`. Artifact `15287937461`, 849338 bytes; deployment succeeded.
- Thumbnail audit unchanged: 1,007 records, 367 assigned, 640 missing, 95 unique URLs, 273 legacy shared. Do not modify legacy records or force retries. Public Pages direct browser rendering and Android real-device QA remain unverified.


## 2026-11-29 09:48 KST — Source integrity and mobile focus improvements shipped
- Latest data commit/main at the checkpoint: `84a4bf8af211b8dcfc433c86e2d67f4e309f26e7`; Production #637 run `46208081911` succeeded, including 258/258 tests, current-run source metric consistency validation, committed-data validation and Pages deployment. Artifact `15288687123` (`853147` bytes).
- PR #108 merged as `e3a42894ca30c2234a712d9a8425ac233a4c403a`; CI #164 passed 257/257. It adds a pure cross-check between per-source news status, per-query candidate sums and the current run log. Production #636 exercised it successfully.
- PR #109 merged as `0314587e6251830f8eef7ef1e21aba3d437320d3`; CI #165 passed 258/258. It adds a consistent 3px accent `:focus-visible` outline to links, buttons, inputs, selects, textareas and summaries while retaining the 44px touch-target baseline and horizontal mobile navigation.
- Two new valid Production samples: #636 (run `46207968730`) Google 2/2 unique, freshness buckets 1 within 7d + 1 in days 8–30; Bing 19/19 unique, 0 / 3 / 5 / 12 in buckets <=7d / 8–30d / 31–90d / >90d, 6/6 queries successful; Newsis 1 candidate, within 7d; fetched 22, unique incoming 19, newly saved 3, failures 0. #637: Google 2/2 unique, same freshness buckets 1 / 1 / 0 / 0; Bing 20/20 unique, buckets 0 / 3 / 5 / 12, 6/6 queries successful; Newsis 1 within 7d; fetched 23, unique incoming 20, newly saved 3, failures 0.
- Bing's prior HTML failure was intermittent, not reproduced in #636 or #637. #635 had one Bing query with HTTP 200 `text/html`, final host `www.bing.com`, `redirected:true`; #634 had another HTML failure but no final-host/redirect diagnostic. No cause is proven; do not change fetch behavior or add retries from these observations.
- #632 remains invalid for Google freshness: run-log says 2 while persisted source status and its six per-query rows say 0. New validation guard is designed to stop such cross-file inconsistencies in future runs.
- Thumbnail audit: 1,007 candidates; 367 assigned previews; 640 missing; 95 unique thumbnail URLs; 273 legacy shared assignments. Current discovery blob audit found 31 missing items with explicit HTTPS publisher article URLs (12 failed, 19 missing); 0 are retry-eligible at 2026-11-29 09:48 KST under the existing backoff. Earliest next eligibility: `2026-12-01T06:57:55.671Z`. The other 609 missing items have no explicit publisher article URL or are Google-wrapper-only and must not be fetched. No thumbnail retries or assignments were made.
- Exact preservation check comparing #635 data commit `b43ef918bd4bf37fe3b86a7d7486bfdd4d69eb84` with #637 data commit found the same 273 legacy record IDs and same shared image URL. No legacy assignment changed.
- Android Chrome physical-device QA remains unverified; no real Android Chrome session was available. PR CI/static CSS checks and Pages deployment succeeded, but public Pages URL direct retrieval was inaccessible in the browser verification tool. Do not claim visual/device QA.

- PR #108 and #109 are merged. #108 CI #164: 257/257; #109 CI #165: 258/258. Production #636 and #637 succeeded, including archive validation and Pages deployment. Latest data main: `84a4bf8af211b8dcfc433c86e2d67f4e309f26e7`.


## 2026-11-29 — Production #638/#639 and accessibility/performance release
- Cycle started from live main `6f718a29aa977edee23e2f7f5a9f2a90293ae74c`; open PRs #92/#93/#94 remained open and were not merged. All seven canonical operating documents were read before changes.
- PR #111 added a keyboard skip link before the repeated header/navigation and a focusable `#main-content` main landmark. CI #167 passed 259/259; merged as `12013fcc23b274f886b78c58558078afda96a40f`.
- Production #638 / run `46209059968` succeeded. Google 2 candidates / 2 unique (freshness buckets <=7d / 8–30d / 31–90d / >90d: 1/1/0/0); Bing 20 / 20 (0/3/5/12), 6/6 successful queries; Newsis 1 / 1 (1/0/0/0). Query failures 0; fetched 23, unique incoming 21, newly saved 3. Metric-consistency guard passed. Data commit `59f8d4c45919d3558eb0f285ac87e1b5001c6258`; Pages artifact `15288124247`, 862670 bytes; deployment succeeded.
- PR #112 applied `decoding='async'` to every existing `loading='lazy'` archive image in `js/app.js`, `js/article-quality-review-ui.mjs` and `js/discovery-view.mjs`, with a regression test covering all image creation sites. Initial CI #168 failed due an over-escaped test regex; the test was corrected and CI #169 passed 260/260. PR merged as `9a7b166f870df6f192fdf641d976e21994fe4973`.
- Production #639 / run `46209227698` succeeded. Google 2 / 2 unique (1/1/0/0); Bing 20 / 20 (0/3/5/12), 6/6 successful queries; Newsis 1 / 1 (1/0/0/0). Query failures 0; fetched 23, unique incoming 21, newly saved 3. Run-log/persisted source totals and per-query sums passed the consistency guard. Data commit/latest main `0149474357f7a009195bdb77ba38311b54f29279`; Pages artifact `15288871832`, 863211 bytes; deployment succeeded.
- Bing HTML/redirect failures were not observed in either #638 or #639; both had zero query failures and all six Bing queries succeeded. This is two clean observations, not proof that intermittent HTML responses are permanently resolved.
- #632 remains excluded: its Google run-log count and persisted source/query counts disagree (2 vs 0). Keep the consistency guard active and do not reconcile mismatched samples silently.
- Thumbnail audit at #639: 1,007 candidates, 367 assigned previews, 640 missing, 95 unique thumbnail URLs; 31 missing items have explicit HTTPS publisher article URLs (12 failed, 19 missing). Re-evaluated with the actual `shouldRetryThumbnailFetch` cooldown rules at 2026-11-29 01:02 UTC: 0 eligible. Earliest next eligibility remains `2026-12-01T06:57:55.671Z`. Do not retry before then. The other 609 missing items lack an explicit article URL or are Google-wrapper-only and must not be fetched.
- Exact discovery blob SHA remained `e25adae7a6f767b7e0991c4f309f6d4d07b73c89` from the #637 data baseline through #639. The 273 legacy shared-image record IDs and URL are identical; no reassignment, deletion or replacement occurred.
- PR #109's global focus-visible and 44px touch-target rules remain deployed. PR #111 adds a keyboard skip link. PR #112 adds async decoding hints. Android Chrome physical-device interaction and visual QA remain UNVERIFIED; no remote device/browser session was available. CI/static source checks and Pages deployment are not substitutes for device QA.

- PR #111 and #112 merged. PR #111 CI #167: 259/259. PR #112 final CI #169: 260/260 (initial #168 failed due test-only regex and was corrected). Production #638/#639 both succeeded, including metric consistency validation, data validation and Pages deployment. Latest main/data commit `0149474357f7a009195bdb77ba38311b54f29279`.


## 2026-11-29 — Live checkpoint after PR #114
### Verified
- Live main SHA: a06b5878fe047c5aab17c186ca1862832e13adae.
- Open PRs at the start of the cycle: #92, #93, #94. PR #114 is now merged.
- PR #114 CI #171 / run 46210611672: 261/261 unit tests passed; Validate committed archive data passed. Merge SHA equals latest main above.
- Latest Production: #639 / run 46209227698, success. Latest data commit: 0149474357f7a009195bdb77ba38311b54f29279.
- Latest Pages artifact: 15288871832, 863,211 bytes, SHA-256 ba18ad18a4b8eea5a6cb05e848d1be4b2146cf16bc20d176ca50a4184a97e1e5; Pages deployment step succeeded.
- #638/#639 valid baseline; per-run source metrics and query sums agree. #632 excluded due Google 2 vs 0.
- Current discovery blob unchanged at e25adae7a6f767b7e0991c4f309f6d4d07b73c89; 273 legacy shared-image assignments unchanged.
- PR #109/#111/#112 merged. PR #114 hardens the test for same-element lazy/async image assignments.
### Pending / unverified
- Two additional valid Production samples: PENDING; no #640+ run visible.
- 31 explicit-URL missing thumbnails: wait until 2026-12-01T06:57:55.671Z UTC and recalculate with actual retry policy.
- Android Chrome physical-device visual/touch QA: UNVERIFIED.
- Public Pages direct visual access from a real Android session: UNVERIFIED.
- Open PRs #92/#93/#94 remain open and unmerged.
### Scope
- PR #114 changes only tests/image-loading.test.mjs; no runtime, archive data, retry, Production or Pages output change.


## 2026-11-29 — Status after Production #640
- Current main: `59a5489ab8d8e4c44411e79101fbd37df1c032cc` (scheduled Production #640 data commit; parent `6487966cc4d6fdddd854a33cab61f09b2e7545ce`).
- PR #115 merged after PR CI #172 passed Unit tests and Validate committed archive data. #92/#93/#94 remain open/unmerged. #114 merged.
- Latest Production: #640 / run `46221737424`, schedule event, run-log trigger and cron expression matched, validation success. Google 8, Bing 37, Newsis 1; no query failures; Google 6 successful queries, Bing 6/6, Newsis 1/1. Freshness <=7d / 8–30d / 31–90d / >90d: Google 0/8/0/0; Bing 1/5/10/21; Newsis 1/0/0/0. Fetched 46, dedup 46→38, uniqueIncoming 39, added 4.
- Archive: 1,009 candidates; 367 thumbnails assigned; 642 missing; 95 unique thumbnail URLs. Missing with explicit HTTPS publisherArticleUrl: 32 (31 previous + one new OSEN HTTP 200/no-image result).
- Exact 273 legacy thumbnail IDs and shared URL were compared across #639/#640 with zero mismatches. Preserve unchanged.
- Pages artifact #15293922408, 876684 bytes, SHA-256 `8af81dacda6c35dfe5c11bc1664a278c0ca915faa11af91be09e00ac9797d348`; deployment job succeeded. Direct public-page rendering not verified.
- Android Chrome real-device QA remains UNVERIFIED. A second post-#639 Production sample remains pending. No search/runtime code change is justified by one additional sample.


## 2026-11-29 — Video/fancam thumbnail provenance audit
Implemented in the current branch (pending PR CI):
- Added `videoThumbnailAudit` to quality metrics. It validates stored YouTube thumbnails against video IDs and separately counts unresolved video discovery candidates, explicit YouTube URLs, missing image URLs, repeated unverified shared images, provenance-bearing images and other unverified images.
- Added a quality-panel row explaining the video/fancam thumbnail pipeline and made the unresolved-candidate note explicit about the no-wrapper-decoding rule.
- Added a unit test covering direct video URLs, matching YouTube thumbnail URLs, missing thumbnails, repeated shared images and unrelated unverified article images.
- Not implemented: automated fan-video URL acquisition, YouTube API search, wrapper resolution, image downloads/rehosting. The 188 discovery candidates still do not have direct YouTube URLs. Android Chrome QA and live public Pages visual QA remain unverified.

- Live main at cycle start: `71f3a649fdb882eeca3f03dae40af803ca073869`; latest verified Production remains #640 (Actions run `46221737424`), successful tests/collection/archive validation/Pages deployment. Artifact `15293922408` (876,684 bytes). No newer Production run was present in the inspected Actions list.
- Re-read all seven canonical operating documents before changes. Open PRs #92, #93 and #94 remain open and are not part of this change; do not auto-merge them.
- Fresh audit of main data: `data/videos.json` has 20/20 stored videos with HTTPS YouTube thumbnail URLs matching their video IDs. This is the official/archive video pipeline, not the separate unresolved fancam-discovery list.
- `data/discovery.json` has 188 video-like discovery candidates: 187 Google News results and 1 Maeil Business article. None has an explicit HTTPS YouTube watch/shorts/embed URL or youtu.be URL in `url` / `publisherArticleUrl`. Therefore no video ID is available to derive or validate a video-specific thumbnail.
- Of those 188 candidates, 96 have no thumbnail URL; 91 reuse the same legacy Google-hosted image URL (the existing 273-record shared image group); 1 has an MK article OG image, not a confirmed YouTube video thumbnail. None of these is accepted as a verified fancam thumbnail. The 273 legacy shared assignments remain unchanged.
- Root cause is not merely missing frontend rendering: the unresolved-candidate UI intentionally excludes explicit YouTube URLs from this list and currently displays title/provenance only. The collector only promotes explicit HTTPS YouTube URLs. YouTube Data API search remains disabled; no API key was supplied. Google News opaque wrapper decoding, redirect-token extraction and access-control bypass remain prohibited.
- Added a distinct `videoThumbnailAudit` metric to separate stored-video YouTube-thumbnail matching from unresolved discovery-video candidates, missing image URLs, repeated unverified shared images and other unverified candidate images. The discovery quality panel now displays these separate counts and explains that wrappers are not decoded. Added a regression test fixture. This is diagnostics/UI transparency, not a new image fetcher and not a claim that new fancam images have been collected.
- Thumbnail retry gate remains `2026-12-01T06:57:55.671Z UTC`; do not retry earlier. Preserve per-record cooldowns, six-hour offset rotation, max 12 and the 273 legacy shared image assignments.
- Real Android Chrome QA and direct public Pages visual inspection remain unverified. CI, static source inspection and Pages deployment are reported separately.


## 2026-11-29 — Current implementation status after PR #117 and Production #641
- IMPLEMENTED / TESTED / MERGED: separate `videoThumbnailAudit`, ID-matching checks for stored YouTube thumbnails, quality-panel diagnostics and regression test. PR #117 merged; CI #175 262/262 and archive data validation passed.
- DEPLOYED: Production #641 completed; Pages artifact `15296512713`, SHA-256 `bd0115614918cfff236dcabbc1dac31d0cd97ba8621b2dd0306b16a33f08d54b`; deploy step succeeded.
- NOT IMPLEMENTED: automatic acquisition of fan-video direct URLs, YouTube API search, wrapper resolution or image downloads. Discovery remains 188 candidates with 0 explicit YouTube URLs. No real fancam thumbnail was added by this change.
- UNVERIFIED: direct public Pages visual inspection and Android Chrome physical-device QA.
- PR #117 (`feat: audit video and fancam thumbnail provenance separately`) merged as `cc2543f654fa3296ece42d361ed12fdd94dbb1f4`. Final PR CI #175 / run `46227835576` passed 262/262 unit tests and committed archive data validation. The new UI diagnostic also explicitly distinguishes article OG images from video thumbnails.
- Production #641 / run `46227866077` completed successfully at Actions level; run-log status is `partial`, validation passed with no validation errors, and the GitHub Pages deploy step succeeded. Production data commit/latest main: `88f6e910dd4f7bf01e348b6a30c21c19fcbc2afe`.
- Pages artifact `15296512713`, 889701 bytes, SHA-256 `bd0115614918cfff236dcabbc1dac31d0cd97ba8621b2dd0306b16a33f08d54b`. Workflow reports Pages deployment success. Direct public URL visual rendering and physical Android Chrome QA remain unverified.
- #641 source metrics: Google News 6/6 successful queries, 10 candidates, freshness buckets <=7d / 8–30d / 31–90d / >90d = 0/10/0/0; Bing 4/6 successful queries, 29 candidates, buckets 1/3/10/15, with two HTML responses (HTTP 200, content-type text/html, final host `www.bing.com`, redirected=true, retryAttempted=false); Newsis 1/1 successful, 1 candidate, buckets 1/0/0/0. Run-log and persisted source/per-query metrics agree; validation passed. Overall fetched 40, uniqueIncoming 36, added 2, dedup comparison 40→35.
- #640 remains the first additional sample after #639: Google 8 (0/8/0/0), Bing 37 (1/5/10/21), Newsis 1 (1/0/0/0), failures 0, fetched 46, uniqueIncoming 39, added 4, dedup 46→38. #641 is the second additional valid-but-partial sample. Do not change search strategy based on one clean and one partial sample; continue monitoring Bing same-host HTML failures. #632 remains excluded for Google 2-vs-0 mismatch.
- Latest video thumbnail audit: `videos.json` 20/20 stored videos have HTTPS YouTube thumbnails matching their video IDs. Discovery contains 188 video-like candidates (187 Google News, 1 Maeil Business), 0 explicit HTTPS YouTube URLs, 96 without any thumbnail URL, 91 with the same unverified Google-hosted image, and 1 with a Maeil article OG image (not a video thumbnail). Quality metrics now expose these as `videoThumbnailAudit`; the 188 candidates remain unresolved until explicit public YouTube URLs are present.
- Global article thumbnail audit remains 367/1009 assigned, 642 missing, 95 unique thumbnail URLs; the 273-record legacy shared image group is byte-for-byte unchanged (same 273 IDs and same URL before/after #641).
- 32 missing records still have explicit HTTPS publisher article URLs (12 failed, 20 missing). Do not retry before `2026-12-01T06:57:55.671Z UTC`; afterward use actual `shouldRetryThumbnailFetch`, per-record cooldowns, six-hour offset rotation and max 12. The other 610 missing records remain ineligible absent explicit article URLs or permitted source evidence.
- Open PRs #92, #93 and #94 remain open and were not merged. Android Chrome physical-device QA remains unverified.


## 2026-11-29 — Run-log observability status
- CONFIRMED DEFECT: #641 run-log `counts` were YouTube Atom-only despite generic labels; source rows and news-collection-status had correct Google/Bing/Newsis outcomes and news totals.
- IN PROGRESS: PR branch `fix/run-log-news-summary-20261129` adds explicit `countsScope`, independent `news` summary and schema 1.1.0 with backwards compatibility for historical 1.0.0 logs; regression test covers #641-like disabled-YouTube case.
- NOT YET VERIFIED: PR CI, merge, follow-on Production and Pages deployment. Do not mark as shipped until all GitHub evidence is confirmed.
- Current source and thumbnail audit remains as above.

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


## 2026-11-29 — Status after Production #642
- DONE: PR #119 merged; CI #177 263/263; historical/new run-log schema validation passed; Production #642 completed and Pages artifact deployed.
- DONE: run-log v1.1.0 records YouTube count scope and independent news summary.
- OBSERVED: #642 Bing 6/6 succeeded; #641's two Bing HTML failures did not recur. Keep #640/#641/#642 event types separate and continue observation.
- NOT DONE: no direct YouTube URLs or new fancam thumbnails; no article thumbnail retries before gate.
- UNVERIFIED: direct public Pages visual rendering and Android Chrome device QA.

- PR #119 merged as `62eb09deeaa54c558831f72b6e583196fe0f725f`; PR CI #177 / run `46239296919` passed 263/263 tests and committed-data validation. All 213 run-log records validated (historical 1.0.0 plus new 1.1.0).
- Production #642 / run `46239335964` completed success; event `push`, not schedule. Run-log schema 1.1.0 correctly records `countsScope=nmixx-youtube` and a separate `news` summary: fetched 46, uniqueIncoming 40, added 4, deduplication comparison 46→39. Source rows: Google 10, Bing 35, Newsis 1. Bing 6/6 queries succeeded; zero query failures. #641's two Bing HTTP 200 text/html responses from www.bing.com with redirected=true did not recur. One clean observation does not prove permanent resolution; no search strategy change.
- #640 remains scheduled clean baseline: Google 8 (0/8/0/0), Bing 37 (1/5/10/21), Newsis 1 (1/0/0/0), zero failures, fetched 46 / uniqueIncoming 39 / added 4 / dedup 46→38. #641 remains push partial: Google 10 (0/10/0/0), Bing 29 (1/3/10/15), Newsis 1 (1/0/0/0), two Bing HTML failures, fetched 40 / uniqueIncoming 36 / added 2 / dedup 40→35. #642 push clean: Google 10 (0/9/1/0), Bing 35 (1/6/11/17), Newsis 1 (1/0/0/0), no failures, fetched 46 / uniqueIncoming 40 / added 4 / dedup 46→39. Do not conflate schedule and push events.
- Latest data commit/main `38757ad5bcd5707eabc9007ab408159fd850b5dc`. Discovery 1,010; thumbnails 367 assigned / 643 missing / 95 unique URLs; exact 273 legacy shared image IDs and URL unchanged. Video audit: 188 discovery candidates, 0 direct HTTPS YouTube URLs after nested-field scan, 96 missing thumbnail URLs, 91 repeated unverified shared Google image, 1 article OG image; stored videos 20/20 ID-matching thumbnails.
- 32 missing explicit-article-URL candidates (12 failed, 20 missing) remain held until earliest eligibility `2026-12-01T06:57:55.671Z UTC`; no retries yet. OSEN item own cooldown until `2026-12-06T03:44:56.188Z UTC`. Keep per-record cooldown, six-hour rotation, max 12. Other 610 missing items ineligible absent explicit URLs.
- Pages artifact `15301071616`, 904433 bytes, SHA-256 `692a9a6aac5624f9206dcd672974b446786cc89f34e8ddb1ed0c47cf6d04f3d0`; deployment step succeeded. Public visual rendering and Android Chrome physical QA remain unverified.
- PR #92/#93/#94 remain open and unmerged; stale-base docs/protocol proposals remain separate and untouched.

## 2026-11-29 — Recursive public-metadata video URL audit cycle
- Cycle started from main `19b44ae5be5d2752412c03d224262d50d52d5d1b`; the live default branch was independently resolved with GitHub as the same SHA. Seven operating documents were read from main before this cycle's changes.
- Production #640 remains the scheduled-clean baseline; #641 remains push-partial with two Bing HTTP 200 text/html responses from www.bing.com and redirected=true; #642 remains push-clean with Bing 6/6 and zero query failures. Keep all three distinct. #642 is one clean observation only; do not change search strategy or infer permanent resolution.
- #642 persisted run-log `46239335964` is schema 1.1.0, trigger `github_push`, countsScope `nmixx-youtube`; separate news summary agrees with news-collection-status: fetched 46, uniqueIncoming 40, added 4, dedup comparison 46→39. Source rows are Google 10, Bing 35, Newsis 1; Google 6/6, Bing 6/6, Newsis 1/1, zero query failures. It is not a scheduled sample.
- Next 20:17 KST scheduled slot is still pending at this checkpoint; do not dispatch a manual Production. After the slot, accept it as scheduled only when Actions event is `schedule`, persisted run-log trigger is `github_schedule`, and scheduleExpression is exactly `17 11 * * *`. The available commit-run connector does not provide a repository-wide schedule listing, so absence cannot be inferred from an empty PR-run query.
- Existing video audit: 188 discovery candidates, 0 direct HTTPS YouTube URLs in the recorded audit, 96 without thumbnail URLs, 91 repeated unverified Google-hosted images, 1 article OG image; archived videos 20/20 have ID-matching YouTube thumbnails. The code previously checked only top-level `url` and `publisherArticleUrl`, while the project requirement is to continue checking permitted nested public metadata. PR #121 adds a bounded-depth recursive scan of complete string URL values, accepts only the existing strict HTTPS YouTube-video validator, and reports additional-metadata matches separately. It does not extract URLs from prose, decode Google News wrappers, guess IDs, scrape, or bypass access controls. Regression tests cover nested valid URLs, opaque wrappers, and insecure HTTP URLs. PR #121 CI is pending exact-head verification at this checkpoint.
- Keep the 32 explicit publisher-article URL thumbnail candidates on hold until `2026-12-01T06:57:55.671Z UTC`; thereafter use actual `shouldRetryThumbnailFetch`, per-record cooldowns, six-hour offset rotation and max 12. OSEN remains ineligible before `2026-12-06T03:44:56.188Z UTC`. Preserve all 273 legacy shared thumbnail IDs and URLs exactly.
- PR #92/#93/#94 were reviewed separately as documentation-only historical proposals. Their exact heads have successful historical PR CI (#122/#142/#145 respectively), but all remain open/unmerged and their bases are stale relative to current main. Do not merge, rebase, or combine them automatically.
- Production #642 Pages artifact `15301071616`, 904433 bytes, SHA-256 `692a9a6aac5624f9206dcd672974b446786cc89f34e8ddb1ed0c47cf6d04f3d0`; deploy job and Pages deploy step succeeded. Direct public Pages visual inspection and Android Chrome physical-device QA remain unverified.

Status classification: code change committed on PR branch; regression tests added; exact-head CI not yet confirmed; no merge, new Production, or new Pages artifact yet. Device QA and direct visual QA are unverified.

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

Stage summary: code + tests merged; exact-head CI passed; new Production regeneration not yet verified; Pages artifact still #642; device and direct visual QA unverified.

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

Stage summary: PR #121 code merged and deployed by Production #643; run-log, source counts, nested video audit and Pages deploy all verified. Android Chrome and direct public visual QA remain unverified. Scheduled 20:17 KST observation remains pending.


## 2026-11-29 — Operational foundation branch (not yet merged)
- BASE: `446b05fcb8381255fb45b2a5c42ca114af7709e4`; branch: `feat/haewon-archive-operational-foundation`.
- IMPLEMENTED ON BRANCH: hourly cron `17 * * * *`; Actions run-created timestamp capture and optional `queueDelayMs`; Gemini master prompt; optional structured Gemini review client; candidate/label/path validation; sanitized report output; regression tests; archive CSS refinements.
- SECURITY: Gemini key is isolated to its own workflow step. No key is configured or requested by this change. Missing key is a safe skip; API errors do not block deterministic collection/deployment. Only public metadata and aggregate metrics are sent.
- GEMINI SCOPE: current client reviews existing RSS-discovered candidates and suggests queries. It does not independently crawl the web, enable YouTube collection, use Google Search grounding, alter canonical records or apply policy proposals.
- NOT VERIFIED: PR CI, live Gemini API response, scheduled hourly run, Actions queue metrics, public visual rendering, Android Chrome QA, Production data commit and Pages deployment.
- PRESERVE: 273 legacy shared thumbnail IDs/URLs, existing video/photo/discovery data, all open PRs #92/#93/#94.


## 2026-11-29 — PR #124 merged
- DONE: PR #124 merged as `4c749bf7dd75edf45b1c785daae0b9ed5565d1e8`; exact-head PR CI #192 passed Unit tests and Validate committed archive data.
- DONE: hourly cron `17 * * * *` on main; queue timing fields added to run-log schema; Gemini prompt/client and secret-isolated optional step merged; CSS polish and regression tests merged.
- NOT VERIFIED: new push Production run, Pages artifact/deployment, first true hourly scheduled run, queue-delay observation, live Gemini API response, public visual rendering and Android Chrome QA.
- GEMINI LIMIT: current client analyzes existing approved RSS discovery candidates and aggregate metrics. It does not independently crawl the web or use Google Search grounding. `GEMINI_API_KEY` has not been configured or used in this cycle.
- PRESERVE: 273 legacy shared thumbnail IDs/URLs; PR #92/#93/#94 remain open and untouched.


## 2026-11-29 — Production #644 post-merge verification
- DONE: Production #644 / run `46241432758` (`push`) succeeded. Test/collect/validate/commit, Pages configure, artifact upload and deploy steps succeeded.
- DONE: data commit `da99eb3d210b114e142b270c5cbadf906c3357ca`; run-log 1.1.0 reports 48 fetched, 42 unique incoming, 4 added, dedup 48→41, Google 11/Bing 36/Newsis 1, zero query failures.
- DONE: queue wait 5,000 ms; workflow duration 17,111 ms. Pages artifact `15301944218`, 946,627 bytes, SHA-256 `cc2d4ecf018c021e62ce7135759572bea7ed8535eb13631175f20c3a4d36943a`.
- GEMINI: step result `skipped-no-api-key`; no API request or report file. Live Gemini execution is not complete.
- PENDING: first genuine hourly schedule event and run-log confirmation (`schedule`, `17 * * * *`, `github_schedule`); direct public visual inspection and Android Chrome QA.

- PR CI #192 exact head: Unit tests 274/274 passed; committed archive-data validation passed.


## 2026-11-29 — Gemini-free independent operations implementation (branch only)
- BASE: main `6b4f61e3ced4eb7ab11a32552bcfdfaea69bf161`; branch `feat/gemini-free-hourly-operations`.
- IMPLEMENTED ON BRANCH: removed Gemini API and secret from Production workflow; preserved hourly cron `17 * * * *`; retained serialized non-cancelling concurrency; added schema-backed failure run logs, isolated-worktree persistence with bounded retries, failure artifact, and post-Pages duration/deployment finalization.
- RUN LOG: queue wait remains `created_at` to first workflow step; `durationMs` now finalized after Pages; deployment outcome is explicit. Failure logs include only sanitized error codes.
- PRESERVED: no `data/` archive records edited; 273 legacy shared thumbnail IDs/URLs and all unreviewed candidates untouched; PR #92/#93/#94 untouched.
- UI/DATA: existing UI loads separate JSON data files. This branch has not yet completed public visual inspection or Android Chrome QA.
- NOT VERIFIED YET: local/CI test execution, exact-head PR CI, Production run, Pages artifact, first genuine scheduled run, multiple hourly samples and direct mobile visual QA.


## 2026-11-29 — Gemini-free Production implementation merged
- DONE: PR #125 merged as `3d5fe80c51cf12c112097162784693b3257b0c9c`; exact-head CI #201 passed 284/284 tests and committed archive-data validation.
- DONE: PR #126 merged as `707129603b0303aab9710f09b52fcfa29f6d0223`; exact-head CI #202 passed 285/285 tests and committed archive-data validation.
- CURRENT MAIN: `2d776c657fe2c59bd44633e6c259c93829c0a687`.
- DONE: Production workflow has no Gemini API dependency, preserves hourly cron `17 * * * *`, serializes runs, writes failure logs with bounded retry, and finalizes end-to-end duration/deployment outcome after Pages.
- DONE: Production #645 push run deployed Pages; source status partial due one Google 429; queue 4s, duration 37.751s, artifact `15303225731` (SHA-256 `d25a8ca3f6e5ae199da692e4bd6a7f845f3a7b202885a1417ac80cb997bcd85a`).
- DONE: Production #646 push run deployed Pages; Google/Bing/Newsis all succeeded; 48 fetched, 42 unique, 3 added; queue 5s, duration 36.927s, artifact `15303230970` (SHA-256 `a12d18bf07f7bbeb2612fe64ca902f66741d28979d2de946d14efcb6679d6d26`).
- DONE: UI/data separation improved with `js/archive-data.mjs`; optional metadata fetch failures do not block the required video archive.
- PRESERVED: `videos.json` and `photos.json` unchanged; no existing thumbnail assignments changed in reviewed Production diffs; 273 legacy shared image mappings and unreviewed candidates retained. PR #92/#93/#94 remain open.
- NOT VERIFIED: first post-rollout hourly `event=schedule` run and multiple hourly samples; direct public visual inspection and Android Chrome QA; real hard-failure end-to-end exercise. Unit tests cover failure-log creation and outcome normalization.

 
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


## 2026-12-01 — visible collection results and Production #652

- Implemented and merged PR #140, merge commit `0a063867799b436b8179e147db01514e1c63c67c`. The discovery page now reads `data/news-collection-status.json` and visibly distinguishes Google News RSS candidates, Bing News RSS candidates, and Newsis raw feed volume vs relevant candidates/image candidates. Rendering uses textContent; helper tests cover normal, fallback, missing and invalid inputs.
- Exact PR head `60b310a9f0678b9a2116f88b938244b82cdf745c`; PR verification run #216 / `46599130364` succeeded. No collector, source policy, cron, archive records or thumbnail assignments changed in PR #140.
- Post-merge Production #652 / run `46599194102` was triggered by `push`, not `schedule`. Its job completed successfully: queueDelayMs 8,000; durationMs 48,006; unit tests, collection, validation, Pages artifact upload, Pages deployment and run-log finalization succeeded. Data commit: `0a063867799b436b8179e147db01514e1c63c67c`; final run-log commit/current main: `e6d41264dd430ea628a1f451fbff2f3a334b5d3b`.
- #652 news result: Google 6 candidates; Bing 28 candidates with 0 failed queries; Newsis RSS parsed 100 feed items but yielded 0 relevant candidates and 0 image candidates. Aggregate news: fetched 34, uniqueIncoming 31, added 2, deduplication comparison 34→31 (3 collapsed). NMIXX YouTube feed remained skipped under policy, not a source failure. Validation passed.
- #652 Pages artifact: `15462828389`, 1,034,912 bytes, digest `sha256:38e9ac9f87a98eab0a0d4a307de95eb08829a805b67030eb144295018bd15e99`, not expired at inspection. Deployment step succeeded; direct public Pages/browser visual inspection remains unverified because the page could not be opened in the available browser inspection path.
- Latest quality metrics after #652: 1,042 discovery candidates (852 articles, 190 video candidates); 134 publisher-verified articles, 93 verified Haewon articles, 67 verified Haewon articles with provenance thumbnails. Video audit: 98 missing thumbnails, 91 repeated unverified thumbnails, 1 provenance-only image; 20/20 archived videos have matching YouTube thumbnails. Thumbnail audit: 373/1,042 have a thumbnail URL, 669 missing, 101 unique URLs; dominant repeated URL still covers 273 records. Do not treat URL uniqueness as image quality.
- Full Actions inventory after merge: 900 runs across 9 pages (9×100), all IDs unique and count matched `total_count=900`. Open PRs remain #92/#93/#94; they were not merged, rebased, auto-merged or branch-updated. PR #140 is merged.
- Latest scheduled Production observed is #651 / run `46594327645`, created `2026-12-01T06:56:16Z` (15:56:16 KST), with persisted `trigger=github_schedule` and `scheduleExpression=17 * * * *`. It completed the workflow successfully but collection status was partial: Google 6, Bing 19 with 2 HTML-response failures, Newsis 0; fetched 25, unique 25, added 6; validation and Pages deployment succeeded. The complete 900-run inventory contained no schedule event for the 16:17 KST slot at audit time. Record that slot as not observed; do not infer a cause. #652 is a push-triggered run and must not be counted as a scheduled sample.
- Existing safeguards remain: do not decode Google News wrapper URLs, scrape or bypass restrictions, infer video IDs, or change protected thumbnail assignments automatically. The 32-candidate retry gate has passed its global time, but each retry still requires actual `shouldRetryThumbnailFetch`, per-record cooldown, six-hour offset rotation and max 12. OSEN remains blocked until `2026-12-06T03:44:56.188Z UTC`. Preserve the 273-record legacy group and existing records' `thumbnailUrl`/`thumbnailMetaFetch` values.
- Gemini-free Production and hourly cron `17 * * * *` remain unchanged. Android physical-device QA and direct visual QA remain unverified.

## 2026-12-01 — PR #142 in progress

- Implemented: Newsis RSS relevance diagnostics (title vs description, excluded direct items, image signals), visible-text-only matching, photo/fansite/Newsis query expansion, explicit embedded YouTube URL recognition, and video-candidate source/query hints.
- Current branch/PR: feat/newsis-video-provenance-photo-search-20261201 / PR #142. Initial exact-head CI #46603345824 passed Unit tests and Validate committed archive data at HEAD 878a9636ed9649e43ce799919c759d7bd3d23845. Operating-document changes will require another CI run.
- No discovery/video data files were changed. Existing thumbnail metadata and the 273-record shared-image group remain unmodified by this PR.
- Not yet verified: new query yield, Newsis per-field diagnostics on a live feed, additional source diversity, any newly recovered video IDs, next hourly scheduled Production run, post-merge Production and Pages artifact.


## 2026-12-02 live status and next implementation

## 2026-12-02 — existing thumbnail metadata immutability

- Live main at cycle start: `46750e8cf7390d59cc97d018fc87cdfd2024692c`. PR #92/#93/#94 were rechecked OPEN and left untouched. Full Actions inventory: 909 runs across 10 pages (9×100 + 9); no 2026-12-02 17:17 KST scheduled run can be claimed yet because audit time was 08:23:43 KST. The slot is future; verify later with event=`schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`.
- PR #142 is merged at `a2d16ff71ea0f455f32f0c19dc8288c10bb03b99`; exact-head CI #46603576023 passed 291/291 Unit tests and Validate committed archive data. Production #653 / run `46765642204` is `event=push`, success, not a schedule sample. Data commit `068a626afa75797cfb41b356b5e926a4bcf584e6`; Pages artifact `15550901068`, 1,050,263 bytes, SHA-256 `7ed6b2a219b650506854ecc38d2d3cc96b49ec45a7e8acb87e7ce97cd04531b1`.
- Production #653 was partial: Google 1 candidate with four HTTP 429 query failures, Bing 19, Newsis RSS 100 direct HTTPS articles / 0 relevant candidates. Newsis title matches 0, description matches 0, excluded unrelated 100; 100 RSS items carried 130 direct image signals, but these are not 130 relevant photo candidates. `searchPack=4`, not the dedicated photo pack. Photo-query yield and photo-specific source-host diversity remain unmeasured.
- Video metrics remain 190 discovery video candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified thumbnails; archived videos 20/20 retain matching YouTube thumbnails. Overall verified publisher-host diversity is 58; this is not a photo-only host metric.
- Field-level diff for Production #653 showed four pre-existing `thumbnailMetaFetch.fetchedAt` refreshes and one previously empty `thumbnailUrl` assignment. Thus the previous claim that all existing thumbnail metadata was unchanged is false; record this as a preservation exception. The 273-record shared-image group remains the protected legacy group and must not be deleted or rewritten.
- New fix branch `fix/preserve-existing-thumbnail-metadata-20261202`: make prior `thumbnailUrl` and `thumbnailMetaFetch` authoritative during duplicate merges; pass existing IDs as protected IDs to both publisher RSS and OpenGraph thumbnail enrichment; add a runtime field-level invariant before writing discovery data; expose preservation counts in `news-collection-status.json`; add regression tests. This protects all pre-existing discovery IDs, including the 273 shared-image records, while allowing enrichment of genuinely new records. Verify exact-head CI before any merge.
- Not yet verified: PR/CI/merge/Production for this fix; next 17:17 KST schedule execution; new photo pack results; photo-specific host diversity; any explicit YouTube URL recovery; direct browser and Android visual QA.


## 2026-12-02 — preservation fix deployed

## 2026-12-02 — PR #143 merged and preservation verified

- PR #143 (`fix: preserve existing thumbnail metadata across discovery refresh`) merged by squash as `98ac65399f6d8ffa82a6e05bce1af39357f8781b`. Exact-head CI #46769526283 passed 294/294 Unit tests and `Validate committed archive data` at HEAD `010052e93cd147b3b2ac56e42be34f50ca159943`.
- Production #654 / run `46769597717` completed successfully. It was `event=push` with persisted run-log `trigger=github_push`; do not count it as a scheduled sample. Data commit `dea4addd48e0a3904c38080d48a04139f3cd996e`; run finalization commit `9cb4376150b291ae916cc21a39d0b4b557f075a6`.
- Pages artifact `15551637843` (`github-pages`), 1,057,421 bytes, SHA-256 `809fc77ab19ba90cda277c282cfb10d48d313a9f313a83c2f1ad53035791b892`; upload, metadata wait, deploy and finalization steps all succeeded.
- Runtime preservation invariant reports `checkedRecords=1042`, `changedRecords=0`, `protectedExistingIds=1042`, fields `thumbnailUrl` and `thumbnailMetaFetch`. The `data/discovery.json` blob is byte-identical before/after Production #654: `056784168006b2d1f1b5d54eecb1e607e1e38c06`. The 273-record legacy shared-image group remains `assignments=273`; automatic deletion/replacement remain false. This proves the historical #653 exception did not recur in #654; it does not retroactively erase the four metadata timestamp changes and one URL assignment in #653.
- Production #654 collection status success: Google 2, Bing 19, Newsis 0; fetched 21, unique 19, added 3. Newsis feed 100 direct HTTPS items, 0 relevant candidates, title matches 0, description matches 0, 100 excluded unrelated items and 130 raw image signals. `searchPack=4`; photo pack was not run. Photo-specific query yield/host diversity remain unverified.
- Video: 190 discovery candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified; archived videos 20/20 have matching thumbnails. Overall publisher-host count 58 is not a photo-specific host-diversity measure.
- At audit time 2026-12-02 08:25 KST, the requested 17:17 KST slot was still future. Record it as not yet observed, not failed and not successful. Verify later only with Actions `event=schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`.
- Open PR #92/#93/#94 remain untouched. Direct browser visual QA and Android physical-device QA remain unverified.

## 2026-12-02 — dedicated 17:17 photo pack (branch verification pending)

- IMPLEMENTED ON BRANCH `feat/dedicated-1717-photo-pack-20261202`: exact schedule gate selects photo query pack `SEARCH_PACKS[3]` only for Actions event=`schedule`, KST hour 17 and exact cron `17 * * * *`. Other runs retain the five-pack editorial rotation.
- TESTS ADDED: exact selection, push negative case, wrong-cron negative case, and improvement-cycle pack-index reporting. Exact-head CI has not yet run.
- BASELINE: Production #654 was push-triggered; `searchPack=4`; photo pack not executed. Newsis 100 feed items / 0 relevant / 130 raw image signals. Video 190 candidates / 0 explicit HTTPS YouTube URLs.
- PENDING: PR creation, exact-head CI, merge, Production push verification, 2026-12-02 17:17 schedule observation, per-query photo metrics, data commit and Pages artifact verification.
- INVARIANTS: keep all 1,042 existing `thumbnailUrl`/`thumbnailMetaFetch` fields unchanged and preserve 273 shared-image records.

- PR #145 first CI at HEAD `32bdc277f50eef66f3eb5bd48635054564a1646f`: 295/296 tests passed; one new Newsis-host regex assertion failed due over-escaping. The committed-data validation job was skipped. Test-only correction committed as `d92af7c7438ed93dc99d593619241d4dd75ee58a`; awaiting new exact-head CI.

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


## 2026-12-02 — Verified video coverage expansion (branch pending)
- Implemented on `feat/verified-haewon-fancams-20261202`: four manually verified KBS Kpop/M2 fancams added; archive count 31 (20 artist-official, 11 broadcaster-official).
- Added regression assertions for all 11 manually curated broadcaster videos and their channel distribution.
- Previous main baseline: 27/27 unique YouTube thumbnail URLs returned HTTP 200 image/jpeg. New four URLs are not yet included in that verified metric; exact-head CI/Production audit required.
- Automated YouTube Atom and Data API search remain disabled for documented policy/lifecycle reasons. No source-policy or workflow change was made.
- Official photo posts remain two link-only records. Full-size CloudFront images were observed in JYP Notice #570 but no approved preview derivative/embedding permission established.
- Pending: PR and exact-head CI; merge and Production; verify post-merge video thumbnail audit; verify 17:17 KST photo-pack schedule tuple; independent browser/mobile visual QA.


## 2026-12-02 — Post-merge Production #657
- PR #149 merged; exact-head CI #234 passed 300/300 tests and committed archive validation.
- Main after Production log finalization: `9cb540602d5f7e8a5fa2f23a56a3d21fb999da77`.
- Production #657 Actions job and Pages deployment succeeded. Sanitized run-log status is `partial` due to three Bing RSS queries returning redirected HTML instead of RSS.
- Archive videos: 31 (20 artist-official, 11 broadcaster-official). All 31 unique YouTube thumbnails: HTTP 200 image/jpeg, 100% success.
- Discovery: 1,042 records unchanged; 273 shared legacy image assignments unchanged. Official photo links: 2; no provider-approved photo preview path established.
- Pages artifact `15559901928` (1,095,097 bytes), deploy step succeeded. Independent live visual/mobile inspection remains unverified.
- 17:17 KST photo-only scheduled run remains pending; #657 was a push event, not schedule.


## 2026-12-02 — Schedule and Bing diagnostic checkpoint
- Main baseline revalidated: `c0707a5e26a58e566b1d42bd6ef5e9c8dfe5ecd4`; PR #92/#93/#94 untouched.
- Actions inventory: 924/924 unique runs across 10 pages.
- 17:17 KST target has not occurred yet at 10:42 KST. Historical scheduled run #651 matches event/trigger/cron metadata but started 15:56 KST on Dec 1 and used the earlier brand pack, so it is not a photo-pack sample.
- Current news pack index 4 is not the photo pack. The six-query photo pack's candidate, unique URL, relevance, source diversity and actual image response metrics remain pending.
- Current discovery: 1,042 records, 273 shared legacy image assignments. Two official JYP photo links; no permitted preview derivative established.
- Bing failure history: 13 Bing HTML failures / 25 total query failures; recent runs #651 two and #657 three HTTP 200 text/html redirects to www.bing.com. New diagnostic-only code on branch captures body size/hash, safe path and coarse markers; no body storage or retries.
- Code/tests/docs branch pending PR and exact-head CI. No policy, cron, source permission or protected data changed.


## 2026-12-02 — PR #151 and Production #658
- PR #151 merged; exact-head CI #236 passed 302/302 tests and archive validation.
- Main after Production run-log finalization: `aa36b2b2aeda8eec73cc1ee42bccaf6e6d73b503`.
- Production #658 / `46789997278`: push event, Actions success, run-log success, Pages deployment success. Artifact `15561430854` (1,102,661 bytes).
- Current archive: 31 videos, 31/31 video thumbnail HTTP 200 image/jpeg; 2 official photo links. Discovery 1,042 records, unchanged SHA; 273 shared legacy image records preserved.
- Production #658 used pack index 4, not photo pack index 3; Google 2 candidates, Bing 20, Newsis 100 raw feed entries/124 image signals but 0 relevant Haewon candidates. Photo metrics remain pending.
- New Bing diagnostics not exercised because #658 had zero Bing failures.
- 926 Actions runs; PR #92/#93/#94 untouched.
- Live visual QA remains unverified: artifact source and local HTTP checked, Chromium screenshot timed out and public Pages URL unavailable to independent web open.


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
- Main SHA: `f108b5b683f2d338829fed748e06b28176d32a06`. Latest Production #659 (`46792784620`) is a successful Actions push run but run-log status `partial`; it is not a video dispatch or photo schedule sample.
- Videos: 31 persisted. Current discovery: 1,042 records, SHA `056784168006b2d1f1b5d54eecb1e607e1e38c06`; no direct YouTube watch/youtu.be URL appears among discovery records.
- #659 reported `news.added=2` with no discovery count/SHA change. Persistence semantics unresolved; treat as metric-only until reconciled.
- Bing #659: 5/6 queries returned identical 361-byte HTML response (HTTP 200, `www.bing.com/news/search`, SHA-256 `67168c0a5fb64075b2f1922cd5adc20e6ea4f6c83c404707be1807f453f651ec`). Exact cause unknown; no bypass/retry.
- Video-only `workflow_dispatch` remains unexecuted because the connected GitHub integration has no dispatch action. Today's 17:17 KST photo-only run remains future at checkpoint; qualification predicates are event/schedule + trigger/github_schedule + exact expression.
## 2026-12-02 — Current operational status after PR #156–#158
- Main: `12669e588afe146d44b88ccf5d8cf2337bc72bec`.
- PR #156, #157, #158 merged after exact-head CI success. Protected PR #92/#93/#94 remain open and untouched.
- Production #663 / `46807099219`: success; unit tests, collection, archive validation and Pages deployment all passed.
- Current persisted data: 31 videos, 1,053 Discovery records, 2 official photo links.
- Protected 1,042-record Discovery baseline fully retained; 273 shared-thumbnail records are byte-for-byte unchanged. Two old records have updated `publisherArticleUrl` only.
- #663 news metrics: fetched 46, uniqueIncoming 42, newUrlCandidates 5, persisted `added=2`; Discovery grew from 1,051 to 1,053 (+2).
- Video-only run #660 failed before collection (302/305 tests passed) due Actions event-input leakage. PR #156 fixed this. No successful video-only production run yet; #661 and #663 were push/editorial pack 5 runs. Direct YouTube URLs in Discovery: 0; video archive remains 31.
- PR #158 fixed a separate protected legacy thumbnail-property-presence regression exposed by failed Production #662.
- Today's 17:17 KST photo schedule remains unverified/pending at this checkpoint. Require all three predicates: Actions event `schedule`, run-log trigger `github_schedule`, exact `scheduleExpression=17 * * * *`.


## 2026-12-02 — Scheduled video dispatch reliability (branch implementation)
- Baseline main: `594d93f504b5163206747c4d614eb1b7401bc81b`. Production #664 succeeded including Pages deployment; search pack 5, 50 fetched, 45 unique incoming, 4 new URL candidates, 1 persisted Discovery addition.
- Current archive: 31 videos, 2 official photo links, 1,054 Discovery records. No video growth verified in this cycle.
- Branch `fix/reliable-video-schedule-dispatch-20261202` adds a daily 08:17 KST scheduler that explicitly dispatches the existing production workflow with `search_pack=video`. Existing hourly cron remains unchanged.
- Workflow contract test added. Status: IMPLEMENTED ON BRANCH; TESTED/CI, MERGED, DEPLOYED and VIDEO-YIELD are pending.


## 2026-12-02 — Verified PR #160 merge and Production #665
- PR #160 merged as b9829d5aa8af0182411a266eefd94dd477edae8d. Exact-head CI #248 / run 46814599795 passed 311/311 tests and committed archive validation. Production #665 / run 46814664764 completed successfully with Pages deployment; artifact 15573200800 (1,132,125 bytes). It was a push/editorial pack 5 run: 45 fetched, 41 unique incoming, 3 new URL candidates, 0 persisted Discovery additions. Current data: 31 videos, 2 official photo links, 1,054 Discovery records. No direct YouTube URL or new video was persisted. Dedicated scheduler workflow is merged and registered for 08:17 KST (23:17 UTC), but its first actual dispatch/input and video yield remain pending the next scheduled execution. Actions inventory: 945/945 unique runs across 10 pages (667 push, 248 pull_request, 28 schedule, 2 workflow_dispatch). PR #92/#93/#94 remain open at their original head SHAs and untouched.
- Status: scheduler IMPLEMENTED, CI-TESTED, MERGED and main deployed. First scheduled dispatch and end-to-end video yield are NOT YET VERIFIED.


## 2026-12-02 — Video/photo ingestion and thumbnail health improvement (PR pending)
- Live main at cycle start: `bd99b300de109e2e579b1e02ec38b2fe09b29c70`. Open PR #92/#93/#94 unchanged. Actions fully paged: 945 unique runs over 10 pages (667 push, 248 pull_request, 28 schedule, 2 workflow_dispatch); latest Production #665 was push-triggered, not the new dedicated video dispatch. The new 08:17 KST dispatcher merged at 14:06 KST on Dec 2, so first scheduled execution is Dec 3 08:17 KST. The Dec 2 17:17 KST photo slot is still pending at the time of this cycle.
- Added `scripts/collect-photo-candidates.mjs` and `data/photo-candidates.json`: only Haewon-relevant items with photo signals and explicit HTTPS publisher article URLs are captured, marked `pending-review`; Google News opaque wrappers are excluded and curated `photos.json` is never auto-mutated by this script.
- Added `scripts/audit-video-thumbnails.mjs` and `data/video-thumbnail-health.json`: checks HTTPS ytimg host, HTTP status, final HTTPS URL and image content type; bounded concurrency 4; caches results for 7 days; records per-video status without failing collection on an individual thumbnail issue.
- Added four public-index video candidates `6-PP7-SWpE8`, `UzG-_hkOMio`, `APeuy3anC0E`, `AjnhBQezdRY` to videos and discovery. Their previews visibly show MBCkpop/M2/GOOD K watermarks, but uploader channel IDs remain unverified; all four remain `origin=unverified`. Existing IDs are deduplicated.
- Added one current SBS Star photo-article link dated 2026-12-02 to curated `photos.json`; preserved the two existing JYP photo links.
- Branch `feat/video-photo-candidate-ingestion-20261202` adds scripts to package and Production workflow, preserves candidate channel labels during Discovery-to-video sync, and adds tests. Branch totals: 35 videos, 1,058 Discovery records, 3 curated photo links. Thumbnail HTTP statuses, exact-head CI, merge, Production and Pages verification are pending.
- YouTube Data API and Atom remain disabled. PR #92/#93/#94 untouched.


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

## 2026-12-02 — Dedicated photo dispatcher merged
- PR #170 merged as `9c744e352868563526f0abf849dea228f7b05274`; current main after run-log finalization: `834a1ce425cde71f37a289e35cd8f60b6ec206c4`.
- Final exact-head CI #284 (`46841505014`) passed. Production #674 (`46841564161`) succeeded after merge; event `push`, run-log `trigger=github_push`, search pack 5 editorial. Validation and Pages deploy succeeded.
- Pages artifact `15584913920` (`github-pages`) uploaded at 1,207,965 bytes. Browser visual QA was not verified.
- Data snapshot: videos 35; curated photos 8; photo candidates 29 (28 pending review). Production #674 did not add new archive records.
- Photo dispatcher scheduled at 17:17 KST via `.github/workflows/photo-dispatch.yml`, with explicit `search_pack=photo`; next expected run 2026-12-03. Video dispatcher next expected 08:17 KST 2026-12-03. Both downstream run-log inputs and data deltas remain pending verification.
## 2026-12-02 — Current operational status after PR #172 and Production #675

- Current main: `892dc1e490a127946e0ef7b63a545515cb129f62`.
- PR #170 dispatcher implementation is merged. Dedicated schedules are configured: video 08:17 KST with `search_pack=video`; photo 17:17 KST with `search_pack=photo`. Actual 2026-12-03 scheduled executions are still pending.
- PR #172 merged as `f90f824be0f2b12650c5b8fe2db354a20018886f`; it scopes failure-run-log artifacts to the current run/attempt. Exact-head CI passed 329/329 and archive validation.
- Production #675 / `46849902466` passed 329/329 tests, validation, run-log finalization, Pages artifact upload and Deploy to GitHub Pages. Only the `github-pages` artifact was uploaded; failure-log steps were skipped. Trigger was push, not schedule.
- Latest persisted dataset: 1,059 discovery records; 35 videos (20 artist-official, 11 broadcaster-official, 4 unverified); 8 curated photos (2 previews); 29 photo candidates (28 pending-review, 1 published). The 273 shared-thumbnail legacy group remains unchanged.
- Actual `github-actions[bot]` workflow_dispatch has not yet been observed. Static guard and regression test allow explicit workflow_dispatch and block bot push loops.
- Direct browser/mobile visual inspection of Pages remains unverified. PR #92/#93/#94 remain open and unchanged.

## 2026-12-02 — Dedicated dispatcher preflight
- Current main before documentation update: `e73c1e4577764095996c514064372571cca7de28`.
- Actions: 994 unique runs; 28 schedule runs, all hourly Production workflow runs. No dedicated video/photo dispatcher schedule execution exists yet because both requested slots are 2026-12-03.
- PR #92/#93/#94 remain open and unchanged.
- Production #675 (run 46849902466) is push-triggered, not dispatcher evidence. It passed 329/329 tests, archive validation, run-log finalization, Pages artifact upload and Deploy to GitHub Pages.
- Latest data unchanged from prior baseline: discovery 1,059; videos 35 (20 artist-official, 11 broadcaster-official, 4 unverified); photo candidates 29 (28 pending); curated photos 8. Protected 273 shared-thumbnail group remains intact.
- Actual github-actions[bot] workflow_dispatch remains unverified; static guard permits explicit workflow_dispatch and blocks bot push loops.
- Direct browser/mobile visual QA remains unverified.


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


## 2026-12-03 — Live audit: PR #182 and scheduler evidence

- Live main: `8a1db7f076bef020500a2f7e4b02d4bdf3e63578`.
- PR #182: Open / Unmerged, HEAD `029be4278f41320c1e161ae12c8cf06426535081`; exact-head CI #47057828693: 334/334 tests passed; committed data validation passed (36 videos, 9 photo links, 1,060 discovery).
- Main versus PR: 35 / 11 official broadcaster videos versus 36 / 12; SBSKPOP ZOOM `ya3P39zvORI` exists only in PR. Main photo links 8; PR photo links 9.
- Strict photo provenance audit: 49 prospective candidates pass; 1 article/fetch URL mismatch rejected; 7 body-image-topic exclusions. No new candidates are materialized; existing candidate file is 29 (28 pending-review, 1 published). Protected repeated thumbnail group remains 273.
- Full Actions history: 1,031 runs, pages 1–11. No Video/Photo dispatcher workflow run found. Video 08:17 KST slot has no observed run; Photo 17:17 KST slot was still future at audit time 16:34 KST.
- Latest normal hourly Production #47040053563 succeeded (event schedule, actor UForPel). Data commit `6a59fd1d52b10de8b926bcd113807605283a4ee2`; finalized run-log commit `8a1db7f076bef020500a2f7e4b02d4bdf3e63578`; Pages artifact `15688118246` 1,257,262 bytes; Deploy to GitHub Pages success.
- No dispatcher was manually triggered. PR #182 remains unmerged. PR #92/#93/#94 untouched.

## Live operational checkpoint — 2026-12-03 16:59 KST

- `main`: `16a6de11a41b9fda5ff6e07978fdaf50f8d3906a`.
- PR #182: Open / Unmerged; exact HEAD `029be4278f41320c1e161ae12c8cf06426535081`; exact-head CI #47057828693 succeeded (334/334 tests + archive validation). Do not merge.
- PR #92/#93/#94: Open; no changes made.
- Video dispatcher 08:17 KST: workflow file exists on default branch with cron `17 23 * * *` UTC and `search_pack=video`, but a complete 1,031-run Actions history audit found no dispatcher workflow run. No downstream `workflow_dispatch`, bot actor, or pack-specific run-log exists. Slot is unobserved/failed to dispatch; exact platform root cause is not established. No manual run was used.
- Photo dispatcher 17:17 KST: workflow config exists with cron `17 8 * * *` UTC and `search_pack=photo`; at 16:59 KST the scheduled time had not arrived. Runtime result is pending.
- Main data: 1,060 unique discovery URLs; 273 protected shared-thumbnail records; 29 photo candidates (28 pending-review, 1 published); 8 curated photo links. The 49 exact-provenance candidate additions are only proposed on unmerged PR #182 and are not materialized. Existing statuses unchanged.
- Latest Production #47040053563 is normal hourly schedule `17 * * * *`, `searchPack=1`; it is not a dispatcher. Data commit `6a59fd1d52b10de8b926bcd113807605283a4ee2`; Pages artifact `15688118246`; Deploy succeeded. Browser visual QA remains unverified.

### Required next verification
After 17:17 KST, prove schedule event → `github-actions[bot]` downstream `workflow_dispatch` → `search_pack=photo` → run-log `searchPackInput=photo` / pack index 3 → tests → validation → data commit → artifact → Pages deploy. Compare all existing review states and 273 protected records. No manual dispatch; no PR #182 merge.


## README live operations dashboard — 2026-12-03
- Implemented in branch `feat/readme-live-operations-dashboard`: README top-level dashboard links current main commit, open PR queue, PR CI, Production + Pages workflow, Video/Photo dispatcher workflows, latest data commit and GitHub Pages.
- JSON-backed dynamic badges use public raw main files and `$.length` for `data/videos.json`, `data/photos.json`, `data/photo-candidates.json`, and `data/discovery.json`; no manually maintained count literals.
- Current audited data snapshot: 35 videos, 8 curated photo links, 29 photo candidates (28 pending-review / 1 published), 1,060 discovery records.
- Candidate totals are explicitly not presented as curated photos. Dispatcher badges are last-workflow-status indicators only, not proof of `event=schedule`; Pages deployment success must be checked at the named Deploy step.
- Exact latest baseline Production #47040053563 succeeded through Deploy to GitHub Pages. This run predates the README change.
- README-only commits are ignored by the current Production workflow push path filter (`*.md`); a Pages deployment for this README commit is therefore not claimed. Repository README updates immediately after merge; Pages remains on the last verified deployment until a deployment-triggering change/run.
- PR #182 remains unmerged; PR #92/#93/#94 and the 273 protected legacy thumbnail assignments plus existing review states remain untouched.
- Pending: exact-head CI for the dashboard branch; merge only after successful checks and rechecking base/head; verify Pages separately if a deployment is triggered.

## README dashboard — merged state (2026-12-03)
- <strong>Implemented and merged:</strong> PR #184, squash commit `61a9d6a2a224de3061b7bf65975cacb0295d6cc1`.
- Exact-head CI #47066300504: success; Unit tests and Validate committed archive data passed.
- GitHub README landing page now shows current main, open PR count, PR CI, Production + Pages workflow, Video/Photo dispatcher workflows, latest data commit and JSON-backed live record counts.
- Verified main data counts: 35 videos, 8 curated photo links, 29 photo candidates (28 pending-review / 1 published), 1,060 discovery records. Data blobs remained identical across the README merge.
- Latest Production #47040053563 succeeded through Pages Deploy and run-log finalization. Latest data commit: `8a1db7f076bef020500f74b4468ce7b03c4e72`.
- README-only changes are excluded by the Production push path filter; no new Pages deployment was triggered by PR #184. The last successful Pages deployment remains the verified live deployment. Do not conflate README landing-page update with a Pages deploy.
- PR #182 remains unmerged. PR #92/#93/#94 remain open and untouched. The 273 legacy thumbnail assignments and all review states remain unchanged.

## 2026-12-04 — Homepage counters and README live badge correction
- PR #185 merged: `878b676e3366cef95ab2d428660a9799465fcc12`. Adds homepage counters for videos, curated photo links, and pending photo review; responsive wrapping; structural tests.
- Original PR #181 was `dirty` / unmergeable because its branch diverged 6 ahead / 8 behind current main and overlapped main's post-base `PROJECT_STATUS.md` and `SESSION_LOG.md` edits. Its UI changes were ported independently; #181 closed unmerged as superseded by #185.
- README PR CI badge no longer filters to `branch=main`; data commit badge now uses `?path=data`. Data JSON sources and count values were checked directly. Actual rendered Shields images remain visually unverified.
- Exact-head CI #47203591829: success (Unit tests, archive validation).
- Production #47203676267: event=push, success. Tests/collection/validation, data commit, Pages artifact upload, Deploy to GitHub Pages and final run-log all succeeded. Artifact #15773253452 (1,282,352 bytes).
- Data delta from pre-Production merge SHA: discovery 1,060 → 1,087 (+27); videos 35 unchanged; curated photos 8 unchanged; photo candidates 29 → 31 (+2). Both new photo candidates are pending-review; prior 29 candidate rows unchanged; current status 30 pending-review / 1 published.
- Legacy shared-thumbnail group remains exactly 273 records. No protected data/review state was modified.
- Latest data commit `75c76ebb74825fa3213eb432e1c0788e87604523`; latest run-log finalization / main before this doc update `6cbba19e6637a836d4d2f3aeca9537b90db3486b`.
- PR #182 remains open/unmerged. PR #92/#93/#94 remain open/unmerged and untouched.
- Actions history audit: 1,035 runs across 11 pages (678 push / 326 pull_request / 29 schedule / 2 workflow_dispatch). Latest scheduled Production remains #47040053563; no later schedule run found, cause unknown. The successful #47203676267 is a push-triggered Production, not schedule proof.
- Browser visual QA for Pages and Shields badges remains unverified; Pages deploy step itself is verified successful.


## 2026-12-04 — Hourly Production schedule reliability investigation
- Main baseline supplied by the user was confirmed as 3973368dc8b3e68860489d34cbe8a5b1f374e212; latest main after the verified Video Production data and run-log finalization is 59aa0a783203d20534932605a624e462fe27d490.
- Full Actions history: 1,037 runs (678 push / 326 pull_request / 30 schedule / 3 workflow_dispatch). Latest ordinary Production schedule is #47040053563 at 2026-12-03T05:05:47Z; no later ordinary Production schedule run appears. At 09:27 KST on Dec 4 this represents approximately 19h21m without a Production schedule event. The next Production #47214150199 was workflow_dispatch, not schedule.
- Both Production and Video dispatcher workflows report state active. Production YAML still specifies 17 * * * * UTC. GitHub documents scheduled events may be delayed or dropped under high load and may stop if the associated actor is deprovisioned; exact cause remains unconfirmed.
- Video dispatcher #47214131672 has event=schedule and succeeded, but created_at 2026-12-03T22:08:06Z does not match configured 17 23 * * * UTC. Since the old dispatcher did not log github.event.schedule, exact cron event match remains unverified.
- Downstream Production #47214150199 succeeded: bot actor, workflow_dispatch, searchPackInput=video, 332/332 tests, validation, 220 new discovery records, data commit, artifact #15778596842, Pages Deploy and final run-log all successful. Current discovery count 1,307; photo candidates 31 (30 pending-review, 1 published); curated photos 8; protected shared-image group exactly 273.
- Improvement branch ops/schedule-gap-telemetry adds retrospective interval fields to run-log schema v1.2.0, queries the previous scheduled Production run, and logs dispatcher event expression/creation timestamp. Tests were added but are not yet CI-verified. Do not claim deployed until PR exact-head CI, merge and Production are confirmed.
- PR #182 remains open/unmerged. PR #92/#93/#94 remain open/unmerged and untouched. No candidate review state was promoted.
- README Shields rendered SVGs and real-browser mobile QA remain unverified; homepage counter markup and responsive CSS exist in main.


## 2026-12-04 — PR #188 merged; Production schedule audit
- PR #188 merged as squash commit `fa4af70e75002b833534ef1881b9abc56a06318c` after exact-head CI #47237968369 and #47238101863 both succeeded on `f37e88a4883f167a5b04dde296440b81e96eae3a`. CI #47238101863 log confirms 335/335 tests passed and data validation passed (249 schema-valid run logs).
- Production Actions history: 1,052 total runs across 12 pages at audit snapshot; 29 Production schedule events. Last ten Production schedule created_at intervals: 24h32m45s, 21h36m46s, 15h11m22s, 11h28m24s, 5h06m26s, 6h12m13s, 13h13m04s, 8h45m44s, 14h14m25s. The newest seven logs use `17 * * * *`; three older logs contain prior daily schedule expressions, confirming historical cron drift. Job duration is only ~18–48 seconds and queue delay 4–7 seconds in these samples, so long job execution does not explain the gaps.
- Ten-run outcomes: 6 success / 4 partial. Partial outcomes primarily record Bing RSS HTML/redirect responses; distinguish this feed issue from missing schedule events.
- PR #182 remains open/unmerged; PR #92/#93/#94 remain open/unmerged and untouched. Their review lists and inline review threads are empty. PR #188 made no data changes.
- Data protection: discovery 1,307; most frequent shared thumbnail URL exactly 273 rows; photo candidates 31 (30 pending-review, 1 published); curated photos 8. No review-state promotion.
- Production cron remains `17 * * * *`; workflow retains `actions: read`. The new telemetry is merged but not yet observed in a Production run. No post-merge run with merge SHA and event=push appeared in immediate Actions check; no post-merge data commit, artifact or Pages deployment is claimed. The connector has no workflow_dispatch action; wait for genuine scheduled execution or use authorized Actions dispatch.


## 2026-12-04 10:01 KST — PR #188 telemetry live-check status
- Main at cycle start was exactly `59aae5967a596346a3ed397eb266690e2e37342d`. Production workflow #422009245 is active; cron remains `17 * * * *`; `actions: read` and telemetry code are present.
- PR #188 exact-head CI passed twice (#47237968369, #47238101863; HEAD `f37e88a4883f167a5b04dde296440b81e96eae3a`). Tests include positive/invalid/future interval telemetry cases; finalizer preserves existing fields.
- Latest Production `event=schedule` remains #47040053563 at `2026-12-03T05:05:47Z`, pre-merge. Latest Production #47214150199 is pre-merge `workflow_dispatch` and has schema 1.1.0. No post-merge scheduled run has yet emitted schema 1.2.0; the three requested telemetry fields remain runtime-unverified.
- Time check was `2026-12-04T10:01:40+09:00`; next expected hourly slot 10:17 KST had not happened at audit time. No post-merge Production data commit, finalized run-log, Pages artifact, or Deploy is claimed.
- Protected PR #182/#92/#93/#94 remain Open/unmerged with no review submissions or inline threads changed. No data files were modified; discovery 1,307, candidates 31 (30 pending-review / 1 published), curated photos 8. Preserve all 273 legacy shared-image records, IDs and URLs; no auto-promotion.
- Next: inspect the first genuine Production schedule after the merge, validate `previousScheduledProductionRunId`, `previousScheduledProductionCreatedAt`, and `elapsedSincePreviousScheduledProductionMs`, then verify data commit, run-log finalization, Pages artifact and Deploy. Do not force a dummy source commit.


## 2026-12-04 10:45 KST — PR #188 telemetry verification status

- **PR #188:** merged, merge SHA `fa4af70e75002b833534ef1881b9abc56a06318c`; exact-head CI #47238101863 passed (335/335 + validation).
- **Current main at audit:** `e352eae90ffb6c9adcb5c92c53e7dbfbe61ca257` (after data commit `f8a9a945358edbb5bc90ee6b76393f186aa8df9f` and run-log finalization).
- **Requested first post-merge Production schedule:** NOT OBSERVED. Latest Production `event=schedule` remains #47040053563 at `2026-12-03T05:05:47Z`. Production #47240776938 is `event=push`; do not count it as schedule proof.
- **Telemetry fields:** all three are present in push run-log #47240776938 (schema 1.2.0): ID `47040053563`, timestamp `2026-12-03T05:05:47.000Z`, elapsed `72170000` ms. This validates serialization and schema handling but does not close the scheduled-runtime gate.
- **Push-run Production closeout:** job #144731551818 success; tests/validation, data commit, run-log finalization, Pages artifact #15790063538 (1,338,056 bytes), and Deploy to GitHub Pages succeeded.
- **Data baseline:** discovery 1,314 (unique URLs 1,314); photo candidates 32 (31 pending-review / 1 published); curated photos 8; legacy shared-thumbnail URL group 273. No candidate promotion or protected record mutation.
- **Protected PRs:** #182 and #92/#93/#94 remain Open / Unmerged and untouched.
- **Next gate:** wait for actual Production `event=schedule` and repeat end-to-end telemetry/data/artifact/deploy verification. Do not force a manual run or relabel push as schedule. Cron remains `17 * * * *` UTC.


## 2026-12-04 10:49 KST — PR #188 first scheduled runtime gate

- Main at audit: `cdd17ccecb205e93a01bb4c411bc309255d14ea0`; all 11 Actions pages / 1,053 runs inspected (689 push, 331 pull_request, 3 workflow_dispatch, 30 schedule).
- PR #188 merged at `fa4af70e75002b833534ef1881b9abc56a06318c`; exact-head CI #47238101863: 335/335 tests, validation passed.
- Production workflow is Active on default branch main; cron is still `17 * * * *`.
- **First post-merge Production `event=schedule`: NOT OBSERVED.** Latest Production schedule remains #47040053563 at `2026-12-03T05:05:47Z`. No Production schedule run exists after the merge / 10:17 KST slot. Current gap at 10:49:35 KST is 20h43m48s from the latest Production schedule run object.
- Latest 10 Production scheduled run logs: seven schema 1.1.0 + three schema 1.0.0; all had validation and deployment success. None is schema 1.2.0.
- Schema 1.2.0 is proven only on push Production #47240776938: previous run ID `47040053563`, created `2026-12-03T05:05:47.000Z`, elapsed `72170000` ms. It is not schedule evidence.
- Push Production #47240776938 closeout succeeded: 335/335 tests, validation, data commit `f8a9a945358edbb5bc90ee6b76393f186aa8df9f`, finalized run-log commit `e352eae90ffb6c9adcb5c92c53e7dbfbe61ca257`, Pages artifact #15790063538, Deploy to GitHub Pages.
- Timestamp caveat: latest schedule run `created_at` values do not consistently align with cron minute :17. Current telemetry is based on run creation / queue timestamps, not nominal cron slots.
- Root cause remains unconfirmed. Workflow is Active, main is default branch, cron is present, repo has recent activity. GitHub documents scheduler delays/drops under high load and schedule stoppage if associated actor is suspended/deleted/deprovisioned; no internal scheduler diagnosis is exposed through repo Actions.
- Improvement opportunity: read-only schedule-gap monitor with tolerance + explicit regression test for Production-workflow-scoped schedule lookup. It must not auto-dispatch a replacement or mislabel event types.
- Data protection unchanged: discovery 1,314 and 273 repeated legacy thumbnail records; photo candidates 32 (31 pending-review, 1 published); curated photos 8. Blob SHAs match prior audit.
- PR #182/#92/#93/#94 remain Open / Unmerged and untouched.



## 2026-12-04 11:16 KST — Schedule-gap monitor implementation status
- Main baseline: `0fd3fb742615e02e75240c107b75475aec4ca50d`.
- First genuine Production `event=schedule` after PR #188 remains NOT OBSERVED; latest Production schedule #47040053563. Newer schedule #47214131672 is Video dispatcher; Production #47240776938 is `push`.
- Read-only monitor is on `feat/read-only-schedule-gap-monitor`: exact Production workflow endpoint, schedule event filter, UTC hourly cron calculations, 30-minute default tolerance, separate actual execution-created and expected-cron timestamps, no dispatch/write behavior.
- Regression tests cover workflow endpoint scoping and timestamp distinction. Exact-head CI and merge/deploy results are pending.
- Safeguards: PR #182/#92/#93/#94 remain Open / Unmerged; discovery 1,314 / protected shared-thumbnail group 273; photo candidates 32 (31 pending-review, 1 published); curated photos 8. No archive data or review-state mutation.



## 2026-12-04 11:19 KST — PR #189 CI correction
- First exact-head CI #47250588232: 340 passed / 3 failed. Failures were test-fixture/contract-string expectations: grace-period boundary, invalid cron fixture, and checking a dynamic URL template as a literal expanded URL.
- Test expectations corrected on PR branch. Awaiting a new exact-head CI run; do not merge until it passes.
- No production code or archive data changes were made to address these test failures. PR #182/#92/#93/#94 and 273 protected thumbnail records/review states remain untouched.



## 2026-12-04 11:22 KST — PR #189 Production closeout and schedule monitor correction
- PR #189 merged: `94465e35c8e82c32d23be7b67328de24f66aa8f6`; exact-head CI #47250761441 passed 343/343 + validation.
- Production #47250847544 succeeded on push: 343/343 tests, validation, data commit `8c5a0f2975834aee7b94e8eeb2a6e8ea77be06f3`, finalized run-log commit `77268b7eb4ed42ba0620dbef978dfb5e8f36260b`, Pages artifact #15801860177 and Deploy success.
- Latest data: discovery 1,316 (+2), videos 35, curated photos 8; candidates 32 (31 pending-review / 1 published). Protected shared-thumbnail group 273; candidate/photos blob SHAs unchanged.
- First post-PR #188 Production `event=schedule` still NOT OBSERVED. Latest Production schedule #47040053563. Push run #47250847544 is not schedule evidence.
- PR #190 fixes the monitor's time basis: execution `created_at` is independent from computed cron slot; stale execution threshold = hourly cadence + 30-minute tolerance. No run history uses cron-slot age + tolerance. This avoids assuming `created_at` equals the planned :17 slot.
- PR #182/#92/#93/#94 remain open/unmerged and untouched; no data/review changes.



## 2026-12-04 11:25 KST — Production schedule monitor status
- PR #189 merged; exact-head CI 343/343. Production #47250847544 push succeeded with data commit `8c5a0f2975834aee7b94e8eeb2a6e8ea77be06f3`, run-log finalization `77268b7eb4ed42ba0620dbef978dfb5e8f36260b`, artifact #15801860177 and Pages Deploy success.
- PR #190 merged; exact-head CI 344/344. Corrected monitor separates actual execution creation time from computed cron slot. Production #47251350736 push succeeded with data commit `04856ef23f8bdd7cc38998d6e22ded171eb8f460`, finalization `1e438e6d5adf4b23beaecc22b20c4bbdff17ce9a`, artifact #15803505095 and Pages Deploy success.
- First post-PR #188 Production `event=schedule` remains NOT OBSERVED; latest Production schedule #47040053563. Current monitor report is `gap` with actual execution age 76,796,000 ms versus 90-minute threshold; latest expected cron slot is tracked separately.
- Data: discovery 1,318 (+2), videos 35, curated photos 8, candidates 33 (32 pending-review / 1 published). Existing candidate IDs/statuses unchanged; one new candidate was appended as pending-review. Protected thumbnail group 273.
- PR #191 adds an independent hourly read-only monitor workflow at :47 UTC with read-only Actions/contents permissions. Its exact-head CI and first monitor schedule execution remain pending.
- PR #182/#92/#93/#94 remain open/unmerged and untouched.



## 2026-12-04 11:30 KST — Read-only monitor and Production/Pages final status
- Main after Production run-log finalization: `ec4d924fe2ffefeb18a10052ffddada926bade7c`.
- PR #191 merged `b662e09423c7f3e2a1d87197efa8cfde7f47013f`; exact-head CI #47251743676 passed 345/345 + validation. Active monitor workflow ID 440380276 runs hourly at :47 UTC with `actions: read` / `contents: read` only; first scheduled monitor event pending.
- Production #47251806871 push succeeded: 345/345 tests, validation, data commit `924e5ce04cdc238fed25413d3ae3bda107042006`, run-log finalization `ec4d924fe2ffefeb18a10052ffddada926bade7c`, Pages artifact #15802250938, Deploy success.
- Latest data unchanged by #472518: discovery 1,318, videos 35, curated photos 8, candidates 33 (32 pending-review / 1 published); protected thumbnail group 273.
- First post-PR #188 Production `event=schedule` remains NOT OBSERVED. Latest Production schedule #47040053563; newer Video dispatcher schedule is not Production evidence. Monitor report: execution age 77,080,000 ms vs 90-minute threshold; expected cron slot tracked separately.
- PR #182/#92/#93/#94 remain Open / Unmerged and untouched. No review-state or protected data mutation.


## 2026-12-04 11:36 KST — pre-12:47 monitor verification
- Main a20b6b5857e041075dde99ad5c2893dfe233c950; 1,060 Actions runs checked across 11 pages. Monitor workflow ID 440380276 has no run yet because its first expected :47 UTC slot (12:47 KST) is still future.
- Monitor workflow configuration verified: cron 47 * * * * UTC; actions: read and contents: read only; npm run monitor:schedule. Read-only by workflow permissions and command scope. No monitor output exists to validate until a genuine scheduled run.
- Production workflow ID 422009245 is tracked separately. Latest Production schedule #47040053563 (2026-12-03T05:05:47Z); first post-PR #188 Production event=schedule remains NOT OBSERVED. #47251806871 is a successful push run, not schedule; it passed 345/345 tests, validation, schema 1.2.0 telemetry, data commit, run-log finalization, Pages artifact #15802250938 and Deploy.
- PR #182/#92/#93/#94 remain Open / Unmerged; 273 protected shared-thumbnail assignments and existing review states remain unchanged. No data mutation in this checkpoint.
- Next: after 12:47 KST verify the monitor schedule event/output independently; continue tracking the first genuine post-PR #188 Production schedule and its full pipeline.


## 2026-12-04 11:56 KST — schedule events still pending
- Current main: `5c183af29f657b392d61de2e86a11c08866c0b44`; all Actions: 1,060 runs / 11 pages checked.
- Monitor #440380276 is active and configured for hourly `47 * * * *` UTC with only `actions: read` and `contents: read`; no run/output exists yet. The 12:47 KST execution window had not arrived at the time of this audit.
- Production #422009245 is a separate active workflow on `17 * * * *` UTC. PR #188 merged at `2026-12-04T00:55:20Z`; latest Production schedule #47040053563 is from `2026-12-03T05:05:47Z`, before the merge. First post-PR #188 Production `event=schedule`: NOT OBSERVED.
- Post-merge Production #47251806871 is `event=push`; its 345/345 tests, validation, schema 1.2.0 telemetry, data commit, run-log finalization, Pages artifact #15802250938 and Deploy success are push-run evidence only.
- PR #182/#92/#93/#94 remain Open / Unmerged with unchanged heads. No archive-data or review-state changes were made; 273 protected thumbnail assignments remain protected.
- Next: after 12:47 KST verify the monitor's real scheduled run and output; continue separate Production schedule tracking and verify its complete run pipeline only if a genuine post-PR #188 scheduled execution appears.


## 2026-12-04 12:13:50 KST — waiting for monitor schedule slot
- Current KST is 12:13:50, before the requested 12:47 KST slot. This checkpoint intentionally records waiting only; no claim is made about a monitor scheduled run or output after the slot.
- Main at checkpoint: 881cc40de3b3e811ac9b4bbd1ae10298aab73960. Open PRs include #182, #180, #94, #93, #92; protected #182/#92/#93/#94 remain open and untouched.
- Monitor workflow ID 440380276 and Production workflow ID 422009245 are distinct. Post-12:47 monitor execution/output and first post-PR #188 Production event=schedule are still pending fresh verification.
- No application/workflow/data changes were made. Preserve 273 protected legacy thumbnail records and every existing review state; no pending-review promotion.
- Next: after 12:47 KST, inspect all Actions pages, verify monitor event=schedule, read-only permissions and output; independently check Production event=schedule and, only if found, its schema 1.2.0 telemetry, tests, validation, data commit, run-log finalization, Pages artifact and Deploy. Push/manual runs are not schedule evidence.


## 2026-12-04 13:31 KST — post-slot scheduled-run verification
- Current time 13:31 KST is after both expected slots (Monitor 12:47 KST; Production 13:17 KST). Full Actions inventory: 1,060 runs / 11 pages; latest run overall #47251806871 at 11:28:13 KST is Production event=push. No later run is present.
- Monitor #440380276: no run exists. Workflow is Active, cron 47 * * * * UTC, permissions are limited to actions: read and contents: read. Script uses a GET scoped to Production workflow schedule history and declares readOnly=true / automaticDispatch=false. No run means no runtime monitor output exists; configuration/source tests are not runtime evidence.
- Production #422009245: latest event=schedule remains #47040053563 (2026-12-03T05:05:47Z), before PR #188 merge. First post-PR #188 Production event=schedule: NOT OBSERVED. The 13:17 KST slot is absent. #47251806871 is a successful push run only; its previously verified 345/345 tests, validation, schema 1.2.0 telemetry, data commit, run-log finalization, Pages artifact and Deploy cannot be attributed to schedule.
- Current data snapshot: discovery 1,318 / 1,318 unique URLs; photo candidates 33 (32 pending-review, 1 published); curated photos 8; videos 35. Exactly 273 discovery records share the legacy thumbnailUrl value. Blob SHAs: discovery d66553ee66188224d0c7331b52d6aed327a0bc40; photo-candidates a9e33e85b3ec1295f3b295aac0fa817363d751f6; photos 5c0e01c3e7c78e39e3ad372bdfaf0228197d501f; videos 058db69343c9b27b3875b7327a7557a015cd858d.
- PR #182/#92/#93/#94 remain Open / Unmerged at unchanged heads. No PR review, code, workflow, archive data, thumbnail assignment, or review state was modified by this audit. No pending-review promotion.
- Next: diagnose missing scheduled workflow records without substituting push/manual events or manufacturing schedule evidence; verify actual monitor output and the first post-PR #188 Production scheduled pipeline only when genuine scheduled runs appear.


## 2026-12-04 14:03 KST — Live scheduled-workflow omission investigation

### Live baseline and full Actions inventory
- Rechecked default branch `main` at `9587ed0b02c988702702d6aa05b049c59b79ba37`; repository is public and active. The seven operating documents were fetched from the live default branch before this checkpoint.
- Retrieved all 1,060 Actions runs across 11 pages (100 runs on pages 1–10; 60 on page 11). Production workflow ID `422009245` accounts for 691 runs: 659 `push`, 29 `schedule`, and 3 `workflow_dispatch`. Monitor workflow ID `440380276` has zero runs of any event in the complete inventory.
- Production latest schedule remains #47040053563, created `2026-12-03T05:05:47Z` (14:05:47 KST on Dec 3), before PR #188 merged at `2026-12-04T00:55:20Z`. No Production `event=schedule` run exists after the PR #188 merge. The newest Production run #47251806871 was created `2026-12-04T02:28:13Z` (11:28:13 KST) with `event=push`; it is not schedule evidence.
- Monitor #440380276 has no `event=schedule` run and therefore no actual monitor job output. Its three expected post-creation hourly slots at 11:47, 12:47 and 13:47 KST have passed by this 14:03 KST check without a run appearing in the full Actions inventory.

### Cross-check of workflow configuration and activity
- GitHub workflow metadata reports both workflows `state=active`. Monitor metadata: created/updated `2026-12-04T11:28:11+09:00`; Production metadata: created/updated `2026-11-18T08:55:25+09:00`.
- The default branch is `main`. Both workflow YAML files are present on that branch. Production cron is `17 * * * *` UTC. Monitor cron is `47 * * * *` UTC. Neither schedule is defined only on a non-default branch.
- Monitor workflow grants only `actions: read` and `contents: read`. Its `npm run monitor:schedule` implementation constructs a GET-only request scoped to `collect-and-deploy.yml?event=schedule&per_page=100`, reports `readOnly=true` and `automaticDispatch=false`, and exits nonzero when the computed gap is beyond tolerance. These are source/configuration facts, not runtime output.
- Production workflow has the expected collection/deployment permissions (`actions: read`, `contents: write`, `pages: write`, `id-token: write`) and its schedule trigger remains in YAML. Recent commits on main and successful Production push runs on Dec 4 show repository activity; the public-repository 60-day inactivity auto-disable condition is therefore not supported by the observed activity.
- The repository-level Actions policy/settings endpoint was not exposed by the available read interface in this audit. Do not claim repository-wide Actions policy settings were verified. The workflow state, default branch, YAML, run history, workflow permissions and repository activity were verified.

### Root-cause conclusion
- Confirmed: the two workflow definitions are active on `main` with valid hourly cron declarations; the complete Actions inventory contains no monitor runs and no post-PR #188 Production schedule run. Push/manual events are separate and were not counted.
- Not established: why GitHub did not create the scheduled runs. GitHub documents that scheduled events can be delayed or dropped during periods of high load and that public-repository schedules can be disabled after 60 days without repository activity. Recent activity rules out the latter inactivity condition for this repository, but the available GitHub evidence does not identify scheduler load, an actor-account condition, repository-level policy, or another specific cause. Root cause remains **UNCONFIRMED**; no cron change or replacement dispatch was made.
- Because no qualifying post-PR #188 Production `event=schedule` exists, schema 1.2.0 telemetry, tests, validation, data commit, run-log finalization, Pages artifact and Deploy were not re-verified for a scheduled run. Previously verified push-run results remain push-only evidence.

### Preservation and scope
- Current data read-only snapshot: discovery 1,318 records; most frequent legacy `thumbnailUrl` group exactly 273 records; photo candidates 33 (32 `pending-review`, 1 `published`); curated photos 8. Blob SHAs: discovery `d66553ee66188224d0c7331b52d6aed327a0bc40`, photo candidates `a9e33e85b3ec1295f3b295aac0fa817363d751f6`, photos `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`.
- PR #182/#92/#93/#94 remain Open / Unmerged at the same heads recorded in the prior checkpoint. No PR, review, workflow, cron, code, archive data, thumbnail assignment, or review state was changed. No pending-review item was promoted.
- Documentation-only update to SESSION_LOG, PROJECT_STATUS and BUTTONS_AND_ACTIONS. No data/ workflow paths changed, so this update is not Production schedule proof and does not authorize a manual dispatch.

### Next gate
- Recheck all Actions pages after the next monitor and Production slots. Require `event=schedule` on the corresponding workflow ID; inspect the monitor's actual output only if a monitor run exists. Run the full Production telemetry/pipeline audit only after the first genuine post-PR #188 Production schedule appears. Keep the cause unconfirmed until GitHub exposes direct diagnostic evidence.


## 2026-12-04 14:15 KST — Scheduled workflow follow-up (main 6604ce42f7ddb5a230cb8bab6d28d6adeba7e434)

### Current clock and full Actions history
- Current local time checked from the runtime clock: 2026-12-04 14:15:20 KST.
- Confirmed `main` still equals `6604ce42f7ddb5a230cb8bab6d28d6adeba7e434` before this documentation update.
- Re-read all seven operating documents from the live default branch: `PROJECT_MEMORY.md`, `CHATGPT_OPERATING_RULES.md`, `DECISIONS.md`, `SESSION_LOG.md`, `PROJECT_STATUS.md`, `ROADMAP.md`, `BUTTONS_AND_ACTIONS.md`.
- Re-paginated the complete Actions run collection: 1,060 runs across 11 pages (100 × 10 pages plus 60 on page 11). Production workflow `422009245`: 691 runs (659 `push`, 29 `schedule`, 3 `workflow_dispatch`). Monitor workflow `440380276`: zero runs across all events.

### Monitor evidence
- Workflow metadata: `state=active`, created `2026-12-04T11:28:11+09:00`; YAML exists on default branch `main` with cron `47 * * * *` UTC and read-only permissions `actions: read`, `contents: read`.
- No Monitor run exists; therefore there is no actual `event=schedule` and no job output to inspect. Do not infer an output from the script or workflow YAML.
- After creation, the 11:47, 12:47 and 13:47 KST slots are past and have no run evidence in the complete inventory. The next nominal slot at 14:47 KST is still in the future at the check time.
- The source script uses a GET-only Actions query for Production `event=schedule` and explicitly disables automatic dispatch. This is source-level design evidence only, not proof that the Monitor ran.

### Production evidence after PR #188
- PR #188 is merged at `2026-12-04T00:55:20Z` (09:55:20 KST). The first Production cron slot after merge was 10:17 KST; subsequent 11:17, 12:17 and 13:17 KST slots are also past at the 14:15 check. The 14:17 KST slot is still upcoming.
- Latest observed Production schedule remains run `#47040053563`, created `2026-12-03T05:05:47Z` (14:05:47 KST on Dec 3), which predates PR #188 merge. There is no Production `event=schedule` after the merge.
- Latest overall Production run remains `#47251806871` at `2026-12-04T02:28:13Z` (11:28:13 KST), `event=push`, success. Other latest runs are also push-triggered. Push is not schedule evidence.
- Workflow metadata remains `state=active`; YAML on `main` retains `17 * * * *` UTC. The repository is public, default branch `main`, with recent pushes/commits, so the 60-day inactivity auto-disable explanation is inconsistent with observed activity. Repository Actions policy/settings could not be inspected through the available read interface.

### Root-cause disposition
- Confirmed facts: Monitor active + correct default branch + hourly cron + zero executions; Production active + hourly cron + existing historical schedules + no post-PR #188 schedule. No Monitor output exists. No post-merge Production schedule exists.
- The specific reason GitHub did not create these scheduled runs remains **UNCONFIRMED**. Do not attribute this to scheduler load, permissions, branch policy, actor-account status or a GitHub incident without direct GitHub evidence. No cron changes and no manual dispatches were made.
- Since no qualifying post-PR #188 Production schedule is present, the conditional run-specific audit was not started: schema 1.2.0 telemetry, tests, validation, data commit, run-log finalization, Pages artifact and Deploy remain **not verified for a post-PR schedule**. Do not substitute successful push runs.

### Preservation snapshot
- `data/discovery.json`: 1,318 records; legacy repeated `thumbnailUrl` group remains exactly 273; blob SHA `d66553ee66188224d0c7331b52d6aed327a0bc40`.
- `data/photo-candidates.json`: 33 records (32 `pending-review`, 1 `published`); blob SHA `a9e33e85b3ec1295f3b295aac0fa817363d751f6`.
- `data/photos.json`: 8 records; blob SHA `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`.
- PR #182/#92/#93/#94 remain Open / Unmerged. Current review submissions and inline review threads returned empty for each; none was changed. No PR, workflow, code, data, thumbnail assignment or review state was modified. No `pending-review` candidate was promoted.

### Next gate
- Recheck Monitor after 14:47 KST and Production after 14:17 KST. Continue to require actual `event=schedule` for the matching workflow ID. Inspect Monitor output only if a real Monitor run appears. Only after the first Production schedule after PR #188, inspect that exact run's jobs/logs, schema 1.2.0 telemetry, tests, validation, data commit, final run-log commit, Pages artifact and deployment.
- This update changes only operating documentation. Production schedule evidence is unaffected.


## 2026-12-04 14:17:59 KST — Immediate post-slot recheck
- Rechecked current KST at 14:17:59. The full 11-page Actions inventory was refreshed after the 14:17 KST Production cron minute: still 1,060 runs total, Monitor `440380276` remains at zero runs, and Production `422009245` still has no `event=schedule` later than PR #188 merge (`2026-12-04T00:55:20Z`). Latest Production schedule remains `#47040053563` from Dec 3. The 14:17 slot has no visible run yet at 14:17:59; because GitHub can delay schedule event creation, do not label it conclusively dropped at this immediate check.
- No qualifying Production schedule exists, so the conditional schema 1.2.0 / tests / validation / data commit / run-log / Pages artifact / Deploy audit remains gated and was not performed.
- Next nominal checks: Monitor 14:47 KST; Production 15:17 KST. Root cause remains **UNCONFIRMED**. No manual dispatch or configuration change.


## 2026-12-04 14:48 KST — Operational status update

- Live main verified at 63283157ae1b5a94fabc78f8457ee3a8634f7091.
- Actions inventory: 1,060 runs / 11 pages. Monitor 440380276: zero runs; 14:47 KST schedule not observed; read-only permissions and 47 * * * * UTC confirmed from YAML. No Monitor output exists.
- Production 422009245: 691 runs (659 push / 29 schedule / 3 workflow_dispatch). Latest schedule 47040053563 predates PR #188 merge. No post-merge Production schedule at 14:48 KST; 14:17 slot remains unobserved on this follow-up check. 15:17 KST is still pending.
- Workflow metadata is active and both cron expressions match the documented configuration. These are static configuration facts, not runtime evidence.
- Root cause for the missing scheduled events: UNCONFIRMED. No dispatch, rerun, cron edit, or speculative remediation was attempted.
- Preservation verified: discovery 1,318 records / 273-record legacy thumbnail group unchanged; candidates 33 (32 pending-review, 1 published); curated photos 8. Relevant data blob SHAs are recorded in SESSION_LOG. No review status or protected PR was changed.
- PR #182/#92/#93/#94 remain open and unmerged. Their review submissions and inline comments were read-only checked; each returned zero entries.
- Next: after 15:17 KST, recheck actual Production event=schedule and inspect the exact run only if it exists. Continue to mark the reason unconfirmed unless GitHub supplies direct evidence.


## 2026-12-04 15:23 KST — Live operational status

### Schedule evidence
- Current main at audit start: f5273c2286849aa30ac7ccda846d2ce8f8035953, advanced from requested starting SHA f03de3f31b6a3ccb7d816c7f4c0f07e1057a21e0 by Production run #692 data and final-log commits.
- Complete Actions inventory: 1,062 runs / 11 non-empty pages. Production 422009245: 692 total (30 schedule / 659 push / 3 workflow_dispatch). Monitor 440380276: zero runs.
- Monitor 14:47 KST schedule not observed; no Monitor output exists. Static YAML still says cron 47 * * * * UTC and read-only permissions.
- Production first post-PR #188 event=schedule is #692 / 47277893279, created 14:59:40 KST, with run-log trigger github_schedule and scheduleExpression 17 * * * *. Successful run.
- The #692 timestamp falls between the 14:17 and 15:17 KST nominal slots. GitHub evidence does not assign it to either nominal slot. At 15:23:44 KST there is no Production schedule run at/after 15:17; do not count #692 as proof that the 15:17 slot fired.
- Root cause / slot attribution: UNCONFIRMED.

### Production run #692
- Tests 345/345; validation passed with zero errors.
- Run log schema 1.2.0; queueDelayMs 5,000; durationMs 41,692; deployment success; queryFailures empty.
- Data commit 46583e49dfa4a4799444327a1f649912aea032c3; finalized run-log commit/current main f5273c2286849aa30ac7ccda846d2ce8f8035953.
- Pages artifact github-pages ID 15814510564, 1,370,972 bytes; Deploy to GitHub Pages step success.

### Preservation
- Discovery 1,318 -> 1,321. Run telemetry says 1,318 checked / 0 changed / 1,318 protected IDs; direct diff confirms all 407 pre-existing thumbnailUrl records unchanged, including the 273-record legacy shared-thumbnail group.
- Photo candidates 33 -> 34; all 33 prior records retained with unchanged statuses; final 33 pending-review and 1 published. The new record remains pending-review.
- Curated photos remain 8. thumbnail-reviews, category-reviews, relevance-reviews blobs unchanged. PR #182/#92/#93/#94 remain open and unmodified.

### Follow-up opportunity
- Newsis feed returned 100 items; 99 had direct image candidates but zero matched relevance keywords. Investigate relevance diagnostics using the already permitted feed only; do not add sources or auto-promote candidates.
- User delegated normal GitHub development operations without repeated approval, within the explicit no-local-access/no-external-contact/no-destructive-deletion/no-paid-core-API/protected-data boundaries.



## 2026-12-04 15:29 KST — Live status and free-core rule

- Live main at audit start: `b4c38c63e7bccccf74c1b865c0a62f1b0b33025f`.
- Complete Actions inventory: 1,063 runs / 11 pages; 337 pull_request, 692 push, 31 schedule, 3 workflow_dispatch.
- Production `422009245`: 692 runs (659 push / 30 schedule / 3 workflow_dispatch). Latest genuine scheduled Production #692 / `47277893279` succeeded; prior exact-run audit verified 345/345 tests, validation, schema 1.2.0 run-log, data commit, finalization, Pages artifact and Deploy. Do not infer its intended nominal minute from its 14:59:40 KST start.
- Monitor `440380276`: active but zero runs in the complete inventory; no runtime output exists. Root cause remains UNCONFIRMED.
- Free-core is mandatory: GitHub Actions within free quota + GitHub Pages/static hosting preferred; no paid API, paid server, or subscription as a required core dependency. Never bypass quotas; reduce workload/frequency if needed.
- Open PRs #182/#180/#94/#93/#92. Keep #182/#92/#93/#94 protected and unmodified; #180 also untouched this cycle.
- Newsis telemetry: 100 direct publisher articles / 99 with image signals / 136 image candidates / 0 relevance matches. Image signals do not establish Haewon relevance. Preserve strict keyword/provenance gate pending fixture-based investigation; do not add sources or auto-promote.
- No code, workflow, cron, archive data, thumbnail, or review state changed in this documentation cycle. 273 legacy thumbnail records and existing review states remain protected.
- Next: inspect Newsis metadata false-negative hypotheses using existing fixtures and fields only; continue genuine Monitor/Production schedule verification; require exact-head CI and preservation comparison for future code changes.



## 2026-12-04 15:34 KST — Newsis relevance improvement under PR #195

- PR #195 adds ephemeral matching against the already-present Newsis RSS `content:encoded` field, without persisting article body text. Existing title/description diagnostics remain separate; combined diagnostics make the new signal measurable.
- First CI attempt #47282234579 failed 25/346 due to an overbroad regex-escape edit. It was not merged. The source file was restored from main and the intended parser-only patch reapplied.
- Corrected exact-head CI #47282357419: 346/346 passed; archive validation passed (1,321 discovery candidates; 254 schema-valid run logs).
- PR #195 is still open; final CI must be rerun for the final head after this status/documentation update.
- No source-policy change, auto-promotion, paid dependency, data-file mutation, thumbnail assignment, or review-state mutation. Protected PRs #182/#92/#93/#94 and the 273-record legacy thumbnail group remain unchanged.



## 2026-12-04 15:37 KST — Post-merge status

- PR #195 merged at `8730c48e733f6dcc90fdf90574406f5fcc463153`; exact-head CI #47282464799 passed 346/346 with validation.
- Production run #47282530346 succeeded on `event=push` (not schedule): 346/346 tests, validation, Pages artifact `15815358603`, Deploy success, schema 1.2.0 run-log finalized. Data commit `43d75e921c9f2a54da6af95599437a7887dc98d6`; final main `66fed8d08dd53aa6b95fdd8431804cb5fa2fcb26`.
- Newsis after parser change: 100 direct articles / 99 image-bearing / 138 image candidates / 0 title matches / 0 description matches / 0 content:encoded matches / 0 candidates. Parser enhancement is active but yielded no new relevant items in this run.
- Preservation: discovery 1,321; all 1,321 existing IDs retained; zero `thumbnailUrl` changes; zero `thumbnailMetaFetch` changes; repeated legacy thumbnail group 273. Photo candidates 34 (33 pending-review, 1 published), zero existing review-status changes; curated photos 8. Review JSON blob SHAs unchanged.
- Full Actions: 1,070 runs / 12 pages. Monitor `440380276`: zero runs and no output; cause UNCONFIRMED. Production `422009245`: 693 runs; latest is push, latest schedule remains #692.
- PR #182/#92/#93/#94 and #180 remain untouched. Free-core mandatory; no paid API/hosting/subscription added.
- Next: continue monitor schedule observation; inspect new Newsis content matches only as evidence, never infer relevance from image presence; focus next cycle on real photo/video content gains without changing source permissions or review policy.


## 2026-12-04 16:04 KST — Live Photo dispatcher and Production audit

### Repository and Actions snapshot
- Live main at audit start: `b31cd66ecec26253d88fd32ed7e3ce9e58e0fdef`. The complete Actions inventory returned 1,073 runs across 11 pages. Production workflow `422009245` is active with 694 runs; read-only Monitor workflow `440380276` is active but has zero runs and no output. Monitor root cause remains **UNCONFIRMED**.
- Open PRs: #182, #180, #94, #93, #92. PR #182 remains open/unmerged and explicitly says not to merge automatically; #180 remains draft. PR #92/#93/#94 remain untouched. No protected PR or review state was changed.
- Free-core policy remains mandatory. No paid API, hosting, subscription, new RSS source, manual dispatch or access-limit bypass was introduced.

### Photo dispatcher and Production evidence
- Photo dispatcher run #47284428630 is a completed `event=schedule` run. Its workflow at the exact run head `f4d86b9a6a1825ae85ed789e9bb385946c75ad9a` specifies cron `17 8 * * *` UTC (17:17 KST), but the run's `created_at` is `2026-12-04T06:50:13Z` (15:50:13 KST), which does not match that cron slot. Preserve it as a schedule event with a **cron/time mismatch**; do not attribute it to the 17:17 KST slot. At the 16:04 KST audit, the expected 17:17 KST slot is still in the future. Why this event occurred at 15:50 KST is **UNCONFIRMED**. Do not edit cron or manually dispatch to substitute for the expected slot.
- Dispatcher job `dispatch-photo-collection` succeeded and logs show `gh workflow run ... -f search_pack=photo`. Downstream Production #47284439574 is `event=workflow_dispatch`, actor `github-actions[bot]`, run #694, success. Run-log schema 1.2.0 confirms `searchPackInput=photo`, queue delay 9,000 ms, duration 51,103 ms, validation passed and deployment success.
- Exact Production run passed 346/346 tests, archive validation, data commit `f3113dd7e2a479b233e1e68eca541ce46540e25d`, final run-log commit `b31cd66ecec26253d88fd32ed7e3ce9e58e0fdef`, Pages artifact `15817670622` (1,420,393 bytes; SHA-256 `a327f1963391a6cafaa1a6c73efa3aaed08709e38e1897af782228edac7ec23c`) and Deploy to GitHub Pages. The site deployment job succeeded; direct browser visual QA remains unverified.
- The latest genuine hourly Production schedule in the audited list is #47277893279 (`event=schedule`, 14:59:40 KST); do not conflate it with downstream Photo `workflow_dispatch` #47284439574.

### Data delta and safeguards
- Compared with pre-run data commit `43d75e921c9f2a54da6af95599437a7887dc98d6`: discovery 1,321 → 1,443 (+122); one existing discovery row changed only `candidateSources` and `thumbnailMetaCandidates`; existing `thumbnailUrl` changes 0 and `thumbnailMetaFetch` changes 0. The exact 273-record legacy shared-thumbnail ID set is unchanged.
- Photo candidates 34 → 38 (+4); all four new rows are `pending-review`; no existing candidate row/status changed. Current queue: 37 pending-review, 1 published. Curated photos remain 8 (no change); videos remain 35 (no additions or removals).
- New photo candidates include three historical articles from 2022/2023. Do not interpret raw candidate count as four newly curated/current photos. Current run did not add a curated photo or a video. Thumbnail enrichment: 7 attempts, 4 found, 3 assigned, 1 duplicate-rejected, 3 failed.
- Newsis feed remains 100 direct HTTPS items, 99 with image candidates and 137 image URLs, but 0 relevance matches / 0 candidates; 100 excluded without a keyword match. Image presence is not relevance evidence. Keep existing strict relevance and source policy.

### Next gate
- After 17:17 KST, recheck the exact Photo dispatcher workflow for a run whose event/time aligns with cron `17 8 * * *`, then verify its downstream input, pack index 3, run-log, data delta, validation, artifact and Deploy. Keep the 15:50 KST run as a separate anomaly unless GitHub evidence explains it.
- Continue monitoring workflow `440380276`; if no run exists, there is no output to report and the root cause remains **UNCONFIRMED**.
- Next content-development opportunity: improve photo/video candidate yield and candidate-quality reporting using existing permitted sources only. Do not invent a freshness cutoff, auto-promote review candidates, add RSS sources, or introduce paid core dependencies without evidence and policy authorization.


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


## 2026-12-04 16:36 KST — Photo pre-slot and Monitor audit

- Live `main` re-fetched at `fb237210dd682bbda59c5a262166103d30f082bf`. All 1,078 Actions runs were paged across 11 pages; the protected PRs #182/#180/#92/#93/#94 remain open and untouched.
- Photo dispatcher #47284428630 is a real completed `event=schedule` run at `2026-12-04T06:50:13Z` (15:50:13 KST), 86m47s before the configured `17 8 * * *` UTC slot. Downstream Production #47284439574 is `workflow_dispatch`, actor `github-actions[bot]`; run-log `searchPackInput=photo`, status success, validation passed, Pages deployment succeeded.
- The Photo run's data commit `f3113dd7e2a479b233e1e68eca541ce46540e25d` has `news-collection-status.searchPack=3`; this confirms pack index 3 for the **15:50 early run only**, not for the future 17:17 slot. That run fetched 140 incoming items, found 122 new URL candidates, and committed them to discovery. Do not treat these as 122 new curated photos.
- Current main photo data: 38 photo candidates (37 `pending-review`, 1 `published`), 8 curated photos, 35 video records. The current candidate set has 18 records within 30 days and 20 historical records; review statuses remain unchanged. Preserve the 273 legacy shared-image records.
- Public discovery located a separate unverified fan-cam lead: Dollpann page explicitly links a 2026-11-28 Haewon `HEAVY SERENADE` fancam to YouTube video `rKLuDKoVe68`. It is not in `data/videos.json`; do not formally register it or infer channel ownership. The main branch currently has no separate `data/video-candidates.json` queue, so retain this as a review lead until a proper candidate workflow exists.
- Monitor workflow ID `440380276` is active, created 11:28:11 KST, with read-only permissions and cron `47 * * * *`. No run for this workflow ID appears in the complete 1,078-run Actions inventory, so there is no execution output to inspect yet. Cause of the missing executions remains **UNCONFIRMED**. Next scheduled monitor minute is 16:47 KST; do not infer a failure cause.
- The 17:17 KST Photo slot is still future at this checkpoint. Its event, timestamp, downstream dispatch, pack index, tests, data commit, artifact and Pages result remain pending.
- Improvement implemented on this branch: Photo dispatcher now emits the same event, cron expression, GitHub `created_at`, and actor telemetry already present in the Video dispatcher. A matching workflow-contract test was added. This improves future auditability without changing cron, permissions, dispatch input, or data.


## 2026-12-04 16:42 KST — Photo telemetry merge and post-merge verification

- PR #201 merged as `96c569bb0729e4029113aeca434915a3567b6668`. Exact PR head `908ce2fe96707066b366c5f4a773ebaeb654e186` passed CI run #47291199808: Unit tests 347/347, 0 failures; Validate committed archive data passed.
- Main now contains Photo dispatcher runtime telemetry matching Video: `dispatcherEvent`, `scheduleExpression`, GitHub run `createdAt`, and `actor`. The configured cron remains `17 8 * * *`; permissions and `search_pack=photo` dispatch are unchanged.
- The change is workflow/test/docs-only and is excluded from the Production push path filter. No post-merge Production or Pages deployment was triggered by PR #201; no archive data change was expected. Latest independent Production remains #47289243142 (`event=push`, not schedule), success; run-log validation passed; Pages artifact `15819151553` (1,423,424 bytes) and Deploy to GitHub Pages step succeeded.
- Post-merge data hashes remain: `discovery.json=9392e387c170f03a71cce4c56bb47bc6637d2156`, `photo-candidates.json=76c0919f93a93602f6818cf4616ca03ec5a727a0`, `photos.json=5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`, `videos.json=058db69343c9b27b3875b7327a7557a015cd858d`. Discovery has 1,443 rows; largest shared-thumbnail group remains 273; photo candidates 38 (37 `pending-review`, 1 `published`), curated photos 8, videos 35. Recent/historical candidate split remains 18/20.
- Protected PRs #182/#180/#92/#93/#94 remain open and unmerged. No protected PR or data review state was changed.
- Monitor workflow 440380276 remains active/read-only but had no observed runs in the complete 1,078-run inventory at this checkpoint, so no output was available. Its next cron minute is 16:47 KST. Missing-run cause remains **UNCONFIRMED**.
- The 17:17 KST Photo schedule remains future at this checkpoint. Do not use the 15:50 early run as its substitute. After the slot, verify event, run-head cron, timestamp, bot downstream dispatch, `search_pack=photo`, run-log, pack index 3, exact Production checks, data commit, artifact and Pages independently.


## 2026-12-04 16:44 KST — Verified video registration and photo license-review candidate

- Added one historical broadcaster-official fancam to `data/videos.json`: `jqWrtXAmJaM`, KBS Kpop `[K-Fancam] ... KNOW ABOUT ME ... 250321`, published 2025-03-21. YouTube search metadata identifies KBS Kpop as the verified uploader; the direct watch URL and thumbnail preview were confirmed. No video or image file was copied. Video count increases 35 → 36.
- Added one 2026-09-11 Haewon airport image from Wikimedia Commons to `data/photo-candidates.json` only. Its file page states CC BY 4.0 but is explicitly marked `License review needed`; therefore it remains `pending-review` and is **not** in `data/photos.json`. Candidate count increases 38 → 39; pending-review 38, published 1; historical candidates increase 20 → 21 while recent candidates remain 18.
- Additional recent fan-cam leads were found on public pages: solo `rKLuDKoVe68` (261128 HEAVY SERENADE) and duo `yEvJc_b0wQM` (261127 Sing to the Moon). Both remain unverified uploader candidates and are not promoted into `data/videos.json`. A separate 261201 fan-edit lead was excluded because the source describes it as an edit and cites a third-party source, not an original fancam.
- Added data-contract coverage to ensure the new KBS video is classified as broadcaster-official and the Commons image stays pending review until its license status is resolved.
- No photo is formally registered from the Commons candidate, no review state is auto-promoted, and the 273 legacy shared-image records remain protected.


## 2026-12-04 16:49 KST — PR #203 content merge, Production and Monitor checkpoint

- PR #203 merged at `c20bc4de017cf53698ee065daa2a6de2ddb9b29f`. Exact PR head `143f372a2f2d9c7cf484622935e8cb35faba1457` passed CI run #47291934089: 348/348 tests, 0 failures; `npm run validate` passed. Validator confirmed `data/videos.json` has 36 schema-valid entries, `data/photos.json` 8, `data/discovery.json` 1,443, and run logs 257.
- One historical KBS Kpop verified fancam `jqWrtXAmJaM` is now formally registered as `broadcaster-official` (published 2025-03-21): https://www.youtube.com/watch?v=jqWrtXAmJaM. Video count 35 → 36. No media binary was copied.
- One Wikimedia Commons image candidate dated 2026-09-11 is recorded only in `data/photo-candidates.json` as `pending-review`. Its file page says CC BY 4.0 but also explicitly marks `License review needed`; it is not in curated `data/photos.json`: https://commons.wikimedia.org/wiki/File:11092026_Haewon_NMIXX_Airport_Departure_1.jpg. Candidate count 38 → 39 (38 pending-review, 1 published; 18 recent, 21 historical); curated photos remain 8.
- Two recent public fan-cam leads remain unverified and are not registered: solo `rKLuDKoVe68` (261128 HEAVY SERENADE) and duo `yEvJc_b0wQM` (261127 Sing to the Moon). The 261201 edit was excluded as derivative fan-edit content. No automatic candidate promotion occurred.
- Production #47292054751 ran after the data merge as `event=push`, actor `UForPel`, and completed with Actions conclusion `success`. The run-log collection status is **partial**, not full success: Google News RSS query `오해원 팬미팅 기사` returned HTTP 429 (no retry); Bing RSS succeeded; validation passed. Data commit `d47a3e2d4bb29e76c14d0bd8d5ce5a540344a4c3`, run-log finalization commit `bc666fc3cd1b55544bdb63da81f29af8843930ae`. Pages deployment succeeded; artifact `15820895001`, 1,444,082 bytes.
- Post-merge data still has 1,443 discovery rows and the largest shared-thumbnail group of 273. The 273 legacy shared-image records and all review states remain protected.
- Monitor workflow `440380276` is active and read-only but still has no execution in Actions inventory as of 16:49 KST; therefore no actual workflow output exists. A separate read-only recomputation from the live Production schedule history would report: cron `17 * * * *`, expected slot `2026-12-04T07:17:00Z`, last scheduled Production run `47277893279` at `05:59:40Z`, current checkpoint `07:49:16Z`, execution age 109m36s, 90m threshold, gap 19m36s, status `gap`. This is **not** an actual Monitor workflow output. Missing Monitor execution cause remains **UNCONFIRMED**.
- The Video and Photo dispatcher workflows were each introduced with their current cron expressions in their first file commits; repository path history shows no prior cron expression to explain the early runs. This narrows repository-side hypotheses but does not prove the scheduler cause. Keep the cause **UNCONFIRMED**; do not alter cron.
- The 2026-12-04 17:17 KST Photo slot remains future at this checkpoint. The 15:50 early run is not a substitute. Verify the actual post-slot dispatcher event, exact timestamp, downstream `workflow_dispatch`, bot actor, `search_pack=photo`, run-log, `searchPack=3`, tests, data commit, artifact and Pages separately.
- Protected PRs #182/#180/#92/#93/#94 remain open and unmerged.


## 2026-12-06 — Free external RSS signal gate design

- Live main at audit: `4815f5f0c1464b7318a8773f7b43ccb9d3d5db31`; requested baseline `8af612799bfa207db8e0298b5cfc014806e168b4` is an ancestor.
- Inspected all 1,105 Actions runs (12 pages), current open PR list, the seven operating documents, current Production workflow, Photo/Video dispatchers, Monitor workflow, Cloudflare dry-run workflow, Worker source, Wrangler config and source policy.
- Latest inspected Production #707 (`47605873436`) completed tests, validation, data commit and Pages deployment; run-log is `partial` due two Bing RSS queries receiving redirected HTML (HTTP 200, `text/html`). Existing hourly cron remains `17 * * * *`.
- Current Cloudflare Worker only dispatches a dry-run workflow twice daily; it does not fetch RSS or perform collection. No production external trigger exists.
- Added design-only plan: 15-minute initial signal, optional 5-minute expansion after 7-day evidence, separate bounded RSS metadata ingestion, ETag/digest deduplication, source cooldown/429 backoff, Durable Object lease/outbox, shared Actions concurrency, run-state acknowledgement and replay recovery.
- Free-plan documented ceilings were checked: Workers 100,000 requests/day, 10 ms Cron CPU, 5 Cron Triggers/account; Workers KV 100,000 reads/day and 1,000 writes/day but eventual consistency; SQLite Durable Objects Free allocations documented separately. No Cloudflare account-specific quota was inspected.
- Gemini API is not used. Existing RSS permissions remain unchanged. No source, data, code, workflow, secrets, Cloudflare deployment or production dispatch changed.
- PR #182, #180, #92, #93 and #94 were not modified. No data files were touched; 273 legacy records and review states were therefore not changed by this documentation-only branch. A post-change data comparison is not applicable until code/data changes are proposed.
- Verification boundary: documentation only. Tests/CI are expected on the docs PR; no live Worker, 15-minute poll, 5-minute poll or ingestion has been tested.


## 2026-12-06 — RSS signal mock implementation checkpoint

- Starting main: f25f80d7a3597a79f310a214806c8c13e304c683; implementation branch: feat/mock-rss-signal-coordinator-20261206.
- Added mock-only Durable Object coordinator and Worker adapter plus 19 unit tests. Targeted local suite: 19/19 passed.
- Test coverage: exact existing query allowlist parity, invalid feed/source/query rejection, ETag/304, changed ETag, item deduplication, 429 Retry-After, 5xx backoff, 401 authorization stop, timeout, malformed/redirect/oversized RSS, Production-active deferral, outbox backlog poll pause, outbox replay, workflow in-progress polling, lease expiry and disabled runtime.
- Runtime remains closed: no Wrangler binding, DO migration, Cron Trigger, Cloudflare deploy, secret, GitHub App, real RSS request or GitHub dispatch. Existing Production cron/concurrency untouched.
- No data files changed; 273 legacy records and photo-review state were not touched. Exact-head CI pending PR creation.


## 2026-12-06 — PR #207 merged; mock-only signal implementation verified

- Main code merge: d5fe67fccc385144c131ae9b60eab08cd1ad0e7d. SESSION_LOG follow-up commit: b5dc22ab7fe7939aa57f331345844e9f52c5d6be.
- PR #207 exact-head CI #47615153194 passed: 367/367 tests, 0 failures, archive data validation passed.
- Added disabled-by-default Worker/DO code and 19 focused tests. No Wrangler binding, DO migration, cron, deployment, secret, real RSS poll or GitHub dispatch.
- Only code/tests/docs changed; no data paths. 273 legacy records and photo review state remain untouched.
- Latest inspected Production remains #707 / 47605873436; Pages artifact 15969531441 unchanged. No Production run or Pages deployment was expected from the merge because changed paths are ignored by the Production push trigger.


## 2026-12-06 — SQLite-backed Durable Object compatibility and 15-minute dry-run readiness

- Rechecked current main `1f41fbf5619d799e491543354ac8a0aeda35913f`, all seven operating documents, all 1,116 Actions runs across 12 pages, open PRs, Production workflow/run, run-log and Pages artifact. Open PRs #182/#180/#94/#93/#92 remain untouched.
- PR #207 is merged at `d5fe67fccc385144c131ae9b60eab08cd1ad0e7d`; exact final PR HEAD `a22917358d89298165ac70d9e5af67d9c7058cf1` passed CI #47615153194 (367/367 tests and archive validation). Current main is the documentation follow-up `1f41fbf5619d799e491543354ac8a0aeda35913f`.
- Latest Production remains #707 / run `47605873436`, event=schedule, cron `17 * * * *`. Actions job, tests, validation, data commit and Pages deploy succeeded; the schema 1.2.0 run-log is correctly `partial` because two Bing requests returned redirected HTML (HTTP 200, `text/html`). Pages artifact `15969531441` exists, is not expired, and is 1,512,506 bytes.
- All Actions inventory pages were checked: 1,116 runs over 12 pages; event totals are pull_request=363, push=695, schedule=49, workflow_dispatch=9. This is an inventory count, not a claim that all runs succeeded.
- Cloudflare official docs confirm Workers Free: 100,000 requests/day, 10 ms CPU per Cron/HTTP invocation, 128 MB memory, 50 subrequests/invocation and 5 Cron Triggers/account. SQLite-backed Durable Objects are supported on Free; current documented limits are 100,000 DO requests/day, 13,000 GB-s/day, 5 million SQL rows read/day, 100,000 rows written/day and 5 GB total account storage. SQLite-backed DO supports async KV methods and `storage.transaction()`; the transaction callback's legacy `txn` object is obsolete for SQLite, so operations should use `state.storage` directly inside the callback.
- Found and corrected the mock coordinator's use of the transaction callback argument. It now calls `this.state.storage.get/put/delete` inside `storage.transaction(async () => ...)`, which matches the documented SQLite-backed API. Added a SQLite-style mock storage test for lease acquire/release and source-state update.
- GitHub App permission proof: workflow dispatch endpoint requires repository `Actions: write`; workflow-run listing requires `Actions: read`; write includes read. Proposed App scope is installation limited to `UForPel/haewon-archive`, `Actions: write` only (mandatory `Metadata: read` remains implicit). No Contents, Workflows, Administration, Secrets or Pages permission is needed by the App. The later ingestion workflow uses its own `GITHUB_TOKEN` with only `contents: write`, `pages: write`, and `id-token: write` for deterministic data commit and Pages deploy; no broad PAT.
- 15-minute dry-run target: 96 scheduled ticks/day, up to 3 sequential approved RSS requests/tick, 8-second network timeout per feed, 256 KiB response cap, 20 items/feed, 32 items/batch, 48 KiB payload, one outstanding outbox batch, at most 12 dry-run dispatches/day and at least 30 minutes between dispatches. Measure Worker and DO CPU separately; require p95 <7 ms over 7 consecutive days and zero lost/duplicate signals, no dispatch during Production queued/running windows, and correct 429 cooldown. Account-wide Cron headroom and current account usage remain unverified.
- Separate future `rss-signal-ingest.yml` design: `workflow_dispatch` only; inputs `signal_id` and bounded metadata JSON; strict schema/source/HTTPS allowlist revalidation; shared concurrency `haewon-archive-pages` with `cancel-in-progress: false`; no full Production collector invocation; deterministic dedupe ledger and append-only sanitized run log; update only approved discovery metadata. Never mutate `photos.json`, `photo-candidates.json`, curated videos or review states, and never auto-promote pending-review. App preflight checks Production queued/running; if a pending run is displaced, retain and replay the same outbox signal ID.
- Newly identified storage concern: failure events are currently appended without a retention bound. Before any live 15-minute phase, define bounded retention/compaction and preserve a verifiable digest so SQLite storage cannot grow indefinitely.
- Runtime boundary: no Wrangler binding, SQLite migration, new Cron, Worker deployment, account access, secret, GitHub App installation, live RSS poll, dispatch, workflow or data write was performed. Existing hourly Production and current dry-run Worker configuration were not changed. The new RSS Worker/DO remains disabled; mock tests are not live runtime proof.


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


## 2026-12-14 — Trusted-head Merkle recovery
- Mock-only independent trusted-head record, Merkle root/inclusion proof, append-only CAS contract and read-only recovery classification implemented on feature branch.
- PR #210 bounded audit and publisher recovery preserved. No external runtime/service connected. Exact-head CI, merge, Production and Pages pending; actual Free quota/usage unverified.

- Latest prior CI run 49230742894 passed on exact SHA 6954b7643c349c763c02758a69f71ad58d1861ab (395/395 tests and committed data validation). Subsequent recovery classification hardening added explicit divergent-history handling and a regression test; the updated HEAD is awaiting its own exact-head CI. Do not treat the earlier green run as validation of later commits.


## 2026-12-14 — Trusted-head Merkle recovery merged
- PR #216 merged: `68138b002622f50f2607f4dbec3115a8d75c4111`. Exact PR HEAD `a45aae617bae9a22513dc71540e90dad7149cf99` passed Actions `49230969633`: 400/400 tests, 0 failures, committed archive-data validation passed.
- Added a Mock-only independent trusted-head envelope, domain-separated Merkle root/inclusion proof, prefix binding, append-only CAS contract, idempotent publication and read-only recovery classifications. PR #210 bounded audit and publisher recovery unchanged.
- No post-merge check run exists for the squash SHA; PR verification is pull_request-only. No Production/Pages run was triggered by markdown/cloudflare-only paths. Latest prior Production #737 / `49216976162` and Pages deploy succeeded.
- Protected PRs remain open and untouched; 273 legacy images, thumbnail metadata and all review states preserved. No external service/Cloudflare integration or deployment. Actual Free quota/usage unverified.


## 2026-12-14 — Trusted-head consistency and CAS hardening
- Feature branch adds v1 transparent Merkle consistency proof, complete trusted-head chain verification, CAS competing-writer handling and ambiguous-ack retry reconciliation. Proof size is O(n), not compact.
- Mock tests cover proof tampering, forked history, concurrent writers, duplicate replay and response loss after commit. PR #210 bounded audit and publisher recovery unchanged.
- Exact-head CI, PR review and merge pending. No external runtime or account access; actual Free quota/usage unverified.

- PR #217 final exact HEAD `cd02997c21dba6dfb83037b3a66f0f66203b5614` passed Actions `49232295157`: 407/407 tests, zero failures, committed-data validation success. Every history reread is now bound to the supplied checkpoint prefixes. PR open; merge pending.


## 2026-12-14 — PR #217 merged
- PR #217 merged: `f34b4ed245fdcaa71ca916468c8ea9161e21eaee`. Exact PR HEAD `3a43878cdfe4a3a7ac7e0b6cbe2887aa25459599` passed Actions `49232586579` (408/408 tests; committed archive-data validation passed).
- No post-merge check run exists for the squash SHA. Latest Production #737 and its unexpired Pages artifact predate this PR; no deployment was triggered by this change.
- Protected PRs remain open and untouched. PR #210 bounded audit, publisher recovery, 273 legacy images, thumbnails and review states preserved. External services remain inactive; actual Free quota/usage unverified.
