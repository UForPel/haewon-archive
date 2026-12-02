# Search Strategy — Haewon Archive

Version: 0.2.0
Status: EXPANDED DISCOVERY STRATEGY — source permissions remain separately controlled.

## Objective

Build a broad, useful discovery index for Haewon-related content—not an official-only archive. Find videos, photos, news, interviews, stage/event records, social posts, fan captures, edits, memes and older content rediscovered by fans.

Search breadth and collection permission are separate:
- A source can be valuable for discovery even if automatic extraction is not permitted.
- Search candidates can be saved for manual review or as source links.
- Automatic collection is allowed only through source-specific approved methods in the registry/policy.
- Do not represent this archive as exhaustive.

## Content universe

Explore these content classes; do not prioritize official sources by default.

1. **Performance and video**
   - Music-show fancams, facecams, focus cams, stage videos, festival/concert clips, audience recordings, dance practice, behind-the-scenes, variety clips, short-form clips, edits and compilations.
2. **Photos and visual records**
   - Fan-taken event photos, airport/event photos, fansite galleries, official social photos, magazine/editorial photos, brand pictorials, behind-the-scenes stills and public photo posts.
   - Index source links and attribution. Do not copy or rehost image files without permission.
3. **News and editorial**
   - Entertainment news, interviews, magazine features, press releases, broadcast appearances, brand collaborations, event announcements and recaps.
4. **Social posts**
   - Public posts on Instagram, X, TikTok, YouTube Community, and other relevant platforms, including posts from official accounts, members, broadcasters, media, creators and fan accounts.
   - Public availability does not automatically authorize crawling or extraction.
5. **Fan/community discovery**
   - Fan accounts, community recommendations, discussions that point to original content, memes, clip compilations and rediscovered older posts.
   - Community posts are discovery signals, not authoritative evidence; prefer the original item when accessible.
6. **Schedules and event context**
   - Broadcast schedules, festival lineups, appearances, event pages, and dates that help locate related videos/photos.
7. **Archive and aggregation sites**
   - Existing indexes and databases may help discover older content or canonical links. Check attribution, freshness, duplicates and whether the site is merely copying another source.

## Discovery vocabulary

Combine names, content type, platform, event, song, date and context instead of relying on one exact-name query.

### Names
- Korean: `해원`, `오해원`, `엔믹스 해원`, `엔믹스 오해원`
- English: `Haewon`, `Oh Haewon`, `NMIXX Haewon`, `NMIXX HAEWON`
- Group context: `NMIXX`, `엔믹스`

### Content descriptors
- Video: `직캠`, `fancam`, `focus cam`, `facecam`, `4K`, `stage`, `performance`, `shorts`, `edit`, `clip`, `behind`
- Photo: `사진`, `photo`, `pics`, `preview`, `fansite`, `airport`, `event`, `pictorial`
- News: `뉴스`, `인터뷰`, `기사`, `magazine`, `interview`, `news`, `brand`, `broadcast`
- Social/community: `SNS`, `update`, `viral`, `meme`, `reaction`, `fan edit`, `community`
- Context: event/broadcast name, song title, date, venue/city where public and relevant.

Use query combinations and spelling variants as hypotheses. Avoid overly broad searches that generate high false-positive volume.

## Platform/source mix

Maintain a discovery mix across:
- YouTube: official uploads, broadcasters, event channels, fan/creator uploads.
- Instagram and X: posts, photos, short clips, event coverage and creator posts.
- TikTok: short-form videos and edits.
- Korean and international entertainment media.
- Fan sites and public community posts that link to original material.
- Broadcast/event/brand pages and content aggregators.

Platform access differs. Use official public feeds, documented interfaces, search tools, or permitted manual discovery. Do not use hidden endpoints, proxy scraping, login-only content, access-control workarounds, or automated extraction where prohibited. When automation is not approved or reliable, keep the platform in a manual-link/candidate workflow rather than silently dropping it from the discovery scope.

## Candidate verification and classification

For each candidate, preserve platform/source context and canonical URL. Search snippets can suggest candidates but cannot alone verify appearance, creator identity or publication date.

Origin and relevance are independent:
- Origin: `official`, `fan`, `uncertain`, `unrelated`
- Haewon relevance: `confirmed`, `probable`, `unknown`, `not_relevant`

A fan post can be highly relevant; an official group post can be irrelevant to Haewon. Do not make official status a relevance shortcut.

Positive signals:
- Item metadata explicitly identifies Haewon/OH HAEWON.
- Creator caption/title names her and context is consistent.
- Reliable corroborating source metadata.
- Human confirmation when visual presence is not stated in metadata.

Weak signals:
- Group-only title.
- Ambiguous name.
- Search snippet only.
- Repost with no original attribution.
- Account display name without identity evidence.

## Prioritization

Score discovery efforts by useful verified results, not raw search hits. For each platform/query family, observe:
- candidates found
- verified relevant items
- false positives and uncertain items
- unique items after deduplication
- age/freshness and date coverage
- source/link durability
- access failures or policy skips
- effort and maintenance cost

Prefer high-yield, diverse sources. Do not let a single platform dominate simply because it is easiest to collect. Periodically sample under-covered classes (fan videos, photos, news, social, older content) and compare discovery yield.

## Evaluation and controlled learning

Track precision and coverage separately. A source/query that finds many candidates but few verified items is not necessarily valuable. Keep a fixed human-reviewed sample to evaluate changes and record false positives and missed items.

Gemini may propose changes only to query vocabulary, combinations, and priority ordering. Proposals require sanitized run evidence, expected impact, rollback notes and fixed-sample evaluation. Source permissions, security boundaries and protected rules cannot be changed by search optimization.


## Expanded combination presets and cross-pipeline preservation (2026-11-21)

Search presets now combine Korean/English names with content type: fancam/직캠, focus cam, 4K, stage, shorts, interview, variety, behind. These presets open YouTube directly and do not depend on the official channel Atom feed's latest-item limit.

Editorial RSS searches remain focused on news, interviews, magazine, broadcast and brand topics. If an RSS candidate is a direct YouTube URL, the video sync pipeline also converts it to a canonical video record and deduplicates by video ID; it remains in discovery candidates as well. Thus discovery classification must not destructively filter or drop cross-category items.


## Daily bounded recursive-improvement cycle (algorithm v1.1.0)

The scheduled GitHub Actions workflow runs a deterministic, bounded improvement cycle after collection. The cycle rotates three editorial RSS query packs by Korea Standard Time date, records the active pack and observed candidate yield, and keeps candidate records non-destructive.

The imitation loop is deliberately evidence-gated:
1. Observe public collection outputs and query-level candidate counts.
2. Evaluate yield and coverage proxies; do not call them precision.
3. Select a date-rotated query pack for exploration.
4. Record the cycle report in `data/improvement-cycle.json`.
5. Run tests and schema/data validation before deployment.

Automatic query promotion is disabled until human-reviewed relevance labels, false-positive labels and a stable evaluation sample exist. The algorithm cannot alter source permissions, privacy rules, attribution, deduplication or candidate-retention safeguards. It imitates a recursive improvement workflow; it does not modify its own source code or claim model self-training.

Google News RSS wrapper links whose titles indicate YouTube/fancam are conditionally resolved through ordinary public HTTP redirects. Only final URLs that resolve to a recognized YouTube video ID enter the video archive; the original discovery candidate remains preserved.


## Evidence-based daily cycle v1.2.0 (2026-11-21)

- Collection writes `data/news-collection-status.json` with current-run per-query fetched and unique candidate counts, separate from cumulative archive size.
- `data/relevance-reviews.json` stores explicit human labels: URL, query, relevant boolean, reviewedAt. Empty by default; no synthetic labels are generated.
- The cycle reports precision only from explicit review labels. It marks the sample exploratory until at least 20 reviewed records exist; this is a minimum reporting gate, not proof of statistical significance.
- Automatic query promotion remains disabled. Query volume is not treated as relevance or precision.
- The workflow resets to latest main and regenerates collected data before each push attempt rather than rebasing stale generated JSON snapshots.


## Photo discovery and Newsis query coverage (2026-12-01)

- A six-query editorial pack now samples Korean/English photo terms, fansite preview terminology and two explicit `site:newsis.com` queries. These remain ordinary Google/Bing public RSS search metadata; they do not authorize direct crawling, image downloading or additional publisher feeds.
- Newsis entertainment RSS is parsed independently from search results. Preserve the distinction between raw feed items, direct HTTPS Newsis article URLs, title/description keyword matches, excluded unrelated items and image metadata signals. A zero relevant count is not a feed failure.
- Do not broaden the archive by retaining unrelated entertainment feed items as Haewon candidates. Candidate relevance must be explicit in public item metadata; uncertain items require separate review rather than automatic promotion.
- Video URL extraction may recognize literal HTTPS YouTube URLs embedded in public metadata text/HTML fields. It must not decode Google News wrapper tokens, follow redirects to infer IDs, or treat a bare `youtu.be` host hint as a video URL.
- Continue to report video candidates separately from confirmed YouTube URLs. Repeated Google-hosted preview images are not video thumbnails. Keep source/query provenance visible when the original video URL is unavailable.

## 2026-12-02 — exact 17:17 KST photo-pack schedule

- The dedicated six-query photo pack is selected only when all runtime conditions hold: Actions event=`schedule`, KST hour is 17, and schedule expression is exactly `17 * * * *`.
- This prevents push events or other hourly schedule slots from being counted as the photo-pack execution and avoids running the photo queries on every afternoon run.
- Keep the five non-photo packs in the existing date/slot rotation.
- Measure per-query candidates and normalized unique URLs. Track publisher/article host diversity separately from direct image host diversity. A feed item's raw image signal does not prove that the item is Haewon-relevant or that the image is suitable.
- Use public metadata only; no image downloading/rehosting, access-control bypass, opaque wrapper decoding, or automatic candidate promotion.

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


## 2026-12-02 — Dedicated 17:17 KST photo-pack dispatcher

- The hourly `17 * * * *` collection schedule now always selects a rotating editorial pack; it must never be treated as photo-pack proof.
- `.github/workflows/photo-dispatch.yml` schedules at `17 8 * * *` UTC (17:17 KST) and explicitly dispatches `collect-and-deploy.yml` with `search_pack=photo`.
- `getDailySearches` selects the six-query photo pack only for `event=workflow_dispatch` and `search_pack=photo`. The video pack remains separately selected by `search_pack=video`.
- Successful run logs preserve the sanitized `searchPackInput` so photo/video pack selection can be checked alongside Actions event metadata and `data/news-collection-status.json`.
- GitHub scheduled events may be delayed; report actual dispatch and collection times from live run metadata and run logs, never assume the cron fired at its nominal minute.
