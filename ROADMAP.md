# Roadmap

## MVP stabilization
- [x] Build responsive static archive UI
- [x] Preserve existing NMIXX video records; disable YouTube Atom polling after robots/terms audit
- [x] Preserve historical video records and deduplicate by video ID
- [x] Add unit tests and JSON validation
- [x] Run collection twice daily
- [x] Configure and successfully deploy GitHub Pages
- [x] Add working recent-7-day and date-range filters
- [ ] Improve member relevance tagging without scraping or unsupported API use

## Photo link library
- [x] Add photo source-link registration form
- [x] Store drafts in the current browser
- [x] Import and export photo metadata as JSON
- [x] Validate HTTPS URLs, required fields, dates, and duplicate links
- [x] Display saved-repository links separately from browser-only drafts
- [ ] Add a simpler guided publishing workflow for updating data/photos.json
- [ ] Consider shared registration only if a safe, free, no-secret backend becomes available

## Governance and automation foundation
- [x] Add persistent ChatGPT project memory and operating rules
- [x] Define Gemini responsibilities and prohibited actions
- [x] Add protected security and collection policies
- [x] Add initial search strategy and classification rules
- [x] Add policy changelog and target JSON schemas
- [x] Enforce archive-record JSON Schema in the validator and add tests
- [x] Add operational run logs and enforce the run-log schema (success-path verified; failure-path incomplete)
- [ ] Verify Gemini API features, quotas, pricing and data terms
- [ ] Verify external scheduler and secure trigger gateway
- [ ] Implement Gemini-assisted permitted public discovery
- [ ] Implement evidence-based constrained policy updates
- [ ] Start external scheduler only after dry-run and security tests pass

## Next — prioritize actual user value
- [ ] Implement Haewon Daily from permitted official sources with change detection and original links
- [ ] Expand video discovery beyond the official feed through permitted public sources
- [ ] Add source health and per-run collection history
- [ ] Add additional official sources only when they provide supported public feeds or documented access
- [ ] Expand fan-video discovery only through sources whose automated access is permitted

## Explicit non-goals
- Copying or rehosting copyrighted photos/videos without permission
- Bypassing platform login, access controls, rate limits, or anti-bot measures
- Claiming comprehensive coverage of all Haewon appearances
- Letting Gemini rewrite application code, workflows, schemas, validators or security rules


## UI reliability
- [x] Persist a button/action inventory and UI implementation requirement in `BUTTONS_AND_ACTIONS.md`.
- [x] Add static regression checks for required primary controls.
- [ ] Add behavior tests for generated pagination/category controls and photo actions.
- [x] Guard new thumbnail enrichment against assigning the same image URL to multiple records; report assigned vs duplicate-rejected outcomes.
- [x] Persist selected article OG/Twitter image candidate evidence even when duplicate assignment is rejected.
- [x] Measure URL-unique thumbnail assignment and unique coverage; label as URL metrics, not image quality.
- [ ] Persist resolved publisher article URL and compare candidate host provenance without bypassing access restrictions.
- [ ] Build reviewed source reliability labels and visual relevance sampling before any trust score.
- [x] Track thumbnail source metadata for RSS and article OG/Twitter candidates; expose enrichment outcome and source provenance in the quality dashboard.
- [ ] Manually verify mobile tap targets, focus/keyboard and live deployed controls.

## Thumbnail provenance follow-up — 2026-11-24
- [x] Add article-ID RSS vs OG/Twitter candidate comparison metrics (RSS-only, meta-only, both, URL overlap, source/host counts, meta found/assigned rate).
- [x] Add non-destructive repeated-URL review groups with source/article evidence; never auto-delete/replace.
- [x] Render comparison and review summaries in discovery quality dashboard.
- [x] Add comparison module unit tests; isolated run passed 3/3.
- [ ] Run full test suite and CI/Pages; repair failures.
- [ ] Inspect mobile layout, focus/tap-target and deployed dashboard behavior.
- [ ] Data limitation: historical records lack RSS candidate metadata, so current RSS-vs-meta comparison is not yet representative; new collection runs should accumulate comparable candidates.

- [x] Fix escaped-newline syntax issue discovered during code review in comparison/metrics modules; fetched source confirms no literal escape sequences remain.
- [ ] Execute tests and inspect generated comparison metrics in CI; unverified due network/Actions visibility.
## Thumbnail pipeline — CI repair and next measurement stage (2026-11-24)
- [x] Fix `quality-metrics.mjs` output-string syntax error found by Actions.
- [x] Restore `repeatedUrlGroups` and `repeatedItems` metrics required by existing tests.
- [x] Verify full CI #489: 86 tests pass; collection, validation, run log, data commit and Pages deployment pass.
- [x] Persisted metadata candidate evidence on 12 sampled article records; current evidence is 12 metadata-only and 0 RSS candidates.
- [ ] Increase candidate diversity beyond repeated Google-hosted `og:image` responses; inspect allowed RSS/structured image sources and test against real articles.
- [ ] Add a human-labeled article-image suitability review queue and measured accuracy/coverage; URL uniqueness is not image relevance.
- [ ] Keep the 273-record repeated-URL group intact until human review; no automatic deletion or replacement.

## RSS image candidate and review cycle — 2026-11-24
- [x] Parse RSS Media RSS, image Enclosure, description HTML and content:encoded image markup.
- [x] Parse OG/Twitter, og:image:secure_url, link rel=image_src, itemprop=image and JSON-LD image properties.
- [x] Keep candidate source and priority separate; preserve article-specific candidate arrays and metadata fetch provenance.
- [x] Record aggregate RSS response image-tag diagnostics without persisting raw RSS bodies.
- [x] Add article-level image candidate review labels, browser-local persistence and JSON export/import.
- [x] Add review coverage, candidate suitability precision and selected-thumbnail precision calculations.
- [ ] Repair/verify latest Actions run and Pages deploy.
- [ ] Inspect the next live rssImageSignals result to determine whether Google News RSS items actually contain image tags or only text/link descriptions.
- [ ] Collect enough article-specific human labels before interpreting precision; no visual suitability accuracy is currently known.
- [ ] Review the 273-item repeated URL group without deleting or replacing images automatically.
- [ ] Manually inspect the deployed mobile review UI and local-storage import/export flow.


## Live RSS evidence and Google News wrapper isolation — 2026-11-24
- [x] Measure image-bearing structures in actual Google News RSS responses without retaining raw feed bodies.
- [x] Confirm 227 RSS items yielded zero Media RSS, image Enclosure, content:encoded or description image tags.
- [x] Confirm publisher metadata fetches remained on news.google.com; 12/12 returned wrapper-only metadata with the same Google-hosted OG image.
- [x] Keep wrapper metadata as provenance evidence but exclude it from publisher-image candidate comparison and automatic assignment.
- [x] Verify run #521 full tests, collection, validation, data commit and Pages deployment.
- [x] Verify the latest resolved-host provenance commit in Actions #525; unit tests and Pages deployment succeeded.
- [ ] Review article-level candidates manually; suitability precision remains unmeasured until labels are entered.
- [ ] Manually inspect mobile review UI and JSON import/export.
- [x] Preserve all 273 records in the repeated-URL group; no automatic deletion/replacement.


## Explicit publisher URL gating and human review measurement — 2026-11-24
- [x] Preserve RSS publisher/source site URL independently of article URL.
- [x] Populate publisherArticleUrl only from explicit HTTPS article link/GUID; never infer article URL from a publisher homepage or decode Google News redirect tokens.
- [x] Restrict metadata fetching to explicit publisherArticleUrl and preserve final host/provenance.
- [x] Persist source provenance through candidate merges and show source status on article review cards.
- [x] Add JSON schema validation and localStorage import/export for article-specific image review labels.
- [x] Load committed data/thumbnail-reviews.json into quality metrics; report candidate and selected-thumbnail precision separately.
- [x] Resolve quality metric key collision between thumbnailReview group audit and thumbnailReviewMetrics.
- [x] Actions #537 green: 112/112 tests and Pages deploy succeeded.
- [ ] Perform real-browser visual/mobile review and exercise UI controls.
- [ ] Collect human review labels; no accuracy/precision claim until reviewed samples exist.
- [ ] Investigate an independent permitted source for direct article URLs, since RSS source URL fields are site-level URLs only.


## 2026-11-24 — Bing RSS and human-review workflow
- [x] Compare free publisher RSS/Atom, Bing News RSS, Google News RSS and official public search-result paths.
- [x] Add strict Bing explicit HTTPS destination extraction with provenance; retain Google wrapper isolation.
- [x] Record article URL source counts, publisher hosts, discovery wrapper hosts and separate wrapper-only historical metadata hosts.
- [x] Add review next-unreviewed shortcut and auto-save when selecting a label.
- [x] Actions #543: 116/116 tests; collection, validation and Pages deploy succeeded.
- [ ] Verify the deployed mobile page visually and exercise localStorage and JSON file import/export in a real browser.
- [ ] Continue human labeling; do not report precision/accuracy until reviewed samples exist.
- [ ] Investigate publisher-specific official RSS/Atom feeds where they expose direct article links; keep each feed URL and publisher site URL separately.


## 2026-11-24 — Conversation continuity UX
- [x] Persist exact one-tap ChatGPT recursive-improvement prompt and label in operating rules.
- [x] Add ChatGPT conversation action to button inventory with behavior and regression requirement.
- [x] Require the assistant to include the working action after each substantial project response.
- [ ] Confirm CI and Pages after this documentation-only change.


## 2026-11-24 — Human review queue correction
- [x] Correct orphaned review shortcut: integrate into the module actually loaded by `index.html`.
- [x] Search all current filtered/sorted candidates across pages; jump to and focus the next unreviewed image.
- [x] Save labels immediately on selection using the existing validated localStorage path.
- [x] Add unit tests for queue order, HTTPS filtering and duplicate image candidate handling.
- [ ] Verify Actions and Pages after this implementation.
- [ ] Perform real-browser mobile rendering, localStorage reload and JSON file import/export round-trip when browser automation is available.


## 2026-11-24 — Latest review queue and source audit
- [x] Actions #546: 119/119 tests and GitHub Pages deploy passed.
- [x] Cross-page review queue integrated in loaded discovery view; selection auto-saves; integration regression test added.
- [x] Compare official SBS News, Sports Khan, MK and ETNews RSS offerings and document reuse/transport constraints.
- [x] Keep feeds with unverified reuse terms or HTTP-only feed endpoints out of the public collection pipeline.
- [ ] Add a publisher RSS only after validating item-level HTTPS links, feed stability, image fields, and explicit reuse terms.
- [ ] Inspect failed/missing article metadata fetches by host; do not infer absence of image metadata from fetch failures.
- [ ] Run real-browser mobile and review JSON/localStorage checks when a browser automation environment is available.
- [ ] Collect human labels; precision remains unmeasured until real labels are saved/exported and included in the repository's review dataset.


### Official feed gate (2026-11-24)
- SBS News entertainment RSS: `https://news.sbs.co.kr/news/SectionRssFeed.do?sectionId=14&plink=RSSREADER` — personal non-commercial scope only.
- Sports Khan entertainment RSS: `https://sports.khan.co.kr/rss/entertainment` — personal subscription; public redistribution requires permission.
- MK culture/entertainment RSS: `https://www.mk.co.kr/rss/30000023/` — endpoint published; usage terms and item-level links still need validation.
- ETNews latest RSS: `http://rss.etnews.com/Section901.xml` — HTTP endpoint, not accepted in HTTPS-only pipeline.
- [ ] Validate item-level RSS link fields and publisher permissions before integration; no public feed content should be copied or redistributed without a clear permitted basis.
- [x] #547: 120/120 tests, collection/validation/data commit/Pages deploy succeeded.


## 2026-11-24 — Actions #548 final baseline
- [x] #548 passed 120/120 tests and Pages deployment.
- [x] Latest baseline refreshed: 658 discovery records; 36 direct HTTPS article URLs; 41 Bing RSS candidates; 4/4 query success.
- [x] Thumbnail baseline: 299 with thumbnails; 27 unique URLs; 273 records still share one legacy URL.
- [x] Review queue baseline: 362 eligible, 0 reviewed; accuracy remains unmeasured.
- [ ] Prioritize diagnosing why 10 publisher metadata attempts yielded 0 image candidates (7 no candidate, 3 failed), segmented by host and response outcome.
- [ ] Collect real human labels through the cross-page queue and export/import workflow.
- [ ] Perform real-browser interaction checks when browser automation is available.

## Next priorities after metadata backoff
- [x] Preserve publisher metadata fetch status/errorCode/statusCode/final host/timestamp.
- [x] Back off known no-image and forbidden/not-found/rate-limited URLs instead of re-fetching each collection run.
- [x] Report metadata outcome by publisher host and final redirect host.
- [ ] Add per-host sample review of the 273-item repeated Google-hosted thumbnail group; retain all URLs and records until human review.
- [ ] Collect actual human review labels (currently 0) before making image relevance or classification accuracy claims.
- [ ] Validate direct item links and reuse terms for any official publisher RSS before integration.
- [ ] Perform real-browser responsive and local JSON import/export checks when browser automation is available.

## 2026-11-24 — #552 measured outcome
- [x] #552 passed 125/125 tests and completed collection, validation, data commit and Pages deploy.
- [x] Retry backoff worked: 3 previous 403/forbidden URLs were skipped; one alternate Sports Khan article yielded one new unique thumbnail.
- [x] Latest baseline: 662 records, 38 explicit HTTPS article URLs, 301 thumbnails, 29 unique URLs, 273 records still sharing the dominant legacy URL.
- [x] Per-host candidate and assignment rates are exposed in the UI.
- [ ] Manually review the repeated 273-record image group and candidate relevance; no human labels exist yet.
- [ ] Validate real browser/mobile layout, persistence and JSON file transfer.

## Actions #553 checkpoint
- [x] 126/126 tests; collection, validation, data commit and Pages deploy succeeded.
- [x] Current baseline refreshed: 664 records, 38 direct HTTPS article URLs, 40 Bing candidates, 301 thumbnails, 29 unique URLs.
- [x] Retry backoff prevented unnecessary repeat requests in this run (0 due attempts).
- [ ] Obtain human labels for 369 eligible thumbnail candidates.
- [ ] Investigate and review the 273-record repeated thumbnail group without automatic deletion.
- [ ] Real-browser/mobile and JSON/localStorage interaction testing remains open.

## Final checkpoint — Actions #554
- [x] 126/126 tests and Pages deploy passed.
- [x] Final metrics refreshed: 664 items, 38 direct HTTPS article URLs, 41 Bing candidates, 301 thumbnails, 29 unique URLs, 273 repeated uses.
- [ ] Human review 0/369; accuracy remains unmeasured.
- [ ] Browser/mobile and JSON/localStorage interactions remain unverified.

## Actions #555 data follow-up
- [x] 126/126 tests, collection, validation, data commit and Pages deployment passed.
- [x] Google RSS source diagnosis refreshed: 328 items, 325 site-level source URLs, 0 direct article URLs, 0 RSS image signals.
- [ ] Investigate Bing RSS non-RSS response for query "해원 엔믹스" using only later normal scheduled retries; current run was 3/4 successful, 30 candidates.
- [ ] Keep 273 repeated image assignments intact until human review; 369 review candidates remain unreviewed.
- [ ] Browser/mobile and local persistence/file-picker verification remains open.


## 2026-11-24 — Repeated-thumbnail review and explicit metadata boundaries
- [x] Diagnose the 273-record dominant image group from actual discovery records: all 273 are Google News RSS rows with no direct article URL, image source, provenance or metadata-fetch evidence.
- [x] Keep all 273 legacy image assignments unchanged; no automatic deletion or replacement.
- [x] Fix the discovery-view search-count reference that read q outside its declaration scope; add a regression guard.
- [x] Add a dedicated repeated-image disclosure panel with one shared preview, per-article labels, search and next-unreviewed navigation.
- [x] Keep review labels article-specific; do not propagate one judgment across the group.
- [x] Restrict news-to-video sync to explicit HTTPS YouTube URLs in public item metadata; remove Google News wrapper redirect following and validate YouTube hostnames.
- [x] Confirm final explicit-URL changes with Actions #560: 131/131 tests and Pages deployment succeeded.
- [ ] Obtain actual human labels for the 369 eligible candidates; accuracy remains unmeasured until labels exist.
- [ ] Inspect live browser rendering, mobile layout, keyboard focus, localStorage reload and JSON file transfer.


## Final verification — 2026-11-24
- [x] Actions #557: 130/130 tests; collection, validation, data commit and Pages deploy succeeded.
- [x] Actions #560: 131/131 tests; final explicit-URL code, collection, validation, data commit and Pages deploy succeeded.
- [ ] Manual browser/mobile, keyboard focus, localStorage and JSON file-picker/download checks remain outstanding.
- [ ] Human labels still needed for 369 candidates; no relevance precision claim is permitted before review.


## Latest operational checkpoint — Actions #562 (2026-11-24)
- [x] 131/131 tests, 0 failures; collection, validation, data commit and Pages deployment succeeded.
- [x] Confirmed Google News RSS 4/4 but no item-level article URLs or image signals in 260 items; Bing RSS 4/4 with 41 candidates.
- [ ] Human review remains 0/369; obtain labels before claiming thumbnail relevance precision.
- [ ] Manual browser/mobile and local JSON persistence/file-picker checks remain open.


## 2026-11-25 — Provenance and URL metric integrity
- [x] Verify Actions #562 run ID 45404066050: 131/131 tests, collection, validation, data commit, Pages artifact and deployment succeeded.
- [x] Separate discovery-link coverage from explicit HTTPS publisher article URL coverage (38/666).
- [x] Correct thumbnail provenance accounting to exclude records without thumbnails.
- [x] Display unverified legacy assignments and missing thumbnails separately.
- [x] Add regression tests for article URL coverage and provenance denominators.
- [ ] Verify this change set in Actions and confirm generated metrics.
- [ ] Human-review the 273 repeated URL group without deletion or bulk labels.
- [ ] Perform real-browser/mobile, keyboard, localStorage and JSON transfer checks.


## 2026-11-25 — Verified recovery and next cycle
- [x] Fix stale dashboard structural assertion; #566 confirms 133/133 tests.
- [x] Verify YouTube + RSS discovery, improvement cycle, quality generation, archive validation, data commit and Pages deployment in Actions #566.
- [x] Compare 38/666 (5.7%) -> 53/682 (7.8%) explicit HTTPS publisher URLs; confirm Google News 0/629 and Bing RSS metadata origin for all 53.
- [x] Compare thumbnails 301/666 -> 312/682; retain 273 unverified legacy repeated assignments; do not auto-delete/replace.
- [x] Correct run-log push trigger normalization and schema/test; PR #3 merged.
- [x] Verify push-trigger regression in Actions #567 (133/133); persisted run log records `github_push`.
- [ ] Expand operational run log to report news source outcomes separately from YouTube collector status.
- [ ] Review repeated 273-image group per article; collect human labels before estimating precision.
- [ ] Browser/mobile, keyboard, localStorage and JSON transfer checks remain manual and unverified.
- [ ] Prioritize explicit publisher URL metadata and article-specific image metadata on sources where public metadata already exposes these fields; no wrapper token decoding or access-control bypass.

- [x] Verify Actions #567 data validation, data commit, Pages artifact and deployment.
- [x] Recheck article URL and thumbnail metrics after the second bounded enrichment pass.
- [ ] Continue publisher-host sampling using only explicit public metadata; improve source coverage without wrapper decoding.
- [ ] Human-review the 273-record repeated-image group per article; no automatic deletion or bulk labeling.
- [ ] Expand run log to include news source outcomes separately from the YouTube collector summary.
- [ ] Complete manual browser/mobile, keyboard, localStorage and JSON import/export checks.


## 2026-11-25 — Product UX correction
- [x] Identify root cause of noisy article view: internal diagnostics, provenance, relevance scores and review controls were rendered inline for every article.
- [x] Move quality diagnostics, review tooling and per-article image candidate review behind collapsed disclosures by default.
- [x] Remove RSS URL and internal relevance/completeness score from public article cards; retain title, category, source and date.
- [x] Add regression checks for the clean reading view.
- [ ] Verify new UI commit in Actions and Pages.
- [ ] Inspect the deployed page on a real mobile browser; CI alone is not visual QA.
- [ ] Improve the actual content result mix: obtain verified article-specific thumbnails and meaningful human labels; do not count repeated legacy image assignments as distinct content wins.


## 2026-11-25 — Article-first discovery correction
- [x] Verify PR #6 and Actions #570/#571: both green, 134/134 tests, Pages deploy succeeded.
- [x] Inspect all 699 discovery records and quantify the article/video split and title-match scopes.
- [x] Identify raw RSS HTML/anchor URLs in 644 descriptions as the direct cause of code-like card text.
- [x] Identify that 185 video/fancam candidates were mixed into the article list.
- [x] Fix category filter mounting; it was defined but never invoked.
- [x] Sanitize article titles/descriptions; remove tags and embedded URLs from the reading surface.
- [x] Default to 426 Haewon-title-match article candidates; expose NMIXX-title-match (440) and all-article (514) scopes.
- [x] Hide the 273-record unverified shared legacy thumbnail from individual article previews without deleting records or review evidence.
- [x] Add deterministic relevance-scope metrics and regression tests.
- [ ] Verify this branch in Actions and deploy to Pages.
- [ ] Inspect actual mobile browser rendering, keyboard focus, and title links.
- [ ] Obtain human review labels before claiming article relevance or thumbnail precision.
- [ ] Continue collecting explicitly identified publisher article URLs and per-article image metadata from public RSS/meta fields only.


## 2026-11-25 — Prefer verified original articles by default
- [x] Measure explicit publisher article URL availability inside the article-only dataset: 54 verified publisher articles, 48 with Haewon/해원 in the title.
- [x] Change default view to verified Haewon publisher articles (48), not the wider 426 title-match candidate set.
- [x] Preserve broader Haewon/NMIXX/all-article candidate scopes as opt-in filters.
- [x] Reject HTTP, Google wrapper, root-only and credential-bearing URLs from the verified scope.
- [x] Add quality metrics and regression tests for verified article counts and scope behavior.
- [ ] Verify this refinement in Actions and Pages.
- [ ] Perform real browser/mobile visual QA; not available in the current work environment.


## 2026-11-25 — Measure verified article thumbnail coverage
- [x] Verify PR #8 default-scope deployment in Actions #577: 139/139 tests, full workflow and Pages deploy succeeded.
- [x] Audit latest verified Haewon scope: 49 articles, 39 with provenance-backed thumbnails, 10 without.
- [x] Keep provenance coverage distinct from visual relevance/precision.
- [x] Add generated quality metrics for verified publisher/Haewon article thumbnails with recorded source provenance.
- [x] Expose the counts in the collapsed diagnostics.
- [ ] Verify this metrics change in Actions and Pages.
- [ ] Obtain human thumbnail labels; precision remains unmeasured.
- [ ] Perform real browser/mobile visual and keyboard checks.


## 2026-11-25 — Verified article thumbnail metrics closure
- [x] Merge PR #9 and verify Actions #578: 139/139 tests, collection, validation and Pages deployment successful.
- [x] Publish source-provenance thumbnail counts for verified publisher and verified Haewon article scopes.
- [x] Update the default-scope baseline: 49 verified Haewon articles; 39 have provenance-backed thumbnails.
- [ ] Extend operational run logs to include RSS/news source outcomes alongside YouTube.
- [ ] Human-review thumbnail relevance and article categorization; do not infer precision from provenance.
- [ ] Perform real mobile-browser visual QA and interaction checks.


## 2026-11-25 — Complete operational source reporting
- [x] Identify run-log omission: RSS/news source outcomes were not represented in the top-level `sources` array.
- [x] Add Google News RSS and Bing News RSS outcomes and item counts alongside YouTube.
- [x] Aggregate overall run status as success/partial/skipped/failed across all sources.
- [x] Add schema-backed tests for complete, partial and mixed source outcomes.
- [ ] Verify code in Actions and Pages.


## 2026-11-25 — RSS run-log source coverage complete
- [x] Merge PR #11 and verify Actions #580: 142/142 tests, all collection/validation/Pages stages successful.
- [x] Verify persisted run log includes YouTube, Google News RSS and Bing News RSS outcomes and item counts.
- [x] Confirm successful run recorded 15 YouTube items, 73 Google News RSS items and 32 Bing News RSS candidates.
- [ ] Continue improving the actual content mix and source-verified article/image coverage.
- [ ] Perform real browser/mobile visual QA and human review.



## 2026-11-25 — Fresh integration and deployment gates

- [x] Reconfirm main SHA, all requested open PRs, current heads and behind counts.
- [x] Separate PR snapshot push runs from actual PR-event checks.
- [x] Verify production Actions #587 substantive steps, Pages artifact upload and deploy step.
- [x] Measure PR #28 public Google/Bing RSS image signals; current sample has zero image metadata from both feeds.
- [x] Preserve all 273 shared legacy thumbnail assignments.
- [ ] Obtain explicit user approval before merging any PR.
- [ ] Rebase/retest PRs #13–#16 and #20/#22–#24 against latest main; PR #14 needs a narrower replacement because its documentation-only branch conflicts with current documentation.
- [ ] Establish the permanent read-only PR CI on main before treating pull_request checks as an enforced gate.
- [ ] After PR #26 approval/merge, verify production Pages deploy using Node24-compatible action pins.
- [ ] After PR #27 approval/merge, verify persisted X/social exclusion and no social thumbnail enrichment in the next production collection.
- [ ] Keep investigating only publicly disclosed publisher article metadata; do not infer article URLs from Google News source URLs or decode wrappers.
- [ ] Real mobile browser, visual layout, keyboard and interaction QA; not verified by Actions.
- [ ] Human review of relevance, date, source, category and thumbnail suitability; precision remains unmeasured.


## 2026-11-25 — Late-session audit gates
- [x] Recheck main SHA, requested PR heads and ahead/behind counts (#13–#30).
- [x] Verify Actions #587 / #45556461352, artifact size/digest and deploy step.
- [x] Confirm PR #30 genuine pull_request run #45570252997 passed tests and archive validation.
- [x] Re-open Sportskeeda article URL and observe HTTP 405; confirm PR #25 tests cover seven-day backoff and no method fallback.
- [x] Review PR #27 shared predicate across Google/Bing ingestion, merge, enrichment, metrics and default display scope.
- [x] Measure PR #28 current RSS image signals: zero in both sampled feeds.
- [ ] Obtain user approval before any merge; none performed.
- [ ] Validate PR #25 latest head through an accepted CI route; distinguish mocked 405 tests from production collector evidence.
- [ ] After approved PR #26 merge, verify a complete production Node24 Pages deployment and artifact.
- [ ] After approved PR #27 merge, verify X/Twitter exclusion in persisted metrics and thumbnails.
- [ ] Review terms and source policy before adding any direct publisher RSS feed.
- [ ] Preserve all 273 shared legacy thumbnails.
- [ ] Perform real mobile/browser, keyboard and human image-relevance QA.

## 2026-11-26 — Latest main, production and PR re-audit
- Current main: `3c93903c6e37839fd69e0a1a74851a3dac3e6174` (`data: refresh archive discovery and improvement cycle`). The data commit was produced by scheduled production run `45695468167`, whose workflow source SHA was `37998b31b12b2eb9980cff6df616b2f677a10de6`.
- Production run #45695468167: 142/142 tests, 0 failures; YouTube 15 items, Google RSS 135, Bing RSS 34; 24 new news candidates; metadata enrichment attempted 12, assigned 8, failed 3, missing 1. Validation, data commit, Pages configuration, 446,580-byte artifact upload and deploy step all succeeded. Artifact SHA-256 `ea394ffa5add0d8ffc8bdfc88673b145cf64fc6d7ebbb9870badc5ffe8d50bcc`.
- Main workflow still references checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v4 and deploy-pages@v4. The actual production job emitted a Node.js 20 deprecation warning: these actions target Node20 but are forced to run on Node24. The run still succeeded. GitHub announced Node20 removal on 2026-09-23; do not describe the existing deployment as Node24-native.
- Latest production data: 729 candidates; 543 articles; 186 videos; 77 verified publisher articles; 67 verified Haewon articles; 55 publisher articles and 48 Haewon articles with provenance-backed thumbnails; 329 thumbnail assignments; 400 missing; 57 unique thumbnail URLs. Of the 329 assignments, 273 are the same unverified legacy URL. Human image labels remain 0; visual precision is unmeasured.
- Latest Google RSS diagnostics: 101 items, 98 site-level source URLs, 0 explicit publisher article URLs, 0 image signals. Bing RSS produced 34 candidates; the prior PR #28 sample (36 items) also had 0 image signals. PR #28 parser fixture tests are not proof of live feed image availability.
- All 14 currently open PRs remain unmerged. Current main comparison ahead/behind: #13 59/9, #14 134/9, #15 3/9, #16 13/9, #20 17/7, #22 13/7, #23 15/7, #24 9/7, #25 19/1, #26 8/1, #27 19/1, #28 4/1, #29 13/1, #30 19/1. PR #14 remains mergeable=false; do not merge its stale docs branch wholesale.
- PR #30 genuine pull_request run #45570252997 passed 142/142 tests and archive validation. It ran on a merge commit based on the previous main SHA 37998b31, not latest 3c93903. Its read-only workflow is not yet on main; it is not yet a shared CI gate for other PRs.
- No PR merged and no new source was added. Browser/mobile visual QA remains unverified.

## 2026-11-26 — Next verification gates
- [x] Re-read latest main, all 14 open PRs, current ahead/behind comparisons and latest production run.
- [x] Verify production Actions #45695468167: 142/142 tests, validation, data commit, Pages artifact (446,580 bytes) and deploy step.
- [x] Capture actual Node20 deprecation warning from production job; confirm PR #26 upstream Node24 runtimes and immutable commit pins.
- [x] Recheck Google RSS image diagnostics: 101 items, 0 direct article URLs, 0 image signals; confirm no feed expansion.
- [x] Identify PR #28 standalone social URL regression against PR #27 shared predicate.
- [x] Add legacy persisted-405 statusCode handling and regression test to PR #25 branch.
- [ ] Run PR #25 latest tests in Actions; do not claim passing until a real run exists.
- [ ] Obtain user approval before merging PR #30; then update/re-run open PRs against current main to establish a shared read-only CI gate.
- [ ] Obtain user approval before PR #26 merge; verify complete production Pages deployment using Node24 pins.
- [ ] Sequence PR #27 before PR #28 or port shared social predicate into #28 before any merge.
- [ ] Preserve all 273 shared legacy thumbnails; human review and browser/mobile QA remain pending.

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

## 2026-11-26 — Verification and next implementation priorities
- [x] Reconfirm main `3c93903c...`, Production run `45695468167` and PR #30 read-only run `45704287050`.
- [x] Execute PR #25 head `b152ebc4...` in an isolated read-only Actions workflow: `45718220250`, 145/145 tests and validation passed.
- [x] Re-measure first 12 unique thumbnail URLs with HEAD-only requests: `45718297315`, 1 HTTP 404, 11 image responses, no unreachable or rate-limited URLs.
- [ ] Integrate PR #27 shared X/Twitter article predicate into PR #28 Bing parser; keep original candidate URL/provenance, blank publisherArticleUrl for social destinations, add profile/post regression cases, and run tests on a current-main snapshot.
- [ ] Port PR #16 stored-vs-latest-run metric separation to current main; ensure latest run summary is passed explicitly and historical candidates never inflate current-run assignment rates.
- [ ] Port PR #20 date-first default sort; keep relevance as explicit alternate sort and retain publishedAt → discoveredAt fallback; test invalid dates and unresolved video filtering.
- [ ] Evaluate PR #26 Node24 action pins independently from PR #30 read-only CI. Verify the actual production workflow after any approved rollout.
- [ ] Run the main data collector only when intentionally requested; then independently verify tests, collection, data commit, artifact, Pages deployment and live mobile UI.
- [ ] Preserve 273 legacy thumbnail assignments, avoid automatic deletion/replacement, and keep human review labels per article.
- [ ] Do not add SBS, Yonhap or other new RSS feeds without explicit applicable permission.

## 2026-11-26 — Updated priorities after merged improvements
- [x] Merge read-only PR verification (#30) and confirm genuine PR CI.
- [x] Integrate social-safe publisher URL classification with Bing RSS image parsing, HTTP 405 retry, stored/latest-run thumbnail metrics, and date-first article ordering (#31).
- [x] Upgrade Production Pages actions to immutable Node24-compatible pins (#26).
- [x] Confirm first Node24 Production run #45728961571: 158/158 tests, data validation, data commit, Pages artifact and deployment successful.
- [x] Re-measure thumbnail response sample: 12 URLs; 11 image responses; 1 HTTP 404.
- [ ] Port PR #22's 36-query / six-pack morning-evening rotation to current main without losing PR #31's shared X/Twitter predicate. Measure per-query unique yield, overlap, explicit publisher URL rate and publication lag for at least two cycles before claiming improvement.
- [ ] Review PR #13 human article/thumbnail review controls and define a measurable, privacy-conscious path for collecting labels; current human labels remain a separate quality bottleneck.
- [ ] Keep PR #23 YouTube Data API optional and quota-bounded; never make it a required or paid core dependency.
- [ ] Keep PR #24 Cloudflare/GitHub App dispatcher in dry-run until free-tier limits, app permissions and secret handling are reviewed. Do not request secrets in chat.
- [ ] Improve article-specific thumbnail coverage through public metadata only; never bulk replace the 273 legacy shared-image assignments.
- [ ] Recheck current live site and mobile layout after a verified deployment; deployment success alone is not visual QA.
- [ ] No new publisher RSS source until explicit applicable permission is documented.

## 2026-11-26 — Next research cycle after query rotation
- [x] Merge PR #32 six-pack / 36-query editorial search rotation and per-query diagnostics.
- [x] Verify genuine PR CI #45729777536: 160/160 tests and validation.
- [x] Verify first live run #45729843156: 160/160 tests, collection, validation, data commit and Node24 Pages deployment successful.
- [x] Preserve the shared social URL predicate and Bing image parsing while porting query rotation.
- [ ] Run at least two more distinct query packs, then compare per-query unique yield, cross-query overlap, explicit publisher URL rate, title relevance proxy and publication lag.
- [ ] Only after repeated evidence, consider replacing low-yield terms such as public schedule / fanmeeting searches. Do not infer direct relevance from title keyword proxy alone.
- [ ] Add human review labels through PR #13's review workflow, then evaluate query precision against human-reviewed examples.
- [ ] Continue to keep video/fancam discovery separate from editorial RSS.
- [ ] Keep PR #23 YouTube Data API optional and nonessential; keep PR #24 external dispatcher dry-run until permissions and free-tier limits are reviewed.
- [ ] Improve provenance-backed article thumbnails; 340 assigned, 427 missing, 273 legacy shared-image assignments preserved.
- [ ] Recheck live Pages mobile UI after a separate visual QA; deploy success is not visual QA.
- [ ] Do not add new publisher RSS feeds without explicit applicable permission.

## 2026-11-26 — Next steps after human review rollout
- [x] Merge PR #34 to skip Production on Markdown-only pushes while preserving schedule, manual dispatch and PR CI.
- [x] Merge PR #35 seven-dimension human article review UI and privacy-conscious localStorage export/import.
- [x] Add per-dimension review metrics and a bounded rotating 12-URL HEAD-only accessibility audit.
- [x] Verify Production run #45730919483: 173/173 tests, validation, data commit, Node24 Pages artifact and deployment successful.
- [x] Measure legacy group without mutation: 273 assignments, 0 publisher article URLs, 199 sourceSiteUrl records, 0 alternative thumbnail candidates.
- [ ] Complete manual article review on the deployed page; export JSON from the browser and decide whether to store a sanitized, non-personal review artifact in the repository.
- [ ] Wait for the next KST evening pack 5 run, then compare with pack 4 using per-query unique yield, publisher URL rate, title proxy and publication lag.
- [ ] Continue gathering distinct pack samples; do not prune queries based on repeated same-slot runs or title keyword proxy alone.
- [ ] Review PR #23 optional YouTube API discovery; keep quota-bounded and optional, with no paid/core dependency.
- [ ] Review PR #24 Cloudflare/GitHub App dispatcher only after verifying free-tier limits, minimal permissions and user-controlled secrets. Do not request secrets in chat.
- [ ] Recheck deployed mobile UI and article review panel visually; deployment success is not visual QA.
- [ ] Preserve 273 legacy thumbnail assignments and do not add SBS/Yonhap direct RSS feeds without explicit applicable permission.

## 2026-11-26 — Continuation control
- [x] Define a mandatory clickable next-cycle action in BUTTONS_AND_ACTIONS.md with exact reusable prompt.
- [ ] Verify every subsequent final response ends with that action; treat omission as a failed acceptance criterion.
- [ ] Keep button wording and submitted prompt synchronized with operating rules and session log.


## Publication freshness measurement — 2026-11-26
- [x] Add per-query publication-age buckets: 7 days, 8–30 days, 31–90 days, over 90 days, unknown and future.
- [x] Add 7-day and 30-day freshness rates without filtering or deleting historical candidates.
- [ ] Verify PR CI and current-main merge.
- [ ] Compare at least three distinct query packs before changing search strategy; combine freshness with explicit publisher URL rate, unique yield and human-reviewed relevance labels.
- [ ] Keep stale/unknown candidates visible as historical candidates unless a separate, reviewed display policy is approved.


## Publication freshness measurement — verified 2026-11-26
- [x] Merge per-query 7-/30-day freshness rates and 7/30/90-day age buckets with unknown/future categories (PR #41).
- [x] Verify genuine PR CI #42: 190/190 tests and archive validation passed.
- [x] Verify Production #600: tests, collection, validation, data commit and Pages deployment succeeded.
- [x] Persist first live pack-5 freshness sample: 0/69 within 7 days; 8/69 within 30 days; 46/69 older than 90 days.
- [ ] Compare at least three distinct query packs before changing search strategy; combine freshness with unique yield, explicit publisher URL rate and human-reviewed relevance labels.
- [ ] Manually inspect mobile layout, tap targets, focus and review controls on the deployed Pages site.


## Human-review workflow usability — 2026-11-26
- [x] Add pure seven-dimension review-completion and pending-filter helpers.
- [x] Add pending-only view and next-unreviewed navigation to the article review panel.
- [x] Count explicit uncertain labels as reviewed without treating them as positive relevance.
- [x] Add regression tests for pending queue behavior and UI control wiring.
- [ ] Pass PR CI and archive validation; merge only after genuine success.
- [ ] Verify Production deployment and manually inspect mobile layout, focus and scrolling.
- [ ] Collect a human-reviewed sample before using query proxies to promote/demote search packs.


## Human-review workflow usability — verification checkpoint
- [x] PR #42 merged after 192/192 tests and archive validation passed.
- [ ] Production #601 collection, data commit and Pages deployment verification still running.
- [ ] Manual mobile browser QA still outstanding.


## Human-review workflow usability — Production verified 2026-11-26
- [x] PR #42 merged; PR CI #43 passed 192/192 tests and archive validation.
- [x] Production #601 completed collection, validation, data commit, Pages artifact upload and deployment.
- [x] Add pending-only view and next-pending article navigation.
- [ ] Complete real mobile/browser QA for scrolling, focus, tap targets and import/export.
- [ ] Collect human-reviewed labels; current committed relevance review set remains empty.
- [ ] Compare repeated query-pack samples with human relevance labels before promoting/demoting queries.


## Review queue continuous navigation — 2026-11-26
- [x] Inspect the pending-only queue's completion transition.
- [x] Add deterministic next-pending selection after the completed article.
- [x] Wrap to the first remaining pending item when the completed item was last in order.
- [x] Announce when all seven-dimension reviews are complete.
- [x] Add unit tests for forward progression, wraparound and no-pending state.
- [ ] Verify PR #43 CI and archive validation.
- [ ] Merge only after genuine CI success.
- [ ] Verify Production collection/data commit/Pages deployment separately.
- [ ] Complete real mobile browser/device QA; deployment and unit tests are not substitutes.


## Review queue continuous navigation — verification update
- [x] PR #43 merged as `c77d605cde6eac9476f7d187f77ac6c9c646adee` after PR CI #47 passed 193/193 tests and archive validation.
- [ ] Verify Production #602 collection, generated data commit and Pages deployment (in progress at last check).
- [ ] Complete real mobile browser/device QA; not established by CI or deployment.


## Review queue continuous navigation — Production verified
- [x] PR #43 merged after PR CI #47 passed 193/193 tests and archive validation.
- [x] Production #602 passed tests, collection, data validation, data commit, Pages artifact upload and Pages deployment.
- [x] Generated data commit `96a79935d85f23b17887b3ab20b95b780f1ab234` recorded.
- [ ] Complete real mobile browser/device QA for automatic focus, scroll, tap targets and import/export.
- [ ] Collect actual human review labels; committed relevance review set remains empty.
- [ ] Compare repeated query packs using human-reviewed relevance labels before changing query selection.


## Mobile review accessibility and local backup — 2026-11-26
- [x] Inspect existing browser test stack; repository uses Node built-in test runner and has no Playwright/Puppeteer setup or dependency.
- [x] Add 44px minimum touch targets, visible focus outlines and narrow-screen action layout for the article-review panel.
- [x] Make localStorage writes transactional and preserve old records on storage/import failure.
- [x] Improve manual JSON import/export feedback and merge only validated, currently eligible article IDs.
- [x] Add Node tests for mobile CSS/accessibility contracts and persistence/import/export error handling.
- [x] PR CI #48 passed 195/195 tests and archive validation.
- [ ] Merge PR #44 after final head/check confirmation.
- [ ] Verify post-merge Production/data commit/Pages deployment.
- [ ] Perform actual Android/mobile browser QA; automated source/CSS checks do not establish device behavior.
- [ ] Collect human-reviewed article labels; repository review set remains empty.


## Mobile review accessibility — Production verified
- [x] PR #44 merged after CI #51 passed 195/195 tests and archive validation.
- [x] Production #603 passed tests, collection, data validation, data commit, Pages artifact upload and Pages deployment.
- [x] Generated data commit `7753a02be1ad512a44348b67e483ee75038c6b7a` recorded.
- [ ] Perform real Android/mobile browser QA: narrow viewport, tap target comfort, keyboard focus, scroll/auto-advance, JSON download/import and storage quota failures.
- [ ] Collect voluntary human-review labels; repository label set remains empty.
- [ ] Compare repeated query packs using actual human-reviewed relevance, not only freshness/title proxies.
- [ ] Continue thumbnail-source investigation; latest enrichment attempted 0, 504 missing remain, preserve 273 legacy assignments.


## Review JSON and compact mobile queue — 2026-11-26
- [x] Add pure Node helper to create a schema-clean review JSON export.
- [x] Add safe merge helper validating imported schema and eligible article IDs while preserving unrelated existing labels.
- [x] Add round-trip, unknown-field stripping, allow-list, merge-preservation and invalid-import immutability tests.
- [x] Collapse individual article rows by default; next-pending opens the target before focus/scroll.
- [ ] PR CI and archive validation must pass before merge.
- [ ] Perform actual Android Chrome QA for narrow layout, disclosure, seven controls, next-item focus/scroll, refresh persistence and JSON download/import.
- [ ] Collect voluntary human review labels; committed label set remains 0.
- [ ] Do not change search packs without repeated samples and human relevance labels.
- [ ] Continue thumbnail investigation; 504 missing remain and 273 legacy assignments must not be deleted or replaced.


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


## 2026-11-26 — Post-PR #46 follow-up
- [x] Independently verify PR CI #55: 201/201 tests and archive validation for 856 candidates.
- [x] Independently verify Production #606 job, generated data commit, Pages artifact metadata and successful deployment.
- [x] Reinspect collapsed review disclosures, seven dimensions, next-pending open/focus/scroll, JSON import/export, per-dimension merge and transactional storage helper on main.
- [ ] Obtain user-reported Android Chrome QA for narrow viewport, expand/collapse, seven selects, next-pending focus/scroll, refresh persistence, JSON export/import round-trip and no automatic network transfer.
- [ ] Collect actual human article-review labels; current count 0.
- [ ] Review thumbnail candidates; current eligible 482 / reviewed 0.
- [ ] Preserve 273 legacy shared-image assignments; no deletion or bulk replacement.
- [ ] Keep search pack 5 unchanged until repeated observations and human relevance labels justify a change.


## 2026-11-26 — Next regression fix
- [x] Re-audit latest main, open PRs, latest Actions, Production #606, generated data commit and Pages artifact/deploy.
- [x] Re-read six continuity/policy documents.
- [x] Identify stale-value rollback edge case after successive review edits.
- [ ] Pass PR CI with regression test: successful edit followed by failed edit restores latest persisted value for both review dimension and expectedCategory.
- [ ] Merge only after CI + full archive validation pass.
- [ ] Recheck merged main, open PRs and Actions; record exact outcome.
- [ ] Obtain user-reported Android Chrome QA; do not substitute CI.
- [ ] Gather human article labels (0 currently) and thumbnail reviews (0/482 currently).
- Keep 273 legacy shared-image records unchanged; no new RSS without permission; no search-pack changes without repeated observations and human labels.

- Validation correction: initial PR CI run `45792852673` executed 202 tests but failed one new source-contract assertion because the test regex was over-escaped; application code and the sequence test logic were not the reported failure. The assertion escaping was corrected in commit `eaf649630c18b8607f4723ea0a2d91995fa698cd`. Re-run CI before merge; do not treat the first run as passed.

## 2026-11-26 — Final outcome: PR #48 and Production #607
- PR #48 (`fix: restore latest saved review values after failed edits`) merged successfully as `f78deda672750ee05ab12e9cb12477e24c304987`. It updates the review UI rollback to read the latest committed in-memory label for all seven dimensions and expectedCategory, with a regression test for successful edit A followed by failed edit B.
- PR CI #62 (`45792986157`) on final PR head `11bb2cb5d0c58a268ce7338285aed490c6db80ef` passed: 202 tests, 202 passed, 0 failed; archive validation passed with 856 discovery candidates, 0 human-reviewed article labels and 179 schema-valid run logs; no review labels were added.
- The earlier PR CI #57 failed only on an over-escaped test source regex. The assertion was corrected and the final #62 run passed. Intermediate superseded runs were cancelled; they are not final CI results.
- Production #607 (`45793067039`) completed successfully on merge commit `f78deda672750ee05ab12e9cb12477e24c304987`: 202/202 tests; collection and archive validation successful; generated data commit `99f86221057a07ca827f538f5dc73143f82809bb`; Pages artifact `15103711890`, 597,338 bytes, SHA-256 `42f7bd9540b7ce086d2eac5baee3f7934dff2a5452c35b241ed4d9fdac80961c`; deployment log explicitly says `Reported success!`.
- Latest generated metrics: 856 candidates (669 articles / 187 videos), 99 verified publisher articles, 76 verified Haewon articles, 58 verified Haewon articles with provenance thumbnails. Thumbnail audit: 352 assigned / 504 missing; 80 unique URLs; 273 legacy shared-image assignments preserved; 482 thumbnail-review eligible / 0 reviewed. Article human review labels remain 0. Google News wrapper-only metadata: 12 candidates, left untouched. No new RSS, no wrapper decoding, no access bypass, no search-pack change, no auto upload, no Playwright/Puppeteer.
- Latest main at this checkpoint is the generated data commit `99f86221057a07ca827f538f5dc73143f82809bb`; open PR search returned 0 after #48 merge. This documentation follow-up is a Markdown-only PR and does not trigger another Production run.
- Android Chrome QA remains **UNVERIFIED** because no user-reported device checklist was received. Pure Node tests, PR CI and Pages deployment do not constitute real-device QA.


## 2026-11-26 — Thumbnail review persistence reliability
- [x] Audit thumbnail review save paths against the already transactional article-review storage helper.
- [x] Make candidate labels, repeated-image labels and JSON import commit in-memory state only after `localStorage.setItem` succeeds.
- [x] Restore the most recently saved selector value and retain prior labels after a storage exception.
- [x] Add behavior tests for simulated quota failure and successful persistence; add UI integration guards.
- [x] PR CI #64: 205/205 tests passed; archive validation passed (856 discovery candidates).
- [ ] Merge PR #50 after its latest head CI (including documentation changes) passes.
- [ ] Verify Production collection, generated data commit and Pages deployment after merge; these are not yet run for PR #50 at this checkpoint.
- [ ] Obtain user-reported Android Chrome QA; automated tests are not device QA.
- [ ] Begin actual human review of the 482 eligible thumbnail candidates (0 reviewed) when the user chooses to do so. Preserve the 273 legacy shared-image assignments.


## 2026-11-26 — PR #50 completed
- [x] Merge transactional thumbnail review persistence fix after latest-head CI passed.
- [x] Verify Production #608 end-to-end, including generated data commit and Pages deployment.
- [x] Confirm 273 legacy shared-image assignments remain preserved and no thumbnail reassignment was introduced.
- [ ] Obtain user-reported Android Chrome QA for review UI, persistence and manual JSON import/export.
- [ ] Begin human review of thumbnail candidates (482 eligible / 0 reviewed) when user chooses; do not auto-label.
- [ ] Improve actual thumbnail coverage only through permitted explicit public metadata and source evidence; no new RSS or wrapper decoding without approval.


## 2026-11-26 — Thumbnail review queue visibility
- [x] Recheck the next-unreviewed candidate path against the actual collapsed card DOM.
- [x] Open the candidate's `details.thumbnail-review-disclosure` before scrolling/focusing its select.
- [x] Add helper unit tests and UI integration order assertion.
- [ ] Pass latest PR CI and archive validation; merge only after successful final-head CI.
- [ ] Verify Production collection, generated data commit and Pages deployment after merge.
- [ ] Obtain user-reported Android Chrome QA; automated CI is not device QA.
- [ ] Continue preserving the 273 legacy shared-image assignments; do not auto-label the 482 pending thumbnail candidates or 76 verified Haewon articles.


## 2026-11-26 — PR #52 completed
- [x] Fix next-thumbnail queue to open the collapsed candidate details before scrolling/focusing.
- [x] Pass final-head PR CI #74: 207/207 tests; archive validation passed.
- [x] Merge PR #52 and verify Production #609 plus generated data commit and Pages deployment.
- [ ] Obtain user-reported Android Chrome QA for queue visibility, focus, touch, and localStorage/JSON behavior.
- [ ] Start human thumbnail/article review only when user elects to do so; current counts remain 482 thumbnail candidates / 0 reviewed and 76 verified Haewon articles / 0 human review labels.
- [ ] Continue permitted thumbnail evidence investigation; preserve 273 legacy shared-image assignments and do not add unapproved RSS sources.


## 2026-11-26 — Thumbnail review auto-advance (PR candidate)
- [x] Re-audit main, open PRs, recent Actions, Production run, generated data commit and Pages artifact.
- [x] Read SESSION_LOG, PROJECT_STATUS and all six continuity documents.
- [x] Identify repeated extra-click friction in thumbnail review after successful manual saves.
- [x] Implement local-only auto-advance after confirmed storage success; preserve manual label choice and failure rollback.
- [x] Add an integration contract for success-only advancement.
- [ ] Pass final-head PR CI and full archive validation.
- [ ] Merge only after successful final-head verification.
- [ ] Verify Production collection, generated data commit and Pages deployment independently.
- [ ] Obtain user-reported Android Chrome QA; automated tests are not device QA.
- [ ] Begin actual manual review only when the user chooses; do not auto-label 482 thumbnail candidates or article records.


## 2026-11-26 — PR #54 and Production #610 final verification
- PR #54 merged as 8d2a6534371eaf302d703b98635a4db195dee175. Final-head PR CI #76 (45813584290) passed 208/208 tests, 0 failures; archive validation passed with 857 discovery candidates, 181 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #610 (45813683219) completed successfully on merge SHA 8d2a6534371eaf302d703b98635a4db195dee175. Test/collect/validate/data-commit, Pages artifact upload and Pages deployment steps all succeeded; deployment log explicitly reported “Reported success!”.
- Generated data commit: 46572b91bc23d3b74f91ae9954332858980346cd. Pages artifact 15114537998, 613,063 bytes, SHA-256 4d4bca14325820f3c0a3d83640ef620af86d60e4846438be8c4fad5895995295.
- Production #610 run log: 15 YouTube candidates, 0 accepted, 15 duplicates; Google News RSS 94 items; Bing News RSS 39 items; archive validation passed. Current archive: 857 candidates (670 articles / 187 videos), 352 thumbnails assigned / 505 missing, 80 unique URLs; 273 legacy shared-image assignments retained; 482 thumbnail-review eligible / 0 reviewed; article human relevance labels 0.
- PR #54 changes only browser-local review interaction: after a manually selected label is successfully saved, the next pending candidate is opened, scrolled into view and focused. Failed storage writes preserve the previous label and do not advance. No review labels were created or uploaded.
- No collection sources, RSS, query pack, thumbnail assignments, labels, storage destination or backend changed. No new RSS, wrapper decoding, access bypass, paid service or external transmission. Android Chrome QA remains UNVERIFIED.


## 2026-11-26 — Repeated-image review auto-advance (PR candidate)
- [x] Re-audit main, open PRs, recent Actions, Production run, generated data commit and Pages artifact.
- [x] Re-read six continuity documents and inspect current metrics/code.
- [x] Confirm repeated-image review lacks the successful-save auto-advance already present in the primary queue.
- [x] Implement per-article repeated-group auto-advance after successful local save only.
- [x] Add integration contract for success-only advancement.
- [ ] Pass final-head PR CI and full archive validation.
- [ ] Merge only after successful final-head verification.
- [ ] Verify Production collection, generated data commit and Pages deployment independently.
- [ ] Obtain user-reported Android Chrome QA; automated tests are not device QA.
- [ ] Start manual review only when user chooses; do not auto-label the 273 repeated legacy rows, 482 thumbnail candidates or article records.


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
- [x] Inspect Production #611 partial collection result and identify the failed Bing query/error.
- [x] Confirm the current persisted failure record omits HTTP status and Content-Type.
- [x] Implement response format classification and privacy-minimal failure metadata; do not retry blindly.
- [x] Add unit tests for RSS/Atom/HTML/empty/unknown and body non-retention.
- [ ] Pass final-head PR CI and archive validation.
- [ ] Merge only after successful CI.
- [ ] Verify the next Production run's Bing query status and Pages deployment independently.


## 2026-11-26 — Persist feed diagnostics end-to-end (PR candidate)
- [x] Trace Production #612's Google HTTP 429 and Bing non-RSS failures.
- [x] Find and fix serializer dropping HTTP status, Content-Type and response format.
- [x] Capture safe diagnostic metadata for both RSS providers.
- [x] Add tests covering HTTP 429 and HTML response classification and body non-retention.
- [ ] Pass final-head PR CI and archive validation.
- [ ] Merge only after successful CI.
- [ ] Verify Production #613 data JSON actually contains diagnostic fields and assess feed outcomes.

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

 
## 2026-11-27 — Thumbnail missing-source diagnosis
- [x] Re-read latest main, operational docs, Production #614, current metrics and current source/metadata diagnostics.
- [x] Quantify source coverage separately from explicit publisher article URL coverage; preserve source-site URLs as a distinct field.
- [x] Implement evidence-based missing-thumbnail reason summaries and expose them in the read-only quality dashboard on a feature branch.
- [ ] Pass final-head PR CI and archive validation.
- [ ] Review the resulting diagnostic breakdown on the next generated quality report.
- [ ] Merge only after CI and full data validation pass.
- [ ] Verify the next Production data commit and Pages artifact/deployment separately.
- [ ] Keep Android Chrome QA pending user-provided real-device results.

 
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

 
## 2026-11-27 — Fan-facing discovery visibility
- [x] Add top-level navigation to videos, article images, discovery articles and photo-post library (feature branch).
- [x] Expose the 61 existing source-provenance-backed verified Haewon article images in a responsive gallery with original article links (feature branch).
- [x] Widen default article discovery from verified-only to Haewon article candidates while retaining all-candidate filter (feature branch).
- [x] Add explicit publisher-original/discovery-link actions and pagination for unresolved video candidates (feature branch).
- [x] Display archived official video count separately from latest feed fetched/new counts and clarify it is not channel-wide total (feature branch).
- [ ] Pass PR CI and full archive validation; merge only after success.
- [ ] Perform real Android Chrome visual/tap-target QA with user checklist.
- [ ] Design permitted public official photo-post discovery sources; do not claim photo-post collection until original post URLs and source permission are verified.
- [ ] Reassess YouTube channel-wide history only with a compliant API Data 30-day refresh/deletion lifecycle; do not enable an API-key dependency by default.

 
## 2026-11-27 — Production #616 and official photo source discovery
- PR #62 merged as `c789b9a7c38241c0d6e893cca11b3e2870276b70`; final-head PR CI #88 passed 218/219 tests and archive validation passed for 902 candidates. Production #616 (run 45915909274) completed successfully; data refresh commit/main `b5ca63188b34fe8b3f3cc5a96912d6d89b96a4ee`.
- Production #616 Pages artifact 15162296412, 657,992 bytes, SHA-256 `9f10b21bc69a27502821925cb476cb9206555cd2d2b552be734065b0c1dfb177`; artifact upload and Pages deployment steps succeeded.
- Latest metrics: 903 discovery candidates (716 articles / 187 unresolved video candidates), 106 explicit publisher article URLs, 83 verified Haewon articles, 61 verified Haewon article images with source provenance, 355 assigned thumbnails / 548 missing, 83 unique thumbnail URLs, 273 legacy shared-image assignments. `data/videos.json` remains 20 NMIXX channel videos; latest official feed fetched 15, added 0. `data/photos.json` remains 0 standalone photo-post records.
- Production #616 collected 5 new news candidates; NMIXX YouTube Atom feed and Google/Bing RSS collection succeeded. The 187 discovery video candidates are not 187 verified YouTube URLs.
- New public official photo source discovered: NMIXX official website Gallery at https://nmixx.jype.com/gallery. Current public page displays 34 gallery pages; official Notice also lists Haewon concept-photo posts. Search/open evidence: https://nmixx.jype.com/gallery and https://nmixx.jype.com/notice. The next PR adds a direct link to this official gallery in the archive.
- PR #63 also aligns `quality-metrics.json` `defaultScope` metadata with the broadened Haewon-candidate default in the public article view. PR/CI pending.
- The official Gallery link is a user-facing route to existing official photos; it does not mean this repository has begun automated photo-post collection. `data/photos.json` stays empty until a permitted public listing/image metadata path is implemented and validated. No image files are copied or rehosted.
- Android Chrome real-device QA remains unverified pending the user's checklist. Preserve 273 legacy thumbnail assignments; no automatic labels, API keys, new RSS feeds or access bypass.

 
## 2026-11-27 — PR #63 merged; official gallery link live; Production #617 diagnostics exercised
- PR #63 merged as `a7d4ae26b154a1219ec4ba34f7d24002d31b20ce`; final-head PR CI #89 passed 218/219 tests, and archive validation passed for 903 discovery candidates, 20 schema-valid videos, 0 photo-post records, 188 run logs, 57 source summaries and 41 checked links.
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

## 2026-11-27 — Priority follow-up: prove multi-event persistence
1. Complete unit tests for append-only history: old failure + later success + distinct later failure + replay dedupe + same query/different run.
2. Verify Retry-After is stored only when the response header exists and that each query is fetched once; no blind retry.
3. Pass PR CI and committed archive validation before merge.
4. Inspect the next real Production run and compare its run log with `data/query-failure-history.json`. A second event counts only if the run actually reports a different failed query. Do not synthesize production events.
5. Verify Production data commit, Pages artifact ID/hash, and deployment step independently from collection status.
6. Keep JYP Gallery/Notice manual-link-only until robots/terms/permission evidence is explicit; keep broadcaster feeds disabled until exact channel IDs, public Atom feeds, terms/robots, and item-level Haewon appearances are verified.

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

### Execution gate
- Do not create a synthetic operational failure to force a second history event.
- At the next scheduled Production run, compare the actual failed-query list with the append-only history.
- A second distinct live failure and its survival through a subsequent success are the remaining operational acceptance criteria.

## 2026-11-27 — YouTube channel identity and Atom-feed policy recheck
- Verified the M2 YouTube channel page as a verified channel with handle `@MnetM2`, exact channel ID `UCTQVIXvcHrR9jYoJ6qaBAow`, and CJ ENM copyright/identity description. Source: https://www.youtube.com/channel/UCTQVIXvcHrR9jYoJ6qaBAow
- Verified the KBS Kpop handle-to-channel mapping: `@kbskpop` resolves to channel ID `UCeLPm9yH_a_QH8n6445G-Ow`; the channel page title is KBS Kpop. KBS first-party pages already establish KBS Kpop as its official music/YouTube channel. Keep this as identity/provenance only, not a collector permission. Sources: https://www.youtube.com/channel/UCeLPm9yH_a_QH8n6445G-Ow and https://world.kbs.co.kr/service/news_view.htm?Seq_Code=189750&lang=e
- Re-read YouTube's official Terms of Service: section "Permissions and Restrictions" says automated access (robots, scrapers) is not allowed except public search engines acting in accordance with robots.txt or prior written permission; use of Content is limited as described and embeds are the allowed presentation path. Source: https://www.youtube.com/t/terms
- Read YouTube's current robots.txt: it explicitly disallows `/feeds/videos.xml` for `User-agent: *`. Source: https://www.youtube.com/robots.txt
- Direct fetches of candidate Atom URLs were blocked by the current verifier; this is not evidence of feed unavailability. However, the published robots exclusion for `/feeds/videos.xml` is affirmative evidence that the Atom path is not permitted for an ordinary automated collector under the public-search-engine exception. Therefore do not poll YouTube Atom feeds for KBS, M2, MBCkpop, or ALL THE K-POP unless written permission or a clearly applicable authorized API basis is established.
- Exact ID status: KBS Kpop `UCeLPm9yH_a_QH8n6445G-Ow`; M2 `UCTQVIXvcHrR9jYoJ6qaBAow`; MBCkpop `UCe52oeb7Xv_KaJsEzcKXJJg`; ALL THE K-POP `UCPde4guD9yFBRzkxk2PatoA`. These are identity facts only; no broadcaster feed is enabled and no video is auto-labeled broadcaster-official.
- SBSKPOP ZOOM first-party ownership and stable channel ID remain unverified. JYP Gallery/Notice remain manual-link-only due unresolved robots/terms/metadata permission.
- No YouTube API activation: the 30-day refresh/deletion lifecycle requirement remains unmet. No code/source registry change, no automated collection, and no video reclassification was made.

### Revised decision
- Remove YouTube Atom polling from the near-term implementation plan unless written permission or a separately documented authorized access basis is obtained.
- Continue only manual linking or permitted YouTube embeds. Revisit Data API only after the required 30-day refresh/deletion lifecycle is implemented and policy-reviewed.


## 2026-11-27 — YouTube source-policy correction
- [x] Disable the legacy NMIXX YouTube Atom collector after confirming the feed path is disallowed by robots.txt.
- [x] Preserve previously collected video records and provenance.
- [ ] Keep YouTube Data API disabled until a compliant 30-day refresh/deletion lifecycle is implemented and reviewed.
- [ ] Reconsider YouTube automation only after written permission or a clearly authorized access method is documented.


## 2026-11-27 — Production #621 verified
- [x] Disable YouTube Atom polling and preserve the 20 historical video records.
- [x] Remove Production workflow injection of YOUTUBE_API_KEY and hard-disable API search pending lifecycle review.
- [x] Verify a real Production run logs nmixx-youtube as skipped with zero network requests.
- [ ] Verify the next scheduled Production run at 20:17 KST separately from the push-triggered #621 run.
- [ ] Implement and review a compliant 30-day YouTube Data API refresh/deletion lifecycle before considering any API activation.


## 2026-11-27 — Production #622 schedule-event checkpoint
- [x] Confirm a real schedule-event Production run with YouTube Atom disabled and 20 historical videos preserved.
- [ ] Verify the configured 20:17 KST (11:17Z) cron slot separately; #622's event timestamp was 14:03:36 KST and does not match that slot.
- [ ] Investigate GitHub Actions schedule timing/queue delay before changing the cron configuration; preserve the current two-run schedule until evidence supports a change.

## 2026-11-27 — Scheduled-run diagnostics
- [x] Confirm cron definitions and compare them with #614/#622 Actions timestamps.
- [x] Confirm existing run logs omit GitHub's schedule expression, preventing retrospective mapping to one of two cron entries.
- [ ] Add optional `scheduleExpression` to run-log schema and logger using `github.event.schedule`.
- [ ] Verify 20:17 KST slot separately; do not assume #622 was that slot.
- [ ] After the next matching run, compare expression, Actions created/start times, and run-log startedAt; investigate without speculative cron changes.

## 2026-11-27 — Schedule-expression observability
- [x] Add optional `scheduleExpression` to run-log schema and logger, wired to `github.event.schedule`.
- [x] PR #75 CI 226/226 and archive validation passed; merged as a2eeba7763323ec7ec953c033fc01815cdcace42.
- [x] Post-merge push Production #623 passed 226/226 and deployed Pages artifact; it is not a scheduled-run confirmation.
- [ ] Verify the next 20:17 KST schedule run records `scheduleExpression: 17 11 * * *` and compare its timestamps.
- [ ] Keep #614/#622 schedule-time anomalies unresolved until new telemetry provides evidence; do not alter cron speculatively.

 
## 2026-11-27 19:08 KST — Next operational gate
- [x] Verify current main, PR #75/#76, PR #76 CI, Production #623, run log, artifact digest and deployment step.
- [x] Confirm #623 is push-triggered and not the 20:17 KST schedule slot.
- [x] Confirm #617 HTTP 429 remains the only real query failure; no synthetic failure.
- [ ] After 2026-11-27 20:17 KST, inspect the next genuine schedule run. Require event=schedule and run-log scheduleExpression='17 11 * * *'; compare startedAt, created_at and run_started_at.
- [ ] Record that run's tests, collection counts, data commit, artifact digest, deploy step and independent public URL result separately.
- [ ] Confirm whether any distinct live query failure was appended and preserved by a later successful run. If no failure occurs, leave live multi-failure acceptance pending.
- [ ] Keep YouTube Atom disabled, videos.json 20 records, Data API disabled, source restrictions, 273 legacy thumbnail group and transactional review-save flow unchanged. Android real-device QA remains user-unverified.

 
## 2026-11-27 — Post-20:17 schedule verification
- [x] Recheck live main, open PRs, recent Actions, latest Production, run log, workflow, data, artifact metadata and Production job log.
- [x] Verify #623 is push-triggered, not the 20:17 KST schedule.
- [x] Verify #623 226/226 tests, committed archive validation, collection, data commit, artifact SHA-256 and deploy-pages step.
- [x] Confirm #617 real HTTP 429 remains in append-only history through later successful runs; no synthetic failures.
- [ ] Observe a genuine schedule run for the 20:17 KST slot; none was present at 21:22 KST. Keep status unverified and root cause unknown.
- [ ] Observe the next 08:17 KST slot (2026-11-28 23:17 UTC) and require `scheduleExpression=17 23 * * *`.
- [ ] Verify a second distinct live query failure and preservation through a later success; do not manufacture failures.
- [ ] Improve article thumbnail quality only with human-reviewed labels/evidence; current review coverage is 0%, precision null. Keep 273 legacy shared assignments untouched.
- [ ] Complete Android Chrome real-device QA only when user directly checks the deployed site.

 
## 2026-11-27 22:03 KST — Fresh verification and research checkpoint
- [x] Recheck latest main, open PRs, recent Actions and latest Production.
- [x] Confirm 20:17 KST slot still has no observed Production #624 or later; keep cause unknown.
- [x] Verify #623 tests, validation, collection, data commit, artifact digest and Pages deploy steps.
- [x] Recheck #617 real 429 remains append-only; no synthetic failures.
- [x] Review current RSS and publisher image extraction code against Google Search Central and Open Graph documentation.
- [ ] Observe next 08:17 KST scheduled Production and verify exact `17 23 * * *` expression.
- [ ] Measure any retry-eligible missing explicit publisher article URLs; do not assume the 0 attempts reason without item-level evidence.
- [ ] Add human thumbnail labels; 493 eligible, 0 reviewed, precision null. Preserve 273 legacy assignments.
- [ ] Complete Android Chrome real-device QA after user direct check.


## 2026-11-27 22:10 KST — Next-cycle action
- **Visible label:** 🔄 연구 기반 재귀개선 계속하기
- **Action:** submit the full continuation prompt below.

```text
Haewon Archive 연구 기반 재귀개선을 계속한다. 최신 main SHA를 GitHub에서 실시간 조회하고 일곱 운영 문서를 먼저 읽는다. 직전 확인 main은 dd4ff74e5b4be907f34bdd0c1dffb62a7dd37030이며 PR #79는 병합되었고 열린 PR은 없었다. 최신 Actions 목록에서 Production #624 또는 이후 실행은 관찰되지 않았다. 20:17 KST 슬롯은 미관찰/원인 미확인으로 유지하며 GitHub drop/실패로 단정하지 않는다.

다음 슬롯은 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC다. Actions event=schedule, run-log trigger=github_schedule, scheduleExpression='17 23 * * *'가 모두 일치해야 한다. Actions created_at/run_started_at과 run-log startedAt을 대조한다. #614/#622는 expression이 없어 소급 추정하지 말고 cron 변경 금지.

최신 Production #623(run 45949528329)은 push 실행이다. 226/226 테스트, 전체 데이터 검증 성공, Google News 99/Bing News 31, data commit c5382d9816e114c565357f0f22eb47e1b7771b0b, artifact 15176047291, 731041 bytes, SHA-256 f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7, Pages configure/upload/deploy steps 성공. 공개 URL 직접 접근은 verifier에서 실패하여 미검증이다.

썸네일 전체 데이터 audit: discovery.json 936개 전체 Git blob을 파싱했다. 명시적 HTTPS publisherArticleUrl 111, 썸네일 누락 577, 그중 publisherArticleUrl도 있는 누락 27. 상태는 missing 17, failed 10(403/forbidden 8, 405/method-not-allowed 1, 405/network-error 1). 2026-11-27 22:10 KST 기준 재시도 가능 0/27. 7일/30일 backoff와 6시간 offset 회전, 최대 12개 제한은 기존 코드대로다. 가장 빠른 다음 eligibility는 2026-12-01T06:57:55Z. 재시도 대상이 0이므로 blind retry, 임의 HTML fetch 및 parser 확장 금지. 실제 eligible publisher page에서 extractor miss가 확인될 때만 fixture/test/구현한다.

Baseline: 936 candidates(749 articles,187 videos), 111 publisherArticleUrl, 84 verified Haewon articles, 62 article image previews, 0 independent photos, 359 assigned thumbnails, 577 missing, 273 legacy shared assignments. RSS image signals/candidates 0, 86 meta-only, thumbnail review 493 eligible/0 reviewed/precision null. #617 실제 HTTP 429만 append-only history에 남아 있으며 합성 이벤트 금지.

YouTube Atom 비활성, videos.json 20개, Data API 비활성, workflow YOUTUBE_API_KEY 전달 금지. collection-status에 networkRequests field가 없으므로 0 요청이라고 단정하지 말고 itemsFetched=0만 직접 보고한다. JYP/NMIXX Gallery·Notice 수집기 금지, SBSKPOP ZOOM 소유권 미확인, 방송사 수집기/broadcaster-official 자동분류 금지, Google News wrapper decode/access bypass 금지. 273개 레거시 공유 썸네일 및 PR #54/#56 transactional save/move/restore 흐름 보존.

다음 Production이 나타나면 tests, collection, data commit, artifact digest, Pages deploy, 공개 URL을 각각 검증한다. 일곱 문서를 매 사이클 갱신하고 PR CI 및 전체 데이터 검증 성공 후에만 병합한다. Android Chrome 실기기 QA는 사용자 직접 확인 전까지 미검증. 코드/테스트/Production/데이터/artifact/Pages/Android QA를 분리 보고하고 PR/Actions 링크와 다음 전체 지시 버튼을 제공한다. 확인하지 않은 결과를 성공으로 보고하지 않는다.
```


## 2026-11-27 22:19 KST — Fresh live verification
- Live GitHub main rechecked: `7ac89feae4ac0b18bb3d99319fadd7e52ddab7de`; no open PRs. All seven canonical documents were re-read from this main before this checkpoint. Latest Actions list still contains no Production #624 or later run. The 20:17 KST / 11:17 UTC slot remains unobserved, cause unknown; do not call it a dropped or failed run.
- Current time 2026-11-27 22:19 KST. Next configured slot remains 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, cron `17 23 * * *`; it is still future. Require Actions `event=schedule`, run-log `trigger=github_schedule`, and exact `scheduleExpression=17 23 * * *`; compare Actions `created_at`/`run_started_at` with run-log `startedAt`. No cron change; do not infer historical #614/#622 expression.
- Latest Production remains #623 run `45949528329`, `event=push`, created/run_started `2026-11-27T06:04:22Z`. Run log `data/run-logs/45949528329.json`: trigger `github_push`, startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`, success; Google News 99, Bing News 31, YouTube skipped; queryFailures empty; validation passed. Job `140341900635` success, tests 226/226, fail 0, archive validation success, Pages configure/upload/deploy all success. Data commit `c5382d9816e114c565357f0f22eb47e1b7771b0b`; artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Public Pages URL was retried through the web verifier and remains inaccessible to that verifier; this is not evidence that the site is down. Direct public access remains unverified.
- Fresh full-blob audit of `data/discovery.json` (936 records; Git blob 1,482,894 bytes): 111 explicit HTTPS publisherArticleUrl records; 577 missing thumbnails; 27 records have both missing thumbnail and explicit publisher URL. States: 17 `missing` (10 statusCode 200, 7 no statusCode), 8 `failed/403/forbidden`, 1 `failed/405/method-not-allowed`, 1 `failed/405/network-error`. Applying exact `shouldRetryThumbnailFetch` logic at 2026-11-27 22:19:12 KST yields 0 eligible. Earliest next eligibility is `2026-12-01T06:57:55.671Z` (one record); current six-hour offset is 83138; selected targets 0 of max 12. No network requests were made for this audit.
- Code lines 211–227 in `scripts/collect-news.mjs` confirm 30-day assigned/found/duplicate-rejected/wrapper-only; 7-day missing and 405/forbidden/rate-limited/not-found classes; 1-day general failed; six-hour offset rotation; max 12. No eligible page or concrete extractor miss exists, so no HTML fetch, fixture, extractor code change, blind retry, or speculative change was made.
- Baseline unchanged: 936 candidates (749 articles, 187 videos), 111 publisherArticleUrl, 84 verified Haewon articles, 62 article-image previews, 0 independent photos, 359 thumbnail assignments, 577 missing, 273 legacy shared assignments; RSS image signals/candidates 0, 86 meta-only comparisons, thumbnail review 493 eligible / 0 reviewed, precision null. Preserve all 273 legacy records and PR #54/#56 transactional save/move/restore.
- `data/query-failure-history.json` still has exactly the real #617 HTTP 429; no synthetic events. YouTube Atom disabled, videos.json 20, Data API disabled, workflow has no `YOUTUBE_API_KEY` injection. `collection-status.json` lacks `networkRequests`; `itemsFetched=0` is visible but do not claim measured networkRequests=0. All source restrictions unchanged.
- Android Chrome real-device QA remains unverified pending user check. Public Pages URL verification and Android rendering remain separate from successful deploy steps.


## 2026-11-27 22:19 KST — Next-cycle action
- **Visible label:** 🔄 연구 기반 재귀개선 계속하기
- **Action:** submit the complete continuation prompt below.

```text
Haewon Archive 연구 기반 재귀개선을 계속한다. 최신 main SHA를 GitHub에서 실시간 조회하고 일곱 운영 문서를 먼저 읽는다. 직전 main은 7ac89feae4ac0b18bb3d99319fadd7e52ddab7de이다. 최신 Actions 목록에는 Production #624 또는 이후 실행이 없다. 20:17 KST 슬롯은 미관찰/원인 미확인으로 유지하고 drop/실패로 단정하지 않는다.

현재 확인 시각은 2026-11-27 22:19 KST다. 다음 예약은 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, expression 17 23 * * * 이다. 아직 미래이므로 성공/실패 판정하지 않는다. 실행 후 Actions event=schedule, run-log trigger=github_schedule, scheduleExpression='17 23 * * *'를 모두 대조하고 created_at/run_started_at과 startedAt을 비교한다. #614/#622 소급 추정 금지, cron 변경 금지.

최신 Production #623(run 45949528329)은 push 실행. 226/226 tests, full archive validation passed, Google News 99/Bing News 31, data commit c5382d9816e114c565357f0f22eb47e1b7771b0b, artifact 15176047291, 731041 bytes, SHA-256 f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7, Pages configure/upload/deploy success. Public URL verifier cannot access; direct public access unverified.

Full discovery.json audit at 22:19:12 KST: 936 records; explicit HTTPS publisherArticleUrl 111; missing thumbnails 577; both missing + explicit publisher URL 27. Status missing 17 (10 status 200, 7 no status), failed 10 (403/forbidden 8, 405/method-not-allowed 1, 405/network-error 1). Current retry eligibility 0. Earliest next eligibility 2026-12-01T06:57:55.671Z. Offset 83138, max 12, selected 0. Retry rules 1/7/30 days. No blind retry or speculative HTML fetch; only add fixture/code if an eligible actual publisher page proves extractor miss.

Baseline unchanged: 936 candidates (749 articles,187 videos), 111 publisherArticleUrl, 84 verified Haewon articles, 62 article image previews, 0 independent photos, 359 assignments, 577 missing, 273 legacy shared assignments; RSS signals/candidates 0, 86 meta-only, thumbnail review 493 eligible/0 reviewed/precision null. #617 actual HTTP 429 only, no synthetic events.

YouTube Atom disabled, videos.json 20, Data API disabled, no workflow YOUTUBE_API_KEY. collection-status has no networkRequests field; do not claim networkRequests=0. Keep JYP/NMIXX Gallery/Notice collectors disabled, SBSKPOP ZOOM ownership unconfirmed, no broadcaster collectors or broadcaster-official auto-label, no Google News wrapper decoding/access bypass. Preserve 273 legacy shared thumbnails and PR #54/#56 transactional save/move/restore.

Next cycle: live-check main, PRs, Actions, Production, data commit, artifact digest and Pages. Update all seven docs and only merge after PR CI + full archive validation. Android Chrome QA remains unverified until user checks directly. Report code/tests/Production/data/artifact/Pages/Android separately and include PR/Actions links plus a complete next-cycle button. Never report unverified success.
```

## 2026-11-27 22:31 KST — Live verification checkpoint
- Live main at start of this cycle: `d0b256db3fa4208112900387a2021683f6abbf71`; latest re-fetch confirmed it remained current. No open PRs.
- Current time is 2026-11-27 22:31 KST. The 20:17 KST / 11:17 UTC Production slot remains unobserved / cause unknown. The next slot is 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, cron expression `17 23 * * *`; it is still in the future. Do not label it success/failure before it runs. Afterward require Actions event=schedule, run-log trigger=github_schedule, exact scheduleExpression, and compare created_at/run_started_at with startedAt. Do not infer #614/#622 expressions or change cron.
- Latest Production remains #623, run `45949528329`, event=push. Actions created_at/run_started_at `2026-11-27T06:04:22Z`; run-log trigger `github_push`, startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`. Job `140341900635` succeeded; 226/226 tests, 0 failures; run-log validation passed. Google News 99, Bing News 31, YouTube skipped, queryFailures empty. Pages configure/upload/deploy steps succeeded.
- Data commit remains `c5382d9816e114c565357f0f22eb47e1b7771b0b`. Pages artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Independent public Pages URL access remains unverified; successful deploy steps are not live-site proof.
- Current main's full Git blob for `data/discovery.json` was parsed: 936 records, 577 missing thumbnails, 111 explicit HTTPS publisherArticleUrl, 27 records with both missing thumbnail and explicit publisher URL. Nested `thumbnailMetaFetch` classes: missing 17 (10 status 200, 7 no status); failed 10 (403/forbidden 8, 405/method-not-allowed 1, 405/network-error 1). Exact 1/7/30-day retry policy yields 0 eligible at 22:31 KST; earliest next eligibility remains `2026-12-01T06:57:55.671Z`. No requests or blind retries were made. The six-hour offset/max-12 policy is unchanged; selected count is 0.
- Quality metrics still show 936 candidates (749 articles, 187 videos), 84 verified Haewon articles, 62 verified Haewon article-image previews, 359 thumbnail assignments, 577 missing, 273 legacy shared assignments; RSS image candidates 0, 86 meta-only comparisons, review 493 eligible / 0 reviewed / precision null. Independent photos remain 0.
- `data/query-failure-history.json` still contains only the real #617 HTTP 429; no synthetic events. YouTube Atom disabled, `videos.json` 20, Data API disabled, no workflow YOUTUBE_API_KEY injection. `collection-status.json` has no `networkRequests` field; do not claim measured networkRequests=0. Preserve all source restrictions, 273 legacy assignments, and PR #54/#56 transactional save/move/restore.
- Android Chrome real-device QA remains unverified until the user checks directly. No code or collection-data change was justified in this cycle.

## Next work
1. After 2026-11-28 08:17 KST, verify the exact scheduled-run triple and timestamps before assigning a status.
2. If a new Production data commit appears, re-read the full discovery blob and recompute retry eligibility; otherwise retain zero eligible and do not retry.
3. Only add an HTML fixture/test/parser change when a retry-eligible real publisher page demonstrates a specific extraction miss.
4. Keep Android Chrome QA as user-confirmed pending.

## Next cycle — 2026-11-28 06:47 KST
1. Before 08:17 KST, keep the 17 23 * * * slot pending; do not assign success/failure early.
2. After the slot, identify the actual schedule run and require Actions event=schedule, run-log trigger=github_schedule, exact scheduleExpression=17 23 * * *, and timestamp comparison. Keep the earlier #624 late run classified as the prior 17 11 slot, not this slot.
3. If a new data commit appears, fetch the complete discovery Git blob and recompute item-level retry eligibility against the current code and time. Do not infer from summary metrics or partial contents.
4. Retry only actual eligible publisher URLs under the existing 1/7/30-day policy, six-hour rotation and max 12. Only create fixture/test/parser changes if an eligible real publisher page proves a specific extraction miss.
5. Preserve the 273 legacy assignments, #617 real 429 history, YouTube/source restrictions and PR #54/#56 transactional flow.
6. Keep Android Chrome QA and direct Pages URL verification pending user/direct verification.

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

## Next implementation priority (2026-11-29)
1. Verify PR CI for the Google News RSS 30-day recency filter.
2. After user-approved merge and the next Production, compare candidate freshness, unique incoming URLs, newly added records, and source-specific yield against Production #626. Keep or revert the empirical filter based on measured effect.
3. Re-audit thumbnail metadata only when targets become retry-eligible under the existing backoff; do not bypass cooldowns or overwrite the 273 legacy shared assignments.


## Next thumbnail quality steps (2026-11-29)
1. Inspect the review-only warning in the deployed UI after merge and Pages deployment.
2. Keep the 12 Google-wrapper image candidates unassigned until a reviewer verifies the original article image.
3. Keep metadata retry cooldowns; do not force retries for the explicit-publisher-URL missing-thumbnail set.
4. Validate any direct publisher RSS feed against real XML fixtures, article URLs, image metadata, relevance, and duplication before enabling collection.


## Measurement follow-up (2026-11-29)
1. After PR #98 merges, use source-separated Google News RSS freshness metrics to determine whether `when:30d` improves date quality, not just volume.
2. Compare at least the next two Production runs by Google-only candidate count, within-7/30-day rates, unknown/future dates, unique URLs, and added records; keep Bing metrics separate.
3. If Google still returns stale dated items, inspect raw public feed samples and date parsing before changing the filter. Do not remove historical archive records.


## 2026-11-29 — Newsis RSS enabled; next measurement
1. PR #101 enabled Newsis RSS after Production #630 verified the actual XML, explicit HTTPS article URLs, item-level image candidates, article-page og:image, and image HEAD responses.
2. Production #631 stored one relevant Newsis candidate and assigned one verified Newsis-hosted image. Verify source-specific freshness, candidate volume, unique URLs, added records, and image assignment on subsequent runs.
3. Keep Google and Bing metrics separate. #630 supplied one valid post-#629 Google sample (2 candidates, both within 30 days); #631 Google requests failed with HTTP 503, so it is not a valid freshness sample. Recheck at the next successful Google RSS Production run.
4. Keep the RSS image HEAD sample bounded, use the existing cooldowns, reject duplicates, and preserve all 273 legacy shared thumbnail assignments.
5. Reduce Production console output to aggregate RSS image-enrichment counts only; keep per-item provenance in the data status file, not the job log.


## 2026-11-29 measurement update
- Three successful post-filter Google samples (#630, #632, #633) each returned two candidates, both published within 30 days; one of each pair was within 7 days. The intervening #631 run had six Google HTTP 503 failures and contributes no freshness sample.
- Bing is independent: #630–#633 each returned 19 candidates, 3 within 30 days, 5 within 31–90 days, 11 older than 90 days.
- Newsis RSS is enabled after live XML and image checks. One relevant candidate and one verified image were saved in #631; #632/#633 did not retry the already assigned image.
- Production console output is now aggregate-only and verified in #633. Continue scheduled observation; do not infer Google freshness from failed runs or force thumbnail retries.


## 2026-11-29 — Next mobile and source-quality steps
1. Complete PR CI for the 44px mobile touch-target baseline and merge only if tests plus committed archive validation pass.
2. Verify the deployed Pages build after merge; perform Android Chrome visual/touch QA when a real device/browser session is available, checking narrow widths, horizontal nav, filter controls, pagination and article review actions.
3. Continue at least two more successful Production samples with Google, Bing and Newsis kept separate. Track within-7/30-day freshness, unique URLs, new records, query failures and per-source image signals. Do not treat Google HTTP 503 runs as freshness samples.
4. Preserve the 273 legacy shared thumbnail assignments and existing retry cooldowns. Reassess missing thumbnails only when an item becomes retry-eligible; do not decode Google News wrappers or force retries.


## 2026-11-29 — Bing HTML redirect follow-up
1. Gather at least two additional valid Production observations for Bing. Compare the specific query, response status/content type, normalized final host, redirect flag, successful query count, unique candidate URLs and freshness. Do not add retries or bypass behavior from a single failure.
2. Keep Google, Bing and Newsis metrics separate. Exclude #632 from Google freshness because its run-log count (2) conflicts with persisted source metrics (0). #633/#634 are the current consistent baseline; #635 is a partial run but contains useful diagnostic evidence.
3. Keep PR #105's 44px mobile touch-target baseline and run actual Android Chrome QA only in a real device/browser session. Public Pages direct browser access was unavailable in this session.
4. Thumbnail quality remains 367 assigned / 640 missing / 95 unique URLs; 273 legacy shared assignments preserved. Continue only when existing cooldowns make a record eligible; no blind retries or wrapper decoding.
5. After PR #106, inspect `responseHost` and `redirected` in future failure history; if Bing redirects to same-host HTML again, preserve the distinction between observed redirect facts and an unverified explanation.


## 2026-11-29 09:48 KST — Post-#637 priorities
1. Continue collecting at least two more valid Production samples over the next observation cycle; keep Google/Bing/Newsis candidates, unique URLs, disjoint freshness buckets, query failures and added records separate. Use `responseHost`/`redirected` if Bing HTML failures recur; do not change request behavior from an isolated failure.
2. Keep the source metric consistency guard in the post-run validation path; investigate any future mismatch rather than reconciling counts silently. #632 remains excluded.
3. Recalculate the 31 explicit-URL missing-thumbnail records after `2026-12-01T06:57:55.671Z`; retry only records that pass the existing backoff. Do not fetch the 609 wrapper-only/no-explicit-URL records. Preserve the exact 273 legacy record IDs and shared image URL.
4. Run real Android Chrome visual/touch QA when a physical device/browser session is available. Until then, report 44px targets, focus-visible CSS, tests and Pages deployment as verified, but physical-device QA as unverified.
5. Keep the one-tap next-development conversation action at the end of every substantial project response.


## 2026-11-29 — Post-#639 priorities
1. Continue at least two additional valid Production samples, keeping Google/Bing/Newsis candidates, unique URLs, disjoint freshness buckets, failures, fetched/unique incoming and newly saved counts separate. Monitor Bing responseHost/redirected when failures occur.
2. Keep source metric consistency guard enabled; exclude #632 and any future mismatch rather than reconciling it silently.
3. Recalculate 31 missing explicit-URL thumbnail candidates after `2026-12-01T06:57:55.671Z` UTC with actual `shouldRetryThumbnailFetch`; process only eligible rows under existing bounded limits. Do not fetch 609 wrapper-only/no-explicit-URL rows.
4. Preserve 273 legacy shared image assignments exactly. Compare record IDs and URL after any collection/retry cycle.
5. Verify skip link, focus-visible, 44px targets and async image decoding on real Android Chrome when a device session is available; otherwise retain explicit UNVERIFIED status.
6. Keep the one-tap next-development action at the end of every substantial project response.


## 2026-11-29 — Post-PR #114 priorities
1. Keep #638/#639 as valid source-separated baseline samples. Obtain at least two more valid Production runs; compare Google/Bing/Newsis candidate counts, unique URLs, disjoint freshness buckets, failures, fetched/unique incoming and newly saved counts. Preserve run-log/status/per-query consistency checks; exclude #632.
2. No #640+ Production run is currently visible. The available GitHub connection has read-only Actions inspection and no workflow-dispatch write action. Do not make unrelated commits just to trigger a collector.
3. After 2026-12-01T06:57:55.671Z UTC, re-read actual discovery metadata and shouldRetryThumbnailFetch; retry only eligible explicit HTTPS publisher article URLs under the existing cooldown, six-hour offset rotation and max-12 limit. Do not fetch wrapper-only/no-explicit-URL candidates.
4. Preserve the exact 273 legacy shared-image record IDs and URL; compare before/after.
5. PR #114 merged the stricter same-element async decoding regression. Keep it and extend tests only if a concrete uncovered image creation path appears.
6. Run real Android Chrome visual/touch QA only when an actual device/browser session exists; otherwise continue to mark it UNVERIFIED.
7. Keep PRs #92/#93/#94 open pending their own review; keep the next-development conversation button at the end of substantial responses.


## Next work after Production #640 (2026-11-29)
1. Wait for and independently validate the next actual scheduled Production (expected next slot 2026-11-29 20:17 KST / 11:17 UTC; do not force a collection). This will be the second additional sample after #639 if it occurs and passes the run-log/source/per-query consistency gate.
2. Compare #638/#639 baseline with #640 and the next valid sample: Google/Bing/Newsis candidates, unique URL evidence, disjoint freshness buckets, query failures, fetched, deduplicated, uniqueIncoming and newly added records. Do not change search pack based only on #640.
3. After 2026-12-01T06:57:55.671Z UTC, re-read latest discovery metadata and run the actual shouldRetryThumbnailFetch predicate for the 32 explicit HTTPS missing-thumbnail records. Apply only eligible entries with existing per-record cooldowns, six-hour offset rotation and max 12. The new OSEN missing result from 2026-11-29T03:44:56.188Z has its own missing-state cooldown; do not retry it prematurely.
4. Preserve all 273 legacy shared image record IDs and their exact shared URL; #639/#640 comparison was 273/273 unchanged.
5. Do real Android Chrome QA only with an actual device/browser session; otherwise keep unverified. Direct Pages deployment success is not a visual rendering test.
6. Make code/UI and regression-test changes only when a reproducible defect or multi-sample evidence supports them. No speculative code change from the single #640 sample.


## 2026-11-29 — Video/fancam thumbnail provenance audit
1. Keep official/archive video thumbnails and unresolved fancam discovery metrics separate; never use the global article thumbnail coverage as a proxy for fancam image coverage.
2. Complete CI verification for the video-thumbnail audit helper and UI diagnostic. If a failure occurs, fix only the evidenced regression and rerun PR CI.
3. After merge, verify the new quality metrics in the next legitimate Production run and confirm that the 20/20 stored video thumbnail match count and 188 unresolved candidate breakdown are represented accurately.
4. Improve acquisition only through explicit public HTTPS YouTube URLs found in permitted source metadata or a separately approved optional API integration. No wrapper decoding, scraping or access-control bypass.
5. Re-evaluate explicit publisher-article thumbnail retries only after `2026-12-01T06:57:55.671Z UTC`, using the actual cooldown predicate, six-hour rotation and max-12 bound. Preserve all 273 legacy shared image records.
6. Keep PR #92/#93/#94 separate. Android Chrome and direct Pages visual QA remain unverified unless a real session is available.

- Live main at cycle start: `71f3a649fdb882eeca3f03dae40af803ca073869`; latest verified Production remains #640 (Actions run `46221737424`), successful tests/collection/archive validation/Pages deployment. Artifact `15293922408` (876,684 bytes). No newer Production run was present in the inspected Actions list.
- Re-read all seven canonical operating documents before changes. Open PRs #92, #93 and #94 remain open and are not part of this change; do not auto-merge them.
- Fresh audit of main data: `data/videos.json` has 20/20 stored videos with HTTPS YouTube thumbnail URLs matching their video IDs. This is the official/archive video pipeline, not the separate unresolved fancam-discovery list.
- `data/discovery.json` has 188 video-like discovery candidates: 187 Google News results and 1 Maeil Business article. None has an explicit HTTPS YouTube watch/shorts/embed URL or youtu.be URL in `url` / `publisherArticleUrl`. Therefore no video ID is available to derive or validate a video-specific thumbnail.
- Of those 188 candidates, 96 have no thumbnail URL; 91 reuse the same legacy Google-hosted image URL (the existing 273-record shared image group); 1 has an MK article OG image, not a confirmed YouTube video thumbnail. None of these is accepted as a verified fancam thumbnail. The 273 legacy shared assignments remain unchanged.
- Root cause is not merely missing frontend rendering: the unresolved-candidate UI intentionally excludes explicit YouTube URLs from this list and currently displays title/provenance only. The collector only promotes explicit HTTPS YouTube URLs. YouTube Data API search remains disabled; no API key was supplied. Google News opaque wrapper decoding, redirect-token extraction and access-control bypass remain prohibited.
- Added a distinct `videoThumbnailAudit` metric to separate stored-video YouTube-thumbnail matching from unresolved discovery-video candidates, missing image URLs, repeated unverified shared images and other unverified candidate images. The discovery quality panel now displays these separate counts and explains that wrappers are not decoded. Added a regression test fixture. This is diagnostics/UI transparency, not a new image fetcher and not a claim that new fancam images have been collected.
- Thumbnail retry gate remains `2026-12-01T06:57:55.671Z UTC`; do not retry earlier. Preserve per-record cooldowns, six-hour offset rotation, max 12 and the 273 legacy shared image assignments.
- Real Android Chrome QA and direct public Pages visual inspection remain unverified. CI, static source inspection and Pages deployment are reported separately.


## 2026-11-29 — Roadmap update after Production #641
1. Continue observing source-separated Google/Bing/Newsis runs. #640 was clean; #641 was valid but partial with two Bing HTML responses. Do not promote search strategy based on this limited evidence; preserve responseHost/redirected diagnostics.
2. Use the new `videoThumbnailAudit` as the baseline for future fancam acquisition. The next substantive improvement must secure explicit direct HTTPS YouTube URLs through permitted public metadata or a separately approved API path; no wrapper decoding or guessed IDs.
3. Recheck the 32 missing explicit-article-URL thumbnail candidates only after `2026-12-01T06:57:55.671Z UTC`, using actual retry eligibility and existing bounds.
4. Preserve all 273 legacy shared thumbnail IDs and URL. Keep the 610 other missing records ineligible unless new permitted evidence appears.
5. Keep PR #92/#93/#94 separate. Physical Android Chrome and public Pages visual QA remain unverified until real sessions are available.
- PR #117 (`feat: audit video and fancam thumbnail provenance separately`) merged as `cc2543f654fa3296ece42d361ed12fdd94dbb1f4`. Final PR CI #175 / run `46227835576` passed 262/262 unit tests and committed archive data validation. The new UI diagnostic also explicitly distinguishes article OG images from video thumbnails.
- Production #641 / run `46227866077` completed successfully at Actions level; run-log status is `partial`, validation passed with no validation errors, and the GitHub Pages deploy step succeeded. Production data commit/latest main: `88f6e910dd4f7bf01e348b6a30c21c19fcbc2afe`.
- Pages artifact `15296512713`, 889701 bytes, SHA-256 `bd0115614918cfff236dcabbc1dac31d0cd97ba8621b2dd0306b16a33f08d54b`. Workflow reports Pages deployment success. Direct public URL visual rendering and physical Android Chrome QA remain unverified.
- #641 source metrics: Google News 6/6 successful queries, 10 candidates, freshness buckets <=7d / 8–30d / 31–90d / >90d = 0/10/0/0; Bing 4/6 successful queries, 29 candidates, buckets 1/3/10/15, with two HTML responses (HTTP 200, content-type text/html, final host `www.bing.com`, redirected=true, retryAttempted=false); Newsis 1/1 successful, 1 candidate, buckets 1/0/0/0. Run-log and persisted source/per-query metrics agree; validation passed. Overall fetched 40, uniqueIncoming 36, added 2, dedup comparison 40→35.
- #640 remains the first additional sample after #639: Google 8 (0/8/0/0), Bing 37 (1/5/10/21), Newsis 1 (1/0/0/0), failures 0, fetched 46, uniqueIncoming 39, added 4, dedup 46→38. #641 is the second additional valid-but-partial sample. Do not change search strategy based on one clean and one partial sample; continue monitoring Bing same-host HTML failures. #632 remains excluded for Google 2-vs-0 mismatch.
- Latest video thumbnail audit: `videos.json` 20/20 stored videos have HTTPS YouTube thumbnails matching their video IDs. Discovery contains 188 video-like candidates (187 Google News, 1 Maeil Business), 0 explicit HTTPS YouTube URLs, 96 without any thumbnail URL, 91 with the same unverified Google-hosted image, and 1 with a Maeil article OG image (not a video thumbnail). Quality metrics now expose these as `videoThumbnailAudit`; the 188 candidates remain unresolved until explicit public YouTube URLs are present.
- Global article thumbnail audit remains 367/1009 assigned, 642 missing, 95 unique thumbnail URLs; the 273-record legacy shared image group is byte-for-byte unchanged (same 273 IDs and same URL before/after #641).
- 32 missing records still have explicit HTTPS publisher article URLs (12 failed, 20 missing). Do not retry before `2026-12-01T06:57:55.671Z UTC`; afterward use actual `shouldRetryThumbnailFetch`, per-record cooldowns, six-hour offset rotation and max 12. The other 610 missing records remain ineligible absent explicit article URLs or permitted source evidence.
- Open PRs #92, #93 and #94 remain open and were not merged. Android Chrome physical-device QA remains unverified.


## 2026-11-29 — Run-log source-scope improvement
1. Finish PR CI for the scoped YouTube counts and separate news metrics schema; validate all historical 1.0.0 run logs plus new 1.1.0 fixture.
2. After CI passes, merge under the user's standing cycle authorization. The code push should start Production; verify run-log v1.1.0 reports both `countsScope` and `news` accurately.
3. Use the resulting push Production to observe whether #641's two Bing HTTP 200 HTML responses recur; preserve event type so push runs are not conflated with scheduled samples. Keep the next scheduled slot separately observable.
4. Do not change query strategy until additional source-separated evidence supports it.
5. Re-evaluate the 32 explicit article URL thumbnail retries only after 2026-12-01T06:57:55.671Z UTC, using the actual predicate and all cooldown/rotation/max-12 bounds. Preserve 273 legacy shared images.
6. No direct YouTube URL was found in any nested field of 188 video candidates. Keep API/Atom disabled and do not decode wrappers or infer IDs. Android Chrome and direct Pages visual QA remain unverified.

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


## 2026-11-29 — Roadmap after Production #642
1. Keep #640 scheduled clean, #641 push partial and #642 push clean as separate observations. Wait for the next legitimate scheduled run at 20:17 KST; no forced Production and no search-pack change. If Bing HTML response recurs, compare status/contentType/responseHost/redirected and preserve retryAttempted=false unless policy changes.
2. Verify run-log schema 1.1.0 on subsequent runs; source-scoped countsScope and independent news totals must remain consistent with news-collection-status and source rows.
3. Continue seeking direct explicit HTTPS YouTube URLs only in permitted public metadata. Current 188 video candidates have zero direct URLs even in nested fields; no wrapper decoding, guessed IDs, scraping or API use without approval.
4. After 2026-12-01T06:57:55.671Z UTC, evaluate the 32 explicit article URL missing-thumbnail candidates with actual shouldRetryThumbnailFetch; preserve each cooldown, six-hour offset and max 12. OSEN item stays ineligible until 2026-12-06T03:44:56.188Z.
5. Preserve 273 legacy shared image IDs/URL. PR #92/#93/#94 remain separate. Android Chrome and public Pages visual QA require real sessions.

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

Next: verify PR #121 exact-head Unit tests and committed-data validation; if both pass, merge under this cycle's authorization, then verify resulting push Production, run-log, data commit, artifact digest and Pages deployment. Separately wait for the legitimate 20:17 KST schedule and verify its event/trigger/expression triple. Recalculate thumbnail retry eligibility only after the exact UTC gates.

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

Next actions: first re-check repository-wide Actions visibility and the 20:17 scheduled event triple; then verify the next persisted run-log's 1.1.0 countsScope/news summary and the new nested video URL audit. Recalculate the thumbnail retry cohort only after its UTC gate.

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

Next: after 20:17 KST, inspect actual schedule event metadata and run-log expression; compare the scheduled sample with #640–#643 while keeping push/schedule groups separate. Keep retry gates and the 273-record legacy image invariant.


## 2026-11-29 — Revised completion roadmap
1. Finish archive UI and mobile presentation using the current data modules; validate all navigation, filters, pagination and review controls. CSS refinements are on the current feature branch; visual QA remains pending.
2. Finalize `GEMINI_MASTER_PROMPT.md` against the protected collection/source policies and the real discovery data contract.
3. Validate the optional Gemini client in PR CI, then configure `GEMINI_API_KEY` only through repository Actions Secrets if the maintainer elects to use it. No secret belongs in chat or source.
4. Start hourly Production cadence at UTC minute 17 (`17 * * * *`); measure workflow queue wait, run duration, source outcomes, Gemini token usage, skipped/failed calls and newly saved data over multiple genuine scheduled runs.
5. Evaluate Gemini query suggestions against a fixed historical sample before changing the existing search pack. Keep policy changes human-reviewed; do not automatically rewrite application code or protected files.
6. Only after these stages pass, consider the system operational and shift development toward measured coverage gaps and archive presentation improvements.

Current feature branch has not been merged or deployed. PR CI and all live/production observations are pending.


## 2026-11-29 — After PR #124 merge
1. Verify the merge-triggered Production run and Pages artifact independently; if run listing remains unavailable, record it as unverified rather than assuming failure or success.
2. Wait for a genuine hourly cron run; require Actions event `schedule`, expression `17 * * * *`, and run-log trigger `github_schedule` to agree.
3. Obtain multiple hourly samples for queue wait, runtime, source yield, API token use and failure rate.
4. Only after an authorized maintainer configures `GEMINI_API_KEY`, verify one real free-tier Gemini call and the sanitized `data/gemini-review.json` output. Do not send private data.
5. Improve independent discovery breadth by evaluating additional permitted public feeds and the Gemini query suggestions against a fixed sample. Current Gemini client is an analyzer of existing RSS candidates, not a full-web crawler.
6. Complete direct public Pages visual inspection and Android Chrome QA; CSS merge alone does not prove the UI is finished.


## 2026-11-29 — Production #644 verified; next gates
- Production #644 push run succeeded and Pages deploy step succeeded. Data commit `da99eb3d210b114e142b270c5cbadf906c3357ca`; artifact `15301944218` with SHA-256 `cc2d4ecf018c021e62ce7135759572bea7ed8535eb13631175f20c3a4d36943a`.
- Observed queue wait 5 seconds, run duration 17.111 seconds. This is one push sample, not proof of hourly schedule reliability.
- Gemini was skipped because no Actions secret was configured; next gate is an authorized secret-backed smoke test, with public metadata only.
- Next: verify the first true hourly scheduled run, accumulate multiple queue/runtime samples, inspect the live site visually and on Android Chrome, then evaluate search query suggestions and additional permitted public sources.


## 2026-11-29 — Gemini-free operations rollout
1. Complete PR CI for `feat/gemini-free-hourly-operations`; fix workflow/schema/test failures before merge.
2. Verify a push-triggered Production run and Pages artifact after merge. Confirm Gemini is absent from the core workflow and no API secret is needed.
3. Wait for genuine scheduled runs only; require Actions `event=schedule`, cron `17 * * * *`, and run-log `trigger=github_schedule` plus matching `scheduleExpression`.
4. Collect multiple hourly samples of queue wait, end-to-end duration, source outcomes, additions, duplicates and deployment status. Do not infer reliability from a push or workflow_dispatch run.
5. Test a controlled failure path in PR CI using fixtures/unit tests; use a real failure run only if a naturally occurring failure or explicitly safe test fixture can be used without disrupting Production.
6. Complete direct public Pages visual review and Android Chrome QA. Keep the JSON data layer independent from UI rendering and preserve all legacy/unreviewed data.


## 2026-11-29 — Post-merge operational gates
1. Confirm the first true hourly schedule event after rollout. Require Actions `event=schedule`, run-log `trigger=github_schedule`, and exact `scheduleExpression=17 * * * *` to agree.
2. Accumulate multiple consecutive hourly schedule samples; report queue wait, full duration, Google/Bing/Newsis outcomes, additions, duplicates and Pages result separately. Do not count #645/#646 because they are push runs.
3. Inspect the real public Pages rendering and complete Android Chrome QA; browser inspection of the Pages URL was unavailable in the previous check.
4. Safely exercise failure-log persistence and artifact fallback in a non-production/test workflow or controlled fixture without intentionally disrupting the production archive.
5. Continue UI completion and data/UI separation using `js/archive-data.mjs`; do not rewrite the 273 legacy shared-image mappings or discard unreviewed candidates.
6. Gemini stays optional; no key or AI service is required for normal operations.

 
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


## 2026-12-01 — visible collection results

- [x] Show the latest Google/Bing/Newsis collection results directly on the discovery page, with RSS feed volume kept separate from Haewon-relevant and image candidates (PR #140; CI #216; Production #652 and Pages deploy succeeded).
- [ ] Investigate the Newsis RSS 100-item / 0 relevant-candidate result and zero image candidates using permitted public metadata only.
- [ ] Improve video discovery provenance and thumbnail coverage only from explicit public URLs; preserve all legacy assignments.
- [ ] Verify the next hourly schedule event independently from push-triggered Production runs.

## Next cycle after PR #142

1. Re-run exact-head PR CI after the operating-document update; merge only if Unit tests and Validate committed archive data pass.
2. Verify the next hourly Production run as a genuine event=schedule with persisted trigger=github_schedule and cron 17 * * * *; distinguish push-triggered runs.
3. Compare Google/Bing query-level results for the photo/fansite/Newsis query pack; measure publisher-host and image-host diversity, explicit article URLs, unique images, and verified relevance. Do not claim improvement from query terms alone.
4. Inspect Newsis relevanceDiagnostics from a live Production run. If title/description matches remain zero, retain the evidence and investigate only documented public search metadata; do not save unrelated entertainment RSS items.
5. Re-evaluate video candidates using explicit HTTPS URL extraction. Promote only records with a real explicit video URL; report remaining unresolved counts separately. Do not decode wrappers or guess IDs.
6. Compare pre/post discovery.json and thumbnail metadata; verify all existing thumbnailUrl and thumbnailMetaFetch values and the 273-record shared-image group remain unchanged.
7. Update SESSION_LOG and BUTTONS_AND_ACTIONS with exact SHAs, CI, Production, data commit, artifact digest, and next-step prompt.


## Next cycle — immutable thumbnail metadata and measured discovery

1. Finish PR for immutable existing `thumbnailUrl` / `thumbnailMetaFetch`: exact-head CI must pass Unit tests and committed archive validation.
2. Verify the runtime invariant compares every pre-run record by ID and fails closed before `data/discovery.json` is written. Confirm all 273 shared-image records remain unchanged.
3. Verify the next 2026-12-02 17:17 KST scheduled run using all three independent signals: Actions `event=schedule`, run-log `trigger=github_schedule`, cron `17 * * * *`. It is future at the 08:23 KST audit and must not be marked missing or successful before the slot.
4. Run the dedicated six-query photo pack; measure per-query candidates, unique candidate URLs, publisher/image hosts, and verified relevance. Keep Newsis RSS image signals separate from relevant photo candidates.
5. Continue literal HTTPS YouTube URL extraction only from public metadata; do not decode wrapper URLs or infer IDs. Compare explicit recovered URLs against 190 unresolved video candidates.
6. Update production data, artifact digest, and Pages deployment evidence; report all unverified outcomes separately.

## 2026-12-02 — existing thumbnail metadata immutability

- Live main at cycle start: `46750e8cf7390d59cc97d018fc87cdfd2024692c`. PR #92/#93/#94 were rechecked OPEN and left untouched. Full Actions inventory: 909 runs across 10 pages (9×100 + 9); no 2026-12-02 17:17 KST scheduled run can be claimed yet because audit time was 08:23:43 KST. The slot is future; verify later with event=`schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`.
- PR #142 is merged at `a2d16ff71ea0f455f32f0c19dc8288c10bb03b99`; exact-head CI #46603576023 passed 291/291 Unit tests and Validate committed archive data. Production #653 / run `46765642204` is `event=push`, success, not a schedule sample. Data commit `068a626afa75797cfb41b356b5e926a4bcf584e6`; Pages artifact `15550901068`, 1,050,263 bytes, SHA-256 `7ed6b2a219b650506854ecc38d2d3cc96b49ec45a7e8acb87e7ce97cd04531b1`.
- Production #653 was partial: Google 1 candidate with four HTTP 429 query failures, Bing 19, Newsis RSS 100 direct HTTPS articles / 0 relevant candidates. Newsis title matches 0, description matches 0, excluded unrelated 100; 100 RSS items carried 130 direct image signals, but these are not 130 relevant photo candidates. `searchPack=4`, not the dedicated photo pack. Photo-query yield and photo-specific source-host diversity remain unmeasured.
- Video metrics remain 190 discovery video candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified thumbnails; archived videos 20/20 retain matching YouTube thumbnails. Overall verified publisher-host diversity is 58; this is not a photo-only host metric.
- Field-level diff for Production #653 showed four pre-existing `thumbnailMetaFetch.fetchedAt` refreshes and one previously empty `thumbnailUrl` assignment. Thus the previous claim that all existing thumbnail metadata was unchanged is false; record this as a preservation exception. The 273-record shared-image group remains the protected legacy group and must not be deleted or rewritten.
- New fix branch `fix/preserve-existing-thumbnail-metadata-20261202`: make prior `thumbnailUrl` and `thumbnailMetaFetch` authoritative during duplicate merges; pass existing IDs as protected IDs to both publisher RSS and OpenGraph thumbnail enrichment; add a runtime field-level invariant before writing discovery data; expose preservation counts in `news-collection-status.json`; add regression tests. This protects all pre-existing discovery IDs, including the 273 shared-image records, while allowing enrichment of genuinely new records. Verify exact-head CI before any merge.
- Not yet verified: PR/CI/merge/Production for this fix; next 17:17 KST schedule execution; new photo pack results; photo-specific host diversity; any explicit YouTube URL recovery; direct browser and Android visual QA.


## Next steps after PR #143

1. Verify the 2026-12-02 17:17 KST schedule run when it occurs; require Actions `event=schedule`, run-log `trigger=github_schedule`, and cron `17 * * * *`.
2. Run the dedicated photo query pack and measure query-level candidates, unique image URLs, publisher/image hosts, and verified Haewon relevance. Do not substitute Newsis raw image signals for relevant photo candidates.
3. Continue explicit HTTPS YouTube URL extraction only from public metadata; current 190 candidates still have 0 explicit video URLs.
4. Keep the runtime invariant protecting every existing discovery ID and compare the discovery blob SHA after future Production runs. Preserve the 273 legacy shared-image assignments.
5. Improve Newsis query relevance only through public metadata and transparent measurement; no unrelated feed promotion or access-control bypass.
6. Reassess mobile UI only with a real browser/device session; do not claim visual QA from source inspection.

## 2026-12-02 — PR #143 merged and preservation verified

- PR #143 (`fix: preserve existing thumbnail metadata across discovery refresh`) merged by squash as `98ac65399f6d8ffa82a6e05bce1af39357f8781b`. Exact-head CI #46769526283 passed 294/294 Unit tests and `Validate committed archive data` at HEAD `010052e93cd147b3b2ac56e42be34f50ca159943`.
- Production #654 / run `46769597717` completed successfully. It was `event=push` with persisted run-log `trigger=github_push`; do not count it as a scheduled sample. Data commit `dea4addd48e0a3904c38080d48a04139f3cd996e`; run finalization commit `9cb4376150b291ae916cc21a39d0b4b557f075a6`.
- Pages artifact `15551637843` (`github-pages`), 1,057,421 bytes, SHA-256 `809fc77ab19ba90cda277c282cfb10d48d313a9f313a83c2f1ad53035791b892`; upload, metadata wait, deploy and finalization steps all succeeded.
- Runtime preservation invariant reports `checkedRecords=1042`, `changedRecords=0`, `protectedExistingIds=1042`, fields `thumbnailUrl` and `thumbnailMetaFetch`. The `data/discovery.json` blob is byte-identical before/after Production #654: `056784168006b2d1f1b5d54eecb1e607e1e38c06`. The 273-record legacy shared-image group remains `assignments=273`; automatic deletion/replacement remain false. This proves the historical #653 exception did not recur in #654; it does not retroactively erase the four metadata timestamp changes and one URL assignment in #653.
- Production #654 collection status success: Google 2, Bing 19, Newsis 0; fetched 21, unique 19, added 3. Newsis feed 100 direct HTTPS items, 0 relevant candidates, title matches 0, description matches 0, 100 excluded unrelated items and 130 raw image signals. `searchPack=4`; photo pack was not run. Photo-specific query yield/host diversity remain unverified.
- Video: 190 discovery candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified; archived videos 20/20 have matching thumbnails. Overall publisher-host count 58 is not a photo-specific host-diversity measure.
- At audit time 2026-12-02 08:25 KST, the requested 17:17 KST slot was still future. Record it as not yet observed, not failed and not successful. Verify later only with Actions `event=schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`.
- Open PR #92/#93/#94 remain untouched. Direct browser visual QA and Android physical-device QA remain unverified.

## 2026-12-02 — next photo-discovery measurement

- [x] Add an exact 17:17 KST schedule-only selector for the six-query photo pack without changing the hourly cron or increasing query volume on every afternoon run.
- [x] Add regression tests for schedule-only selection and actual improvement-cycle pack reporting.
- [ ] Verify the PR's exact current HEAD CI (Unit tests and Validate committed archive data).
- [ ] Merge only after exact-head checks pass; verify the resulting Production push, data commit, Pages artifact and deployment separately.
- [ ] Observe the actual 2026-12-02 17:17 KST Production run with all three identifiers: Actions event=`schedule`, run-log trigger=`github_schedule`, scheduleExpression=`17 * * * *`.
- [ ] Measure each of the six queries: candidate count, normalized unique URLs, article-source hosts, image-source hosts, and manually reviewable relevance evidence. Keep raw image signals separate from relevant photo candidates.
- [ ] Re-measure Newsis relevanceDiagnostics and explicit HTTPS YouTube URL recovery across the 190 video candidates.
- [ ] Preserve the 1,042-record thumbnail-field invariant and 273 shared-image group; no bulk replacement/deletion.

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


## 2026-12-02 — Video coverage and photo preview follow-up
- [x] Manually verify and add four more broadcaster fancams from official KBS Kpop/M2 channels (branch pending CI/merge); total video records 31.
- [x] Extend curated-content regression coverage to all 11 broadcaster-official records and channel distribution.
- [ ] Verify HTTP 200/image content type for all 31 unique YouTube thumbnail URLs in exact-head CI/Production; previous main baseline is 27/27.
- [ ] Observe the 17:17 KST schedule run with event=schedule, trigger=github_schedule and scheduleExpression=17 * * * *; measure candidates, unique URLs, relevance, source diversity and actual thumbnail response success separately.
- [ ] Find a provider-documented, permitted preview derivative for JYP/NMIXX official photo posts. Do not use the currently observed 13–15 MB CloudFront original images as thumbnails or infer permission from their public visibility.
- [ ] Keep automated YouTube collection disabled until a compliant API data lifecycle or explicit written permission is in place.


## 2026-12-02 — Production #657 follow-up
- [x] Add four manually verified broadcaster fancams; total video records 31.
- [x] Exact-head CI #234: 300/300 tests and archive validation passed.
- [x] Production #657 committed data, generated artifact `15559901928`, and completed Pages deploy.
- [x] Verify all 31 unique YouTube thumbnail URLs: 31/31 HTTP 200 image/jpeg.
- [ ] Investigate Bing RSS HTTP 200 HTML redirects for three queries without bypassing restrictions; preserve exact error evidence and no blind retries.
- [ ] Observe the 17:17 KST photo-only schedule with exact event/trigger/cron identity; report photo candidates, unique URLs, relevance, source diversity and image HTTP success independently.
- [ ] Establish a provider-documented JYP photo preview derivative and permission; current official page image links are full-size originals and remain excluded from preview assignment.
- [ ] Independently inspect the live Pages UI on browser/mobile; current web verifier could not open the Pages URL.


## 2026-12-02 — Next schedule and Bing diagnostics
- [x] Revalidate 924 Actions runs and confirm PR #92/#93/#94 untouched.
- [x] Exclude historical #651 from photo-run evidence: it was at 15:56 KST and used the earlier brand pack despite matching schedule metadata.
- [x] Confirm 1,042 discovery records and protect 273 shared legacy image assignments.
- [x] Add safe Bing HTML response fingerprint diagnostics on branch (no raw body, retry, proxy or identity change); add schema and regression tests.
- [ ] Observe today's 17:17 KST scheduled photo pack with event=schedule, trigger=github_schedule and scheduleExpression=17 * * * *; report candidates, normalized unique URLs, relevance, source diversity and image HTTP status/content type independently.
- [ ] Use new response fingerprints to determine whether Bing HTML redirects are consistent challenge/consent pages or another response class; do not bypass restrictions.
- [ ] Obtain provider documentation/permission for a distinct JYP image preview derivative; until then keep official photo links only.
- [ ] Independently inspect live Pages on desktop/mobile; previous Pages deploy/artifact alone does not prove visual QA.


## 2026-12-02 — Production #658 follow-up
- [x] Merge PR #151 after exact-head CI #236 passed 302/302 tests.
- [x] Verify Production #658 Actions success, run-log success, data commit and Pages deploy.
- [x] Confirm artifact `15561430854` (1,102,661 bytes).
- [x] Verify 31/31 video thumbnail URLs HTTP 200 image/jpeg; discovery data 1,042 records and 273 shared legacy group unchanged.
- [ ] Observe the actual 17:17 KST photo-only schedule (event=schedule, trigger=github_schedule, scheduleExpression=17 * * * *) and report candidate count, unique URLs, relevance, source diversity, and actual image HTTP success separately. At 10:51 KST the target was still future.
- [ ] Use new Bing HTML response fingerprints when a real HTTP 200 HTML failure occurs; Production #658 had no Bing failures, so diagnostics were not exercised.
- [ ] Find a provider-documented JYP photo preview derivative and permission; no preview URL assigned.
- [ ] Complete visual desktop/mobile QA; artifact source/local HTTP were checked but browser screenshot timed out and public Pages fetch failed.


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
1. Run the existing `workflow_dispatch` manually with `search_pack=video`; do not alter YouTube Atom/API gates. Verify direct URL provenance, distinct IDs, relevance, channel identity and thumbnail HTTP status/content type.
2. Fix the semantic mismatch between `news.added` and persisted `data/discovery.json`: trace where `added` is computed and where discovery merge/write occurs; add a regression test that asserts metric counts match actual committed additions or rename/scope the metric.
3. Preserve Bing HTML diagnostics and compare future response path/bytes/hash/signals. Do not store raw bodies or attempt access-control workarounds.
4. After 2026-12-02 17:17 KST, inspect the exact scheduled photo run using all three predicates and report relevant candidates separately from raw image signals.
5. Keep 1,042 discovery records and the 273 shared-image legacy group intact unless a separately reviewed, approved migration is proposed.
## 2026-12-02 — Next execution priorities
1. After 17:17 KST, verify the photo run only if Actions event=`schedule`, run-log trigger=`github_schedule`, and `scheduleExpression=17 * * * *` all match. Measure photo candidates, unique URLs, source, relevance, thumbnail status and persisted delta.
2. Verify the next 08:17 KST scheduled video-pack run by checking the same schedule predicates and the committed `news-collection-status.json` pack index. Confirm direct HTTPS YouTube URLs, distinct video IDs, source/channel evidence, Haewon relevance and thumbnail HTTP/content type. Do not count the manual #660 failure as a video sample.
3. Keep the YouTube Atom/API collection gate disabled. No direct YouTube URLs were found in Discovery at the #663 checkpoint; the archive remains at 31 videos.
4. Continue monitoring Bing RSS response format and source health; do not bypass redirects, access controls, or anti-bot protections.
5. Preserve all 1,042 original Discovery records and the 273 shared-thumbnail group; do not auto-delete or rewrite legacy records.


## 2026-12-02 — Next video automation step
1. Complete PR review and exact-head CI for `fix/reliable-video-schedule-dispatch-20261202`; require Unit tests and Validate committed archive data.
2. After merge, verify the dedicated 08:17 KST scheduler creates a `workflow_dispatch` run for `Collect and deploy archive` with input `search_pack=video`.
3. Compare pre/post `data/discovery.json` and `data/videos.json` counts and blob SHAs; separate raw candidates, explicit direct HTTPS YouTube URLs, unique IDs, relevant videos, and persisted archive additions.
4. Verify candidate thumbnails by actual HTTP status and image content type. Keep unverified channels marked unverified.
5. Preserve YouTube Atom/API disabled state, existing hourly cron, source restrictions and protected legacy thumbnail records. PR #92/#93/#94 remain untouched.


## 2026-12-02 — Next verification after PR #160
1. At the next 08:17 KST slot, verify the new dispatcher workflow runs and completes successfully.
2. Verify it created a downstream `workflow_dispatch` run of `Collect and deploy archive` with exact input `search_pack=video`.
3. Inspect the run's `news-collection-status.json` searchPack, Google/Bing successes, explicit direct HTTPS YouTube URLs and unique video IDs.
4. Compare committed `data/discovery.json` and `data/videos.json` counts and SHAs; report raw candidates separately from persisted records.
5. Preserve YouTube Atom/API disabled state, the hourly cron, source restrictions, 273 legacy shared-image records and PR #92/#93/#94.


## 2026-12-02 — Video/photo ingestion and thumbnail health improvement (PR pending)
- Live main at cycle start: `bd99b300de109e2e579b1e02ec38b2fe09b29c70`. Open PR #92/#93/#94 unchanged. Actions fully paged: 945 unique runs over 10 pages (667 push, 248 pull_request, 28 schedule, 2 workflow_dispatch); latest Production #665 was push-triggered, not the new dedicated video dispatch. The new 08:17 KST dispatcher merged at 14:06 KST on Dec 2, so first scheduled execution is Dec 3 08:17 KST. The Dec 2 17:17 KST photo slot is still pending at the time of this cycle.
- Added `scripts/collect-photo-candidates.mjs` and `data/photo-candidates.json`: only Haewon-relevant items with photo signals and explicit HTTPS publisher article URLs are captured, marked `pending-review`; Google News opaque wrappers are excluded and curated `photos.json` is never auto-mutated by this script.
- Added `scripts/audit-video-thumbnails.mjs` and `data/video-thumbnail-health.json`: checks HTTPS ytimg host, HTTP status, final HTTPS URL and image content type; bounded concurrency 4; caches results for 7 days; records per-video status without failing collection on an individual thumbnail issue.
- Added four public-index video candidates `6-PP7-SWpE8`, `UzG-_hkOMio`, `APeuy3anC0E`, `AjnhBQezdRY` to videos and discovery. Their previews visibly show MBCkpop/M2/GOOD K watermarks, but uploader channel IDs remain unverified; all four remain `origin=unverified`. Existing IDs are deduplicated.
- Added one current SBS Star photo-article link dated 2026-12-02 to curated `photos.json`; preserved the two existing JYP photo links.
- Branch `feat/video-photo-candidate-ingestion-20261202` adds scripts to package and Production workflow, preserves candidate channel labels during Discovery-to-video sync, and adds tests. Branch totals: 35 videos, 1,058 Discovery records, 3 curated photo links. Thumbnail HTTP statuses, exact-head CI, merge, Production and Pages verification are pending.
- YouTube Data API and Atom remain disabled. PR #92/#93/#94 untouched.


## 2026-12-02 — Production #666 preservation failure and repair branch
- PR #161 merged at `86c3d11c92ee84e63d436af769ca86a736ac8d89`; exact-head CI #250 / run `46822848515` passed 317/319 tests and archive validation.
- Production #666 / run `46822907465` failed during `collect-news` at `assertExistingThumbnailFieldsPreserved`; Pages deployment was not reached. The failure run log `data/run-logs/46822907465-attempt-1-failure.json` was successfully committed to main and artifact `15576625724` uploaded.
- Root cause: one new direct video candidate was added as a separate Discovery record whose normalized title matched a pre-existing Google News wrapper record. The title-first deduplicator merged the two and removed one existing record ID, triggering the preservation invariant. No evidence indicates any legacy thumbnail URL was rewritten; the run stopped before the Discovery file write.
- Repair branch `fix/preserve-discovery-thumbnail-baseline-20261202`: remove the duplicate Discovery row while retaining the explicit YouTube URL and candidate provenance as nested `publicVideoCandidates` metadata on the existing wrapper record. Update `resolveYoutubeCandidates` to read nested candidate metadata directly, without inheriting the wrapper's thumbnail or decoding its opaque URL. This preserves the old record and its thumbnail fields while still allowing the direct URL to sync into `videos.json`.
- New regression test covers nested candidate resolution. PR #92/#93/#94 remain untouched. Repair CI and a clean Production/Pages rerun are pending.


## 2026-12-02 — Verified video/photo intake, PR #161–#163, Production #667–#668
### Implementation and CI
- PR #161 merged as `86c3d11c92ee84e63d436af769ca86a736ac8d89`; exact-head CI #250 / run `46822848515`: 317/317 tests passed, archive validation passed.
- Production #666 / run `46822907465` initially failed because a direct YouTube candidate duplicated a pre-existing Google News wrapper title and the title-first merge dropped one protected Discovery ID. Failure log `data/run-logs/46822907465-attempt-1-failure.json` was committed; failure artifact `15576625724`.
- PR #162 merged as `360c4d2d782125fd0fe40e652d539423ecb15906`; exact-head CI #253 / run `46823367143`: 318/319 tests passed, archive validation passed. Direct video candidate now lives in nested `publicVideoCandidates` metadata on the existing wrapper record; no opaque wrapper decoding and no deletion of the protected record.
- PR #163 merged as `cf857b410de2549c05be1553a1457f10b70246fc`; exact-head CI #254 / run `46823810239`: 318/319 tests passed, archive validation passed. Added verified OSEN and ChosunBiz photo article links for 2026-12-02; both existing JYP links preserved.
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
- PR #164 merged as `88fb75b90236badeb9b75dc0abaa81689fea4f15`; exact-head CI #256 / run `46824530360` passed 318/319 tests and committed archive validation.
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

## 2026-12-02 — Next verification after dedicated photo dispatch
1. Verify the existing video dispatcher at 2026-12-03 08:17 KST: dispatcher `event=schedule`, downstream collector `event=workflow_dispatch`, input and run-log `searchPackInput=video`, improvement-cycle pack index 6, and actual video data delta.
2. Verify the new photo dispatcher at 2026-12-03 17:17 KST: dispatcher `event=schedule`, downstream collector `event=workflow_dispatch`, input and run-log `searchPackInput=photo`, improvement-cycle pack index 3, `news-collection-status.searchPack=3`, and actual discovery/photo-candidate/curated-photo deltas.
3. Compare candidates, unique article URLs, source hosts, thumbnail previews, and newly curated photo records. Keep unreviewed candidates separate and preserve the 273 protected legacy shared-image records.
4. Confirm Production validation, run-log finalization, Pages artifact and deployment for each downstream collection. Do not count a push run as schedule evidence; do not claim visual QA without browser verification.
5. Continue improving the photo review queue and source-backed preview coverage after the two dispatches are measured.
## 2026-12-02 — Next development priority: verify dedicated video/photo dispatch

1. Re-fetch current main, open PRs, all Actions pages, Production, data commit, Pages artifact/deployment and all seven operating documents.
2. After 2026-12-03 08:17 KST, find the dedicated video dispatcher run and independently verify its `event=schedule`, then its downstream Production `event=workflow_dispatch`, actor, input `search_pack=video`, run-log `searchPackInput=video`, and improvement-cycle pack index 6.
3. Compare `data/videos.json` before/after: new unique video IDs/URLs, sourceId, origin classification (artist-official, broadcaster-official, unverified), duplicates, and thumbnail audit. Keep unverified records explicitly marked.
4. After 2026-12-03 17:17 KST, independently verify photo dispatcher `event=schedule`, downstream Production `event=workflow_dispatch`, actor, input `search_pack=photo`, run-log `searchPackInput=photo`, news status searchPack 3 and improvement-cycle pack index 3.
5. Compare discovery, photo-candidates and photos by exact URL and blob/count deltas: new candidates, duplicates, pending-review, published and newly curated photos. Do not auto-promote unreviewed candidates.
6. Verify each downstream Production's tests, archive validation, run-log, data commit, Pages artifact and Deploy to GitHub Pages. Never substitute push for schedule evidence. Browser QA is separate and must remain unverified unless actually performed.
7. Confirm whether the downstream actor is `github-actions[bot]`; retain the explicit-dispatch exception and bot push-loop protection. Keep PR #92/#93/#94 and the 273 protected legacy shared-image records untouched.

## Dispatcher execution verification (2026-12-02)
- [ ] 2026-12-03 08:17 KST video dispatcher: prove schedule event, downstream explicit video input, run-log and pack index 6; measure actual new unique videos and source classifications.
- [ ] 2026-12-03 17:17 KST photo dispatcher: prove schedule event, downstream explicit photo input, run-log, news searchPack 3 and improvement-cycle pack index 3; measure URL/candidate/published deltas.
- [ ] Confirm actual github-actions[bot] downstream actor and retain bot push-loop guard.
- [ ] Verify each Production test, validation, data commit, run-log, Pages artifact and Deploy step.
- [ ] Perform browser/mobile visual QA separately; do not infer it from deployment success.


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


## 2026-12-03 — Next operational gates
- [ ] Verify real Video dispatcher schedule event at 08:17 KST; no matching workflow run exists in the 1,031-run history audited on 2026-12-03.
- [ ] Verify real Photo dispatcher schedule event at 17:17 KST; slot was still pending at 16:34 KST during the audit.
- [ ] Do not substitute manual dispatch for schedule evidence. Verify downstream Production actor/input/run-log/pack index, data commit, artifact and Pages separately.
- [ ] Keep PR #182 open and unmerged pending explicit user approval.
- [ ] After approved merge and subsequent Production, verify 49 exact-provenance photo records are newly materialized only as `pending-review`; preserve all prior statuses and the 273-record legacy thumbnail group.
- [ ] Continue official broadcaster verification by channel ID; main currently has 11 official videos, PR #182 has 12.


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


## 2026-12-06 — Free RSS signal gate (design approved; deployment pending)
- [x] Define 15-minute Cloudflare Workers Free signal gate with bounded source allowlist and ETag/digest deduplication.
- [x] Define cooldown, Retry-After-aware 429 backoff, transactional lease/outbox, idempotent dispatch and failure replay.
- [x] Define shared Production/signal workflow serialization and hard free-tier cost caps.
- [x] Implement mockable Worker/Durable Object core and 19 tests for 304, changed ETag, duplicate, 429, 5xx, 401 authorization stop, timeout, malformed/redirect/oversized RSS, Production-active deferral, outbox backlog poll pause, outbox replay, workflow completion polling and lease recovery (local targeted suite 19/19 passed; exact-head PR CI #47615153194 passed 367/367 and archive validation).
- [ ] Verify Cloudflare Free account quota and least-privilege GitHub App configuration; no secrets/account access is assumed.
- [ ] Run 7-day 15-minute dry-run with no archive writes; require p95 CPU <7 ms, <=12 dispatches/day and zero lost/duplicate batches.
- [ ] Only after dry-run acceptance, implement separate bounded RSS metadata ingestion workflow; never dispatch full Production per signal.
- [ ] Consider 5-minute cadence only after at least 7 stable days of 15-minute ingestion and quota/policy review.
- [ ] Verify 273 legacy shared-image records, thumbnail metadata and all photo-review states remain unchanged before/after any future data-writing phase.


## 2026-12-06 — SQLite DO compatibility and staged RSS automation
- [x] Reconfirm main `1f41fbf5619d799e491543354ac8a0aeda35913f`, seven operating docs, all 1,116 Actions runs (12 pages), five open PRs and Production/Pages evidence.
- [x] Verify PR #207 exact-head CI #47615153194: 367/367 and archive validation; merge recorded at `d5fe67fccc385144c131ae9b60eab08cd1ad0e7d`.
- [x] Cross-check Cloudflare Free limits and SQLite-backed Durable Object storage API; update coordinator to use direct storage methods inside SQLite transactions and add SQLite-style mock test.
- [x] Define GitHub App repository-only `Actions: write` permission and separate ingestion workflow GITHUB_TOKEN permissions.
- [x] Specify 15-minute no-write dry-run gate and future bounded `rss-signal-ingest.yml` contract.
- [ ] Run exact-head CI for this compatibility fix and documentation update.
- [x] Implement bounded v1 failure-event retention/compaction and integrity digest; account-level Free quota/Cron headroom remains unverified.
- [ ] Only after separate approval, configure SQLite DO binding/migration and one 15-minute Cron; run 7-day dry-run without archive writes.
- [ ] Only after dry-run acceptance, build the separate ingestion workflow and one-batch canary; preserve all photo/video review states and 273 legacy records.


## 2026-12-06 — PR #208 merge closure
- [x] SQLite-backed Durable Object storage transaction API correction merged as `8af684097b5269bdddc515f66d5600e13ac0dc13`.
- [x] Exact-head CI #47624016056 passed on `cc01bf6102e2f7381283983b760e74e1d16888de`; tests and archive validation passed.
- [x] Post-merge main and changed-path comparison confirmed no data, workflow, Wrangler or deployment changes; protected PRs and review states remain untouched.
- [ ] Define bounded failure-event retention/compaction and verify account-level Free quota/Cron headroom.
- [ ] Only after separate approval, configure SQLite DO binding/migration and one 15-minute Cron; run 7-day dry-run without archive writes.
- [ ] Only after dry-run acceptance, build the separate ingestion workflow and one-batch canary.


## 2026-12-06 — Bounded failure audit and Free-plan cost model
- [x] Implement bounded v1 failure audit summary (128 recent details) with cumulative SHA-256 chain and integrity verifier; preserve all legacy failure keys.
- [x] Add Mock coverage for retention, compaction continuity, tamper/rollback detection, fail-closed append and three-feed row-operation budgets.
- [x] Reconcile Cloudflare Free quota model using official docs; plan against 1 GB per DO and 5 GB total account storage.
- [x] Estimate 15-minute cadence: 96 ticks/day, 96 DO requests/day, 288 RSS fetches/day, ~288 GB-s/day worst-case sequential fetch model, 3,840 reads/day and 1,920 writes/day under conservative per-tick caps.
- [ ] Exact-head CI, merge and post-merge verification for this implementation.
- [ ] Verify account-level Free quota/Cron headroom and real CPU/GB-s/storage in a separately approved 7-day no-write dry-run.
- [ ] Do not create Worker binding, namespace migration, Cron, Secret, App installation or deploy without separate approval.


## 2026-12-06 — PR #210 merge closure
- [x] Bounded failure audit merged as `0439bdaf77a9338f89fe1587805b2970d5309c6c`; exact-head CI #47624715485 passed.
- [x] 128-detail retention, cumulative SHA-256 chain, predecessor digest, fail-closed append and legacy-key preservation tests passed.
- [x] Post-merge comparison confirms no data, Production workflow, Wrangler, binding, migration, Cron or deployment change.
- [ ] Independently verify Cloudflare account Free usage and Cron headroom before any separately approved 7-day no-write dry-run.
- [ ] Consider external digest anchoring only if adversarial full-snapshot rollback detection is required.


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
- [x] Canonical trusted-head record and domain-separated Merkle hashing.
- [x] Inclusion proof, prefix binding, atomic CAS contract and read-only recovery outcomes.
- [x] Mock coverage for recovery, rollback, lag, tamper, prefix rewrite, replay and missing anchor.
- [ ] Exact-head CI and fix any failures.
- [ ] Separately approve independent durable storage before external integration; Free quota/usage remains unverified.

- [x] Diagnose the first two CI failures from full job logs and fix the syntax/prefix assertions.
- [x] Add explicit divergent-history recovery coverage; latest code HEAD exact CI pending.


## 2026-12-14 — Trusted-head Merkle recovery closure
- [x] Implement canonical independent trusted-head record, domain-separated Merkle tree and latest-leaf inclusion proof.
- [x] Implement independent append-only CAS adapter contract, prefix validation, idempotent publication and read-only recovery classifications (rollback, divergence, lag, missing/invalid anchor).
- [x] Add deterministic Mock regression tests; final exact PR HEAD `a45aae617bae9a22513dc71540e90dad7149cf99` passed run `49230969633` (400/400 + committed-data validation).
- [x] Merge PR #216 as `68138b002622f50f2607f4dbec3115a8d75c4111`.
- [ ] Future: separately approve and evaluate an independently administered durable provider, access/retention controls and identity model before any connection. No Cloudflare account, Secret, GitHub App, binding, migration, Cron or deployment is authorized here; actual Free quota/usage remains unverified.


## 2026-12-14 — Trusted-head consistency follow-up
- [x] Add Merkle v1 append-consistency proof with explicit old-prefix and appended-suffix digest verification.
- [x] Verify the entire trusted-head history chain and reject forks, tampering, truncation and broken parent links.
- [x] Cover duplicate CAS races, competing writers and lost acknowledgement after durable mock commit.
- [ ] Run exact-head CI, inspect full logs and resolve failures before merge.
- [ ] Keep future real-provider integration separately gated; actual Free quota/usage remains unverified.

- [x] Bind every stored trusted-head Merkle root to the exact supplied checkpoint prefix on initial validation, CAS race reconciliation and post-write validation.
- [x] Exact-head CI: PR #217 HEAD `cd02997c21dba6dfb83037b3a66f0f66203b5614`, run `49232295157`, 407/407 tests + committed archive-data validation.
- [ ] Merge PR #217 with expected exact HEAD and verify resulting main; no external integration or deployment.


## 2026-12-14 — Trusted-head consistency PR #217 closure
- [x] Merge PR #217 as `f34b4ed245fdcaa71ca916468c8ea9161e21eaee`.
- [x] Exact PR HEAD `3a43878cdfe4a3a7ac7e0b6cbe2887aa25459599` passed Actions `49232586579`: 408/408 tests and committed archive-data validation.
- [x] Preserve PR #210 bounded audit/publisher recovery and all protected archive data/review states.
- [ ] Future compact Merkle consistency proof remains a separate optimization; current proof is transparent O(n). Any external provider requires separate approval and an independent trust boundary. Actual Free quota/usage unverified.
