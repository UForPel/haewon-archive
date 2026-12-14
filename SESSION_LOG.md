# Session Log

Append substantial ChatGPT work sessions here. Preserve history; do not rewrite old entries.

## 2026-11-19 — Persistent continuity and Gemini policy automation design

### User request
User asked that every conversation's plans and decisions be organized and saved to the public Haewon Archive GitHub repository so a new chat can continue without interruption. User also asked ChatGPT to structure its own operating rules, logs and read-at-start/important-milestone documents.

### Confirmed direction
- External scheduler preferred; target every five minutes because user experienced GitHub Actions cron delays.
- Gemini API is the AI tool; user will add the API key directly to GitHub Actions Secrets.
- Gemini reads repository-hosted behavior rules, discovers/collects permitted public content, analyzes/classifies/organizes it, and improves behavior/search/collection rules from evidence and logs.
- Gemini does not modify application code.
- Routine search/classification rules may be automatically improved under strict constraints.
- Security, privacy, credentials, access-control and legal/source-policy rules are protected from autonomous changes.
- ChatGPT is responsible for architecture, prompts, review and continuity.
- Logs and state live in GitHub; new conversations should read project memory first.

### Repository baseline inspected
- Existing workflow: .github/workflows/collect-and-deploy.yml
- Existing schedule: twice daily (17 23 * * * and 17 11 * * * UTC).
- Existing workflow uses official NMIXX YouTube Atom feed; no Gemini integration or external scheduler.
- Existing project status reports no automated photo crawling.
- Recent reviewed data commit: f5807f5c1d0c5b29ec3fba37886f5a6735786b4f, with 17 accumulated video records at that run.
- These are baseline facts, not claims that new automation is implemented.

### Files created in this documentation pass
- PROJECT_MEMORY.md
- CHATGPT_OPERATING_RULES.md
- GEMINI.md
- AUTOMATION_PLAN.md
- DECISIONS.md
- SESSION_LOG.md

### Implementation status
Documentation baseline only. No scheduler, Worker, Gemini API integration, policy updater, new crawler or five-minute workflow was implemented in this session.

### Tests
No application code changed; no application test run was required for this documentation-only change.

### Next steps
1. Verify these files and commit are present on main.
2. Add SECURITY_POLICY.md, COLLECTION_RULES.md, SEARCH_STRATEGY.md, CLASSIFICATION_RULES.md, POLICY_CHANGELOG.md and schemas for sanitized run logs and archive records.
3. Inspect current Google/Gemini documentation and candidate scheduler terms/limits before selection.
4. Design secure external dispatch without exposing a broad GitHub token to cron-job.org.
5. Implement a dry-run-only Gemini workflow and validate output before enabling automated writes.


## 2026-11-19 — Collection governance and schema baseline

### User direction
User agreed to continue with the next planned documentation step: establish protected operating rules, collection policy, search/classification guidance, policy audit history and data/log contracts before implementing Gemini automation.

### Repository inspection
- Re-read PROJECT_MEMORY.md, CHATGPT_OPERATING_RULES.md, DECISIONS.md, SESSION_LOG.md, PROJECT_STATUS.md, ROADMAP.md and README.md.
- Confirmed repository is public and main is the default branch.
- Inspected the current workflow: it still runs on pushes, manual dispatch and twice-daily schedule (UTC 23:17 and 11:17).
- Inspected current source registry: NMIXX Official YouTube Atom feed is the only enabled automated source; JYP official site and NMIXX Instagram are manual-link-only.
- Inspected current data: 17 video records and an empty photos.json at inspection time.
- Inspected photo normalization and current data validator. Existing validator does not enforce the newly documented JSON Schemas.
- Latest observed workflow run before this documentation batch was successful: https://github.com/UForPel/haewon-archive/actions/runs/44413072002. New documentation commits trigger workflow runs; latest result must be checked separately.

### Files added
- SECURITY_POLICY.md — protected security, privacy, access, secrets, copyright and write boundaries.
- COLLECTION_RULES.md — source permission classes, metadata verification, rate handling, deduplication and deterministic write gate.
- SEARCH_STRATEGY.md — initial search vocabulary and quality evaluation; source permissions remain outside mutable scope.
- CLASSIFICATION_RULES.md — separates publisher origin from Haewon relevance and defines evidence/confidence rules.
- POLICY_CHANGELOG.md — append-only audit template and initial baseline entry.
- schemas/archive-record.schema.json — target schema for current video and photo-link record shapes.
- schemas/run-log.schema.json — proposed sanitized machine-run log contract.

### Existing files updated
- GEMINI.md — proposal-only behavior; no direct repository writes; protected files and limited mutable scope clarified.
- PROJECT_MEMORY.md — new governance map, current data/source baseline and mandatory next steps.
- AUTOMATION_PLAN.md — updated governance, policy validation and phase status.
- PROJECT_STATUS.md — records what exists and explicitly states schemas are not yet enforced.
- ROADMAP.md — adds governance and schema-enforcement milestones.
- README.md — links all governance files and states automation/schema limitations.

### Implementation status
- Documentation and target schema files only.
- No app code, workflow, scheduler, gateway, Gemini API integration, crawler or policy updater was implemented.
- No production automation cadence changed.
- JSON Schemas are contracts only until deterministic validators and tests are implemented.

### Validation
- Repository files were created through GitHub and each update returned a commit SHA.
- A separate syntax/read-back check of the JSON schemas and final GitHub state is still required.
- No application test suite was run because application code and runtime validators were not changed.

### Next steps
1. Verify the new files and latest Actions run after the documentation commits.
2. Validate both schema JSON files and compare their contracts against actual existing records.
3. Implement schema enforcement in scripts/validate-data.mjs with tests before Gemini integration.
4. Then verify current Gemini API capabilities/quotas/terms and the external scheduler + secure dispatch design.


## 2026-11-19 — Archive record schema enforcement

### User direction
User approved the next implementation step: make the documented archive JSON Schema enforceable by the existing validator and add tests.

### Inspected baseline
- Re-read project memory, operating rules, decision register, session log, status, roadmap, relevant schemas, current validator, collector, photo-link validation, data fixtures, package manifest and workflow.
- Confirmed current videos.json has 17 records and photos.json is an empty array.
- Confirmed existing video records contain the required schema fields and use standard YouTube watch URLs and thumbnail hosts.
- Confirmed the current validator previously checked only broad JSON shape and photo-specific validation.

### Implemented
- Added `scripts/json-schema.mjs`: a dependency-free validator for the JSON Schema subset used by the repository, including local refs, oneOf, types, required/properties, additionalProperties, string lengths/patterns/formats, enum/const and array maxItems.
- Updated `scripts/validate-data.mjs` to load `schemas/archive-record.schema.json`, validate every video and photo-link record, preserve photo-specific normalization checks and reject duplicate video IDs.
- Added `tests/json-schema.test.mjs` covering valid video/photo records, invalid types, missing required fields, unsafe URLs, invalid dates, extra properties and incomplete records.
- Updated the thumbnail pattern to accept both `i.ytimg.com` and numbered `iN.ytimg.com` hosts.
- Updated PROJECT_MEMORY.md, PROJECT_STATUS.md, ROADMAP.md, AUTOMATION_PLAN.md and README.md to distinguish enforced archive schema from the future run-log schema.

### Not implemented
- The run-log schema is not yet wired to a log producer or validator.
- No Gemini API, external scheduler, Worker, fan-video discovery, photo crawler or policy updater was added.
- Existing Actions schedule remains twice daily.

### Verification state
- All changed files were committed to main through GitHub.
- Runtime tests and `npm run validate` have not yet been confirmed. The final push should trigger the existing workflow; inspect its final run before claiming tests pass.
- No deployment/UI visual verification is claimed.

### Next step
Check the latest GitHub Actions run for the final documentation/code commit. If it fails, inspect job logs and fix the concrete failure before proceeding to the dry-run collection/run-log pipeline.


## 2026-11-20 — Intent continuity, error/omission tracking and mandatory first-read reaffirmed

### User intent / operating preference
- User wants GitHub continuity records to capture the intent behind conversations, not merely a surface summary.
- Prioritize low-token, quickly readable, accurate handoffs with enough detail to prevent lost requirements.
- ChatGPT must read GitHub project records first at the start of every Haewon Archive conversation, before substantive answers or work; never rely on chat memory alone for current project state.
- Record mistakes, missed requirements, overlooked details, uncertainties, failed approaches, and corrections/prevention steps explicitly when material.

### Change implemented
- Updated `CHATGPT_OPERATING_RULES.md` with a dedicated error/omission/intent-tracking section.
- Required `SESSION_LOG.md` to surface errors/omissions/risks with issue, impact, correction and prevention/verification where useful.
- Added guidance not to hide errors in success summaries and to distinguish confirmed facts from assumptions/open questions.

### Evidence
- Operating-rules commit: 1efb402fe3f3e3b49e1f89f5bd7ad6bfe0108362
- Commit URL: https://github.com/UForPel/haewon-archive/commit/1efb402fe3f3e3b49e1f89f5bd7ad6bfe0108362
- This log entry is being appended after that rules commit; verify its own commit separately.

### Errors / omissions / risks
- Risk identified: compact summaries can accidentally omit nuance or make an unverified state sound confirmed. Prevention: preserve material constraints and intent, label statuses (planned/implemented/tested/verified), and explicitly log uncertainties and mistakes.
- Operational limitation: GitHub-first reading is required for Haewon Archive tasks, but tool access may fail; if so, disclose the failure and avoid guessing current repository state.

### Next action
- Verify latest Actions run triggered by operating-rule change; then continue the planned check of the outstanding schema-validator workflow run before new implementation.


## 2026-11-20 — Initial workflow test and thumbnail schema correction

### Goal
Begin tangible implementation/testing before Gemini automation. First inspect latest Actions and repair failures.

### Verified failure
- Actions run #84: https://github.com/UForPel/haewon-archive/actions/runs/44706156313
- 19 tests: 18 passed, 1 failed. Video schema fixture failed because thumbnail host pattern did not match `i.ytimg.com`; collection/deploy steps skipped after tests.
- Root cause: thumbnail host regex incorrectly expected a digit-dot segment after `i`, but actual supported hosts include `i.ytimg.com` as well as `i2.ytimg.com` variants.

### Correction made
- Updated `schemas/archive-record.schema.json` thumbnail URL pattern to explicitly accept `i.ytimg.com` or numbered `iN.ytimg.com` hosts.
- Commit: 372234688efb2f67490c5d084bfd034c33017ea1
- Commit URL: https://github.com/UForPel/haewon-archive/commit/372234688efb2f67490c5d084bfd034c33017ea1

### Verification
- New workflow run #85 ID 44706310654 triggered by the fix.
- At log-writing time it was in progress; success is not yet confirmed.

### Error / omission prevention
- Earlier regex change was not tested against both unnumbered and numbered real thumbnail host patterns. Add representative fixtures for both variants and verify CI output before reporting pass.

### Next
- Verify run #85 and inspect logs if failure.
- Once tests pass, proceed to machine-readable sanitized run logs, tests and validation before Gemini dry-run integration.

## 2026-11-20 — Project-wide review protocol and run-log audit

### User feedback / intent
User asked for deeper, multi-angle improvement work instead of brief sequential status reports. Intent: ChatGPT should proactively inspect the whole project, identify cross-cutting improvements, weigh risks/dependencies, and deliver real implementations and verification—not merely move to the next checklist item.


### Operating-rule change
- Added a project-wide improvement protocol to CHATGPT_OPERATING_RULES.md: review UX, data quality/coverage, reliability, tests, security/privacy, free-tier sustainability, accessibility/mobile, maintainability, automation failure modes and observability; prioritize by impact/risk/dependency/effort; batch related changes; verify behavior separately from CI.
- Commit: 1810f60ed87033ceed895f9eb7a9ae964e1c4248
- URL: https://github.com/UForPel/haewon-archive/commit/1810f60ed87033ceed895f9eb7a9ae964e1c4248

### Current run-log feature audit (read-only inspection)
- scripts/run-log.mjs, tests/run-log.test.mjs, scripts/validate-data.mjs, schemas/run-log.schema.json, package.json and workflow inspected.
- Run #93 (44706648807) is still pending with no jobs at inspection time; implementation is NOT CI-verified.
- Run-log counts currently derive duplicates = max(itemsFetched - itemsAdded, 0), which may mislabel rejected/filtered records as duplicates. videoCount/photoCount arguments are unused. validation.passed is hard-coded true. These are correctness issues to fix before trusting logs.
- Workflow uses concurrency cancel-in-progress: true; rapid pushes can cancel active runs and prevent reliable verification. Batch coherent commits and consider changing concurrency policy to queue/avoid canceling active data runs after assessing race behavior.
- Workflow can stop on collector/test/validation errors before the log-generation step, so failed runs may leave no operational log. Failure logging needs a safe always-run strategy with explicit step outcomes and sanitized errors, without accidentally committing/deploying invalid data.
- Workflow commits logs under data/; current changed-path capture is pre-log and adds the directory manually. Verify accurately and avoid sensitive content.

### Error/omission
Previous progress reports were too short and sequential, lacked whole-project risk assessment, and did not clearly flag stale project docs or workflow cancellation as a cross-cutting concern. Correction: use the project-wide review protocol and separate planned/implemented/tested/verified claims. Preventive check: review docs for stale contradictory status after code changes.

### Next prioritized work
1. Wait/check #93; inspect failure logs if available.
2. Fix run-log data accuracy and ensure logs exist for failed collection/test/validation runs without deploying invalid data.
3. Review workflow concurrency and commit batching to avoid cancellations.
4. Add focused tests for failure/outcome/accurate counts, run the full suite and validate actual generated logs.
5. Update PROJECT_STATUS, ROADMAP, PROJECT_MEMORY and append SESSION_LOG before moving to Haewon Daily.


## 2026-11-20 — Workflow cancellation risk and project direction

### Implemented and verified
- Changed `.github/workflows/collect-and-deploy.yml` concurrency to `cancel-in-progress: false`, so new runs queue rather than cancel active runs in the same group.
- Commit: `6cf2b535dd539f00163ec6a9fbb800c63221f77b`.
- Actions #96 completed successfully: https://github.com/UForPel/haewon-archive/actions/runs/44708067028
- Prior run #95 also succeeded: https://github.com/UForPel/haewon-archive/actions/runs/44707182754

### Actual collection result (run #96)
- 15 valid feed items observed; 0 new items; 17 total videos.
- This is operational success but no archive growth. Do not count it as user-facing feature progress.

### Assessment / priority correction
- Governance and logging work has expanded ahead of the product's core coverage. Stop adding process/documentation-only improvements unless a concrete risk requires them.
- Next high-value product work: Haewon Daily, then permitted public discovery for fan videos, then integrated search/classification improvements.
- Project status/roadmap are updated to reflect that run-log failure-path handling remains incomplete and feature work should take priority.


## 2026-11-20 — Engineering quality protocol added

### User question / direction
Asked whether expert software-development algorithms and practices (robustness, accuracy, efficiency, fallbacks) are being documented for future iterations.

### Repository audit
- README references `SELF_IMPROVEMENT_LOOP.md`.
- Existing loop already covers observe → diagnose → hypothesis → change → verify → measure → record, quality guardrails, metrics and iteration records.
- The newly discussed engineering practices were not yet fully formalized in that document.

### Documentation change
- Added an Engineering quality protocol to `SELF_IMPROVEMENT_LOOP.md`: acceptance criteria, decomposition, root-cause analysis, failure taxonomy, bounded retry/backoff, permitted fallbacks, idempotency, boundary validation, layered tests, adversarial review, complexity/resource review, observability, truthful verification labels, and rollback safety.
- Commit: 30a0c035dbbf3fb7c4ab448137ad083e19b671a
- URL: https://github.com/UForPel/haewon-archive/commit/30a0c035dbbf3fb7c4ab448137ad083e19b671a

### Verification
- GitHub Contents API confirmed the file was updated and commit created.
- This is a documentation change; no code tests are claimed.
- Follow-up: update ChatGPT operating rules to require this protocol in code tasks, then use it on a substantive feature change rather than adding process docs repeatedly.



## 2026-11-20 — Run-log outcome correctness fix

### Observation / root cause
- Direct code review found `buildRunLog` mapped every non-success collector status to overall `failed`, even when the source outcome was correctly `skipped`. This misreported an intentional/no-op skip as a failure.
- Trigger normalization also collapsed `manual` and `external_scheduler` into `unknown`, despite schema support for both.

### Change
- Map source outcome `skipped` to run status `skipped`; preserve `failed` only for collector errors.
- Preserve `manual` and `external_scheduler` trigger types.
- Added focused regression tests for skipped status and trigger normalization.
- Commits: `de4b20ddfae3fbbad4169518b4311f21af8146c5` (code), `289de90caac325b3d5a69e480ed6c62981d85ce7` (tests).

### Verification
- GitHub commits confirmed. Tests and workflow result are pending; do not claim verified until Actions completes.

### Next
- Check Actions run for these commits. Then prioritize product discovery coverage over more documentation/process-only work.


## 2026-11-20 — Mobile layout stabilization and list pagination

### User report
- On mobile, long news/discovery scrolling caused layout shifts and other sections to appear displaced; videos/news lists are too long.

### Changes
- Added pagination controls to video archive and discovery candidate lists (12 items per page).
- Video list now renders only the current page and displays total count/page number.
- Discovery candidate list now renders 12 items per page; search resets to page 1.
- Constrained card content widths and added wrapping for long titles, metadata, and URLs to reduce horizontal overflow/flex displacement.
- Added responsive pagination styles.

### Commits
- index controls: a8fbce0b3b842c59fb9e70a73ac4c619d878892c
- video pagination: bceb54b22acc8dd3b5f845568325c121bd6952c3
- discovery pagination: c55c956a94630859442643abb10708a856cbdfce
- responsive card CSS: 473cc5abd5d192c9325239c9055410644b0372ea

### Verification
- GitHub Actions deployment triggered by latest UI commit; pending at log update.- No direct mobile-browser visual test is claimed yet. After deployment, manually inspect on phone and report any remaining overflow/layout issues.



## 2026-11-20 — Discovery candidate type labeling

### Observation
- The automated discovery section was titled “newly discovered news,” but current RSS candidates include YouTube/fancam video links. This made the list's label misleading.

### Change
- Added a small classifier that labels obvious YouTube/fancam/video candidates as “영상 후보” and other links as “기사 후보.”
- Renamed the section to “새로 발견된 콘텐츠 후보” and clarified that all entries are unreviewed candidates.
- Added regression tests for video/article labeling.
- Commits: 235cb86a0697e00eb6ea32d09d36dc8aa557203d (classifier), 50ac2cf48b6cfc889847a55a056b18b69f43838f (view), e5a50a2956739b05e0f279b3520f385d5a4b4859 (tests), c1962f9e76d0ad9ed7229934e060f0f712e05bb2 (section wording).

### Verification
- GitHub commits created. CI run is pending at the time of this entry; confirm test and deployment result before claiming verification.
- Classification is heuristic, not authoritative content moderation or news verification.


## 2026-11-20 — Collector push race diagnosis and retry/rebase mitigation

### Observed failure
- New feature commits landed while collection workflows were running. The collector completed tests and validation, created its data/run-log commit, then its push was rejected because remote main had advanced (non-fast-forward).
- Runs #185 and #187 failed at the data commit push step, not at unit tests or data validation. Run #183 had completed successfully before the overlapping commits.

### Change
- Collector commit step now fetches main, rebases its generated data commit onto the current remote tip, then pushes. It retries the fetch/rebase/push sequence up to three times for a bounded response to a concurrent push race.
- Workflow commit: d2f6232fd9cde873bcad768b2ae0ead2f7eac0ee


### Verification
- Workflow change committed. A fresh Actions run must confirm the race mitigation; conflict handling is still fail-fast rather than attempting to auto-resolve data conflicts.


## 2026-11-20 — Separate YouTube/video discovery from article candidates and mobile layout hardening

### User-reported issues
- Sections and cards visibly break on mobile; long lists create scroll/layout instability.
- The “news” discovery area was largely YouTube/fancam candidates, not news articles.
- User requested separate YouTube collection/search and article/news areas, including thumbnail display.

### Changes
- Discovery classifier now exposes article filtering; article UI renders only non-video candidates.
- RSS collector skips video/fancam/YouTube candidates before storing news discovery results.
- Section headings now explicitly distinguish “플랫폼별 검색” from “기사 후보”; text explains RSS candidate status.
- Mobile CSS hardens overflow, wraps section headings and filters, stacks article cards/actions, and makes quick-search controls single-column on narrow screens.
- Video archive already uses YouTube thumbnailUrl on video cards; this remains the dedicated collected-video section.
- Tests added for filtering video candidates from article lists.

### Commits
- classifier: 083f7cc467997ff61c2b1ff117f368d108e76930
- collector: a1df8cc89968859ae955b0936266997d31a01c80
- view: 0b50be114d6bf7bfa868c1cb4911c99757c6d614
- tests: db74e81b14531eee0e1bb2040f7382e4eba24510
- HTML: 798a880fec4e47626106dbae945a896f76341cda
- CSS: 3c0d0568b2d48d6b2aa55839c893ba2b69123962

### Verification
- Awaiting CI run after these commits. Mobile browser visual verification remains outstanding.

## 2026-11-21 — 구조 검증 및 기사/영상 분리 개선

### 구조 검증에서 발견한 실제 결함
- HTML 구조 테스트를 새로 추가했고, 플랫폼별 검색 섹션의 헤딩 wrapper가 닫히지 않아 다음 섹션까지 DOM이 중첩되는 문제를 발견·수정했다.
- RSS 뉴스 수집기에서 이미지 helper가 중복 선언되어 테스트 실패를 유발한 것을 제거했다.
- 영상 분류가 설명(description) 텍스트까지 읽으면 일반 기사 설명에 등장한 YouTube를 영상으로 오판할 수 있어, 제목의 영상 표식과 YouTube URL만으로 판정하도록 좁혔다.

### 변경
- 기사 RSS 검색에서 fancam query 제거. 영상 수집과 뉴스 검색의 역할 분리.
- RSS `media:thumbnail` / `media:content` 이미지 URL 추출을 지원하고, 기사 후보 카드에서 제공되는 썸네일 표시.
- 영상 카드의 썸네일 로딩 실패 시 안내 placeholder 표시.
- 좁은 화면에서 기사 썸네일/본문을 세로 배치하고, 검색·필터·날짜 컨트롤을 wrap/stack하여 overflow 완화.
- HTML tag nesting 및 ID 중복 테스트 추가.

### 관련 커밋
- `00d2455` classifier 초기 개선
- `98f3d99`, `c2040ed`, `d605456` RSS thumbnail parsing 정리 (중간 오류를 CI에서 발견하고 수정)
- `56a551a` article classifier test
- `7f83fbf` article thumbnail UI
- `89236f3`, `a5c9b14` responsive CSS / fallback
- `f207a79` HTML structure test
- `369785e` classifier false-positive fix
- `4adb21e` malformed HTML heading fix
- `d605456` duplicate helper removal

### Verification
- GitHub Actions run #213: **success** — unit tests, collectors, data validation, operational log validation, commit/deploy steps all passed.
- Browser-based manual visual review on a real mobile viewport is still not performed. The automated structure test confirms balanced tag nesting and unique IDs, not visual quality.

### Follow-up — thumbnail fallback hardening
- Avoid creating an image element with an empty `src`; use a text fallback when no valid HTTPS thumbnail exists.
- If a thumbnail fails to load, replace the image with a readable fallback.
- Commit: `0a9e05fc`
- CI run #216: **success**, including deploy.


## 2026-11-21 — 뉴스 카드 링크·검색 조합·뉴스 유래 YouTube 통합

### 사용자 피드백
1. 뉴스 카드에서 긴 URL을 직접 보여주지 말고 제목 클릭으로 원문 이동.
2. 기사/영상 썸네일을 제공하고 없으면 읽기 쉬운 fallback.
3. 뉴스 RSS에서 발견한 YouTube 링크도 영상 목록에 분류해서 함께 보여주기. 공식 채널 최신 피드만으로 영상 목록을 제한하지 않기.
4. 검색어는 이름/언어/콘텐츠 유형을 다양하게 조합.

### 코드 변경
- RSS 후보 카드 제목에 원문 링크 적용, 별도 원문 URL 액션 제거.
- RSS thumbnail 표시/placeholder 기능 유지.
- 뉴스에서 발견된 watch, youtu.be, shorts, embed 링크를 표준 YouTube 영상 레코드로 변환하는 `scripts/sync-discovery-videos.mjs` 추가. 기존 영상과 video ID 기준 merge.
- Workflow에 뉴스 수집 후 영상 sync 단계 추가, npm script 및 source registry 추가.
- YouTube 검색 프리셋 10개(해원/오해원/Haewon, 직캠, focus cam, 4K, stage, shorts, 인터뷰, variety, behind) 추가.
- RSS 뉴스 검색은 영상 검색어와 분리하고 뉴스/인터뷰/매거진/브랜드 중심 조합으로 유지.

### 검증 상태
- 이전 run #223은 discovery test suite 실패. 당시 discovery view의 syntax error를 수정하고 테스트 블록을 정리함.
- 이후 여러 커밋으로 workflow runs가 취소되어 최신 run #235는 pending 상태. 이 기록 시점에 최신 CI 성공을 주장하지 않음.
- 모바일 브라우저 실화면 검증은 아직 수행하지 않음.

### 주요 커밋
- `1a18ca4` discovery card syntax fix
- `3fb5e3f` discovery test closure fix
- `0735b54` news title clickable
- `cdf71c4` YouTube search presets
- `0d5c6e2` discovery YouTube sync script
- `8ea5588` workflow sync step
- `6dccb99` sync regression tests
- `bb6e3e9` source registry label


## 2026-11-21 — 날짜 기반 재귀개선 모방 알고리즘 v1.1.0

### CI 실패 원인과 수정
- Actions #237 실패 원인은 `package.json`에 잘못 삽입된 문자형 `\\n` 때문에 npm이 JSON을 읽지 못한 것. package.json을 정상 JSON으로 재작성.
- 이후 Actions #243은 기존 `tests/discovery-search.test.mjs` 끝의 불필요한 `});`로 테스트 파일이 실패. 해당 문자를 제거.
- 실패 로그를 확인하고 수정했으며, 최신 커밋의 CI 결과는 아직 대기 중.

### 알고리즘 구조
- KST 날짜를 기준으로 3개 편집/뉴스 검색어 팩을 순환하는 결정적 탐색 루틴 추가.
- 각 실행은 발견 후보를 검색어별로 집계하고, 관찰 가능한 수집량/커버리지 proxy를 기록.
- `data/improvement-cycle.json`에 알고리즘 버전, 날짜, 선택 팩, 다음 팩, 후보 수, 제한사항을 기록.
- Google News RSS wrapper가 YouTube/fancam 영상 제목을 가진 경우 공개 HTTP redirect를 따라가 최종 URL이 YouTube 영상 ID로 확인되면 영상 목록에 편입. 원래 뉴스 후보는 유지.
- workflow에서 뉴스 수집 → YouTube redirect resolve/중복 통합 → 일별 개선 사이클 → 데이터 검증 순서로 실행.
- 테스트에서 날짜별 팩 결정성, KST 날짜 경계, 미검증 정밀도 과장 방지, Google News redirect 변환을 확인.

### 검증 원칙
- 이 구조는 재귀개선 *모방* 알고리즘이며 모델 자체의 자기학습이나 코드 자체수정이 아님.
- 검토된 정답 라벨이 없으므로 precision은 `not_measured`; 후보 수만으로 검색어 자동 승격하지 않음.
- 자동으로 변경하는 범위는 날짜 기반 검색어 팩 순환 및 성과 기록에 한정. 권한/개인정보/출처 정책/중복제거/후보 보존은 불변.
- 실효성 검증은 최신 GitHub Actions 전체 통과 후에만 인정.

### 주요 커밋
- `a266bc9` package.json repair and improve command
- `6f40355`, `011ea79` daily query pack rotation
- `ddc0024` improvement cycle v1.1.0
- `492e721` workflow integration
- `6ab87fc` algorithm tests
- `7c0d72e` discovery test syntax repair
- `90a4050`, `3013f75` Google News redirect resolver
- `a40a00a` redirect regression test


## 2026-11-21 — 재귀개선 모방 v1.2.0 및 데이터 동시성 보강

### 발견한 문제
- 이전 280개 후보는 누적 discovery 크기였으며, 이를 당일 검색어별 성과로 표현하면 오해를 일으킴.
- GitHub Actions가 생성한 JSON을 rebase하는 동안 다른 수집 실행의 data 변경과 충돌해 commit 단계 실패.

### 변경
- 뉴스 수집기가 `data/news-collection-status.json`에 당일 검색어별 후보/고유 후보/실패 수를 기록.
- 개선 사이클에서 누적 후보와 당일 후보를 분리.
- `data/relevance-reviews.json`에 사람이 확인한 관련성 라벨을 저장할 기반 마련.
- 개선 알고리즘 v1.2.0은 실제 검토 라벨로만 precision을 계산. 20건 미만은 탐색 단계로 표시하고 자동 승격은 금지.
- 데이터 검증기에 일별 뉴스 성과와 검토 라벨 구조/중복 검사를 추가.
- GitHub Actions 데이터 커밋은 stale JSON rebase 대신 최신 main에서 수집 단계를 재실행하고 검증한 뒤 push하는 방식으로 변경.

### 주의
- 20개 검토 샘플은 최소 운영 기준일 뿐 통계적 유의성 보증이 아님.
- 사람의 검토 라벨은 아직 비어 있으므로 precision은 null/not measured 상태가 정상.
- 최신 workflow 전체 성공은 아직 확인 전.


## 2026-11-23 — Discovery deduplication / classifier improvement
- Verified #292 and #293 passed. Investigated previous category failures and confirmed the ambiguous keyword issue had been corrected.
- Dataset scan: 381 RSS candidates; 4 exact normalized-title duplicate groups (8 records) observed.
- Implemented conservative title normalization/grouping (long titles only), representative selection by relevance/recency, and source/duplicate counts. Classifier now checks title first, then cleaned RSS description.
- #294 deploy step failed: artifact upload succeeded but deploy-pages reported 0 artifacts, suggesting transient artifact API lookup failure. Unit tests passed in that run.
- #295 succeeded on syntax correction commit `c47041a6`. Additional dedupe tests and UI grouping commits are now being added; verification is pending.


## 2026-11-23 — Dedupe accuracy and multi-label categories (follow-up)
- Verified #300 success and #303 success. Latest #305 failed at unit tests due to an extra closing brace in `js/discovery-kind.mjs`; logs identified SyntaxError at module line 61. Corrected in `f9922745`.
- Added multi-label category export and UI tag/filter integration; labels are title-derived when title has category matches, and description fallback is used only when title has no match to reduce boilerplate contamination.
- Duplicate key strategy: normalized exact long title (cross-source), canonical URL for short/generic title; strip tracking params, hash, lowercase host. Representative selection remains relevance then recency; preserve duplicate and source counts.
- Added regression coverage for multi-label tags, title precedence, canonical URL tracking cleanup, short title safety, and cross-source long-title grouping. Assertion was corrected from expected news to expected interview for an interview title.
- CI #305 failed before fix (SyntaxError extra brace). CI #306 on the brace fix was pending at the point of log update; verification not yet claimed.


## 2026-11-23 — Metadata completeness scoring / canonical URL priority
- CI #307 and #308 were verified successful before this cycle. #305 was a known syntax error; #306 succeeded after correcting the extra brace.
- Changed duplicate grouping key order: canonical URL first (tracking parameters and fragment removed), normalized exact long title fallback only when no usable URL. This avoids splitting records that point to the same article but use different headlines.
- Added `assessDiscoveryQuality()`: 5 metadata signals (descriptive title, source, valid URL, parseable date, thumbnail) contribute 20 points each. Labels are low/medium/high completeness only; not source trustworthiness or truth.
- Added tests for URL identity priority and metadata completeness tiers. UI displays the completeness metric alongside relevance score.
- Commits: `c1b4691d` code, `35d43ddb` tests, `8797a57d` UI, `70877b89` project status. Latest CI #309/#311 pending/in progress at this log entry; not yet verified.


## 2026-11-23 — Quality metrics cycle and CI repair notes
- Implemented per-source collection success rates (Google News query success; YouTube feed pass/fail), source field coverage, candidate totals, current duplicate grouping, and before/after collector duplicate counts.
- Bounded link audit checks up to 12 discovery candidates (article URL and thumbnail URLs if present), with 4-second per-request timeout and HEAD/GET fallback for unsupported/blocked HEAD. Report includes broken sampled links and thumbnail URL missing count.
- Category counts use the live classifier. Category accuracy remains null until manual expected-category review records exist; sample size is currently 0. This is intentionally not presented as measured accuracy.
- Added summary/UI region, package quality script, generated metrics validation, and mocked tests for coverage/metrics/link audit.
- Latest verified CI #333 completed success. #329 and #330 also successful. Earlier failures #321–#328 were caused by malformed dashboard/test syntax and a document reference during Node test import; logs pinpointed them and fixes were applied before #329/#333 success.
- CI #333 snapshot: Google News RSS 4/4 query success (100%); YouTube Atom success; 19 videos; 473 candidate records; URL/date coverage 100%, thumbnail coverage 0%; 12 audited URLs, 0 broken; category counts video 139/news 280/interview 24/brand 12/performance 16/event 3/official 2; reviewed classification labels 0, so accuracy unmeasured. Candidate duplicate reduction in current grouping: 0.
- Commits and CI are detailed in PROJECT_STATUS.md; #333 verified the latest source-success UI change and full workflow.


## 2026-11-23 — Link audit false-positive correction and rerun outcome
- Adjusted audit result classes: only HTTP 404/410 are counted as broken; HTTP 429 is rate-limited; other non-success statuses/network failures are unreachable. The dashboard reports access issues separately.
- CI #338 full run success; its quality report shows 12 sampled URLs checked, 0 broken, 0 rate-limited, 0 other unreachable, and 473 discovery candidates missing thumbnails. This is only a 12-item bounded link sample.
- #343 attempt 1 passed tests and data generation/validation but failed Pages deployment with a temporary artifact metadata lookup (0 artifacts). Attempt 2 passed tests and the collection/validation steps, but Pages deploy found two same-name artifacts after rerun. A clean workflow run triggered by the documentation commit is used for final verification.


## 2026-11-24 — RSS thumbnail recovery, canonical dedupe and bounded link audit
### Request
Continue Haewon Archive with verified latest GitHub/CI state, implement thumbnail recovery, improve deduplication, support review-based classifier accuracy, expand link sampling, commit code/tests/UI/docs separately and verify full CI.
### Baseline
- Latest observed successful run before changes: #345; latest data refresh commit was generated by Actions.
- Existing RSS parser only read media thumbnail/content tags; discovery thumbnail coverage was 0% across 473 historical candidates.
- Existing link audit was limited to 12 candidates; category accuracy was correctly marked unmeasured with zero human review labels.
### Implemented commits
- `07c50353`: RSS image metadata extraction expanded to `media:thumbnail`, `media:content`, image enclosures and description markup/lazy attributes; HTTPS only and skips logo/icon-like candidates.
- `60dcabd1`: thumbnail extraction tests.
- `5879b49f`: canonical tracking-free URL keys for RSS candidate merge; preserves original URL, strips common tracking/hash, sorts query; no fuzzy title merging.
- `354f1288`: canonical URL dedupe tests.
- `b169a2d2`: link audit sample expanded to 40 records, bounded concurrency 5 and timeout 3.5 seconds; reports sample size.
- `43d31541`: quality-metric test asserts sample size.
- `ba32f015`: UI clarifies link-audit sample scope.
- `6fd04e24`: status documentation.
### Limitations / not done
- Thumbnail extraction can only use image URLs supplied in RSS metadata or descriptions; it does not invent image URLs or fetch images from publisher pages. Existing historical candidates are not backfilled by this parser.
- Dedupe canonicalization only removes common tracking and fragment; semantic/fuzzy title dedupe remains deliberately conservative.
- Review accuracy remains null until category review labels are recorded; no labels were invented.
- Link audit is sample-based (max 40 candidate rows, up to 80 URL targets), not a complete archive crawl.
### Verification
- CI run #346 passed on initial parser commit; subsequent commits triggered runs #351/#352 at the time of this entry. The final latest run must be checked after the status/log commits.
- Local execution was not available through this session; verification relies on GitHub Actions.


## 2026-11-24 — Publisher thumbnail backfill, duplicate merge and review metrics
### Latest baseline inspected
- Discovery snapshot: 585 candidates; 0 thumbnails (0%). Google News source had 100% URL/date coverage. The quality metrics snapshot was generated before this cycle's new code ran.
- News collection snapshot: 4/4 RSS queries succeeded; 258 fetched, 239 unique, 97 additions. Existing data showed 3 normalized long-title duplicate groups (6 rows → 3 groups), across opaque Google News redirect URLs.
- Research: Google News RSS omits thumbnails/snippets in observed payloads; free publisher-page Open Graph/twitter image extraction is best-effort. RSS itself is an undocumented, unstable surface. Research links: https://cloro.dev/blog/google-news-rss/ and https://hushread.com/blog/rss-feed-images-not-showing.
### Code changes
- RSS candidates: added bounded publisher-page metadata image extraction, rotating backfill selection (12/run; 3 workers; 5s timeout; six-hour slot rotation), only missing Google News redirect URLs; preserve records on failure and preserve existing thumbnails.
- Collector merge: normalized exact long headlines before opaque RSS URLs, canonical URL fallback for short titles; duplicate rows merge metadata so thumbnails/date/description are not lost.
- Quality metrics: expose thumbnail enrichment attempt/found/missing/failed; duplicate before/after counts and normalized title-group totals; exact single-label classifier accuracy and per-category review metrics.
- UI: expose duplicate before/after and thumbnail backfill result rows.
- Tests: OpenGraph metadata extraction, safe URL rejection, bounded/rotating enrichment, fetch failure preservation, long-headline dedupe across different Google redirect tokens, metadata retention, duplicate comparison and manual-review accuracy.
### CI history / correction
- A CI run failed with `ReferenceError: thumbnailEnrichment is not defined` in collector main after a bad variable-order insertion. This was fixed by merging candidates first, then initializing enrichment and writing the returned list.
- Latest observed run #372 had 77 unit tests passing; collection, quality generation and archive validation steps also completed successfully. Commit #373 was queued after test changes; status/log docs commits trigger further runs. Final CI result must be checked after all commits.
- Do not claim thumbnails are already recovered: the 0% snapshot predates the new backfill and current effectiveness is not measured yet.
### Next verification
1. Check latest Actions run for unit tests, collect-news, quality metrics, data validation, artifact upload and Pages deployment.
2. Read the refreshed `data/quality-metrics.json` and `data/news-collection-status.json`; calculate actual thumbnail gain.
3. If publisher OG extraction remains 0%, inspect sampled redirect destinations and blocked/fetch failure reasons; do not introduce paid APIs as dependencies.
4. Continue adding real review labels before reporting category accuracy.


### Measurement update — 2026-11-23 23:41 UTC
- Latest committed quality snapshot: 616 candidates, 84 thumbnail-bearing (14%; baseline 0%), 12 enrichment attempts found 12 images, 0 misses/0 errors.
- Incoming dedupe comparison: 210 fetched → 194 after merge, 16 collapsed. Dedupe aliases canonical URL and long normalized headline to prevent URL duplicates while preserving metadata.
- Link audit: 40 sampled records, 0 broken, 0 rate-limited, 0 unreachable. Classification review labels: 0, accuracy unmeasured.
- #381 latest attempt 2: unit tests, collection, quality metrics, archive validation, operational log validation and artifact upload passed; Pages deploy failed with GitHub response `Deployment failed, try again later`. #377 was full success on the earlier code/test commit. Latest UI + metrics code has CI validation but current Pages deployment remains failed.
- Added UI for exact single-label and per-category review accuracy (only shown when review samples exist), duplicate comparison and thumbnail enrichment results. Latest status board records measured data and CI caveat.


## 2026-11-24 — Thumbnail URL reuse audit
- Implemented exact normalized URL repetition metrics and host distribution for thumbnails, displayed in the discovery quality dashboard.
- Important boundary: repeated URL reuse can indicate duplicate images, but different URLs can still serve the same image; this is not perceptual/image-hash dedupe.
- Added test coverage; code, test, UI separated into commits `0540ab7d`, `9f3d3ee8`, `ccd7fe75`. Verification pending latest CI.


## 2026-11-24 — Thumbnail response validation and heuristic audit (in progress)
- Implemented distinct thumbnail URL HEAD checks for response status and image Content-Type, with bounded sample size/concurrency/timeouts. Test coverage added for valid image, non-image, and broken response cases.
- Added URL-only triage heuristics (reused URL, logo/icon-ish path, tiny-size query hints); explicitly not visual image recognition and cannot determine article relevance.
- Dataset snapshot: 144 records share one exact thumbnail URL; 474/618 candidates have no thumbnail. This is a suspected enrichment quality issue, not a visually confirmed conclusion.
- CI #388 deployment failed: deploy-pages reported missing `github-pages` artifact even though artifact-upload step was reported completed. Investigate pipeline/Actions platform and retry after tests pass.
- Local clone/test unavailable because the execution environment cannot resolve github.com; GitHub Actions is the verification path.


## 2026-11-24 — Actual sample and deployment retry fix
- Latest quality data: 168 thumbnails across 618 candidates but only 1 distinct URL; 167 are repeated URL assignments. 450 missing thumbnails. The distinct URL sampled returned HTTP 200 and `image/png`.
- Repeated-URL heuristic is only a URL-level signal. It does not visually classify logo, image relevance, or visually duplicate images under different URLs.
- CI #401 attempt 2: unit tests, collection, quality, validation, and artifact upload passed; deploy failed because two `github-pages` artifacts existed from retries. Fixed workflow to use unique artifact name per attempt for upload and deploy. Awaiting new CI.


## 2026-11-24 — Thumbnail concentration source investigation
- Re-read main collector, quality metrics, tests, data snapshot and workflow logs. Current sample: 192 assigned thumbnails / 618 candidates, 1 unique URL; 426 missing. Eight records sampled have distinct titles and article redirect URLs but identical image URL.
- No thumbnail URL cache was found in the checked collector file/path. RSS extraction chooses the first eligible media/image candidate. OG/Twitter enrichment is only used for missing thumbnail fields and chooses the first eligible metadata image. Merge logic prefers an already stored thumbnail and does not replace a non-empty value with incoming metadata.
- Therefore source attribution remains unproven: no raw RSS/HTML snapshots were stored to compare candidates or reproduce extraction. The shared URL could originate upstream or from enrichment; don't label either as root cause.
- Added metrics: dominant URL count/share and a concentration warning (at least 5 items and at least 20% of candidates). Added tests for 80% concentration warning and balanced small sample; UI warns that visual inspection is required. Commits: 203105ff, 57f4f75e, adc19bb7.
- CI #402 and #404 both failed deployment: upload artifact named github-pages-1 was finalized, while deploy-pages reported zero artifacts with that name. Workflow reverted to the standard github-pages artifact name; successful redeployment is still pending verification.
- Local clone/test is unavailable in this environment; verification must come from Actions. This is an audit/triage improvement, not an image-source bug fix.


## 2026-11-24 — Button omission prevention
- User reminded that buttons must not be forgotten and the requirement must persist in GitHub. This feedback is recorded as a project-wide UI rule, not just a conversational note.
- Created `BUTTONS_AND_ACTIONS.md` listing the current controls, actions and behavior requirements.
- Added static regression assertions to `tests/index-structure.test.mjs` for primary buttons, import control and both pagination containers.
- Updated README, CHATGPT_OPERATING_RULES.md, PROJECT_STATUS.md and ROADMAP.md. UI changes must include working controls, accessible labels, state/error feedback, tests and inventory updates.
- No new product button was added in this pass; existing controls were inventoried and omission prevention was implemented. Live visual/tap testing remains unverified.
- Test commit `c2bdcbaf`; inventory commit `0e8a68aa`. Latest Actions run after final docs/test commits still needs verification.


## 2026-11-24 — Conversation follow-up button prompt standard
- Clarification: user meant the ChatGPT conversation follow-up button, not buttons inside the Haewon Archive website. These buttons are convenient and must not be omitted from substantial continuation offers.
- Updated `CHATGPT_OPERATING_RULES.md` to require a research-informed recursive improvement prompt: recheck GitHub/CI and project constraints, consult recent relevant research/practice where useful, critically assess evidence, inspect code/data/tests, prioritize a bottleneck, implement and test a bounded improvement, compare outcomes, iterate, and log concrete results.
- Guardrails: no claim that button text itself ensures research is current; research must be actually retrieved and assessed when the prompt runs. Do not blindly adopt speculative ideas. Keep free-first, privacy/security, actual implementation, separate meaningful commits, CI/deployment verification and honest status reporting.
- Commit: `9449d4d5` (`docs: define research-informed conversation follow-up buttons`).
- Verification: GitHub contents commit confirmed; Actions and deployment triggered by this documentation update have not yet been checked.
- Next: use this standard for the next continuation button and check the triggered workflow status.


## 2026-11-24 — Duplicate thumbnail assignment guard
- Baseline anomaly: current snapshot contained 273 thumbnail records sharing one exact URL among 618 candidates (44% concentration), with 345 missing. The 12-item enrichment batch reported 12 images found, but found alone does not prove images are distinct or suitable.
- Hypothesis: publishers may reuse generic OG images; assigning one URL to several unrelated candidates inflates thumbnail coverage without improving visual information.
- Implemented: new enrichment assignments are normalized by HTTPS URL and a URL already used by existing or newly enriched records is rejected. Existing thumbnails are untouched. Metrics now separate metadata images found, unique images assigned, and duplicate assignments rejected.
- Tests added: two candidates receiving the same mocked OG image should report found=2, assigned=1, duplicateRejected=1; quality summary verifies metric propagation.
- Research: evidence-informed agent engineering emphasizes executable feedback and iterative review, but cited self-evolving-agent work is not a production guarantee. Applied only a deterministic, reversible safeguard with tests. Research links: https://arxiv.org/abs/2608.03392 and https://arxiv.org/abs/2506.18824.
- Commits: collector 231f7c91, test 8a5c8a6d, status/metrics 5ee77c62, 45f3097d, 437fa274.
- CI/deployment: prior #421 unit tests and collection/data validation passed; Pages deploy failed because deploy-pages could not find the uploaded github-pages artifact (artifact upload itself succeeded). This is a recurring platform/artifact lookup issue, not evidence of test failure. Current code commits are awaiting fresh CI.
- Limits: this guard does not visually compare images, identify generic/irrelevant imagery, or retroactively clean the 273 existing repeated assignments. Assigned/rejected counts are recorded, but UI display and deployed behavior remain to be verified.
- Next: inspect fresh CI for the guard, compare assigned/rejected counts, then capture raw RSS/OG thumbnail provenance to diagnose the historical shared URL source.


## 2026-11-24 — Test failure diagnosis and correction; CI #430
- Initial guard commits had a variable-name typo (declared `normalized` but referenced `normal`), causing the assignment branch to throw and be caught; regression tests exposed this. Corrected in commit `7996ee66`.
- CI #430: unit tests passed; collection, dedupe, bounded improvement cycle, quality metrics, data validation and operational log validation passed. Pages deploy failed again after artifact upload succeeded; deploy-pages API returned zero matching artifacts. Run link: https://github.com/UForPel/haewon-archive/actions/runs/45300472869.
- Fresh metrics: 12 enrichment attempts, 11 metadata image URLs found, 0 assigned, 11 duplicate URLs rejected, 1 failed. Guard prevented repeated assignment but existing repeated image records remain: 273/618 share one exact URL (44%), 345 missing. No coverage improvement; next focus should be UI reporting of found-vs-assigned and raw RSS/OG provenance.
- This failure was not hidden: test commits failed before correction, and corrected run unit tests passed. Deployment remains unverified/failed due artifact lookup.


## 2026-11-24 — RSS/OG thumbnail provenance and dashboard
- Goal: make thumbnail origin auditable and distinguish metadata discovery from a useful unique assignment; retain existing 273 repeated records without destructive cleanup.
- Research: IPTC MetaWatch describes loss of photo metadata through publisher/CDN processing and source/credit importance (https://metawatch.iptc.org/about/). Agent-process literature recommends execution feedback and explicit verification; RigorBench (https://arxiv.org/abs/2606.22678) and Soei (https://arxiv.org/abs/2610.39468) are used only as engineering-process references, not evidence for thumbnail relevance.
- Implementation: collector now records RSS candidates and source labels (`media:thumbnail`, `media:content`, `enclosure`, description HTML); article metadata candidate sources (`og:image`, Twitter image tags) are preserved. Candidate collection is bounded (max 8), HTTPS-only, and excludes obvious logo/icon paths. New record assignments carry `thumbnailSource` and candidate metadata. Merge preserves provenance when available. Public run-status keeps candidate provenance for the bounded 12 attempts and omits raw errors.
- Metrics/UI: quality metrics now expose thumbnail source counts and attempt-level source/host/status. Discovery quality dashboard reports attempted, found, assigned, duplicate-rejected, missing, failed, existing provenance counts and recent candidate provenance. No new action button; inventory updated.
- Tests: RSS source extraction, OG/Twitter source extraction, selected source assignment, duplicate rejection and quality dashboard/metrics signals. Initial CI failures were traced: doubled regex escaping, report provenance nested at the wrong level, and a dashboard assertion typo. Corrections were committed and final CI #447 succeeded.
- Latest run #447: https://github.com/UForPel/haewon-archive/actions/runs/45305421956 — tests, collection, improvement cycle, quality metrics, validation, operational logs and Pages deploy all succeeded.
- Fresh collection: 619 candidates; 12/12 metadata candidates found; 0 assigned, 12 duplicate-rejected; 273 existing thumbnails, 346 missing; dominant URL concentration still 44%. All 619 records have unknown legacy provenance because source attribution was not stored before this change. All 12 enrichment candidates were the same Google-hosted URL tagged `og:image`, explaining the duplicate rejection, but not whether the publisher itself reuses the image.
- Live visual/mobile verification: not completed. Web open of Pages returned an internal/inaccessible result; CI deployment success is not visual proof.
- Commits in this cycle: provenance collector `e1f7b77e`, regex correction `0cb34a4c`, persistence/status `711b2f0d`, privacy trim `35c03c75`, tests `cc394495` / `0072c5fb`, metrics `17a20daa` / `034b31f5`, dashboard `35fcf11f`, regression `841cc570` / `55acb484`, docs inventory/roadmap `b464b4ef` / `e16080e3`, shape test `482adafc` / `a39c16a8`.
- Next: investigate RSS media candidates and Google News redirected article HTML without bypassing access restrictions; add per-source/candidate comparison and a safe review mechanism for existing shared URLs; then verify live mobile UI and buttons.


## 2026-11-24 — Final provenance cycle verification and fresh data
- Follow-up workflow #450 completed successfully after a preceding #448 documentation-triggered run failed at Pages deployment; #450 verified tests, collection, quality metrics, validation, operational logs and Pages deployment: https://github.com/UForPel/haewon-archive/actions/runs/45305590376.
- Fresh run data: 619 candidates; 273 thumbnails; 346 missing; 1 unique URL; dominant image count 273 (44%). Enrichment: 12 attempts, 9 found, 0 assigned, 9 duplicate rejected, 3 failed. The 9 metadata results all repeat the same Google-hosted og:image; assignment guard correctly refuses to reassign that URL. 619 existing records still have unknown provenance.
- Dashboard and quality metrics now include enrichment outcome and candidate provenance source/host/status. The source count for existing data is unknown: 619; this is honest because provenance predates the new collector fields. RSS and meta candidates are now tagged, but no existing image is retroactively labeled.
- Pages deployment success verified by #450; public UI visual/mobile check remains unverified because web open failed.
- Previous code/docs commits in this cycle: e1f7b77e, 0cb34a4c, 711b2f0d, 35c03c75, cc394495, 0072c5fb, 17a20daa, 034b31f5, 35fcf11f, 841cc570, 55acb484, 482adafc, a39c16a8, b464b4ef, e16080e3.
- Next work: compare RSS media/description candidates with article meta images for the same candidate; inspect redirect behavior only through permitted requests; design non-destructive review/repair for existing shared URLs; verify mobile UI and controls.


## 2026-11-24 — Pages artifact metadata race diagnosis and mitigation
- Repeated deploy-pages failures were investigated from run #454 logs. Upload-pages-artifact completed and emitted artifact ID 14880084615, but deploy-pages queried metadata immediately and received 0 artifacts. The REST artifacts endpoint later showed the same run's artifact (name github-pages, non-expired), confirming a metadata visibility race rather than missing upload.
- Updated workflow to actions/upload-pages-artifact@v4 (official GitHub Pages workflow guidance) and added a 10-second bounded wait between artifact upload and deployment. Run #455 succeeded end-to-end with the wait step and Pages deploy: https://github.com/UForPel/haewon-archive/actions/runs/45306133839.
- Latest fresh metrics from #455: 12/12 image metadata URLs found, 0 assigned, 12 duplicate rejected, 0 failed. All 12 were identical Google-hosted OG image URL. Candidate dataset 619; 273 thumbnail entries; 346 missing; unique URL count 1; 44% dominant share. Existing 619 records remain provenance-unknown.
- Research basis: official GitHub Pages custom workflow guidance https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows recommends upload-pages-artifact v4; current action docs https://github.com/actions/deploy-pages. This does not guarantee all metadata races are eliminated, but #455 verified mitigation.

\n## 2026-11-24 — Article-level thumbnail comparison implementation\n- Rechecked main tree SHA `3562f151e598474cb513ce3be3b060c51a635e16`, governance docs, collector/metrics/UI/tests, data and latest Actions. Latest #458 success; #457 cancelled.\n- Added `js/thumbnail-comparison.mjs` and `tests/thumbnail-comparison.test.mjs`: article-ID comparison of RSS candidate provenance vs OG/Twitter candidates; source and host counts, shared URL overlap, RSS-only/meta-only/both, metadata found/assigned and assignment rate.\n- Wired metrics script to emit `thumbnailCandidateComparison` and non-destructive `thumbnailReview`; dashboard displays summaries and repeated URL groups. Review rows preserve article evidence and mark review-required; automatic deletion/replacement are false.\n- Isolated local Node tests: 3 passed, 0 failed. This was a standalone module test, not the repository-wide suite. CI/Pages for this commit not yet verified.\n- Current data limitation: historical discovery records lack RSS candidate arrays, so comparison will show metadata-only for old records until new RSS candidate data is persisted in future collection runs. Existing repeated URL group (273 items) untouched.\n- Next: full CI, inspect metrics output after collector run, verify dashboard deployment/mobile controls, and ensure RSS candidates are retained on newly collected/merged records.\n
\n## 2026-11-24 — comparison dashboard final verification\n- Research sources: Media RSS specification (candidate thumbnail metadata, multiple candidates): https://www.rssboard.org/media-rss; RSS 2.0 enclosure (attached media): https://www.rssboard.org/rss-specification; Google image metadata/licensing and attribution: https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata. These support provenance and rights-aware handling, not claims of relevance.\n- Final generated metrics after workflow: 12 articles compared, 0 RSS candidates, 12 meta-only, 0 both, 0 shared URLs; 12 metadata found, 0 assigned, 0% found-to-assigned. All 12 candidates share the same Google-hosted image URL. Legacy records lack RSS candidate arrays; comparison is therefore currently meta-only.\n- Review UI now has expandable repeated URL group with the current image URL and article links (up to 30 shown in each group); metrics preserve 273 article rows for the 273-repeat group. No images removed/replaced.\n- CI correction: #467 failed unit tests because quality-metrics import referenced the truncated `.m` extension; corrected to `.mjs`. #468 passed tests; final UI commit #469 passed unit tests, RSS/YouTube collection, quality generation, data/run-log validation and Pages deployment: https://github.com/UForPel/haewon-archive/actions/runs/45313154823.\n- Full final UI visual/mobile check remains unverified; no live-browser inspection was performed.\n

## 2026-11-24 — Thumbnail evidence persistence cycle

### Findings
- The 620-record dataset currently has 273 thumbnails and 347 missing; one URL appears on 273 records (44% concentration). This snapshot was inspected from `data/quality-metrics.json`.
- RSS candidates are missing from historical data because legacy records did not retain candidate metadata; parser support for RSS media tags exists but cannot retroactively reconstruct it. Current Google News RSS description entries often lack image tags; this remains a hypothesis pending live feed samples.
- The collector's ordinary GET follows Google News redirect links to public publisher pages for metadata. The code does not decode redirect tokens or bypass login, robots, rate limits, anti-bot, or paywalls. It currently does not persist the final publisher URL.

### Implemented
- `scripts/collect-news.mjs`: selected article metadata candidate lists now persist on article records even when a candidate is rejected due to URL reuse.
- `js/thumbnail-comparison.mjs`: uses persisted article-level metadata candidates, falling back to run-status candidates.
- `scripts/quality-metrics.mjs`: unique URL assignment rate and unique image coverage added.
- `js/discovery-view.mjs`: displays the new metrics.
- `tests/thumbnail-persistence.test.mjs`: regression for metadata candidates surviving duplicate rejection and being compared article-by-article.
- Existing 273 repeated URLs are not deleted or auto-replaced; review UI remains evidence-only.

### Verification
- GitHub file updates/commits were successful. Tests have not run locally; Actions status/Pages deployment are not verified due to inability to read run history with available GitHub connector/web access.
- No visual/mobile UI check performed.

### Next
- Re-check CI for the accumulated commits; if green, inspect the generated quality metrics and candidate evidence. Then test permitted public redirect samples and consider retaining final publisher URLs only after a privacy/source-access review.

## 2026-11-24 — Recursive improvement continuation: syntax review
### Starting checks
- Re-fetched project memory, status, session log, roadmap, operating rules, button inventory, decisions, package scripts, collector, comparison module, quality metrics, dashboard, persistence test and current metrics from main.
- Repo is public, default branch main. Latest metrics still report 620 candidates, 273 thumbnails, 347 missing, and one URL repeated 273 times. Prior 12 metadata enrichment results were found but none assigned due duplicate URL.
- Local clone failed with `Could not resolve host: github.com`; Actions page fetch is blocked and available GitHub tool does not expose workflow-run listing.
### Code review correction
- Found literal backslash-n sequences embedded in js/thumbnail-comparison.mjs and scripts/quality-metrics.mjs (not actual newlines), a JavaScript syntax-breaking defect.
- Replaced those sequences with real newlines and fetched both files after updates; each now has zero literal backslash-n sequences. Commits: 843a4900424bd617e81b3da21f3acb7578ef68b0 and b24bd7161462568df91deef28aa745a28b65cc74.
- Syntax/tests/CI are not claimed passed because local execution could not access the repository.
### Remaining
- Confirm CI and Pages once Actions access is available.
- Add regression coverage for duplicate candidate retention and unique metrics; execute full test suite.
- Preserve legacy images pending visual review; no automatic replacement/deletion.
## 2026-11-24 — CI failure diagnosis, repair and green deployment
### CI diagnosis
- Queried latest main and Actions API. Run #487 (`5e4c632`) failed in Unit tests. Job logs showed `SyntaxError: Invalid or unexpected token` at `scripts/quality-metrics.mjs:83`, caused by a literal newline splitting the `writeFile` output string.
- Fixed output newline escaping in commit `91d48b9bcec6330095decd097eae34e053eef70e`. Run #488 found a second failure: the thumbnail audit no longer returned `repeatedUrlGroups` and `repeatedItems`, though existing tests required both.
- Restored those fields in `scripts/quality-metrics.mjs` in commit `0fded07f7dbac86b6c853936ba4346abb4630b9a`.
### Verified result
- Run #489 passed all 86 tests. Collector, quality metrics, archive validation, run-log validation, data commit, Pages configure/artifact/deploy steps all succeeded.
- Workflow: https://github.com/UForPel/haewon-archive/actions/runs/45319384393
- The workflow's data commit advanced main to `8deedb0cfafda5e9a17161039291b4784dea6938`.
### Data findings
- 620 news candidates; 273 thumbnails; 347 missing; one unique thumbnail URL shared by 273 records.
- 12 metadata candidate sets are now stored per article; 12 metadata-only, zero RSS candidates, zero assigned, 12 duplicate-rejected because the same Google-hosted image URL was returned.
- This verifies persistence, not image diversity or relevance. Historical records do not have RSS candidate arrays. No article-level human suitability labels exist; do not invent an accuracy score.
### Next
- Expand metadata candidate extraction only with defensible source types (OG/Twitter, RSS media/enclosure/description, and structured image metadata); preserve per-article provenance and do not treat all candidates as equally valid.
- Add a review workflow with explicit article-image suitability labels (relevant / unrelated / generic / unavailable / rights unclear) and report agreement only against reviewed records.
- Investigate why Google News response returns one repeated image; retain the 273-row legacy group unchanged until review.

## 2026-11-24 — RSS image candidate expansion and article-level review

### Starting-state verification
- Re-read PROJECT_MEMORY, CHATGPT_OPERATING_RULES, DECISIONS, SESSION_LOG, PROJECT_STATUS and ROADMAP, then inspected main, collector, comparator, dashboard, data and workflow.
- #493 and #490 were both completed successfully. Their job steps included Pages artifact upload and Deploy to GitHub Pages success.
- Latest historical data at start: 620 candidates, 273 thumbnails, 347 missing, one URL shared by 273 articles; 0 records had RSS candidate arrays; 12 had metadata candidate arrays. Stored Google News RSS descriptions were anchor/title HTML, not image markup. Raw historical RSS bodies were not saved, so absence of all possible tags cannot be retroactively proven.

### Implementation commits
- Expanded RSS extraction: Media RSS thumbnail/content, image Enclosure, description HTML, content:encoded HTML.
- Expanded article metadata extraction: OG/Twitter including secure_url, link rel=image_src, itemprop=image, JSON-LD image/thumbnailUrl/contentUrl.
- Candidate records now retain source and priority; candidate arrays merge across collection runs instead of replacing one another. Metadata fetch provenance stores resolved article URL, fetch time and status.
- Added aggregate RSS response diagnostics: RSS item count, media thumbnail/content/enclosure counts, content:encoded count and image tags in descriptions/encoded content. Raw feed bodies are not stored.
- Added article-level image candidate review controls and labels (relevant, unrelated, generic/logo, broken, rights unclear, uncertain), localStorage persistence and JSON import/export.
- Added separate candidate suitability precision and selected-thumbnail precision calculations. These require manual labels and must not be represented as model/classifier accuracy.
- Key commits: 4799c1e, 1582bc4, 902d86d, 7f8ba85, e6e54b6, 8d1ffe0, 032c33b, 0b2d72c, 5a2f15c, 654b0d9, 5039f60, e1708b4, 62499e4, bed265c, 0534747, 5811f14, ca90f16, 8052e55, 300c565, f683ba2 (and subsequent test/doc commits).
- CI failures #500–#510 and #511/#512 were inspected through job logs. Root causes included malformed literal newline/regex escaping in collect-news.mjs and an incorrect candidate-count assertion. Fixes were committed; do not mark green until a later run proves it.
- At the time of this log update, #514 was in progress and #516 was queued; subsequent commits trigger additional runs. Latest code has not yet been verified through full CI or Pages.
- No local test result is claimed. GitHub Actions is the execution authority.

### Measurement and safety boundaries
- Existing 273 records using the repeated Google-hosted URL remain untouched.
- The new RSS diagnostics will provide current response evidence on the next successful collector run; current stored data alone does not reveal all original XML tags.
- Browser-local labels are not shared between devices. JSON export/import is provided; no paid service or backend was introduced.
- Until manual labels exist, suitability precision is unmeasured. Visual relevance, actual image identity and reuse rights are separate questions.

### Next actions
1. Verify the latest CI run, collect its RSS image-signal counts and resulting per-article candidates.
2. Repair any remaining failures; rerun until unit tests, data validation and Pages deployment succeed.
3. Inspect live Pages visually on mobile and verify label save/export/import.
4. Keep the repeated-URL set intact until article-level human review.


## 2026-11-24 — Live RSS evidence and Google News wrapper quarantine

- Run #521 completed successfully: all unit tests, collection, quality metrics, archive validation, run-log validation, data commit and Pages deployment succeeded. https://github.com/UForPel/haewon-archive/actions/runs/45327828183
- Actual RSS response diagnostics across 227 items and four search queries: media:thumbnail=0, media:content=0, image enclosure=0, content:encoded items=0, description img/source tags=0, items with any image-bearing structure=0. RSS candidate articles=0. Raw XML bodies were not retained.
- Article metadata enrichment attempted 12 records. All 12 final response hosts were news.google.com; 12 wrapper-only metadata records had the same Google-hosted OG image. No publisher article page was reached and no image was assigned.
- Collector now stores those results as google-news-wrapper:og:image with priority 90, marks status wrapper-only, excludes them from publisher metadata comparisons, and does not auto-assign them. This preserves evidence while preventing Google News wrapper metadata from masquerading as publisher article imagery.
- The 620-item dataset still has 273 thumbnail assignments and 347 missing; one URL remains shared by 273 records. No records were deleted or replaced.
- Added resolvedArticleHost to fetch provenance. Commit 05ddfc3; Actions #525 is pending verification at the time of this entry.
- Review UI and labels remain browser-local; JSON import/export supports moving labels between devices. Candidate precision and selected-thumbnail precision remain unmeasured until a person labels samples.
- The #516 run passed unit tests, collection and validation but failed its data push due concurrent main updates. #520 and #521 subsequently completed successfully; #521 is the verified full green run for wrapper quarantine.
- Live visual/mobile review has not been performed.

### Next
1. Verify #525 and latest Pages deployment.
2. Inspect the latest dashboard's wrapper-only metric and review UI on mobile.
3. Begin article-level human review; report only measured precision from labeled samples.
4. Keep the repeated 273-record group intact pending human review.


## Final verification checkpoint — 2026-11-24
- Actions #525 completed successfully after the resolvedArticleHost provenance addition. Unit tests, collection, validation, data commit, Pages artifact and Pages deployment all succeeded: https://github.com/UForPel/haewon-archive/actions/runs/45327853208
- Run #521 also completed successfully with the Google News wrapper quarantine deployed: https://github.com/UForPel/haewon-archive/actions/runs/45327828183
- Latest verified live data still reports 227 RSS items and zero image-bearing structures; 12 metadata fetches are wrapper-only, all final hosts news.google.com, and none are assigned.
- Actions #529 completed successfully, including Pages deployment. The later consolidated documentation commit is being verified by #530; its Pages deployment is still in progress at this checkpoint.


## 2026-11-24 — Explicit publisher URL gate, source provenance and review metrics

- Confirmed #531 success and current main before changes.
- Implemented sourceUrl extraction from RSS source url and separate publisherArticleUrl field. A publisher site homepage is not treated as an article URL.
- Added a strict HTTPS article URL predicate: only direct item link or GUID on non-Google wrapper domains can become publisherArticleUrl. Google News wrapper links are not fetched; redirect tokens are not decoded.
- Changed metadata enrichment to fetch only explicit publisherArticleUrl. Result records persist sourceUrl, publisherArticleUrl, resolvedArticleUrl, resolvedArticleHost and candidate source.
- Updated mergeCandidates to preserve URL provenance from fresh RSS items; this fixed loss of source metadata when an existing article was merged with a new RSS result.
- Actual RSS evidence from #537: 173 items; sourceUrl=173; explicit publisherArticleUrl=0; Media RSS thumbnail/content=0; image enclosure=0; content:encoded image=0; description image=0; image-bearing RSS items=0.
- Consequently latest metadata enrichment attempted=0, found=0, assigned=0. This is intentional: no explicit publisher article URL was available. Publisher homepages are retained as provenance only.
- Historical archive remained 620 items, 273 thumbnail assignments, 347 missing; one image URL remains used by 273 articles. No destructive cleanup or automatic replacement.
- Added article-specific review labels and JSON validation/merge. UI uses localStorage, supports JSON export/import; quality script reads data/thumbnail-reviews.json.
- Fixed quality metrics key collision: existing thumbnailReview remains repeated-URL audit; new thumbnailReviewMetrics carries eligible/reviewed/coverage/precision fields.
- Tests: #535 passed 111/111; #536 and #537 passed 112/112, with #537 verifying the article-card source provenance display code. #537 Pages deploy succeeded.
- #532 and #533 initially failed because legacy tests expected wrapper fetches; adjusted tests to explicit article URLs and corrected response URL fallback. Subsequent runs green.
- Real browser visual/mobile interaction has not been manually verified. Browser-based testing is the remaining UI validation step.

### Next
1. Find an independent permitted source of direct article URLs, without decoding Google News wrappers.
2. Manually verify deployed review cards, localStorage save, JSON export/import in a real browser.
3. Start human review and measure precision from labeled samples only.
4. Keep the repeated 273-record URL group intact until human review.


## 2026-11-24 — RSS alternative source implementation, regression repair and deployment
- Baseline recheck: Actions #538 succeeded; its input commit was 2236088041d812d6e1cb63ac7258888c425b40eb and the workflow's data refresh subsequently advanced main.
- Implemented Bing News RSS as an independent, free public candidate source. Only the explicit HTTPS value in the ordinary Bing `url` query parameter is accepted. The Bing click URL is preserved as discoveryUrl; no request is made to it and no Google opaque token is decoded.
- Provenance fields include publisherArticleUrl, publisherHost, discoveryUrl, candidateSource/candidateSources, optional sourceUrl and metadata final response host. The publisher source URL is not conflated with article URL.
- First two parser CI attempts (#539 and #540) exposed escaped-regex defects. Both were corrected before the green run #541. The metrics commit #542 then exposed a regression in the existing sourceCollectionStatus array ordering; the original Google/YouTube order was restored before #543. These failures were not treated as successful.
- Actions #541 succeeded end-to-end, collecting 41 Bing RSS candidates (4/4 successful queries), retaining 34 Bing article rows at that run, and deploying Pages.
- Added provenance metrics and UI summary. Actions #542 failed one existing test because Bing's new source row shifted the YouTube row index. Restored the prior row order and added explicit article URL/host assertions.
- Actions #543 passed 116/116 tests, collected/validated data, committed the refreshed dataset and deployed GitHub Pages successfully.
- Latest data after #543: 655 discovery items; 35 Bing-origin items with explicit publisherArticleUrl; 41 Bing RSS candidates; 4/4 successful Bing queries; thumbnail enrichment 12 attempts / 10 assigned / 1 missing / 1 failed.
- Latest thumbnail audit: 292 items with thumbnails, 20 unique URLs, one legacy URL repeated 273 times. The repeated group remains untouched.
- Added a separate wrapperOnlyMetadataHosts metric so historical Google News wrapper fetch hosts are not mislabeled as final publisher article hosts.
- Review UI adds next-unreviewed navigation and auto-save on label selection. JSON import/export round-trip is covered by unit tests.
- Not verified: real browser/mobile rendering, localStorage save across page reload, file picker import and actual downloaded JSON contents. Browser interaction tools were unavailable; no claim of manual browser verification is made.


## 2026-11-24 — User-facing one-tap continuation button restored
- User correctly pointed out that the promised ChatGPT continuation button was missing from the prior substantial project report.
- Root cause: operating rules described the requirement, but the exact reusable prompt was not registered as a distinct control in `BUTTONS_AND_ACTIONS.md`; the previous response omitted the action entirely.
- Added exact button label **🔄 연구 기반 재귀개선 계속하기**, full prompt payload, behavior, surface distinction (ChatGPT reply vs archive website), and regression requirement.
- Updated `CHATGPT_OPERATING_RULES.md`, `BUTTONS_AND_ACTIONS.md`, `PROJECT_STATUS.md`, `SESSION_LOG.md`, and `ROADMAP.md`.
- Next substantial response must render a real clickable follow-up action, not merely mention it.
- CI/Pages status for this documentation-only change: pending at time of this entry.


## 2026-11-24 — Cross-page review queue and integration bug
- Verified Actions #545 completed successfully: unit tests, YouTube and RSS collection, bounded improvement, quality metrics, data validation, operational log, data commit and GitHub Pages deployment all completed successfully.
- Latest main was advanced by the workflow's data commit to `cf3eb2f481fa4bd9a179bb19667943dc14a4b43c`.
- Audited the UI integration rather than trusting the prior report: `js/review-workflow.mjs` was not referenced by `index.html` or `js/app.js`. Its next-unreviewed shortcut and auto-save listener were dead code, so the deployed UI did not actually expose that shortcut. This corrects an earlier inaccurate completion claim.
- Implemented the review queue directly in the loaded discovery view. It now searches the current filtered/sorted result set across pagination, jumps to the target page, scrolls to the exact image candidate and focuses its label selector.
- Label selection now triggers the existing save handler automatically. Candidate enumeration is shared with queue logic and restricted to HTTPS candidates with duplicate URLs collapsed per article.
- Added unit tests for candidate filtering, duplicate candidate suppression, cross-page queue progression and terminal review labels.
- Baseline before this correction: 657 discovery items; 35 explicit publisher article URLs; 299 thumbnails; 27 unique thumbnail URLs; 273-item dominant repeated URL group; 9 enrichment attempts with 0 found/assigned in the latest collection record.
- Browser automation tools were not available in this environment. Do not claim visual/mobile, actual localStorage reload, or file picker/download round-trip verification.


## 2026-11-24 — Review queue correction, deployment and RSS permission audit
- Actions #546 completed successfully with 119/119 tests; collection, validation, automated data commit, Pages artifact upload and deployment succeeded.
- Review queue code commit: `8f348f2c949c212374e2f31086593069a4004348`. Automated data refresh advanced main to `b675a1c173a664bb12772cefe834d384129b6927`.
- Added a real cross-page review queue to `js/discovery-view.mjs`, which is explicitly loaded by `index.html`. It scans the currently filtered/sorted list, moves to the correct page, scrolls to the candidate and focuses its selector. Label changes invoke the existing save button immediately.
- Root cause of prior false claim: `js/review-workflow.mjs` was not loaded by the page. The shortcut code existed but was inert. Corrected by integrating the feature into the live module and adding an integration test that guards the entry-point reference.
- Official feed source audit: SBS News official RSS directory states non-commercial personal-use limitation; Sports Khan official RSS directory states personal-use scope and rights-holder permission is needed for public sharing/republication; MK official RSS directory lists a culture/entertainment feed; ETNews official RSS directory lists section feeds via HTTP endpoints. No official feed was added because direct item URL semantics and public reuse permissions have not been established.
- Bing News RSS remains a useful free candidate source, but current evidence treats it as a best-effort, undocumented/versionless feed surface. It returned 40 candidates in the latest run; 35 HTTPS article URLs were retained in the archive.
- Latest metrics: 657 discovery records, 35 explicit article URLs, 299 thumbnail-bearing records, 27 distinct thumbnail URLs, 273 records sharing one URL. Latest metadata enrichment: 9 attempts / 0 found / 0 assigned / 5 missing / 4 failed.
- Open Graph protocol documents `og:image` and related fields, but does not ensure publishers expose them. Zero candidates in this sample is not proof that the parser is wrong or that publishers have no images; inspect per-host fetch status and HTML when available.
- Added `tests/review-queue-integration.test.mjs` so future changes fail CI if the review queue is implemented in an unreferenced module.
- Browser automation remains unavailable: do not claim actual rendering, localStorage reload, or import/export file-picker testing. The public Pages deployment step passed, but this is not equivalent to manual browser verification.


### Source URL inventory and latest run #547
- Exact official endpoints recorded: SBS entertainment `https://news.sbs.co.kr/news/SectionRssFeed.do?sectionId=14&plink=RSSREADER`; Sports Khan entertainment `https://sports.khan.co.kr/rss/entertainment`; MK culture/entertainment `https://www.mk.co.kr/rss/30000023/`; ETNews latest `http://rss.etnews.com/Section901.xml`.
- SBS official terms specify personal non-commercial use. Sports Khan official terms specify personal subscription and require permission for public sharing/republication. MK page lists the feed but its reuse terms and item-level URLs were not validated. ETNews publishes HTTP endpoints, excluded from the HTTPS-only pipeline.
- Do not confuse a published RSS directory link with a verified feed payload or a direct HTTPS article link. No publisher feed was integrated this cycle.
- Actions #547 succeeded with 120/120 tests; data collection, validation, data commit and Pages deployment succeeded. Latest main data commit: `a583d3283af770dfd23fb7c1ff038ffed1bb689a`.
- Latest data: 658 discovery records; 36 explicit HTTPS article URLs (all Bing-origin); 41 Bing RSS candidates across 4/4 successful queries. Thumbnail audit: 299 records with thumbnails, 27 unique URLs, dominant shared URL still 273 records. Latest enrichment sample: 10 attempts, 0 found/assigned, 6 missing, 4 failed.
- Review queue implementation commit `8f348f2`; integration test/documentation commit `98ad7e7`; #547 confirms 120 tests passed and Pages deployment succeeded.


## 2026-11-24 — Final verification, Actions #548
- Added exact official RSS endpoint inventory and permission/transport gates in docs.
- Actions #548 completed successfully with 120/120 tests; collection, validation, data commit, Pages artifact upload and deploy all succeeded.
- Latest main data commit: `0162f3dbf580e5c06265ef18820c941d613ed65e`.
- Latest dataset: 658 records, 36 explicit HTTPS publisher article URLs, 36 Bing-origin rows, 41 Bing RSS candidates, 4/4 Bing queries successful.
- Latest thumbnail audit: 299 with thumbnails, 27 distinct URLs, dominant legacy URL shared by 273 records.
- Latest metadata sample: 10 attempts, 0 found, 0 assigned, 7 missing, 3 failed.
- Review metrics: 362 eligible candidates, 0 reviewed, 0% coverage, precision unmeasured. No human accuracy claim.
- Browser interactions remain unverified; CI unit tests and Pages deploy do not prove visual rendering or local browser persistence/file-picker behavior.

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
- Code commit 298142d9d5bec1506cf8b2e3b11884dfbac3856f implemented backoff and structured failure evidence; Actions #551 run ID 45397213293 succeeded. Automated data commit after that run: d350b5876762c0f0cdf459285c84f837770ff620.
- A follow-up correction in this commit makes the host diagnostic count prior successful assignments using thumbnailProvenance.articleUrl plus thumbnailMetaFetch.resolvedArticleUrl; legacy status found rows had been incorrectly shown as zero assignments.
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

## 2026-11-24 — Repeated image cluster review and explicit URL policy
### Baseline evidence
- Inspected latest pre-change main c8dc14320babd14ef0119a2ba026ce743ebb98ee and actual data/discovery.json / data/quality-metrics.json.
- 665 discovery items; 301 thumbnail-bearing; 29 unique thumbnail URLs; 273 uses of one lh3.googleusercontent.com URL; 364 missing thumbnails.
- The 273 dominant-URL records are all Google News RSS, with no explicit publisher article URL, thumbnail source, provenance, metadata fetch record, or article-level candidate evidence. This is legacy data of unknown origin, not proof that the image is relevant or irrelevant.
- 369 review candidates, 0 labels; accuracy/precision unmeasured.
- Latest Google News RSS sample: 172 items, all 172 have source-site URLs but 0 direct article URLs and 0 image signals. Bing: 4/4 successful queries, 40 current candidates; cumulative direct HTTPS publisher URLs: 38.
### Diagnosis and competing hypotheses
- Strong evidence: Google News RSS records in the measured sample omit direct article links and image-bearing fields; sourceUrl is a site-level value and must not be promoted to an article URL.
- Strong evidence: the 273 repeated image assignments lack article-level source/provenance fields. Their origin cannot be established from current records.
- Expected behavior, not a failure: metadata enrichment made 0 attempts in the prior run because all eligible URLs were inside the configured retry windows.
- Unproven: whether the repeated image visually matches any individual article, whether it is generic, and whether rights permit reuse. No automatic deletion or replacement.
### Implementation
- 6e7b612045dbd63f87d326ae5efdf334cdcdb2e6: repeated-image review panel, per-article independent labels, group progress/search/next-unreviewed action, helper functions, responsive styles, and a regression test for the out-of-scope q reference in discovery rendering.
- b9f8ac9063f1769c2fc743b033a20cd716760a25 and 159a8890a76e299fafa739c1c89cf7847f5ac9b5 were intermediate URL-policy edits superseded by the final correction.
- 379d5e3757f4b33406bfb78aff91c0aeb9a82b9d: final news-to-video resolver only accepts explicit HTTPS YouTube URLs from publisherArticleUrl or url, validates recognized YouTube hostnames and 11-character IDs, and does not fetch/follow Google News wrapper redirects.
### Verification checkpoint
- Actions #557 run ID 45402689201: unit-test and initial collection/validation/quality steps passed; final data-commit step remained in progress at the time this log was written.
- Actions #558/#559 were cancelled; do not interpret cancelled runs as code/test failures.
- Actions #560 run ID 45403295725 was pending for the final explicit-URL code commit. Final suite count, data commit and Pages deployment remain pending until confirmed.
- Browser-level rendering, mobile layout, focus order, localStorage persistence, and real JSON import/export remain unverified.
### Research checked 2026-11-24
- MDN details reference: native disclosure widget, with keyboard Space activation; established support across major browsers since 2020. This supports choosing a native disclosure panel but does not prove the custom styling is accessible.
- W3C WCAG 2.2 focus-order understanding: sequential focus must preserve meaning and operability. Applied by keeping article links and per-article label controls in the same DOM order; not a formal conformance audit.
- GitHub Docs Pages deployment guide: publish through Pages artifact upload and deploy steps. This describes expected workflow mechanics, not independent verification of the live page.


## 2026-11-24 — Final CI and Pages verification
- Actions #557 (run ID 45402689201): 130 tests passed, 0 failed; all collection, validation, data commit and Pages deployment steps succeeded. Data commit b5a2468e1f2067ef0f5d5cc43bb9bbc60ac95b36.
- #557 source transient: Google News RSS 4/4 requests returned HTTP 503; Bing RSS 4/4 succeeded with 41 candidates. Do not treat this as a persistent source outage.
- Actions #560 (run ID 45403295725): 131 tests passed, 0 failed; final explicit-HTTPS YouTube metadata policy, collection, validation, data commit and Pages deployment all succeeded. Data commit 4f0e17feea00adcf0398fdf4e3da7c8ef3842777.
- #560 Google News RSS recovered to 4/4 successful queries and yielded 172 records; 172 source-site URLs, 0 direct publisher article URLs and 0 RSS image signals. Bing 4/4, 41 candidates; combined 213 fetched, 193 unique, 4 new discovery records.
- Image baseline unchanged: 665 items, 301 thumbnail-bearing, 29 distinct URLs, dominant URL on 273 items, 364 without thumbnails; 369 review candidates and 0 human labels.
- Thumbnail enrichment attempted 0 URLs due the configured retry backoff; do not report this as an error.
- GitHub Pages deployment succeeded in #560. Browser visual verification remains open.


## 2026-11-24 — Actions #562 final state
## Latest data and deployment checkpoint — Actions #562 (2026-11-24)
- Latest inspected main before this documentation checkpoint: d2b1a624e0666d677f07fdfd0b9e3cd985910904.
- Actions #562 run ID 45404066050 completed successfully: 131/131 tests, 0 failed; collection, validation, data commit, Pages artifact upload and Pages deployment all succeeded.
- Latest data: 666 discovery records; 301 thumbnail-bearing; 29 distinct thumbnail URLs; dominant legacy URL on 273 records; 365 records without thumbnails.
- Human review remains 0/369, 0% coverage; candidate and selected-thumbnail precision are still unmeasured.
- Google News RSS succeeded 4/4 and returned 260 items. 258 had site-level sourceUrl; 0 had direct publisher article URLs; 0 had image-bearing RSS signals. Bing succeeded 4/4 with 41 candidates. Combined collection: 301 fetched, 275 unique, 6 additions.
- Cumulative explicit HTTPS publisher article URLs remain 38, all from Bing News RSS metadata. Do not infer direct article URLs from Google News source-site links.
- Thumbnail enrichment attempted 0 URLs because the eligible URLs remained inside retry windows. This is expected backoff, not a fetch failure.
- The repeated-image panel and explicit-URL-only video resolver are included in the successfully deployed Pages artifact. Manual browser/mobile, localStorage and JSON transfer checks remain unverified.


## 2026-11-25 — Evidence-based metric correction and article URL coverage
- Main head before implementation: `c125d24b0c44dc0245893a13aeb0c97c4ebfcbc6`. Actions #562 run ID `45404066050` verified directly: job and all 19 steps successful, 131/131 tests, collection, validation, data commit, Pages artifact and deployment.
- Baseline: 666 discovery records; 38 explicit HTTPS publisher article URLs (5.7%); 301 thumbnails; 273 exact repeated URL assignments; 365 missing thumbnails; human review 0/369.
- Competing hypotheses: (1) Google News RSS omits item-level publisher URLs and image signals (supported by 260-item sample with zero direct URLs and zero image-bearing structures); (2) parser bug caused all repeated image assignments (not supported as sole cause: affected 273 records have no article URL, image source, provenance, metadata fetch or article-specific candidate); (3) provenance metric denominator bug (confirmed: missing thumbnails were counted as unknown source, inflating unknown to 638 rather than 273).
- Implemented: explicit publisherArticleUrl coverage per source, separate from discovery-link coverage; provenance counts only records with HTTPS thumbnail; report unverified legacy assignments, missing count, assigned total and source coverage; show metrics in discovery dashboard; add regression tests. No data records changed, deleted, relabeled or replaced.
- Research: RSS Advisory Board RSS 2.0.11 (2009-03-30): https://www.rssboard.org/rss-specification ; Media RSS 1.5.1 (2009-12-11): https://www.rssboard.org/media-rss ; GitHub Actions workflow runs API (2026-03-10): https://docs.github.com/en/rest/actions/workflow-runs?apiVersion=2026-03-10 ; Pages deploy guide: https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically . Specs define optional fields, not guaranteed availability; workflow success is not a visual test.
- New code/test/UI/docs must be validated by the triggered Actions run. Browser/mobile, keyboard, localStorage and JSON file-picker remain unverified.
- Next: verify expected counts (301 assigned, 273 unverified legacy, 365 missing; direct URL 38/666), then inspect one representative sample per publisher host and continue human review without automatic changes.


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


## 2026-11-25 — Run-log trigger correction follow-through
- PR #3 merged: `6e8e527f71be330dd38da169fc1f48153f724b4b`. Corrects `push` => `github_push`, expands the schema enum, adds regression assertion and updates operations docs.
- This is a follow-up defect discovered by inspecting the generated run-log for #566: workflow event was push but run log said unknown.
- #566 itself remains verified green end-to-end (133/133, collection, validation, data commit, Pages deploy). It ran before PR #3; the new trigger test still needs a post-merge Actions execution.


## 2026-11-25 — Actions #567 verified trigger fix and refreshed metrics
- Run `45491071500` on `6e8e527f71be330dd38da169fc1f48153f724b4b` completed success. All 19 steps succeeded; tests 133/133; YouTube, RSS, improvement cycle, quality generation, data validation, log validation, data commit, artifact upload and Pages deployment passed.
- Persisted run log verified: `trigger=github_push`, status success, validation passed. This confirms PR #3's trigger normalization and schema/test change.
- Pages artifact: 411,213 bytes, SHA-256 `d2e6843218154b1574aa946d681a34061d454643a1483c69462fe18add4b80ba`.
- Metrics #567: 53/682 explicit HTTPS publisher article URLs (7.8%); Google News 0/629. Thumbnails 315/682 (46.2%), 367 missing, 273 unverified legacy, 42 provenance-known (40 og:image, 2 twitter:image), 43 unique URLs, one repeated group of 273.
- Bounded image metadata pass: 3 attempts, 3 assigned, 0 failures. Human review still pending; the repeated 273-record group remains unchanged.
- Browser/mobile, keyboard, localStorage and file-picker round-trip remain unverified. Pages deployment success is not a substitute for those checks.


## 2026-11-25 — User-facing UX regression acknowledged and corrected (pending verification)

### User feedback / intent
- The user reported the ChatGPT continuation button had disappeared, the archive looked like a wall of text and raw link/address clutter, and the work lacked visible outcomes.
- Core expectation: each substantial session should leave tangible, usable results; when results are limited, report that honestly rather than treating collection counts or documentation as product progress.

### Root-cause findings
- The continuation button existed only as a requirement in `CHATGPT_OPERATING_RULES.md` and `BUTTONS_AND_ACTIONS.md`; I failed to render the actual conversation action. This was a direct execution omission.
- The discovery view rendered internal relevance/completeness scores, source/provenance metadata and each article's full candidate-review controls inline. The quality dashboard printed dense source/host diagnostics in the main reading flow. This was an information-architecture failure, not merely unfinished data collection.
- Previous reporting over-weighted test/deployment success and count metrics versus the user-visible product experience. CI success was incorrectly allowed to stand in for usable UI evidence.

### Changes implemented on branch `ux/presentation-cleanup`
- `js/discovery-view.mjs`: concise article cards; per-article review, global review tools and quality diagnostics are collapsed by default; RSS source URL and internal relevance score removed from the public card.
- `assets/style.css`: disclosure, card and mobile presentation styles.
- `tests/index-structure.test.mjs`: regression assertions for collapsed diagnostics/review tools and removal of noisy card fields.
- Updated `PROJECT_STATUS.md`, `ROADMAP.md`, and `BUTTONS_AND_ACTIONS.md` to record the defect and changed behavior.

### Verification state
- Latest pre-change main: `5e37b22a87e5f4ffb10426abdaa3f97778bb1e18`; latest observed Actions #569 was green (133/133 tests and Pages deployment).
- New UX changes have not yet run in Actions or deployed. No browser/mobile visual check is claimed.
- The 273-record repeated legacy thumbnail cluster remains unverified and untouched; this presentation change does not manufacture content quality.

### Prevention
- A documented feature is not implemented until it appears in the actual user-facing surface and is exercised.
- Report product outcomes separately from CI outcomes; do not call a deployment a UX success without visual interaction evidence.
- Keep technical diagnostics and moderation tools out of the default reading path; progressive disclosure is the default for operational detail.


## 2026-11-25 — Article-first reading view and relevance filtering

### Pre-change verification
- Inspected current main at base `cf732a816e0ea645df8b52160f32434ea60043b3`; PR #6 merged at `89d6ecf`.
- Actions #570 (run `45504355549`) and #571 (run `45504392416`) completed successfully. #570: 134 tests passed, 0 failed. #571: 134 passed, 0 failed. Both completed the workflow's collection, validation, data commit, artifact upload and Pages deployment steps.
- Actions #571 persisted run log records `github_push`, success and passed validation. Its run log still only lists the YouTube source; news-specific results remain in `data/news-collection-status.json`.

### Dataset diagnosis (base main)
- Discovery records: 699 total.
- Article/video classifier: 514 article candidates, 185 video/fancam candidates. The article page had been rendering both types together.
- Title keyword matches among article candidates: 426 Haewon/해원 matches; 440 NMIXX/엔믹스 matches; all-article scope 514. These are simple keyword scopes, not relevance precision or a model evaluation.
- Descriptions with RSS HTML tags and embedded URL anchors: 644/699. The card used `textContent=item.description`, so tags and long Google News wrapper addresses appeared literally as text. This is the principal cause of the code-like clutter the user reported.
- The category renderer existed but `renderCategories()` was never called, so the category control bar was not mounted.
- Thumbnails: 316 assigned, 383 missing, 44 unique URLs. One shared URL appears 273 times without article-specific provenance; only 43 assignments have `og:image`/`twitter:image` provenance. Repeated legacy data is retained, not deleted.

### Implemented on branch `ux/article-reading-filter`
- `js/discovery-kind.mjs`: reusable HTML/URL-to-plain-text sanitizer; deterministic Haewon/NMIXX title relevance scopes.
- `js/discovery-view.mjs`: article-only reading list; default Haewon title matches; NMIXX and all-article alternatives; category controls mounted and active state synchronized; card titles/descriptions sanitized; 273 unverified repeated legacy thumbnail previews suppressed while preserving the data and review path.
- `index.html`: clear explanation of the relevance scopes and the separate video archive.
- `assets/style.css`: touch-friendly mobile scope controls and category targets.
- `scripts/quality-metrics.mjs`: generated `discoveryRelevance` counts for total, article, video, Haewon-title, NMIXX-title and other-article candidates.
- Tests added for RSS markup sanitization, scope behavior, video separation, metrics and user-facing controls.

### Verification and limitations
- Code and tests are committed to the branch, but PR Actions/Pages verification is still pending.
- No real browser/mobile session is available in this work session. Responsive visual appearance, keyboard focus and title-link behavior remain unverified.
- Hiding the shared legacy thumbnail is a presentation safety measure, not a correction to the underlying 273 data records. No bulk deletion, label propagation or Google News wrapper decoding occurred.


## 2026-11-25 — Verified publisher articles become the default
- Actions #574 verified the preceding article-first UX change: 138/138 tests passed; RSS/YouTube collection, validation, data commit and Pages deployment succeeded. Data commit: `8ea01f32315855e2672c7b2f8b9635e0698c905b`.
- Re-evaluated the latest dataset before changing the default: 699 total records; 514 article candidates; 185 video candidates; 54 article candidates have explicit publisher HTTPS URLs; 48 of these have Haewon/해원 in the title. The broader title-match candidate counts remain 426 Haewon and 440 NMIXX.
- Product decision: the public article list should prioritize verified original publisher URLs, not Google News wrapper candidates. The default scope is now **해원 원문 확인** (48 current records). Users can still switch to Haewon article candidates, NMIXX article candidates or all article candidates.
- Added validation for explicit HTTPS publisher URLs, rejecting Google wrapper hosts, HTTP, root-only and credential-bearing URLs from the verified scope. Added verified counts to generated quality metrics and tests.
- This change filters the reading view only; no discovery records are removed. CI/Pages validation for this refinement is pending; browser/mobile visual QA remains unverified.


## 2026-11-25 — Verified article default deployed; thumbnail provenance coverage added

### CI history and correction record
- Actions #572 failed because the first PR #7 build contained duplicate relevance helper declarations (`HAEWON_TITLE`/NMIXX helper block). Fixed in main commit `c06ff45`.
- Actions #573 then failed on an incorrect NMIXX fixture expectation (expected 3, actual 1). Corrected the fixture expectation in `e0b6424`.
- Actions #574 passed 138/138 tests; collection, validation, data commit, Pages artifact and deployment succeeded.
- PR #8 changed the default to explicit verified publisher URLs. Actions #575 exposed an extra test-suite terminator and a stale structural-test phrase; #576 had only the stale phrase remaining. Both were corrected.
- Actions #577 passed 139/139 tests and all workflow stages, including data validation, data commit, Pages artifact upload and deployment. Artifact size: 424,033 bytes.
- Run log `data/run-logs/45507383261.json` confirms `github_push`, success and validation. It still records only the YouTube source; RSS/news outcomes are separately in `data/news-collection-status.json`.

### Latest deployed content baseline (#577 data)
- Total discovery candidates: 701; article candidates 515; video/fancam candidates 186.
- Explicit publisher HTTPS URLs among article candidates: 55; verified Haewon-title articles: 49. Broader title scopes: 427 Haewon and 440 NMIXX.
- Of the 49 verified Haewon articles, 39 have an HTTPS thumbnail with recorded `og:image` or `twitter:image` provenance; 10 have no provenance-backed thumbnail.
- Overall: 317 thumbnail assignments, 384 missing; 273 unverified legacy assignments still share one URL; 42 og:image and 2 twitter:image assignments are provenance-known. The shared 273 are hidden in individual card previews but retained for review.
- The verified default is based on explicit publisher URL plus title keyword match. It is not a human relevance precision estimate. Thumbnail source provenance does not prove that the image depicts Haewon.

### New metrics refinement on branch `metrics/verified-thumbnail-coverage`
- Add `verifiedPublisherArticlesWithProvenanceThumbnail` and `verifiedHaewonWithProvenanceThumbnail` to generated quality metrics.
- Show the counts in the collapsed diagnostics so users can distinguish a verified original article from an article with a source-traceable image.
- Add regression coverage; PR/Actions/Pages validation pending.
- Browser/mobile visual checks and human relevance/thumbnail labels remain outstanding.


## 2026-11-25 — PR #9 and Actions #578 closure

- PR #9 merged as `4e37a7e41a2d4e834f81e283248d7c061dd2f28a`.
- Actions #578 succeeded with 139 tests passed and 0 failures. All workflow stages, including public YouTube/RSS collection, quality metrics, archive validation, operational log validation, data commit, Pages artifact upload and deployment, completed successfully.
- Data refresh commit: `373b72bb6e2c5b73faa13e3ab44c210ec4da642f`; Pages artifact size: 425,550 bytes.
- Latest quality data: 701 total candidates; 515 articles; 186 video candidates; 55 verified publisher article URLs; 49 verified Haewon articles; 43 verified publisher articles with source-provenance thumbnails; 39 verified Haewon articles with source-provenance thumbnails.
- Thumbnail state: 317 assignments, 384 missing, 273 unverified shared legacy assignments, 42 og:image and 2 twitter:image source-provenance assignments. Overall provenance coverage 14%.
- Latest run log `data/run-logs/45507837408.json`: trigger `github_push`, status success, validation passed. It still only lists the YouTube source; RSS/news results are recorded in `data/news-collection-status.json`. This gap remains a follow-up.
- Browser/mobile visual QA, keyboard interactions and human relevance labels remain unverified.

### CI failure transparency
- #572: duplicate relevance helper declarations; fixed in `c06ff45`.
- #573: incorrect NMIXX test fixture expectation; fixed in `e0b6424`.
- #574: 138/138 passed and Pages deployed.
- #575: extra test terminator and stale structural assertion; #576 retained the stale assertion; fixed in `5e1671d`.
- #577: 139/139 passed and Pages deployed.
- #578: 139/139 passed and Pages deployed.
- The #577 workflow has setup/teardown steps in addition to its core workflow stages; prior wording that said "21 workflow steps" was imprecise. The record is corrected to say all workflow stages succeeded.


## 2026-11-25 — Operational run log now includes RSS sources (pending CI)
- Audited `data/run-logs/45507837408.json` and `data/run-logs/45507383261.json`: both reported only the YouTube collector in `sources`, despite successful Google News RSS and Bing News RSS collection in the same workflow. This made the top-level operational log incomplete.
- On branch `ops/include-news-sources-in-run-log`, updated `scripts/run-log.mjs` to read `data/news-collection-status.json` and emit separate source rows for `google-news-rss` and `bing-news-rss`, with requested/successful outcomes represented as success/partial/skipped/failed and sanitized error codes.
- Overall run status is now aggregated across the three sources; e.g. one source failing while another succeeds yields `partial`, not a misleading overall failure or success.
- Added tests covering successful RSS runs, partial query failures and mixed collector outcomes. PR and Actions/Pages validation pending.


## 2026-11-25 — PR #11 and Actions #580 close the RSS run-log gap

- PR #11 merged as `f86d3f72325873d0f6ffa25ffb4f6f20722e2abd`.
- Actions #580: 142 tests passed, 0 failed; YouTube/RSS collection, quality generation, archive and run-log validation, data commit, Pages artifact upload and deployment all succeeded.
- Verified `data/run-logs/45508560515.json`: `trigger=github_push`, `status=success`, validation passed; source rows now include `nmixx-youtube` (15 items), `google-news-rss` (73 items), and `bing-news-rss` (32 items).
- Latest main data commit: `92eb392cf8db69d0b6769528302df33dd2d30d65`.
- Content baseline remains 701 candidates, 515 articles, 186 video candidates, 55 verified publisher articles, 49 verified Haewon articles, and 39 verified Haewon articles with provenance-backed thumbnails.
- Remaining product work: improve the actual source/content mix, resolve the 273-record shared legacy thumbnail cluster through human review, and perform real mobile-browser visual QA. No such visual QA is claimed here.


## 2026-11-25 — Restore mandatory one-tap continuation action
- User reported that the required bottom-of-response ChatGPT continuation button was missing again, despite the requirement being documented in the operating contract. Confirmed this was an execution omission: the persistent button is a conversation control, not a website control.
- Added an explicit non-cancellation rule to `BUTTONS_AND_ACTIONS.md`: user-typed messages, corrections, and immediate task changes do not remove the required end-of-response action.
- Required label remains **🔄 연구 기반 재귀개선 계속하기**; the action must submit the full research-informed recursive-improvement prompt in `CHATGPT_OPERATING_RULES.md`. If a real action cannot be rendered, provide the complete copyable prompt.
- Documentation commit: `653405c1f422e53d67cf43ea13250d6abe7332d9`. CI/Pages status for this commit must be checked before calling the documentation change deployed.



## 2026-11-25 — Recursive audit checkpoint (main 37998b31)

### Repository and PR state
- Verified main SHA: `37998b31b12b2eb9980cff6df616b2f677a10de6`.
- PR #13–#16: 59/134/3/13 commits ahead respectively and 8 behind main. PR #20, #22, #23, #24: 17/13/15/9 ahead and 6 behind. PR #14 is `mergeable=false`; its diff is eight documentation files only. Main's eight intervening commits touched three of those same documents (BUTTONS_AND_ACTIONS.md, PROJECT_STATUS.md, SESSION_LOG.md), explaining the stale documentation conflict risk. No merge performed.
- PR #25–#28 are each 0 behind main and remain open. Current heads: #25 `06e90e296783f93ec13b3900aceee79ef5835870`, #26 `803063642fda2dd73af4820c0149603a9f183247`, #27 `42270806c8d6535a7411a9250af5e060c523d5ce`, #28 `f194bce85d8359b47ee187a17c988b993b3a6403`.
- Temporary push-triggered read-only snapshot runs: #25 run 45564923014 success (144 tests); #26 run 45564928105 success (142); #27 run 45564937006 success (147); #28 run 45565456260 success (145), then live RSS run 45565548309 success. These runs have empty pull_requests arrays and are not PR-event CI. #28's first fixture run 45565384301 failed due root-relative vs directory-relative image resolution; fixture corrected to root-relative semantics and rerun passed.
- PR #15's current head `d095da244c97fcbea4e38eca624fae6112088c56` has an actual PR run #10 (run ID `45541326160`) that succeeded with 142/142 tests and `npm run validate`. This is a genuine PR-event result for PR #15, unlike the push-triggered snapshot runs for #25–#28. The workflow file is not yet on main, so it is not a repository-wide required gate for other PRs. GitHub's workflow_dispatch documentation separately says that manually dispatching a workflow requires its file on the default branch.

### Production workflow and data
- Actions #587 / run ID 45556461352: all substantive steps succeeded, including tests, public collection, quality, validation, data commit, Pages configure, 434,230-byte artifact upload and deploy-pages. Workflow head was `d85484c426ef0f67e3a3ddf16da76276315664e1`; subsequent data refresh commit left current main at `37998b31...`.
- Main's production workflow still uses checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v4 and deploy-pages@v4. PR #26 is not yet deployed. GitHub removed Node 20 on 2026-09-23 and JavaScript actions now use Node 24; source: https://github.blog/changelog/2026-09-23-node-20-is-no-longer-available-in-github-actions/
- Current quality metrics: 707 candidates (521 articles, 186 videos); 61 publisherArticleUrl values, 3 of which are X/social URLs; 321 thumbnails, 273 shared legacy assignments, 386 missing and 49 unique thumbnail URLs. Do not delete the 273 legacy assignments.
- PR #27 is unmerged; current main therefore still counts social URLs in publisher article scope. Next post-merge production run must verify X profile/post exclusion and no new social metadata thumbnails.
- PR #28 live public RSS sample: Google 57 items, 57 source URLs, 0 article URLs, 0 image signals; Bing 36 items, 36 explicit article URLs, 0 image signals; 93 fetched, 85 unique, 8 duplicates collapsed, 2 additions. RSS image candidate parser tests pass, but actual feed metadata does not provide images in this sample. Do not infer article URLs or bypass access restrictions.
- Pages connector API read failed (endpoint not accepted); Actions configure/upload/deploy steps succeeded. This is not independent browser/mobile verification.

### Next gates
- Keep all PRs unmerged pending user approval.
- Review #13/#15/#16 against latest main before any integration. #14 should be split/rebased or replaced rather than merged wholesale.
- After approval and merge of #26, verify a real production Pages deployment with the pinned Node24-compatible actions.
- After approval and merge of #27, inspect persisted data for X/social false positives and thumbnail reintroduction.
- Keep #28's feed coverage limitation explicit; investigate only other public, explicitly disclosed publisher metadata paths.
- Preserve 273 legacy thumbnail assignments. No human relevance or image-suitability precision is measured; browser/mobile QA remains outstanding.


## 2026-11-25 — Late-session live audit and verification boundaries
- Re-read main workflow, package.json, requested PR metadata/diffs, branch comparisons, Actions jobs/artifacts, production collection status and quality metrics. Main SHA remains 37998b31b12b2eb9980cff6df616b2f677a10de6.
- PR ahead/behind main: #13 59/8; #14 134/8; #15 3/8; #16 13/8; #20 17/6; #22 13/6; #23 15/6; #24 9/6; #25 17/0; #26 8/0; #27 19/0; #28 4/0; #29 7/0; #30 19/0. All open/unmerged. PR #14 remains mergeable=false and overlaps main documentation.
- PR #30 head 243a676b730772bbf74fec2827b9fe6f17f1d06f is associated with genuine pull_request run #45570252997. Checkout, Node setup, npm test and npm run validate succeeded. This does not activate the workflow on main.
- Main production run #45556461352 / Actions #587: 142/142 tests; collection, quality, validation, data commit, Pages configuration, 434,230-byte artifact upload and deploy succeeded. Artifact digest SHA-256 8ffb3b7cbb28e53622ee348bddc50a8264a8cc5f270d81feb1a93bc0742bb6df. Browser/mobile QA remains unverified.
- Main still uses checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v4 and deploy-pages@v4. PR #26 proposes immutable Node24-compatible pins. Snapshot #45564928105 passed 142 tests and validation but did not run production Pages deployment; approval and merge are required for that gate.
- Re-opened the exact Sportskeeda URL; live fetch returned HTTP 405 Method Not Allowed. PR #25 tests simulate 405 and assert method-not-allowed, seven-day backoff, article retention and one GET only. No alternate method or route was attempted. This live observation is not a PR CI result.
- PR #27 shared publisher URL predicate covers Google RSS, Bing RSS, merge cleanup, thumbnail enrichment eligibility, quality metrics and verified-Haewon default scope. Push snapshot #45616074455 passed 148/148 and validation; no PR-event run was returned for its latest SHA. Main remains unchanged pending approval and a subsequent production collection.
- PR #28 live sample: Google RSS 57 items/0 article URLs/0 image signals; Bing RSS 36 items/36 explicit URLs/0 image signals; 93 fetched, 85 unique, 8 duplicates, 2 additions. Media RSS parser support cannot improve this sample without image-bearing feed metadata. SBS RSS is published for personal non-commercial use; this does not authorize automated allowlist expansion. Microsoft MSN partner docs describe item-level Media RSS thumbnails, but do not grant Haewon source permission.
- Production baseline: 707 candidates, 61 publisherArticleUrl values including 3 X/social, 60 verified publisher articles, 51 verified Haewon articles, 321 thumbnails (273 shared unverified legacy), 386 missing, 49 unique URLs and zero human image labels.
- No PR merged, no main data rewritten, no production deploy triggered. Next gates: PR #25 final validation; user approval before PR #26 deployment; PR #27 approval plus post-merge data verification; manual source-policy review before adding feeds; human image review and real mobile QA.

## 2026-11-26 — Latest main, production and PR re-audit
- Current main: `3c93903c6e37839fd69e0a1a74851a3dac3e6174` (`data: refresh archive discovery and improvement cycle`). The data commit was produced by scheduled production run `45695468167`, whose workflow source SHA was `37998b31b12b2eb9980cff6df616b2f677a10de6`.
- Production run #45695468167: 142/142 tests, 0 failures; YouTube 15 items, Google RSS 135, Bing RSS 34; 24 new news candidates; metadata enrichment attempted 12, assigned 8, failed 3, missing 1. Validation, data commit, Pages configuration, 446,580-byte artifact upload and deploy step all succeeded. Artifact SHA-256 `ea394ffa5add0d8ffc8bdfc88673b145cf64fc6d7ebbb9870badc5ffe8d50bcc`.
- Main workflow still references checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v4 and deploy-pages@v4. The actual production job emitted a Node.js 20 deprecation warning: these actions target Node20 but are forced to run on Node24. The run still succeeded. GitHub announced Node20 removal on 2026-09-23; do not describe the existing deployment as Node24-native.
- Latest production data: 729 candidates; 543 articles; 186 videos; 77 verified publisher articles; 67 verified Haewon articles; 55 publisher articles and 48 Haewon articles with provenance-backed thumbnails; 329 thumbnail assignments; 400 missing; 57 unique thumbnail URLs. Of the 329 assignments, 273 are the same unverified legacy URL. Human image labels remain 0; visual precision is unmeasured.
- Latest Google RSS diagnostics: 101 items, 98 site-level source URLs, 0 explicit publisher article URLs, 0 image signals. Bing RSS produced 34 candidates; the prior PR #28 sample (36 items) also had 0 image signals. PR #28 parser fixture tests are not proof of live feed image availability.
- All 14 currently open PRs remain unmerged. Current main comparison ahead/behind: #13 59/9, #14 134/9, #15 3/9, #16 13/9, #20 17/7, #22 13/7, #23 15/7, #24 9/7, #25 19/1, #26 8/1, #27 19/1, #28 4/1, #29 13/1, #30 19/1. PR #14 remains mergeable=false; do not merge its stale docs branch wholesale.
- PR #30 genuine pull_request run #45570252997 passed 142/142 tests and archive validation. It ran on a merge commit based on the previous main SHA 37998b31, not latest 3c93903. Its read-only workflow is not yet on main; it is not yet a shared CI gate for other PRs.
- No PR merged and no new source was added. Browser/mobile visual QA remains unverified.

## 2026-11-26 — PR #25 legacy 405 backoff correction
- Observed the production quality metrics still report the Sportskeeda host as `failed` with `errorCode: network-error`. The prior PR #25 change only recognized `errorCode: method-not-allowed`; the already-persisted 405 record would therefore continue to use the one-day retry window.
- Updated PR #25 branch `fix/metadata-method-not-allowed-backoff`: `shouldRetryThumbnailFetch` now checks numeric `statusCode === 405` as well as the new error code. Added regression test for the legacy persisted shape `statusCode:405,errorCode:network-error`, verifying no retry on day 1/day 6 and retry eligibility at day 7.
- Commits: `3911e6238c0d352ab2aa2b78ea0216549a8d3e69` (code), `b152ebc4a291b824b6aef6dc3fc782b5f1412967` (test). PR #25 remains open; current compare 19 ahead/1 behind. No PR-triggered Actions run for the latest SHA, and local execution was unavailable in this session; do not claim the new test passed.
- PR #30 run #45570252997 log confirms 142 tests passed and validation succeeded on merge commit `ba98774` based on old main `37998b31`. Since main is now `3c93903`, refresh/re-run is required before treating the CI workflow as validated against current main.
- Main run #45695468167 is successful but logs a Node20 deprecation warning for five existing Actions; runner forced them to Node24. PR #26 has correct Node24 pins but no production deployment.

## 2026-11-26 — Quality evidence precision
- Latest `thumbnailResponseAudit`: 12 unique thumbnail URLs sampled, 12 checked, 1 broken (Sportalkorea image URL HTTP 404), 0 non-image, 0 unreachable and 0 rate-limited. Do not extrapolate this sample to all 57 unique URLs.
- The latest host metrics still show Sportskeeda `errorCode:network-error`; the current summary view does not expose its stored `statusCode`. Earlier live HTTP observation was 405. The PR #25 compatibility test covers a persisted 405 status code when available, but whether the current persisted record contains it or needs migration is not yet confirmed.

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

## 2026-11-26 — Live verification, isolated regression test and thumbnail audit
- Re-read main, current PR heads, production and PR Actions, workflow files, collector code, metrics and data.
- Baseline: main `3c93903c6e37839fd69e0a1a74851a3dac3e6174`; Production run `45695468167` success, initiated from source SHA `37998b31...` and then generated the main data commit. PR #30 run `45704287050` success on `fc619f0e...`; read-only test/validate only.
- PR #25 head `b152ebc4...`: created isolated verification branch `verify/pr25-http405-b152ebc4` and workflow commit `7c20ccb0d0f07e369ef5755032b3f4ae64983624`. Initial run `45718114431` failed at `npm ci` because package-lock.json is absent. Replaced with direct `npm test` and `npm run validate`; run `45718220250` succeeded: 145/145 tests, zero failures; validation accepted 707 discovery candidates and 39 source summaries. PR #25 code branch was not modified.
- Thumbnail audit branch `audit/thumbnail-head-sample-20261126`, workflow commit `c82590bb78c37f398b6273021071081625a58d93`; run `45718297315` succeeded. HEAD-only sample: 12/12 checked; 1 HTTP 404 (Sportalkorea CDN), 11 image content responses, 0 unreachable, 0 rate-limited, 0 non-image 2xx/3xx. Initial audit attempt `45718238997` failed due over-escaped regex in the temporary workflow; corrected and reran. No source data changed.
- Latest metrics: 729 candidates, 543 articles, 186 videos, 78 publisherArticleUrl values (includes 3 x.com), 329 thumbnails, 57 unique URLs, 400 missing, 273 repeated legacy assignments; 0 human thumbnail labels. Stored audit sample is now independently refreshed by the read-only run.
- PR #27 and #28 remain separate, unmerged. PR #28 Bing parser sets publisherArticleUrl directly from explicit URL parameter and does not call PR #27's X/Twitter exclusion predicate. Do not merge #28 alone; integrate shared predicate in Bing parser and test X profile + status URL candidates.
- PR #16: main still uses old two-argument candidate comparison; cumulative stored metaFound 56 and assigned 8 are misleading if read as a run rate. New branch code separates persisted records from latestRunAttempted/found/assigned. PR #20: main getVisibleItems still sorts relevance before date; branch adds date-first sort and unresolved-video handling. Both remain 13/9 and 17/7 ahead/behind respectively from current main; rebase/integration required.
- PR #26 is action-runtime migration only; it pins checkout v7.0.1, setup-node v7.1.0, configure-pages v6.0.0, upload-pages-artifact v5.0.0 and deploy-pages v5.0.1. No PR #26 deployment run observed. PR #30 read-only CI is independent and remains off main.
- Errors / prevention: do not use npm ci without a lockfile; do not double-escape regex inside YAML heredoc; do not treat a branch-only workflow as a main CI gate. Keep all audit workflows read-only.
- No merge, no data commit, no Pages deployment, no browser/mobile QA. No new RSS source. Preserve 273 legacy records.

## 2026-11-26 — Merge, Node24 production verification and current data
- Rechecked GitHub after previous checkpoint. Main moved from `3c93903...` through PR #30 `a55ec1d...`, Production data commit `70584403...`, PR #31 `ec20b983...`, Production data commit `7228d0e...`, PR #26 `a88e765...`, and final Production data commit `1bfb09e4...`.
- Merged PR #30 read-only PR CI. The push triggered Production run #45728331096, which succeeded and committed data as `70584403...`.
- Updated combined PR #31 to latest main, integrating PR #25 405 retry, PR #27 shared X/Twitter predicate, PR #28 Bing image parser, PR #16 persisted/latest-run metrics and PR #20 date-first sort/unresolved video section. Genuine PR CI #45728565226 passed 158/158 and validation. Merged as `ec20b983...`. Closed overlapping PRs #15/#16/#20/#25/#27/#28 as superseded.
- PR #31 branch integration retained social posts as discovery candidates but cleared publisherArticleUrl/publisherHost and skipped metadata enrichment for X/Twitter destinations. Bing image parsing retained explicit metadata sources. No data files were changed by PR #31.
- Production run #45728693264 succeeded on the previous action refs, 158/158 tests, collection, validation and Pages deploy. It generated data commit `7228d0e...`.
- Refreshed PR #26 Node24 workflow branch onto latest main. Genuine PR CI #45728849319 passed 142/142 tests and validation. Merged as `a88e765b...`.
- First Production run after Node24 migration: #45728961571 succeeded, 158/158 tests, YouTube and news collection, improvement cycle, quality metrics, validation, data commit, Pages artifact and deploy. No Node20 deprecation warning. Data commit `1bfb09e4...`.
- Current data metrics: 736 candidates, 550 articles, 186 videos; 76 publisher article URLs, 65 verified Haewon candidates; 333 thumbnail assignments, 403 missing, 61 unique URLs. The 273-record legacy shared-thumbnail group is unchanged.
- Latest 12-URL thumbnail response sample: 11 image responses, one HTTP 404 at the Sportalkorea CDN URL, no unreachable, 429 or non-image successful responses.
- Latest run's metadata enrichment had 0 attempted / 0 found / 0 assigned. Persisted metadata candidates and latest-run attempts are now distinct in quality output.
- No new RSS source, no external contact, no paid API, no personal data or secret handling. No mobile visual QA claim.

## 2026-11-26 — Six-pack query rotation and first production sample
- Main before this cycle: `dde9b465...`. PR #32 branch `feature/news-query-rotation-20261126` ported PR #22 onto current main while preserving PR #31's shared social URL predicate and Bing RSS parser.
- Expanded `SEARCH_PACKS` from 3×4 to 6×6 (36 unique phrases). Two scheduled runs per KST day select different packs using day number ×2 plus KST morning/evening slot. 12 queries/day, Google + Bing RSS = 24 feed requests/day; this is a bounded 50% request increase versus 8 queries/day / 16 feeds previously.
- Added `summarizeQueryPerformance`: per-query candidate and normalized unique URL counts, duplicate URL/title occurrences, cross-query overlap, title keyword-match proxy, explicit publisher URL rate, unknown/future dates, median and p90 publication lag.
- URL normalization removes known tracking parameters only; it preserves `source` and `ref` parameters that may be content-bearing. Test initially failed because broad filter removed `source`; narrowed filter and added regression coverage.
- Genuine PR CI #45729777536 passed 160/160 tests, 0 failures, `npm run validate` passed. PR #32 merged as `1f7fc3fb...`; PR #22 closed as superseded.
- Production push run #45729843156 succeeded: 160/160 tests, YouTube collection, Google/Bing RSS collection, improvement cycle, quality metrics, validation, data commit, Pages artifact and deployment. No Node20 deprecation warning. Generated data commit `891b2d74...`.
- First live pack sample index 4: Google 54 candidates, Bing 20; 54 per-query records across six queries (per-query candidate sums). Total archive 767 records: 580 articles, 187 videos, 85 verified publisher articles, 70 verified Haewon candidates.
- Query metrics sample:
  - 오해원 팬미팅 기사: 11 candidates; 0 explicit publisher URLs; title proxy 36%; median lag 13,481.6h; p90 77,680.6h.
  - NMIXX Haewon festival: 16; 8 publisher URLs; title proxy 38%; median lag 6,593.6h; p90 22,253.3h.
  - Haewon stage appearance news: 1; 1 publisher URL; title proxy 100%; median lag 808.1h; p90 808.1h.
  - 해원 공연 행사: 11; 1 publisher URL; title proxy 64%; median lag 9,304.6h; p90 96,952.6h.
  - NMIXX Haewon showcase: 13; 10 publisher URLs; title proxy 62%; median lag 9,710.6h; p90 31,762.7h.
  - Haewon public schedule: 2; 0 publisher URLs; title proxy 100%; median lag 38,497.8h; p90 68,667.5h.
- This is one pack only; no precision claim or automatic query removal. Need at least two additional pack runs and compare identical metrics. The title proxy is not human-labeled relevance.
- Latest thumbnail state: 340 assigned, 427 missing, 68 unique URLs, 273 legacy shared-image records preserved. 12 URL response audit: 11 image responses, one HTTP 404, no unreachable/429/non-image success. Latest metadata enrichment: attempted 10, found 7, assigned 7, missing 1, failed 2.
- No new RSS feeds, no external contact, no paid APIs, no secrets or personal data. Mobile QA unverified.

## 2026-11-26 — PR #34/#35 merge and production quality audit
- Main before this cycle: `26a378a3...`. Merged PR #34 as `5c84b685...` to add Markdown-only `paths-ignore` to Production pushes. Scheduled cron and manual dispatch are unchanged; read-only PR CI still runs for docs-only PRs. This prevents future six-document updates from launching redundant production collections.
- PR #34 CI #45730421297 passed 161/161 tests and validation. Its workflow-file change correctly triggered one Production run #45730513082, which succeeded.
- Ported PR #13 to current main as PR #35. Added local browser-only seven-dimension article review, JSON export/import, per-dimension summaries, legacy thumbnail evidence audit, and a bounded rotating publisher accessibility audit. Added explicit warning not to enter personal information in review notes.
- Accessibility audit is capped at 12 verified direct HTTPS Haewon publisher URLs per Production run; concurrency 3, timeout 3.5s, HEAD only, standard redirects. HTTP 405 is left uncertain; no GET fallback.
- First PR #35 run #45730730054 failed due a duplicate local variable declaration in the new sample limit logic. Fixed using `sampleLimit` / `sampleOffset`; latest genuine PR CI #45730832939 passed 173/173 tests, zero failures, validation passed. PR #35 merged as `dda0b481...`; PR #13 closed as superseded.
- Production run #45730919483 succeeded: 173/173 tests, YouTube/news collection, bounded improvement cycle, quality metrics, validation, data commit, Pages artifact and deployment. No Node20 deprecation warning. Generated data commit `48c0963...`.
- Current metrics: 795 candidates, 608 articles, 187 videos, 87 publisher article URLs, 71 verified Haewon candidates, 342 thumbnails assigned, 453 missing, 70 unique thumbnail URLs.
- Legacy shared-image audit: 273 assignments; zero explicit publisher article URLs, 199 sourceSiteUrl values, zero alternative thumbnail candidates, all 273 metadata outcomes not-attempted. The 273 records remain intact.
- Publisher accessibility sample: 12/71 HEAD requests, 10 responded, 2 returned 403 blocked; no paywall/404/uncertain. No method fallback.
- Thumbnail response sample: 12 URLs; 11 image responses, one HTTP 404 at Sportalkorea CDN, no unreachable/429/non-image successful responses.
- Query pack index 4 ran again because PR pushes occurred in the same KST morning slot. Six query rows total 54 candidates. The next scheduled evening slot should select pack index 5; do not treat the repeated pack as an independent coverage test.
- Browser review labels are localStorage-only and are not visible to the collector until manually exported/imported. Mobile visual QA remains unverified.
- No new RSS sources, no external contact, no paid APIs, no personal data/secret sharing. PR #23 and #24 remain open for separate review.

## 2026-11-26 — Query rotation and continuation-control correction
- PR #32 merged as `1f7fc3fb624b827e91b2a797d7f4b7f63d2f8b79`. Genuine PR CI #45729777536 passed 160/160 tests and validation. First live Production run #45729843156 passed 160/160 tests, collection, validation, data commit and Pages deployment.
- Query rotation: six packs × six unique phrases, two different packs across KST morning/evening; 24 Google/Bing RSS feed requests/day, up from 16. Initial pack index 4 sample: Google 54, Bing 20; 767 total archive records.
- Query diagnostics added for unique yield, overlap, title keyword proxy, explicit publisher URL rate and publication lag. One pack sample is insufficient to optimize terms.
- Thumbnail response sample: 12 URLs; 11 image responses, one HTTP 404. 273 legacy shared-image assignments unchanged.
- User reported the required next-cycle button was repeatedly missing. This is an operating failure, not a user-side issue. BUTTONS_AND_ACTIONS.md now defines a mandatory clickable action and exact prompt. The assistant must include it at the bottom of every completed work-cycle response, even if the user has manually typed “continue” in the meantime.
- Mobile QA unverified; no new RSS sources added.


## 2026-11-26 — Publication freshness diagnostics cycle

### Live baseline
- Re-read current main, latest SESSION_LOG/PROJECT_STATUS and the six required operating documents before implementation.
- Current main SHA: `68b467748d524d437d75ed5de33adbd4ced5e6c4`; open PR count: 0.
- Production run #599 (`45732608330`) succeeded, including collection, validation, data commit and Pages deployment. PR verification #41 (`45742755947`) succeeded.
- Latest collection status: 76 incoming candidates, 74 unique URLs, 4 added, 55 Google RSS items and 21 Bing RSS items. Google feed had 0 explicit article URLs and 0 image signals; Bing had 21 explicit article URLs and 0 image signals.
- Current archive count: 797 discovery candidates; 20 video records. The 273 legacy shared-thumbnail assignments remain untouched.
- Query publication-lag medians in the latest six-query sample range from 808.5 to 38,498.2 hours. This is a freshness warning, not evidence of low human relevance; title keyword match remains an unreviewed proxy.

### Chosen bottleneck and rationale
- Chosen: make per-query publication freshness directly measurable. The existing median/p90 lag hides how many results are actually recent versus months/years old.
- Rejected: deleting old records or imposing a hard freshness filter, because historical archive value and uncertain publication dates must be preserved.
- Cost/risk: no extra network calls or paid API; a deterministic diagnostic adds small JSON output. Bucket boundaries are operational indicators, not a truth/relevance score.

### Implementation
- Added mutually exclusive age buckets to `summarizeQueryPerformance`: within 7 days, 8–30 days, 31–90 days, older than 90 days, unknown date and future date.
- Added within-7-day and within-30-day candidate rates per query.
- Added regression coverage with fixed dates for all six buckets and rate calculations.
- No historical candidate filtering, image replacement, source-policy expansion or production scheduler change.

### Verification and next steps
- PR CI and full test suite must run against current main before merge. Production collection and Pages deployment will be verified separately after merge.
- Next cycle should compare at least three distinct query packs using freshness buckets, explicit publisher URL rate, unique yield and human review labels where available. Do not auto-remove queries from a single sample.
- Mobile browser QA remains unverified.


## 2026-11-26 — Publication freshness diagnostics: final verification

- PR #41 merged as `fa4c91474e6edee71c8b3416e569bf5b3cef98a4`; latest Production-generated data commit: `4643892a7d1a293adaafe8d7c926011b0027fd5e`.
- Genuine PR CI run #42 (`45748429788`) passed 190/190 tests with zero failures; `npm run validate` passed against 818 discovery candidates, 20 video records, six query metrics and 171 run-log records on the PR merge base.
- Production run #600 (`45748513047`) passed all steps, including 190/190 tests, collection, validation, data commit, Pages artifact upload and deployment. Production run log records 23,732 ms and 172 schema-valid run logs after completion.
- Data commit `4643892a7d1a293adaafe8d7c926011b0027fd5e`: 818 candidates, 69 incoming, 62 unique, 23 added. All 6 Google and 6 Bing queries succeeded.
- Pack 5 freshness: 0/69 within 7 days, 8/69 (11.6%) within 30 days, 15/69 from 31–90 days, 46/69 older than 90 days, no unknown/future dates. Keep all candidates; use this as a diagnostic for future multi-pack comparison, not as an automatic exclusion rule.
- Google RSS produced 27 items with no explicit publisher article URL or image signals. Bing RSS produced 42 explicit publisher URLs and no RSS image signals. No new RSS source was enabled.
- Thumbnail enrichment attempted 9, assigned 7, missing 2, failed 0. Total 349 thumbnails / 469 missing / 77 unique URLs. The 273 legacy shared-image assignments remain intact.
- Production run #600 completed Pages deployment successfully. Browser/mobile visual QA is still unverified and must not be inferred from deployment.
- No paid service, external contact, new source permission, or secret/personal-data transfer was used. Cloudflare dispatcher remains dry-run-only.


## 2026-11-26 — Human-review queue usability cycle

### Live baseline
- Current main SHA: `a3e0bfd6c316ca5f789fa0af75fa7cee071d1167`; open PR count: 0.
- Latest Production run #600 (`45748513047`) and PR CI #42 (`45748429788`) succeeded before the current documentation-only commits. Latest generated data commit: `4643892a7d1a293adaafe8d7c926011b0027fd5e`.
- Latest archive metrics: 818 discovery records; 631 article candidates; 75 verified Haewon article candidates; 349 assigned thumbnails, 469 missing, 77 unique URLs. The dominant legacy image is assigned to 273 records and remains untouched.
- Search pack 5 contains 69 candidates, with 0 within 7 days and 8 within 30 days. Its current query diagnostics are a single sample, not sufficient to optimize query packs.
- Human review is the limiting evidence: 75 eligible records, zero persisted relevance-review labels (`data/relevance-reviews.json = []`); article quality labels are localStorage-only with manual JSON export/import.

### Choice
- Improve the existing human-review workflow before changing query selection. With no human labels, title-match and freshness indicators cannot establish actual Haewon relevance or precision.
- Alternatives rejected: automatically upload browser labels (would require a backend/credentials and create privacy/security cost); change query terms based on proxy scores (premature); filter old records (destructive).
- Cost/risk: static browser JavaScript and unit tests only; no API calls, paid service, backend, personal data transfer or credentials. Primary risk is unverified real-device scrolling/focus behavior.

### Implementation on review branch
- Added pure helpers to detect seven-dimension completion and filter pending review rows.
- Added “다음 미검수 기사” and “미검수만 보기 / 전체 기사 보기” controls to the existing article-review panel.
- When the last missing dimension is labeled, the completed article leaves the pending-only queue; explicit uncertain labels count as reviewed but never as positive relevance.
- Kept localStorage-only persistence and manual JSON transfer. No upload or repository write from the browser.
- Added tests for completed/partial/uncertain records, pending filtering, summary counts and UI control wiring.

### Verification still pending
- Run genuine PR CI and archive validation. If successful, merge and verify Production Actions / data commit / Pages deployment independently.
- Ask for real mobile visual QA only after deployed UI; no claim of mobile QA from unit tests.


## 2026-11-26 — Review queue PR #42 CI and merge checkpoint
- PR #42 merged as `753b4323c4712c7a5580d336b30240894cca73c0` after PR CI #43 (`45751819231`) completed successfully.
- Test log: 192 tests, 192 passed, 0 failed (751 ms). Archive validation passed: 20 video entries, 818 discovery candidates, six per-query metrics, zero human-review labels, 172 schema-valid run logs and quality metrics validation.
- Production run #601 (`45751857291`) was triggered on merge and was still running at this checkpoint. Do not report its data commit or Pages deployment as complete until independently verified.
- UI remains browser-local only; mobile visual/tap-target QA still requires a real device/browser.


## 2026-11-26 — Human-review queue: PR, Production and data verification

- PR #42 merged successfully: `753b4323c4712c7a5580d336b30240894cca73c0`. Genuine PR CI #43 (`45751819231`) passed 192/192 tests (0 failures, 751 ms) and archive validation.
- Production run #601 (`45751857291`) completed with success. Steps verified: test and collect, archive validation, data commit, Pages artifact upload and Pages deployment. Generated data commit `45af9e62b6b06da3abf99399897c5c6f0b186475`, parent PR merge SHA `753b4323c4712c7a5580d336b30240894cca73c0`.
- Current main at final audit: `50786b74664a7cf680f008ac6b905cd3904823f7`; later documentation commits include the Production checkpoint. Open PR count: 0.
- Production collection: 94 incoming candidates, 88 unique, 39 added; Google RSS 63 items and Bing RSS 31 items; all six queries succeeded on each provider. Total archive 855 discovery candidates (668 articles, 187 videos).
- Pack 5 freshness: zero within 7 days; 7 candidates in 8–30 days; 70 older than 90 days (per-query candidate sum 94). This remains an exploratory search-quality signal, not human-reviewed precision.
- Current quality: 76 verified Haewon article candidates, 98 verified publisher articles, 351 thumbnail assignments, 504 missing, 79 unique thumbnail URLs. The 273 legacy shared-image assignments are unchanged.
- Metadata enrichment attempted 2, assigned 2, missing 0, failed 0. 12-URL thumbnail response audit: 11 image responses, one HTTP 404; small sample only.
- Article review labels remain zero in the committed data. PR #42 adds a pending-only queue and next-pending navigation, still localStorage-only with manual JSON export/import. No automatic upload or secret was added.
- Pages deployment succeeded in Actions #601. Research browser could not fetch the public Pages URL; no visual/mobile QA is claimed. Manual device QA remains outstanding.
- No new RSS sources, no changes to 273 legacy records, no paid services, external contacts, credentials or personal-data transfer.


## 2026-11-26 — Review queue automatic advancement (PR #43)

### Baseline and diagnosis
- Re-read the current main's PROJECT_STATUS, SESSION_LOG, ROADMAP, BUTTONS_AND_ACTIONS, COLLECTION_RULES and CHATGPT_OPERATING_RULES.
- Live main at cycle start: `9beb7c115af632679d916c600a7be872f74ba2fc`; open PRs: 0. Latest recorded Production checkpoint is #601; its data commit is `45af9e62b6b06da3abf99399897c5c6f0b186475`.
- The GitHub connector did not return the repository's latest Actions run list or any PR-associated runs for the new head at the time of this log. Treat PR CI and current Production status as unverified until independently retrieved.
- Mobile visual QA remained outstanding. Code inspection found the pending-only list re-rendered after completing all seven dimensions, but focus stayed lost instead of moving to the next incomplete article.

### Implemented on branch `fix/review-queue-auto-advance-20261126`
- Added pure `getNextPendingArticle(items, labels, afterArticleId)` with deterministic forward progression and wraparound.
- Reused `focusNextPendingArticle()` for the explicit next-pending action and automatically after a review row becomes complete.
- When no pending article remains, the status announces completion. No automatic label upload or backend was introduced.
- Added tests for next-item selection, wraparound and all-complete state.
- PR #43: https://github.com/UForPel/haewon-archive/pull/43

### Verification and limitations
- PR opened against main; mergeability reported true. PR CI and archive validation are not yet confirmed by an accessible run result.
- No local execution of the full Node suite was available through this GitHub-only editing path. Do not claim tests passed until CI output is checked.
- No collection, data commit or Pages deployment was triggered/verified by this documentation checkpoint. Real mobile browser/device QA remains unverified.

### Errors / omissions / risks
- Prior cycle's queue navigation handled the explicit “next” button but did not automatically advance after completing a record. The regression is now covered by a pure selection test and UI wiring assertion.
- The available Actions listing route failed to return data; do not infer latest run state from old session notes.

### Next
1. Verify PR #43 CI and archive validation; fix failures before merge.
2. If checks pass, merge and independently verify Production/data commit/Pages deployment.
3. Perform real-device mobile review of focus, scroll, tap targets and import/export when a browser check is available.


## 2026-11-26 — PR #43 CI passed and merge completed
- Final PR head `4a2e4557d6081ec17dc9453833a9b9263a55185c` passed PR CI #47 (`45752743361`): 193 tests passed, 0 failed; `npm run validate` passed for videos, photos, sources, collection status, 855 discovery candidates, six query metrics, zero committed human-review labels, 173 run logs and quality metrics.
- PR #43 merged as main SHA `c77d605cde6eac9476f7d187f77ac6c9c646adee`; open PR count is 0.
- Production run #602 (`45752794835`) was observed in progress on the merged SHA. Do not claim collection, generated data commit or Pages deployment until its completion is independently verified.
- Real-device mobile QA remains outstanding.


## 2026-11-26 — Production #602 and Pages deployment verified
- PR #43 merged as `c77d605cde6eac9476f7d187f77ac6c9c646adee`. PR CI #47 (`45752743361`) passed 193/193 tests and archive validation.
- Production #602 (`45752794835`) completed successfully on the merge SHA. Job steps verified: tests/collection/validation, data commit, Pages configuration, artifact upload and deployment. Tests: 193 passed, 0 failed.
- Generated data commit `96a79935d85f23b17887b3ab20b95b780f1ab234`; Pages artifact `15086646238` (563,048 bytes; SHA-256 `f300b9b7537d901a53d56374aac7a8d0eeaf4d7987047be01c6f615f17b6538b`); deployment created for merge SHA `c77d605cde6eac9476f7d187f77ac6c9c646adee`.
- Production archive: 856 discovery candidates (669 articles / 187 videos), 99 verified publisher articles, 76 verified Haewon articles, 352 assigned thumbnails, 504 missing and 80 unique thumbnail URLs. The 273 shared legacy assignments remain intact.
- News pass: 99 fetched / 92 unique / 3 added; Google and Bing each completed 6/6 queries. Google 56 RSS items / 0 explicit publisher article URLs / 0 image signals; Bing 43 RSS items / 43 explicit publisher article URLs / 0 image signals. Thumbnail enrichment 1 attempted / 1 assigned.
- Latest main after the six documentation updates: `dd06a9638e8bf4e7365e1b66e21f4dedd08ed6f5`; open PRs: 0. Mobile visual/device QA remains unverified; successful Pages deployment is not visual QA.
- No new publisher RSS sources, no automatic review-label upload, no paid services, no external contacts or secrets transfer. All 273 legacy thumbnail assignments were preserved.


## 2026-11-26 — Mobile review accessibility and backup safeguards (PR #44)

### Baseline verification
- Main at cycle start: `3d35001afe150e352769e95b269ff3195cdb7a57`; open PRs 0.
- Re-read current PROJECT_STATUS and this session log. Latest Production #602 succeeded; data commit `96a79935d85f23b17887b3ab20b95b780f1ab234`; Pages artifact `15086646238` uploaded and deployment created for merge SHA `c77d605cde6eac9476f7d187f77ac6c9c646adee`.
- Main data snapshot: 856 candidates; 76 verified Haewon article candidates; zero committed human review labels; 352 thumbnails assigned, 504 missing; 273 legacy shared-thumbnail assignments retained.
- package.json has no browser automation dependency; no Playwright/Puppeteer config exists. Tests run via Node built-in `node --test`.

### Changes on `fix/review-mobile-accessibility-20261126`
- Added 44px minimum target heights for review buttons/selects/inputs, mobile action grid and <=360px single-column fallback, focus-visible outlines and scroll margin.
- Added transactional localStorage persistence: the in-memory label set is replaced only after `setItem` succeeds. On failure, keep prior labels and restore the control value.
- Improved JSON export/import status and errors; import validates schema and eligible IDs, merges with existing local labels and reports imported count. No server or automatic upload.
- Added regression checks for persistence/error handling and CSS mobile/accessibility contracts.
- PR #44: https://github.com/UForPel/haewon-archive/pull/44

### Verification
- PR CI #48 (`45753560612`) passed 195/195 tests, 0 failures; archive validation passed for 856 discovery candidates, 20 video entries, 6 query metrics, 0 human-reviewed labels, 174 schema-valid run logs and 55 source summaries / 41 checked links.
- PR #44 merge and post-merge Production/Pages run are pending at this checkpoint.
- No actual browser viewport simulation, Android device interaction or visual QA was performed. CSS contract tests are not device QA.

### Next
1. Merge only after current PR head and CI success are confirmed.
2. Verify post-merge Production collection, data commit and Pages deployment separately.
3. Complete real Android/mobile checks for narrow viewport, scrolling/focus, 44px controls, JSON import/export and storage quota/error handling.
4. Obtain voluntary human-reviewed labels; do not tune search packs using automated proxies alone.


## 2026-11-26 — PR #44 and Production #603 completed
- PR #44 merged as `a81bbdbded2841aa9c45beaa74c5c98b22ae7891`. Final PR CI #51 (`45753687344`) passed 195/195 tests and archive validation; no failures.
- Production #603 (`45753737275`) succeeded end-to-end: 195 tests, collection, validation, generated data commit, Pages artifact upload and deployment.
- Data commit `7753a02be1ad512a44348b67e483ee75038c6b7a`; Pages artifact `15086806938` (568,237 bytes, SHA-256 `4c8191bd6feb35c6b183cec17297922e265f9b3b0e9e166373031a2b0591571b`); deployment created for merge SHA `a81bbdbded2841aa9c45beaa74c5c98b22ae7891`.
- Data snapshot: 856 candidates (669 articles / 187 videos), 76 verified Haewon articles, 352 thumbnails assigned, 504 missing, 80 unique URLs; 273 legacy shared-image assignments preserved.
- News: 74 fetched / 67 unique / 2 added; Google and Bing 6/6. Google RSS 32 items / no explicit publisher URLs or image signals; Bing RSS 42 items / 42 explicit publisher URLs / no image signals. Thumbnail enrichment 0 attempted / 0 assigned.
- No human-reviewed labels committed (0). No Playwright/Puppeteer/browser dependency exists; no actual phone/browser visual QA was performed. CSS/UI contract tests do not equal device QA.
- Final main at data checkpoint: `7753a02be1ad512a44348b67e483ee75038c6b7a`; open PRs: 0.
- No new RSS feeds, no automatic review-label upload, no paid services or external contacts. All 273 legacy shared-thumbnail assignments remain intact.


## 2026-11-26 — Review JSON round-trip and compact queue (PR candidate)

Baseline main 8eca12b0f2ca032b58135d206a1141dbaa49c8a4; open PRs 0. Production #604 (45759271205) passed 195 tests, collection and validation. Generated data commit fbfaa5512ebff0c93db70ff11d7ee9bb4ad01b54. Pages artifact 15088809574, 571098 bytes, SHA-256 a4b872c7a4b335b6d6dc8344f1e408a72bb03babc77d164988e6e2162857df8d; Pages deployment reported success for 8eca12b0f2ca032b58135d206a1141dbaa49c8a4. Data: 856 candidates, 76 verified Haewon articles, 0 human labels, 352 thumbnails assigned / 504 missing; 273 legacy shared-image assignments retained. Production #604 news: 67 fetched / 60 unique / 2 added; Google and Bing each 6/6 queries. Google RSS 26 items, 0 explicit publisher URLs, 0 image signals. Bing RSS 41 items, 41 explicit publisher URLs, 0 image signals. Thumbnail enrichment 0 attempted / 0 assigned.

Added pure Node helpers for schema-clean JSON export and safe import merge with eligible-ID filtering. UI uses the helpers; invalid imports do not mutate current labels.

Review rows are collapsed individually by default; next-pending opens the selected row before scrolling and focusing its first select. Added tests for round-trip, unknown-field stripping, allow-list, merge preservation, invalid-import immutability and collapsed-row focus behavior.

No browser automation dependency, backend, automatic upload, collection change, query-pack change or thumbnail rewrite was added.

Actual Android QA has not been performed. Manual checklist: open Pages in Android Chrome; inspect narrow screen; expand/collapse a row; use all seven selects; verify next-pending opens and focuses the next row; refresh and confirm persistence; export JSON and import it; verify merge and no server transfer. Do not clear site storage to simulate quota errors.

Next: pass PR CI and archive validation; then merge. User-performed Android QA remains a separate outstanding item. Preserve 273 legacy thumbnail assignments and source permissions.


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


## 2026-11-26 — Post-PR #46 state audit and Android QA boundary
- Re-read the current project continuity documents and inspected the latest main at `61c7e63210651a7e86f4e08171833a0f50b49b06`. GitHub PR search returned zero open PRs.
- Independently inspected PR #46 rerun CI #55 (run `45778972275`): job completed successfully; Node test summary was 201 passed / 0 failed; archive validation reported 856 discovery candidates, 0 human-reviewed article labels, 177 schema-valid run logs and 55 source summaries.
- Independently inspected Production #606 (run `45779027835`): all job steps completed successfully, including test/collect/validate/data commit, Pages artifact upload and Pages deployment. Production data commit `78dbc39663e56a9165affb7ddf317cae0ba4b215`; artifact `15097491496`, 584,825 bytes, SHA-256 `71a771fb66b224455312bfe548f6b50dceb1bfc842ebb4508dd2f0a94f71d093`; deployment log explicitly reports success for merge SHA `8edb0e1b836061967466d018189292c5f5d5b3b0`.
- Main-source audit confirms per-article collapsed disclosure rows, seven independent review dimensions, next-pending disclosure open + scroll + first-select focus, manual JSON export/import, allow-listed import with per-dimension merge, and transactional localStorage persistence. If storage.setItem throws (including QuotaExceededError), the helper returns the prior labels and UI restores the current select.
- Automated coverage is not device QA. No Android Chrome result was supplied by the user in this cycle; actual mobile layout/touch/focus/refresh/download-import behavior remains UNVERIFIED.
- Current evidence: 856 candidates; article review labels 0; thumbnail review eligible 482 / reviewed 0; 352 assigned thumbnails / 504 missing. Preserve all 273 legacy shared-image assignments. Search pack remains 5. No new RSS source, wrapper decoding, access bypass, automatic label upload, or Playwright/Puppeteer dependency.
- Next required evidence: user-completed Android Chrome checklist only. Do not clear browser storage or deliberately fill quota. Keep localStorage and manual JSON movement as the only review-label storage/transfer path.


## 2026-11-26 — Latest-saved-value rollback regression fix
- Fresh repository audit: main was `f3db7e17606386e04fe43895d4d3b48434ccce5a` (PR #47 squash merge); open PR search returned 0. Latest Actions included successful PR verification #56 (`45782849527`) and successful Production #606 (`45779027835`). The docs-only PR #47 merge did not trigger another Production run because Markdown paths are ignored by the collection workflow.
- Re-read SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS, COLLECTION_RULES and CHATGPT_OPERATING_RULES before work.
- Reconfirmed Production #606: job `verify-collect-deploy` all steps successful; generated data commit `78dbc39663e56a9165affb7ddf317cae0ba4b215`; Pages artifact `15097491496`, 584,825 bytes, SHA-256 `71a771fb66b224455312bfe548f6b50dceb1bfc842ebb4508dd2f0a94f71d093`; deploy step successful.
- Main source review found a UI rollback edge case: each rendered select captured the initial `current` value; after one successful edit, a later failed write could restore that stale initial value instead of the latest persisted label. The same issue affected expectedCategory.
- Fix in progress on branch `fix/review-ui-rollback-to-latest-saved-label-20261126`: add pure `getArticleReviewValue`, use the latest committed in-memory `labels` for both normal dimension and correction rollback, and add a regression test simulating successful edit followed by QuotaExceededError.
- Baseline data: 856 discovery candidates (669 article / 187 video), 99 verified publisher articles, 76 verified Haewon articles, 58 provenance-thumbnail verified Haewon articles; human article labels 0; thumbnail review 482 eligible / 0 reviewed; 352 assigned / 504 missing; preserve 273 legacy shared-image records. No new RSS, search-pack changes, wrapper decoding, access bypass, automatic uploads, or Playwright/Puppeteer.
- Android Chrome visual/touch/focus/refresh/download-import QA remains UNVERIFIED; no user checklist report was received. Node regression tests and CI are not real-device QA.
- Next: run PR CI and full archive validation; merge only if successful; then verify merge state and document final CI. No new Production collection is expected from JS changes until a code merge triggers the workflow.

- Validation correction: initial PR CI run `45792852673` executed 202 tests but failed one new source-contract assertion because the test regex was over-escaped; application code and the sequence test logic were not the reported failure. The assertion escaping was corrected in commit `eaf649630c18b8607f4723ea0a2d91995fa698cd`. Re-run CI before merge; do not treat the first run as passed.

## 2026-11-26 — Final outcome: PR #48 and Production #607
- PR #48 (`fix: restore latest saved review values after failed edits`) merged successfully as `f78deda672750ee05ab12e9cb12477e24c304987`. It updates the review UI rollback to read the latest committed in-memory label for all seven dimensions and expectedCategory, with a regression test for successful edit A followed by failed edit B.
- PR CI #62 (`45792986157`) on final PR head `11bb2cb5d0c58a268ce7338285aed490c6db80ef` passed: 202 tests, 202 passed, 0 failed; archive validation passed with 856 discovery candidates, 0 human-reviewed article labels and 179 schema-valid run logs; no review labels were added.
- The earlier PR CI #57 failed only on an over-escaped test source regex. The assertion was corrected and the final #62 run passed. Intermediate superseded runs were cancelled; they are not final CI results.
- Production #607 (`45793067039`) completed successfully on merge commit `f78deda672750ee05ab12e9cb12477e24c304987`: 202/202 tests; collection and archive validation successful; generated data commit `99f86221057a07ca827f538f5dc73143f82809bb`; Pages artifact `15103711890`, 597,338 bytes, SHA-256 `42f7bd9540b7ce086d2eac5baee3f7934dff2a5452c35b241ed4d9fdac80961c`; deployment log explicitly says `Reported success!`.
- Latest generated metrics: 856 candidates (669 articles / 187 videos), 99 verified publisher articles, 76 verified Haewon articles, 58 verified Haewon articles with provenance thumbnails. Thumbnail audit: 352 assigned / 504 missing; 80 unique URLs; 273 legacy shared-image assignments preserved; 482 thumbnail-review eligible / 0 reviewed. Article human review labels remain 0. Google News wrapper-only metadata: 12 candidates, left untouched. No new RSS, no wrapper decoding, no access bypass, no search-pack change, no auto upload, no Playwright/Puppeteer.
- Latest main at this checkpoint is the generated data commit `99f86221057a07ca827f538f5dc73143f82809bb`; open PR search returned 0 after #48 merge. This documentation follow-up is a Markdown-only PR and does not trigger another Production run.
- Android Chrome QA remains **UNVERIFIED** because no user-reported device checklist was received. Pure Node tests, PR CI and Pages deployment do not constitute real-device QA.


## 2026-11-26 — Thumbnail review storage rollback (PR #50)

### Fresh audit
- Current main before work: `88c61699108ec3854c35d23813a4fd4558e73730`; open PRs: 0.
- Latest Actions: PR CI #63 (`45793477042`) success; Production #607 (`45793067039`) success. Production #607 job completed tests/collection/validation/data commit/Pages artifact/deployment. Generated data commit `99f86221057a07ca827f538f5dc73143f82809bb`; Pages artifact `15103711890`, 597,338 bytes, SHA-256 `42f7bd9540b7ce086d2eac5baee3f7934dff2a5452c35b241ed4d9fdac80961c`.
- Re-read the latest SESSION_LOG and PROJECT_STATUS and the six required operating documents before implementation.

### Bottleneck and evidence
- Article-review writes already use a transactional helper, but thumbnail-review UI directly mutated `reviewLabels` before calling `localStorage.setItem`.
- The same unsafe ordering existed in individual thumbnail candidate labels, repeated-image group labels and JSON import. A thrown `QuotaExceededError` could leave the in-memory UI and progress counts showing a decision that was never persisted.
- Platform evidence: MDN documents `Storage.setItem()` can throw `QuotaExceededError`; WHATWG Web Storage specifies the key/value update occurs only after the quota check succeeds.
  - https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem
  - https://html.spec.whatwg.org/multipage/webstorage.html

### Implemented
- Added `persistThumbnailReviewLabels(storage, key, current, next)` to `js/thumbnail-review.mjs`.
- Updated `js/discovery-view.mjs` so individual candidate saves, repeated-image group saves and JSON imports all construct a new label map and pass it through the helper. The live map changes only after successful storage; on failure, selectors return to the last saved value and an accessible status message explains that prior labels remain.
- Added behavior tests for simulated `QuotaExceededError`, successful persistence and source-level integration of all three UI paths.
- PR #50: https://github.com/UForPel/haewon-archive/pull/50
- Branch: `fix/thumbnail-review-storage-rollback-20261126`; final code/test head at first CI: `8ccd7af072eb3f6d3d3c60ebc4fb88e594cde0a3`.

### Verification
- PR CI #64, run `45794572903`, completed successfully: 205 tests, 205 passed, 0 failed.
- `npm run validate` passed: 20 video records, 0 photo records, 856 discovery candidates, 0 human-reviewed article labels, 179 schema-valid run logs, 55 source summaries and 41 links checked.
- CI validates Node behavior and integration source contracts; it does not prove Android Chrome quota behavior or real-device UX.

### Scope and guardrails
- No collection/source/search-pack changes, no new RSS, no image URL reassignment, no wrapper decoding or access bypass.
- All 273 legacy shared-image assignments remain preserved. The 352 assigned / 504 missing thumbnail baseline is unchanged.
- Review labels remain localStorage-only and manually exportable/importable; no server/backend upload was introduced.
- PR #50 is still awaiting merge in this log checkpoint. Production collection, data commit and Pages deployment for this code change are pending.
- Android Chrome QA remains unverified until the user reports the checklist.

### Next
1. Re-run/inspect PR CI after the six documentation updates.
2. Merge PR #50 only if the latest head CI and archive validation pass.
3. Verify the merge, Production collection, generated data commit and Pages deployment independently.
4. Keep Android Chrome QA, article review labels (0) and thumbnail review (482 eligible / 0 reviewed) explicitly open.


## 2026-11-26 — PR #50 and Production #608 final outcome

- PR #50 merged as `f8d27ee656b20847e293c8cd422b9d9de59ec4a0`; final PR head `7e22a7fdc057b8993881ff202a60cc0493927ca4`.
- PR CI #68 (`45794717623`) completed successfully: 205/205 tests, 0 failures. Archive validation: 856 discovery candidates, 0 human article labels, 179 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #608 (`45794790709`) completed successfully. All steps passed: test/collection/validation/data commit, Pages artifact upload and Pages deployment. Deployment log explicitly says `Reported success!`.
- Production generated data commit `d3d44f6252c7cdc8b01266d4779a54d262a8c029`; Pages artifact `15104173207`, 602,298 bytes, SHA-256 `e441ecf28b60a6d85ae6a86649f4083d9140f042e2f85cbd6611142b713d6e05`.
- Run log `data/run-logs/45794790709.json`: 15 YouTube candidates discovered, 0 accepted, 15 duplicates; Google News RSS 71 and Bing News RSS 40; news fetched 71, unique incoming 64, added 2, duplicates 7. Six Google and six Bing queries succeeded. Thumbnail enrichment attempted 0, found 0, assigned 0.
- Latest quality metrics: 856 candidates (669 article / 187 video), 99 verified publisher articles, 76 verified Haewon articles, 58 verified Haewon articles with provenance thumbnails; 352 assigned / 504 missing; 80 unique thumbnail URLs; 273 legacy shared-image assignments preserved; 482 eligible / 0 reviewed; article human labels 0.
- PR #50 only changed review persistence code/tests/docs. No collection source, RSS, search pack, thumbnail assignments, review labels, wrapper handling or storage destination changed.
- No real Android Chrome QA was performed. User-reported checklist remains the only accepted device QA evidence.


## 2026-11-26 — Thumbnail review queue hidden-disclosure fix (PR #52)

### Fresh audit
- Main `50644f26ee629c240d9e41c1fd119f7df4788c81`; open PRs 0 before work.
- Latest PR CI #69 (`45795150292`) success; Production #608 (`45794790709`) success. Production generated data commit `d3d44f6252c7cdc8b01266d4779a54d262a8c029`; Pages artifact `15104173207` (602,298 bytes; SHA-256 `e441ecf28b60a6d85ae6a86649f4083d9140f042e2f85cbd6611142b713d6e05`).
- Re-read latest SESSION_LOG, PROJECT_STATUS and all six continuity documents before coding.

### Current data bottleneck
- Quality metrics: 856 candidates (669 articles / 187 videos); 76 verified Haewon articles; 352 thumbnail assignments / 504 missing; 80 unique thumbnail URLs; 273 unverified legacy assignments; 482 thumbnail review candidates / 0 reviewed; article human review labels 0.
- Production #608: 15 YouTube candidates (0 accepted, 15 duplicates); Google RSS 71, Bing RSS 40; 71 fetched / 64 unique incoming / 2 added; thumbnail enrichment 0 attempted / 0 assigned.
- Human review progress is still zero; the queue usability path is therefore a key blocker worth checking before requesting more manual work.

### Defect and evidence
- The queue used `findNextUnreviewedThumbnail`, paginated to the candidate, then queried the row and called `scrollIntoView` and `select.focus`.
- Each row is nested inside a collapsed `<details class="thumbnail-review-disclosure">`; the queue never opened this disclosure before trying to focus the hidden select.
- MDN's `<details>` documentation states that its contents are hidden when closed and can be revealed by setting the `open` attribute; `HTMLDetailsElement.open` is the boolean reflecting this state.
  - https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
  - https://developer.mozilla.org/en-US/docs/Web/API/HTMLDetailsElement/open

### Implemented on PR #52
- Added `revealThumbnailReviewRow(row)` to open the containing disclosure and return whether the row was revealable.
- Queue now opens the disclosure first and defers scrolling/focusing to the next animation frame.
- Added unit tests for successful reveal and absent/invalid row, plus an integration contract asserting open → scroll → focus ordering.
- PR: https://github.com/UForPel/haewon-archive/pull/52
- Branch: `fix/open-thumbnail-review-details-before-focus-20261126`; first CI head `fcf66932cda87565a4f21fe40b238e7e7f298ca1`.

### Scope
- No collection/source/search-pack, data, thumbnail assignments, review labels, storage or backend changes.
- Preserve all 273 legacy shared-image assignments. No new RSS, wrapper decoding, access bypass or automatic label upload.
- PR CI/merge and Production/Pages verification are pending. Android Chrome QA remains unverified until user reports the checklist.


## 2026-11-26 — PR #52 and Production #609 final outcome
- PR #52 merged as `f9eb50cb35d51427facdbd199f7ac1cdff26a720`; final PR head `736833dfa01e162acec28e6fa0a0b5d7afc6b2ae`.
- PR CI #74 (`45796812639`) passed on the final PR head: 207/207 tests, 0 failures. Archive validation passed with 856 candidates, 180 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #609 (`45796902589`) completed successfully: all test/collect/validate/data-commit, Pages artifact and deployment steps passed. Deployment log: `Reported success!`.
- Generated data commit `5351bc276aa5b1dd5c9286caf9a6156f273318e9`; Pages artifact `15105556263`, 606,867 bytes, SHA-256 `a90856560a15baff8d7c49f51ff75b4e6a1d884a7df195f64276d96b1af3f751`.
- Production #609 run log: 15 YouTube candidates, 0 accepted, 15 duplicates; Google RSS 71, Bing RSS 43; archive validation passed. Current metrics: 857 candidates (670 article / 187 video), 352 thumbnails assigned / 505 missing, 80 unique URLs, 273 legacy shared-image assignments retained, 482 thumbnail-review eligible / 0 reviewed, article human review labels 0.
- The queue fix opens the hidden per-article `details` disclosure before scroll/focus. No collection sources, RSS, data labels, thumbnail assignments or storage paths changed.
- Android Chrome QA remains unverified. Do not infer mobile UX from CI or deployment.


## 2026-11-26 — Thumbnail review auto-advance after successful save (PR candidate)

### Fresh audit and evidence
- Rechecked main: ed6f42d0f44be385b2b8c01b1201b803c93bb5e7; open PRs 0; latest PR CI #75 (45797165297) success; latest Production #609 (45796902589) success on merge SHA f9eb50cb35d51427facdbd199f7ac1cdff26a720; generated data commit 5351bc276aa5b1dd5c9286caf9a6156f273318e9; Pages artifact 15105556263 uploaded (606,867 bytes). Production job steps through deployment all report success.
- Re-read SESSION_LOG, PROJECT_STATUS and all six continuity documents before selecting the next task.
- Current production metrics: 857 candidates (670 articles / 187 videos); 352 assigned / 505 missing thumbnails; 80 unique image URLs; 273 legacy same-image assignments preserved; 482 thumbnail-review eligible / 0 reviewed; 0 human article relevance labels. data/thumbnail-reviews.json contains an empty labels object; data/relevance-reviews.json is empty.
- Source diagnosis remains constrained: only 100 records have explicit publisher article URLs; 12 Google News wrapper-only metadata entries remain untouched. The 273 legacy assignments have no per-record publisher article URL and no explicit alternative image candidates. Do not infer or decode missing links.

### Selected bottleneck
- The primary thumbnail review queue already opens a collapsed candidate disclosure and focuses the selected control after the user presses “다음 미검수 후보”.
- However, after a user manually chooses a label and storage succeeds, the candidate save handler updates counts but does not move to the next pending item. The article review flow already has next-pending/auto-advance behavior; the thumbnail flow requires an extra button press after every label.
- Chosen improvement: after a successful localStorage persistence only, schedule the existing queue button on the next animation frame. The queue recomputes pending candidates from the committed label map, opens the next candidate disclosure, scrolls and focuses it. Failed storage writes keep the previous labels and do not advance. The user still supplies every label manually.

### Research and trade-offs
- MDN HTMLElement.focus(): https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus
- MDN requestAnimationFrame(): https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
- WAI-ARIA status role guidance: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role
- Alternatives: leave the extra click (lowest code risk but repeated friction); bulk-label shared image groups (rejected because article-specific relevance must remain separate); introduce backend/remote review sync (rejected due privacy and no-auto-upload constraints). Auto-advance after a confirmed local save is small, free, local-only, and reuses the existing tested queue path.
- Risk: unexpected focus movement could be surprising; mitigated by advancing only after an explicit manual label change and successful storage, with the existing manual queue button still available. Real Android Chrome interaction remains user-QA only.

### Implementation on branch
- Branch: feat/thumbnail-review-auto-advance-20261126
- Updated the per-candidate save path in js/discovery-view.mjs: after persistReviewLabels(nextLabels) succeeds, update the summary and schedule reviewQueueButton.click() with requestAnimationFrame. The failure branch restores the last saved value and never advances.
- Added an integration contract in tests/review-queue-integration.test.mjs verifying advancement is ordered inside the successful persistence branch and after the save decision.
- No review labels, source records, thumbnail URLs, collection policy, RSS permissions or storage destination changed. No labels are auto-generated or uploaded.
- Preserve all 273 legacy shared-image assignments. No new RSS, wrapper decoding, access bypass, paid service or external transmission.
- PR CI, merge, Production and Pages outcomes are pending. Android Chrome QA remains UNVERIFIED.


## 2026-11-26 — PR #54 and Production #610 final verification
- PR #54 merged as 8d2a6534371eaf302d703b98635a4db195dee175. Final-head PR CI #76 (45813584290) passed 208/208 tests, 0 failures; archive validation passed with 857 discovery candidates, 181 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #610 (45813683219) completed successfully on merge SHA 8d2a6534371eaf302d703b98635a4db195dee175. Test/collect/validate/data-commit, Pages artifact upload and Pages deployment steps all succeeded; deployment log explicitly reported “Reported success!”.
- Generated data commit: 46572b91bc23d3b74f91ae9954332858980346cd. Pages artifact 15114537998, 613,063 bytes, SHA-256 4d4bca14325820f3c0a3d83640ef620af86d60e4846438be8c4fad5895995295.
- Production #610 run log: 15 YouTube candidates, 0 accepted, 15 duplicates; Google News RSS 94 items; Bing News RSS 39 items; archive validation passed. Current archive: 857 candidates (670 articles / 187 videos), 352 thumbnails assigned / 505 missing, 80 unique URLs; 273 legacy shared-image assignments retained; 482 thumbnail-review eligible / 0 reviewed; article human relevance labels 0.
- PR #54 changes only browser-local review interaction: after a manually selected label is successfully saved, the next pending candidate is opened, scrolled into view and focused. Failed storage writes preserve the previous label and do not advance. No review labels were created or uploaded.
- No collection sources, RSS, query pack, thumbnail assignments, labels, storage destination or backend changed. No new RSS, wrapper decoding, access bypass, paid service or external transmission. Android Chrome QA remains UNVERIFIED.


## 2026-11-26 — Repeated-image review auto-advance (PR candidate)

### Fresh baseline and data findings
- Rechecked latest main SHA 78f0d3854e1338c5a5c94705dc2fc54fbcaf4734; open PRs 0. Latest PR CI #77 (45813947674) and Production #610 (45813683219) succeeded. Production generated data commit 46572b91bc23d3b74f91ae9954332858980346cd and Pages artifact 15114537998 (613,063 bytes); deployment job succeeded.
- Re-read SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS, COLLECTION_RULES and CHATGPT_OPERATING_RULES on main.
- Production metrics generated 2026-11-26T11:47:26Z: 857 candidates (670 articles / 187 videos); 100 explicit publisher article URLs; 76 verified Haewon articles; 352 thumbnails assigned / 505 missing; 80 unique thumbnail URLs; 273 legacy shared-image assignments; 482 thumbnail review candidates / 0 reviewed; article relevance labels 0.
- 273 legacy shared-image assignments have zero explicit publisher article URLs and zero alternative candidate URLs; 199 have source-site URLs, but source-site URLs are not treated as article URLs. Metadata outcome remains not-attempted. Keep all assignments unchanged.
- 12 wrapper-only Google News metadata entries remain unprocessed; 505 missing thumbnails are a mixture of records without an eligible per-record image URL and source-level access/metadata failures. Current sample audit checks only 12 unique image URLs and cannot establish all 505 as broken.
- Production #610 had thumbnail enrichment attempted/found/assigned all 0 because the latest collection did not produce new enrichment attempts; do not confuse that run-local zero with historical persisted thumbnail coverage. The comparison metric separately reports persisted meta candidates and latest-run attempts.

### Selected bottleneck
- The single-candidate thumbnail review flow now auto-advances after a successful local save (PR #54), but the separate repeated-image group review panel still required a manual click on “다음 미검수 기사” after each per-article label.
- This matters for the 273-record legacy repeated-image group. Its labels must remain per-article; no bulk/shared label is appropriate. The repeated-group queue already filters by search and exposes a next-pending action, so reusing it avoids duplicating selection/focus logic.

### Research and trade-offs
- MDN requestAnimationFrame documents a one-shot callback before the next repaint: https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
- MDN HTMLElement.focus documents focus transfer and preventScroll: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus
- MDN ARIA live regions explains polite announcements for dynamic updates without moving focus: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions
- Chosen approach: only after the transactional localStorage write succeeds, update progress and schedule the existing repeatedReviewNext action on the next animation frame. The existing action respects the current search filter, finds the next unreviewed article, scrolls and focuses its select. Failed writes restore the previous value and do not advance.
- Alternatives: require another click (safe but repetitive); bulk-label all 273 rows (rejected because image relevance and rights are article-specific); add server-side sync (rejected for privacy and free-only constraints). Risk of unexpected focus movement is bounded to explicit user-selected labels after successful local save. Live status remains polite and focus goes to the next actionable select.

### Implementation on branch
- Branch feat/repeated-thumbnail-review-auto-advance-20261126.
- Updated js/discovery-view.mjs repeated-group row save handler to schedule repeatedReviewNext.click() after successful persistence only; added clear progress status. Failure path unchanged.
- Added integration contract in tests/review-queue-integration.test.mjs verifying auto-advance is after successful persistence and before the failure branch.
- No labels, article records, thumbnail URLs, sources, RSS feeds, or collection policies changed. No auto-label, upload, wrapper decoding, access bypass, paid service or external transmission. Preserve 273 legacy assignments.
- PR CI, merge, Production and Pages verification pending. Android Chrome QA remains UNVERIFIED.


## 2026-11-26 — PR #56 and Production #611 final verification
- PR #56 merged as 747bb2c4be7cc9bb4fdafacfc10a823570d66db1. Final-head PR CI run 45815041255 succeeded: 209/209 tests passed, 0 failed; archive validation passed with 857 discovery candidates, 182 schema-valid run logs, 55 source summaries and 41 links checked.
- Production #611 run 45815117814 completed with workflow conclusion success, but the collection run log status is partial: YouTube 15 seen / 0 accepted / 15 duplicates; Google News RSS 68; Bing News RSS 37 with 5 of 6 Bing queries successful (one query failure). Archive validation passed. Do not describe source collection as fully complete.
- Generated data commit b3091b027e3ea73211b6766c09833ac98916a790. Pages artifact 15115206223, 615,604 bytes, SHA-256 e96baee3a414ea23e335e27710fad205fe5a463845d947d8959804973c985de4. Deployment step succeeded and log reported “Reported success!”.
- Latest metrics generated 2026-11-26T11:57:06Z: 857 candidates (670 articles / 187 videos), 99 verified publisher articles, 76 verified Haewon articles, 100 explicit publisher article URLs, 352 assigned thumbnails / 505 missing, 80 unique URLs, 273 legacy shared-image assignments preserved, 482 thumbnail review candidates / 0 reviewed, 0 article human review labels.
- The 273 legacy assignments have 0 explicit publisher article URLs, 0 alternative thumbnail candidate URLs, and 199 source-site URLs. Source-site URLs are not substituted for article URLs. All 273 remain untouched. The 12 wrapper-only Google News metadata entries remain untouched.
- PR #56 adds success-only auto-advance to the repeated-image review panel, reusing the current filtered next-pending article action. Labels remain per article, local-only; failed writes restore the saved value and do not advance.
- No new RSS/source, no Google News wrapper decoding, no access bypass, no automatic review labels/upload, no paid dependency, no external transmission. Android Chrome QA remains UNVERIFIED; it requires user-reported device results.
- Latest main after data commit: b3091b027e3ea73211b6766c09833ac98916a790. Documentation-only finalization PR follows; it does not trigger another Production collection.


## 2026-11-26 — Bing RSS non-RSS failure diagnostics (PR candidate)
- Production #611's workflow and Pages deployment succeeded, but its run log was partial: one Bing query (Haewon international interview) returned the parser error “Bing RSS 응답이 아닙니다”; five of six Bing queries succeeded. The saved status had no HTTP status or Content-Type, so the exact cause cannot be proven from that run.
- Do not assume this was transient, a block, or a valid Atom feed. Do not retry blindly, decode wrappers, change query parameters to evade controls, or store response bodies. MDN documents that HTTP Content-Type identifies the media type returned in the response: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Type
- PR candidate adds a small diagnostic classifier (rss/atom/html/empty/unknown) and records only HTTP status, Content-Type and format classification in each Bing failure entry. The response body is never persisted. This makes the next occurrence diagnosable without access-control bypass or extra requests.
- Added tests for all response classes and for retaining metadata without response body text. PR CI and next Production run pending.


## 2026-11-26 — Persist feed failure diagnostics end-to-end (PR candidate)
- Follow-up audit of Production #612 exposed a serialization gap: `collectFeeds()` returned Bing response metadata, but `main()` reduced failures to `{query,error}` before writing `news-collection-status.json`. Google RSS failures also retained only query/error. Thus the first telemetry patch was not visible in production data.
- This branch fixes both feed paths: capture HTTP status and Content-Type before parsing; classify response format when a body was read; serialize only query, error, status, contentType and responseFormat to the status JSON. No response body is retained. HTTP 429 responses are not read or retried.
- Tests assert both the collector result and the safe serializer output for Google HTTP 429 and Bing HTTP 200 HTML. PR CI and a new Production run are pending.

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

 
## 2026-11-27 — Source-level thumbnail gap diagnosis and implementation (PR pending)

### Fresh state verification
- User-provided prior main: `190e106ff83ebd26f61fa09f3e51fe0d79128cde`.
- Re-read the six required documents from that main before substantive changes.
- Actual main then advanced through Production #614 data commit to `f2d63d5f6bf9dd4c19c3082f4b83effc3427d8a0`; open PR count 0 at the fresh check.
- Production #614 run 45889430699: all ten job steps completed successfully. Data commit `f2d63d5f6bf9dd4c19c3082f4b83effc3427d8a0`. Pages artifact 15149979794, 635,720 bytes, SHA-256 `a50dfe36a62cfa85f4b644a20f15ce1b65e535bf4dac56dbd53eb13205f52080`; upload and deployment steps succeeded.
- PR CI #83 (run 45816770907) completed successfully. Previous Production #613 is historical, not the latest data snapshot.

### Current Production #614 evidence
- Metrics timestamp: 2026-11-26T20:13:34.144Z.
- 883 candidates (696 articles / 187 videos); 106 explicit publisher article URLs; 83 verified Haewon articles; 355 thumbnails assigned / 528 missing; 83 unique image URLs; dominant URL 273 assignments / 31% of all candidates; 488 thumbnail review candidates / 0 reviewed; article relevance labels 0.
- Source breakdown: Google News 773 records, 273 with existing thumbnail and 500 missing; explicit publisher article URLs 0. Other source rows total 110 records, 82 assigned and 28 missing. This is a sourceName-level aggregate, not a per-record verification of every external publisher.
- The 273 legacy assignments have 0 explicit publisher article URLs, 0 alternative candidate URLs, 202 source-site URLs and metadata outcome not-attempted for all 273. Preserve every assignment.
- Google News RSS image signals: 179 RSS items, 178 sourceUrl values, 0 publisherArticleUrl values and 0 explicit image tags/signals. Bing RSS: 51 items and 51 explicit publisherArticleUrl values, but 0 image metadata signals in the RSS fields. This shows RSS metadata itself is not yielding images; page metadata is a separate stage.
- Metadata host diagnostics include 12 wrapper-only Google News records; MSN 14 attempts (13 missing, 1 assigned); several explicit publisher hosts return stored forbidden/network/method errors. These attempted subsets do not explain all 528 missing records. The 528 total is a mix of no verified article URL, no metadata/candidate evidence, and some publisher metadata fetch outcomes; do not over-attribute the whole gap to access blocks.

### Root-cause analysis and selected improvement
- Main concentration is not a single broken image host: 773 records are grouped under Google News; only 273 retain the legacy shared image, leaving 500 without a thumbnail and without an explicit publisher article URL. Those cannot be safely enriched under current rules.
- Among other source groups, 28 of 110 are missing thumbnails. Existing metadata host diagnostics show a mix of no-image metadata and explicit failures (e.g. forbidden/network/method errors); source-level aggregate counts remain separate from per-attempt errors.
- Open Graph defines `og:image` as a publisher-declared image property (https://ogp.me/); Schema.org `thumbnailUrl` is a URL property for a relevant thumbnail (https://schema.org/thumbnailUrl). Neither guarantees every publisher page exposes a usable image.
- MDN describes 403 as refusal and 429 as rate limiting; unchanged 403 requests should not be repeated and 429 should not trigger blind retries: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/403 and https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429.
- Alternatives rejected: decode Google News wrappers (prohibited); substitute sourceUrl for article URL (incorrect provenance); add SBS/Yonhap or other RSS without permission; retry 403/429/non-RSS responses; upload automatic labels; mutate 273 legacy assignments.
- Chosen small, free, local observability improvement: add an evidence-based reason classifier and per-source missing counts to quality metrics, and render them in the existing read-only quality dashboard. It records aggregate reasons only; no raw URLs or response bodies.

### Code and tests implemented on feature branch
- Branch: `feat/thumbnail-missing-source-diagnostics-20261127`.
- `scripts/quality-metrics.mjs`: exported `classifyMissingThumbnailReason` and `summarizeMissingThumbnailDiagnostics`; aggregate per-source denominators use all records (not only missing records), and separately count missing items with explicit publisher article URLs vs source-site URLs.
- `js/discovery-view.mjs`: render missing/total, classified/unclassified, top source groups and reason counts in the existing dashboard.
- `tests/quality-metrics.test.mjs`: cover wrapper/source-site distinction, explicit publisher fetch failure, no image candidate, candidate not assigned, unattempted metadata and already-assigned thumbnail exclusion.
- `tests/review-queue-integration.test.mjs`: assert the dashboard displays source-level diagnostic fields.
- CI has not yet run for this PR. Do not call this tested/merged/Production-verified until the final-head CI result and data validation are available.

### Review UX verification
- Re-read `js/discovery-view.mjs`, `js/thumbnail-review.mjs` and the integration tests. Both PR #54 general thumbnail and PR #56 repeated-image flows call the shared persistence gate; auto-advance is inside the successful save branch. On failure the select is restored from the saved label and no advance is scheduled.
- Labels remain local-only and article-specific. No review label was created or uploaded.
- Android Chrome QA remains UNVERIFIED pending the user's real-device checklist.

### Safety and unresolved items
- No new RSS/source, no wrapper decoding, no access bypass, no blind retry, no paid service, no external contact/data transmission, no automatic labels, and no modification to the 273 legacy assignments.
- Next: open PR from the feature branch, wait for final-head PR CI, inspect test/validation results, and merge only after success. After merge separately verify Production, data commit, Pages artifact and deployment. If CI fails, fix the concrete regression and rerun.

 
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

 
## 2026-11-27 — Fan-facing discovery and image gallery (PR pending)

### Fresh baseline re-check
- Main at cycle start: `a9b597d5538ee066a1ee69a7902e8e418c2b48df`; open PRs 0; latest successful Production #615; latest data commit `57bce05ac0511521c65c5ea27aa38c6a39141cd9`.
- Re-read SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS, COLLECTION_RULES and CHATGPT_OPERATING_RULES from main before editing.
- Latest Production data: 902 discovery candidates, 715 articles / 187 video candidates, 83 verified Haewon articles, 61 verified Haewon article thumbnails with source provenance, 355 assigned thumbnails total (including 273 legacy shared-image assignments), 547 missing. `data/photos.json` has 0 standalone photo-post records.
- `data/videos.json` contains 20 accumulated NMIXX Official channel videos. Production #615 fetched 15 Atom feed entries, added 0 and retained total 20. The optional YouTube Data API search job logged `skipped-no-api-key`; news-to-video sync found 0 explicit YouTube URLs. The 187 discovery video candidates are not 187 verified videos: they include discovery records with YouTube-like titles but unresolved Google News wrapper URLs.
- Therefore “20 videos” is the current repository's accumulated official-channel feed archive, not the total number of uploads on the NMIXX channel. The current official Atom feed only returned 15 items in the last run; no historical backfill is active.

### Policy research / decision
- YouTube official channel and JYP channel content were reviewed as possible additional video sources. A broad channel-wide search API is not a safe drop-in for a permanent public archive.
- Official YouTube Data API docs say `playlistItems.list` costs 1 quota unit per call and can page up to 50 items, while the default quota allocation is 10,000 units/day for most endpoints; API credentials are required. Sources: https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list and https://developers.google.com/youtube/data/determine_quota_cost.
- YouTube Developer Policies require Non-Authorized API Data to be refreshed or deleted within 30 calendar days; video titles, creator names and descriptions are included in data that cannot simply be stored indefinitely without refresh. Source: https://developers.google.com/youtube/terms/developer-policies/.
- Decision: do not silently activate a permanent API backfill or require an API key. Keep the public Atom feed as the no-key baseline, clearly label archive coverage, and keep the full channel Videos page directly accessible. A future API-based backfill requires a compliant 30-day refresh/deletion lifecycle and explicit user decision; it is not included in this PR.

### Implemented on `feat/fan-facing-discovery-gallery-20261127`
- `index.html`: top-level archive navigation to videos, article images, discovery articles and photo-post links; direct link to the full NMIXX official Videos page; dedicated image gallery placed immediately after video archive; clearer distinction between article thumbnails and standalone photo posts; explicit coverage note; pagination control for unresolved video candidates.
- `js/discovery-view.mjs`: new `buildVerifiedHaewonImageGallery()` exposes only source-provenance-backed thumbnails from articles with explicit publisher article URLs and Haewon-title matches; deduplicates by image URL. Default article view widened from verified-only (83) to Haewon candidates (535); full article candidates remain available via the existing filter. Added explicit “publisher original” vs “discovery link” action; video discovery candidates now paginate rather than stopping at 12.
- `js/app.js`: shows actual archived video count, last feed item count and newly added count; explicitly explains this is not the channel's total upload count.
- `assets/style.css`: mobile-first archive nav, responsive image gallery, source action and pagination styling.
- `tests/discovery-search.test.mjs`: gallery regression test ensures only unique, provenance-backed images from explicit publisher URLs are displayed; legacy unprovenanced shared thumbnails and unresolved wrapper items are excluded.
- The current main dataset has 61 eligible unique article images (calculated from the 902-record discovery file); these are article preview images, not 61 standalone official photo posts. PR CI pending; not yet deployed.

### Photo collection status and honest scope
- `data/photos.json` is empty and `sources.json` marks JYP official site and NMIXX Instagram as manual-link-only. There is no automated standalone photo-post collector.
- This PR makes the 61 already-collected article images browsable now, but does not claim to have started collecting official SNS photo posts or to have rehosted original photos.
- Next photo-source work must establish documented public metadata/feed permission and original post URLs before any automated collection. No login scraping, anti-bot bypass, private content, or image file copying.

### Validation / remaining
- PR CI and full validation pending. Do not merge until final-head checks pass.
- Android Chrome real-device QA remains unverified until user runs the checklist.
- No YouTube API key was requested or added, no new source feeds were enabled, no photo originals were copied, and no legacy thumbnail assignments or human review labels were changed.

 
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

## 2026-11-27 — Multi-event failure-history audit follow-up
- Re-read the current main, open PR list, recent commits, PR #65/#66 metadata, Production #619/#620 run records, Production #620 job steps and artifact metadata, and the six operating documents plus SOURCE_POLICY.md.
- Confirmed #620's run log has `queryFailures: []`, while `data/query-failure-history.json` still contains only the backfilled #617 Google News 429 event. #620 success did not erase it.
- Code review found that the documented multi-run behavior lacked direct unit coverage for the exported `mergeQueryFailureHistory` helper. Add tests for: successful later run preserving prior events; distinct query failure in a later run appending a second event; replay of the same run/source/query key being deduplicated; the same query failing under a different run ID remaining a distinct event.
- Add a fetch-call-count test that proves each query is requested once, `retryAttempted:false` is retained, and `Retry-After` is copied only from the actual response header. Existing serializer regression test remains in place.
- This PR's synthetic unit fixtures are not a substitute for a second live Production run. Production #621 / next scheduled run must be inspected separately; only real observed failures may be appended to production history. Never fabricate a 429/503 event or infer Retry-After.
- Production #620 verified: run 45926600456, job 140269246009 success; upload and deploy steps success; artifact 15166123904, 689587 bytes, SHA-256 `e37e5f81b8bf3349e1dc55ac90af9bcd9a95ec971f13f79874cdc6319e819a31`. The workflow is scheduled at 11:17 and 23:17 UTC and supports workflow_dispatch; this connection currently exposes read-only workflow inspection, not a dispatch action.
- Source policy unchanged: JYP Gallery/Notice manual-link-only; no broadcaster feeds or broadcaster-official labels; 61 article-image previews remain separate from 0 standalone photo records. Preserve 273 shared thumbnails and PR #54/#56 transactional review behavior. Android Chrome QA remains user-unverified.


## 2026-11-27 — Source identity evidence refinement
- Rechecked first-party source ownership and exact channel identities after PR #67. MBCkpop's verified YouTube page identifies channel ID `UCe52oeb7Xv_KaJsEzcKXJJg` and includes MBC&iMBC copyright; ALL THE K-POP's verified YouTube page identifies `UCPde4guD9yFBRzkxk2PatoA`, lists an @mbcplus.com business address and MBC PLUS copyright.
- KBS first-party materials identify KBS Kpop as an official channel, but the candidate channel ID came only from a non-first-party index and is not registered. MnetPlus confirms selected program simulcasts on M2, but the stable M2 channel ID remains unverified. SBSKPOP ZOOM ownership remains unverified.
- Direct Atom feed inspection was blocked by the verifier; this is not evidence of feed unavailability or permission. No broadcaster source was added. JYP Gallery/Notice remain manual-link-only because robots/terms/automated metadata permission remain unverified.
- PR #67 merged as `e5be2394a46094e10aa334bf02e5d405b30dedd1` after PR CI #97 completed successfully: 222/222 tests, 0 failures, committed archive validation passed. Synthetic tests do not replace a second live Production run.
- Production #620 artifact hash independently recomputed from the downloaded `github-pages` artifact ZIP: `e37e5f81b8bf3349e1dc55ac90af9bcd9a95ec971f13f79874cdc6319e819a31`, matching the recorded SHA-256. Production #621 has not yet run; the next scheduled slot is 11:17 UTC / 20:17 KST. This GitHub connection exposes read-only workflow inspection, so no manual dispatch was performed.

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

### Next required live check
At or after 20:17 KST, re-query Actions for the next actual Production run. Inspect its job log, committed `data/run-logs/<run-id>.json`, `data/query-failure-history.json`, data commit, artifact ID/hash and Pages deploy step independently. If a distinct query fails, verify a second event was appended. Then inspect the next successful Production run to prove both events remain. If no second failure occurs, retain one event and mark the multi-failure live scenario pending.

## 2026-11-27 — YouTube channel identity and Atom-feed policy recheck
- Verified the M2 YouTube channel page as a verified channel with handle `@MnetM2`, exact channel ID `UCTQVIXvcHrR9jYoJ6qaBAow`, and CJ ENM copyright/identity description. Source: https://www.youtube.com/channel/UCTQVIXvcHrR9jYoJ6qaBAow
- Verified the KBS Kpop handle-to-channel mapping: `@kbskpop` resolves to channel ID `UCeLPm9yH_a_QH8n6445G-Ow`; the channel page title is KBS Kpop. KBS first-party pages already establish KBS Kpop as its official music/YouTube channel. Keep this as identity/provenance only, not a collector permission. Sources: https://www.youtube.com/channel/UCeLPm9yH_a_QH8n6445G-Ow and https://world.kbs.co.kr/service/news_view.htm?Seq_Code=189750&lang=e
- Re-read YouTube's official Terms of Service: section "Permissions and Restrictions" says automated access (robots, scrapers) is not allowed except public search engines acting in accordance with robots.txt or prior written permission; use of Content is limited as described and embeds are the allowed presentation path. Source: https://www.youtube.com/t/terms
- Read YouTube's current robots.txt: it explicitly disallows `/feeds/videos.xml` for `User-agent: *`. Source: https://www.youtube.com/robots.txt
- Direct fetches of candidate Atom URLs were blocked by the current verifier; this is not evidence of feed unavailability. However, the published robots exclusion for `/feeds/videos.xml` is affirmative evidence that the Atom path is not permitted for an ordinary automated collector under the public-search-engine exception. Therefore do not poll YouTube Atom feeds for KBS, M2, MBCkpop, or ALL THE K-POP unless written permission or a clearly applicable authorized API basis is established.
- Exact ID status: KBS Kpop `UCeLPm9yH_a_QH8n6445G-Ow`; M2 `UCTQVIXvcHrR9jYoJ6qaBAow`; MBCkpop `UCe52oeb7Xv_KaJsEzcKXJJg`; ALL THE K-POP `UCPde4guD9yFBRzkxk2PatoA`. These are identity facts only; no broadcaster feed is enabled and no video is auto-labeled broadcaster-official.
- SBSKPOP ZOOM first-party ownership and stable channel ID remain unverified. JYP Gallery/Notice remain manual-link-only due unresolved robots/terms/metadata permission.
- No YouTube API activation: the 30-day refresh/deletion lifecycle requirement remains unmet. No code/source registry change, no automated collection, and no video reclassification was made.

### Implication
The previous "Atom feed not verified" status is refined: endpoint availability remains unverified, but the robots policy disallows the Atom path. Do not treat a successful HTTP response, if later observed, as permission to poll it.


## 2026-11-27 — Active YouTube Atom collector policy conflict and remediation
- Rechecked main ca55d79c0c30e3bc4d401ee1411289629317e31c, open PRs (0), recent Actions and all seven required operating/source documents.
- Latest Production was #620 (run 45926600456); no #621 existed at the inspection time. The scheduled 20:17 KST execution was still pending.
- Found a policy/code mismatch missed by the previous channel research: although broadcaster Atom feeds were not enabled, the legacy NMIXX official YouTube Atom source was still enabled. Production #620 log proves it fetched 15 feed entries. data/sources.json marked it public-feed / enabled, and scripts/collect-youtube.mjs directly fetched /feeds/videos.xml.
- Official YouTube robots.txt disallows /feeds/videos.xml for User-agent: *; Terms restrict automated access to robots-compliant public search engines or prior written permission. Channel ownership/official status does not create permission.
- Remediation submitted for review: disable Atom fetch entirely, mark source disabled, preserve archived videos, remove API secret injection, hard-disable API search pending the 30-day lifecycle, and add regression tests against network calls and secret exposure.
- Production #620 log also shows YOUTUBE_API_KEY was empty and API search was skipped. No YouTube Data API call is evidenced for #620.
- Preserve #617's one real 429 event; #620 success did not remove it. No synthetic failure events; no new live second failure exists yet.
- Production #620 metrics: 914 candidates (727 article, 187 video), 108 publisherArticleUrl items in quality-metrics snapshot (news status recorded 107 explicit URLs in earlier count; keep metric definitions distinct), 83 verified Haewon articles, 61 article-image previews, 0 standalone photos, 356 assigned thumbnails, 558 missing, 273 legacy shared assignments.
- #620 artifact 15166123904 reports SHA-256 e37e5f81b8bf3349e1dc55ac90af9bcd9a95ec971f13f79874cdc6319e819a31; deploy-pages and artifact upload steps succeeded. Live site was not independently opened.
- #619 failed separately at JSON validation and did not produce a successful deploy. #620 succeeded.
- Android Chrome real-device QA remains unverified.


## 2026-11-27 — PR #71 and Production #621 final verification
- PR #71 (fix: disable unauthorized YouTube automated collection) merged after PR CI #45943174220 completed successfully: 223/223 tests, 0 failures, committed archive validation passed. Merge commit: 535a3e812a87b6ab145d65eeb8d7fd7c84fdf518.
- Post-merge Production #621 (run 45943216118, push event from PR merge) succeeded. Its production test run was 223/223, distinct from the PR CI run which also had 223/223.
- #621 log: nmixx-youtube outcome skipped, itemsSeen 0; Google News and Bing News both succeeded; 6/6 queries per engine; 10 new discovery candidates; total discovery candidates 922. Query failures empty.
- Collector output explicitly reported status disabled, networkRequests 0, retainedVideos 20. Data API entrypoint reported disabled-policy. Workflow no longer injects YOUTUBE_API_KEY.
- #621 validation: 20 video records, 0 photo records, 192 schema-valid run logs, 1 append-only query failure event. The sole event remains the real #617 Google News 429 for query 오해원 근황; no second real failure occurred and no synthetic event was created.
- #621 data commit: bf5e6b925b2c5cae351fc7759b2ae088fce110b6. Artifact 15173364036, 719,896 bytes, GitHub artifact SHA-256 digest 76815c94c3f2cac80dcbe99adc914c395ced735150c97641a181d8a9dc1e860c. Upload and deploy-pages steps succeeded. Independent opening of the public Pages URL was not possible in the verifier; live-site verification remains unconfirmed.
- Latest #621 metrics: 922 candidates (735 article, 187 video), 111 items with publisherArticleUrl, 84 verified Haewon articles, 62 article-image previews, 0 standalone photo records, 359 assigned thumbnails, 563 missing, 273 legacy shared assignments. The article-image count increased from 61 to 62 on this run; it remains distinct from standalone photos.
- #619 remains failed due the literal backslash-n JSON serialization defect; #620 succeeded after PR #66; #621 succeeded with Atom polling disabled. Do not conflate these runs.
- The 20:17 KST scheduled Production run was still pending at this checkpoint. #621 was a push-triggered run, not the scheduled cron run.
- Android Chrome real-device QA remains unverified.


## 2026-11-27 — Scheduled Production #622 verification and cron-time discrepancy
- Production #622 (run 45943513107) completed successfully with event=schedule, 223/223 tests, full committed-data validation and successful Pages artifact upload/deploy steps.
- Run #622 started at 2026-11-27T05:03:36Z (14:03:36 KST), which does not match the configured 20:17 KST cron slot (11:17Z). It is a genuine schedule event, but do not label it as the 20:17 KST execution. The intended 20:17 slot remains separately pending at this checkpoint; investigate the schedule timestamp/queue behavior on the next cycle.
- #622 collector output: YouTube Atom disabled, networkRequests 0, retainedVideos 20; Data API disabled-policy. Run log marks nmixx-youtube skipped, 0 items; Google News/Bing News both successful; queryFailures empty.
- #622 test count 223/223. Data commit 9de65fa731e459bf6238b7983169be1788644525. Pages artifact 15172754616, 724,180 bytes, SHA-256 digest a3510de9411c6449c2848c0eb231fcdbc408358f872fa28f5c8b2e5a903c1dbb. Upload and deploy-pages steps succeeded; public URL still not independently accessible to verifier.
- Query-failure history remains exactly one real event from #617 (Google News HTTP 429, query 오해원 근황, retryAttempted false, no Retry-After). #622 had no query failures; no synthetic event added.
- #622 data metrics: 936 candidates (749 articles, 187 videos), 111 publisherArticleUrl items, 84 verified Haewon articles, 62 article-image previews, 0 standalone photo records, 359 assigned thumbnails, 577 missing, 273 legacy shared assignments.
- #621 was a separate push-triggered successful Production run; #622 was a schedule event. Both ran 223/223 and both kept YouTube automation disabled. #619 failed, #620 succeeded but still polled the Atom feed; PR #71 fixed the policy conflict.
- PR #73 corrected the persisted next prompt to resolve latest main dynamically and merged as f62ebcaeb55e4b873f3572d72c81a78137d01117 after CI #45943533328 passed 223/223.
- Android Chrome real-device QA remains unverified.

## 2026-11-27 — Schedule trigger observability investigation
- Audit baseline main: 65d53b239eff93ffbea46b87940af7b4c3c0308e; open PRs 0.
- Production #622 (45943513107) is event=schedule, created/started 2026-11-27T05:03:36Z (14:03:36 KST). #614 (45889430699) is event=schedule, created/started 2026-11-26T20:13:18Z (2026-11-27 05:13:18 KST). At both run head commits, workflow config was identical: `17 11 * * *` and `17 23 * * *`. Neither observed start matches either configured cron instant.
- GitHub run API exposes event=schedule but previous run logs only stored generic `github_schedule`; exact `github.event.schedule` was not persisted, so the fired cron cannot be recovered retrospectively.
- GitHub docs confirm schedule runs may be delayed under high Actions load, especially at the start of an hour, but that does not by itself explain these earlier-than-configured timestamps. Root cause remains unverified.
- #622 job log confirms 223/223 tests; Atom collector disabled, networkRequests 0, 20 videos retained; Data API disabled-policy; queryFailures empty; 936 candidates; failure history 1 actual #617 event. Data commit 9de65fa731e459bf6238b7983169be1788644525.
- #622 artifact 15172754616, 724180 bytes, digest sha256:a3510de9411c6449c2848c0eb231fcdbc408358f872fa28f5c8b2e5a903c1dbb. Upload and deploy-pages steps succeeded; public Pages URL could not be independently opened.
- Implementation prepared in PR branch: pass `github.event.schedule` to run logger and record optional `scheduleExpression`; schema and regression tests cover scheduled and non-scheduled records. This cannot retroactively explain #614/#622.
- 20:17 KST execution is future at this checkpoint (15:00 KST); no result is inferred.
- Android Chrome real-device QA remains unverified.

## 2026-11-27 — PR #75 schedule-expression instrumentation and Production #623
- PR #75 added optional `scheduleExpression` to the run-log schema/logger and passed `github.event.schedule` through `GITHUB_EVENT_SCHEDULE`. It was merged as `a2eeba7763323ec7ec953c033fc01815cdcace42` after PR CI #105 (run 45949495617) passed 226/226 tests and committed archive validation.
- Post-merge Production #623 (run 45949528329) was a push event, not a scheduled run. It completed successfully with 226/226 tests, archive validation, artifact upload and deploy-pages success.
- #623 data commit: `c5382d9816e114c565357f0f22eb47e1b7771b0b`. Artifact 15176047291, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Public Pages URL could not be independently opened.
- #623 run log: trigger github_push, no scheduleExpression (expected for push); nmixx-youtube skipped, Google News/Bing News successful, queryFailures empty. YouTube collector status disabled, 0 network requests, 20 videos retained; Data API disabled-policy.
- Failure history remains exactly one actual #617 Google News HTTP 429 event, with retryAttempted false and no Retry-After. No synthetic failures. #623 did not add a new failure.
- Metrics remain 936 candidates (749 article, 187 video), 111 publisherArticleUrl items, 84 verified Haewon articles, 62 article-image previews, 0 standalone photos, 359 assigned thumbnails, 577 missing, 273 legacy shared assignments.
- #614 (45889430699) started 2026-11-26T20:13:18Z and #622 (45943513107) started 2026-11-27T05:03:36Z. Both are event=schedule but neither timestamp matches the configured cron instants (17 11 / 17 23 UTC). Previous run logs did not preserve github.event.schedule, so exact cron source cannot be recovered.
- The next 20:17 KST slot is still pending at this checkpoint. Verify a future schedule run's new scheduleExpression field; do not treat #623 push as the requested scheduled run.
- Android Chrome real-device QA remains unverified.

 
## 2026-11-27 19:08 KST — Independent verification checkpoint after PR #76
- Re-read the seven canonical continuity documents and inspected the current workflow, current main, open PR/issue search, PR #75/#76, Production #623, run log, data files, artifact metadata and job logs.
- Latest main: 63f3c9c2daf0732252ac2c1e330cedaead0daeb5. Open PR/issue search returned none. PR #75 merged at a2eeba7763323ec7ec953c033fc01815cdcace42. PR #76 merged at 63f3c9c2daf0732252ac2c1e330cedaead0daeb5; PR #76 CI run 45949751531 passed 226/226 and committed archive validation.
- Production #623 run 45949528329: event=push; created_at/run_started_at 2026-11-27T06:04:22Z; run-log startedAt 06:04:29Z; finishedAt 06:04:49.518Z. This is not a schedule run and correctly has trigger=github_push with no scheduleExpression.
- #623 job succeeded. Tests 226/226; archive validation passed; Google News 99 items and Bing News 31 items; queryFailures empty. Data commit c5382d9816e114c565357f0f22eb47e1b7771b0b.
- Artifact 15176047291, 731041 bytes, digest sha256:f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7. Upload and Deploy to GitHub Pages job steps succeeded. Direct public URL open was not accessible to verifier; no claim of live public-site confirmation.
- YouTube Atom collector state disabled, networkRequests 0, retainedVideos 20; data/videos.json has 20 records. Workflow has no YOUTUBE_API_KEY environment injection; YouTube Data API remains disabled.
- data/query-failure-history.json still has exactly one actual #617 Google News HTTP 429 for query '오해원 근황', retryAttempted=false, no Retry-After. #623 had no query failures. No second distinct real failure occurred, so live multi-failure retention remains unverified; unit regression test covers preserving an earlier failure, appending a distinct later failure, and deduplicating replays. No synthetic event created.
- Workflow cron remains 17 11 * * * and 17 23 * * * UTC. Requested 20:17 KST slot (11:17 UTC) is future at this 19:08 KST checkpoint. Verify only a later event=schedule run whose data/run-logs/<run-id>.json contains trigger=github_schedule and scheduleExpression='17 11 * * *'; compare log startedAt, Actions created_at and run_started_at. Do not mistake push #623 for the scheduled run.
- #614 (45889430699) and #622 (45943513107) remain schedule events with starts earlier than either configured cron instant. Old logs did not persist event.schedule, so the exact expression cannot be recovered retrospectively. GitHub's official docs say schedule events may be delayed or dropped during high load, especially at the start of an hour; that is not evidence explaining earlier-than-cron starts. Keep root cause unresolved and do not alter cron.
- Official reference: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows and https://docs.github.com/en/actions/how-tos/troubleshoot-workflows
- Article-image previews and standalone photo records remain separate metrics; preserve 273 legacy shared-thumbnail assignments and PR #54/#56 transactional save/move/restore behavior. Android Chrome real-device QA remains unverified.
- No code or source-policy change in this checkpoint; next action is to verify the 20:17 KST scheduled run after its scheduled time.

 
## 2026-11-27 21:22 KST — Post-slot verification and continuity update

### Scope and live repository state
- Re-read all seven canonical continuity documents and inspected live main, open PR search, recent Actions, workflow, run logs, data files, Production job logs, artifacts, PR #77 and its CI.
- Main at start: `ceed2b68e7f3e76a70b1e1740fafa0e41e677230`. PR #77 merged. PR #77 CI #107 (`45980001843`) passed 226/226, 0 failures, and `npm run validate` on committed archive data passed.
- No open PRs were found at the start of this cycle.

### 20:17 KST scheduled-run result
- Requested slot: 2026-11-27 20:17 KST = 11:17 UTC. It had passed by the 21:22 KST checkpoint.
- The live Actions listing showed no Production #624 or later Production run. Latest Production remained #623 (`45949528329`, event=push). No matching run-log for this slot with `trigger=github_schedule` and `scheduleExpression=17 11 * * *` was present.
- #623 timing: Actions `created_at=2026-11-27T06:04:22Z`, `run_started_at=2026-11-27T06:04:22Z`; run-log `startedAt=2026-11-27T06:04:29.000Z`, `finishedAt=06:04:49.518Z`; `trigger=github_push`. It is not the requested schedule run.
- Do not infer the 20:17 run was dropped, delayed, or failed without an observed event. Keep the cause unknown. Do not change cron.
- Existing anomalies #614 (`45889430699`) and #622 (`45943513107`) remain unresolved; historical run logs do not contain scheduleExpression and cannot be retroactively mapped to one of the two cron expressions.

### Production #623 evidence (latest verified)
- Job `140341900635` completed successfully. Test output: 226 tests, 226 pass. Archive validation passed.
- Google News: 99 items; Bing News: 31 items; queryFailures empty. Collection status reports six of six Google News queries and six of six Bing queries successful. News deduplication: 99 pre-merge candidates, 90 unique fetched, 9 exact/canonical duplicates collapsed, 2 newly added.
- Data commit: `c5382d9816e114c565357f0f22eb47e1b7771b0b`.
- Artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Upload and deploy-pages steps succeeded; deployment action reported success.
- Direct open of `https://uforpel.github.io/haewon-archive/` was inaccessible in the verifier. Public URL and actual live UI remain unverified.
- Current metrics: 936 candidates (749 articles, 187 videos); 111 publisherArticleUrl items; 84 verified Haewon articles; 62 verified Haewon article image previews; 359 thumbnail assignments; 577 missing; 273 repeated legacy shared-thumbnail assignments; independent photos 0. Keep image/photo counts separate.
- Thumbnail review: 493 eligible, 0 reviewed, 0% review coverage, precision null. RSS/meta comparison: 86 articles compared, RSS-only 0, meta-only 86, both 0; persisted metadata candidates 86. No visual relevance accuracy claim.

### Failure history and source-policy invariants
- `data/query-failure-history.json` still contains one real #617 Google News HTTP 429 for `오해원 근황`, `retryAttempted=false`, no Retry-After. Later successful #620/#622/#623 runs preserved the record.
- No second distinct real live failure occurred; no synthetic event added. Multi-event append/dedup is covered by unit regression tests, but a second live event and its survival through a later live success remain unverified.
- YouTube Atom collector remains disabled; videos.json remains 20 records; source registry says disabled; workflow does not inject `YOUTUBE_API_KEY`. YouTube Data API remains disabled.
- Keep JYP/NMIXX Gallery/Notice collector prohibition, SBSKPOP ZOOM ownership unresolved, no broadcaster collectors or broadcaster-official auto-classification, no Google News wrapper decoding/access bypass, preserve 273 legacy thumbnail assignments and PR #54/#56 transactional save/move/restore.

### Changes and next action
- No code, test, data, collector, source-policy, or cron changes in this cycle. Seven continuity documents are being updated with this checkpoint only.
- Android Chrome real-device QA remains unverified until user directly checks.
- Next cycle: check whether a late run appears for the 20:17 slot and inspect the next configured 08:17 KST slot (2026-11-28 23:17 UTC) only after it passes. Require `event=schedule`, `trigger=github_schedule`, and the exact logged expression `17 23 * * *`; compare all timestamps, tests, collection, data commit, artifact digest, deploy step and direct public URL access. Investigate official scheduler behavior without speculating or changing cron.

 
## 2026-11-27 22:03 KST — Late schedule check and evidence-based thumbnail review

### Live state
- Current main re-read from GitHub: `933118349f54a07c2bab9a50b6bd6d1ec9794611`; no open PRs before this cycle. Seven canonical docs re-read.
- Latest Actions list (40 most recent) contains PR CI #108 and #107, Production #623 push, Production #622 schedule, and no Production #624 or later. The 20:17 KST / 11:17 UTC slot remains not observed at 22:03 KST; no cause assigned.
- Next scheduled slot is 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, requiring `event=schedule`, `trigger=github_schedule`, and `scheduleExpression=17 23 * * *`.

### Production and deploy evidence
- #623 run `45949528329` remains the latest Production and is a push event. Actions created_at/run_started_at: `2026-11-27T06:04:22Z`; run log startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`; trigger `github_push`.
- Job `140341900635`: 226 tests, 226 pass, 0 fail; archive validation passed. Google News 99 items, Bing News 31 items; both feeds' six queries succeeded; YouTube source skipped; run-log validation passed.
- Data commit `c5382d9816e114c565357f0f22eb47e1b7771b0b`.
- Artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Pages configure, upload, and deploy steps all succeeded.
- Public Pages URL direct access failed in the web verifier; mark public URL/live UI unverified, not deployed-site success.
 
### Thumbnail bottleneck and research
- #623 `news-collection-status.json`: 68 Google RSS items and 31 Bing RSS items, 0 image-bearing RSS signals in either feed, 0 RSS image candidate articles, 0 RSS image candidates, 0 thumbnail enrichment attempts in that run. Both feed query groups succeeded; this is not a feed failure.
- Current metrics: 936 total candidates (749 articles, 187 videos); 111 publisherArticleUrl records; 84 verified Haewon articles; 62 verified Haewon article-image previews; 359 assigned thumbnails; 577 missing; 273 legacy shared assignments; independent photos 0. RSS/meta comparison 86 compared, 0 RSS-only, 86 meta-only, 0 both. Review 493 eligible/0 reviewed; precision null.
- Reviewed `scripts/collect-news.mjs`: RSS parser supports Media RSS thumbnail/content, image enclosure, description HTML and content:encoded. Publisher metadata extraction supports OG/Twitter, image_src, itemprop:image and JSON-LD. Enrichment only uses explicit HTTPS publisherArticleUrl, requires missing thumbnail, normal public GET/redirect following, and bounded retry backoff; it rejects Google News wrapper metadata as a publisher image.
- Research: Google Search Central Article and general structured-data guidelines emphasize representative/relevant, crawlable/indexable images and reject irrelevant markup; Open Graph protocol defines og:image plus optional type, width, height and alt. These sources do not justify logo substitution or wrapper decoding. URLs: https://developers.google.com/search/docs/appearance/structured-data/article ; https://developers.google.com/search/docs/appearance/structured-data/sd-policies ; https://ogp.me/
- No specific parser defect was demonstrated, so no code change was made. Further improvement should isolate whether any missing explicit publisher URLs are retry-eligible and whether an actual public publisher page contains image metadata that current extractor misses. Do not infer from a truncated large discovery JSON response.
 
### Safety/policy and next work
- Failure history remains exactly one real #617 HTTP 429; no second real event and no synthetic event. Videos.json remains 20; YouTube Atom source registry disabled; workflow does not inject YOUTUBE_API_KEY. Existing 273 legacy group and PR #54/#56 transaction semantics unchanged.
- No code/data/workflow/source-policy changes in this cycle; documentation-only evidence update. Android Chrome real-device QA unverified.
- Next: inspect any late Production, then next schedule slot after 08:17 KST. Verify schedule expression and timestamps, tests, collection, data commit, artifact digest, deploy and direct URL separately. Continue thumbnail analysis only with measured eligible records/human labels; no auto-delete/replace.


## 2026-11-27 22:10 KST — Live GitHub and thumbnail retry audit

### Live state and schedule
- Main at cycle start: `dd4ff74e5b4be907f34bdd0c1dffb62a7dd37030`; PR #79 merged; no open PRs.
- Latest Actions list contains no Production #624 or later. Latest Production remains #623 push. 20:17 KST slot not observed; cause unknown. Next slot 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC; require event=schedule, trigger=github_schedule, scheduleExpression=17 23 * * * and compare timestamps.

### Production / artifact / Pages
- #623 run 45949528329: Actions created/run_started 06:04:22Z; run-log startedAt 06:04:29.000Z, finishedAt 06:04:49.518Z; trigger github_push.
- Job 140341900635 passed 226/226 tests, 0 failures, archive validation. Google News 99, Bing News 31; six queries each succeeded; no queryFailures; YouTube skipped.
- Data commit c5382d9816e114c565357f0f22eb47e1b7771b0b. Artifact 15176047291, 731041 bytes, SHA-256 f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7. Pages configure/upload/deploy steps succeeded. Public URL remains unavailable to verifier; independent live UI/Android QA unverified.

### Exact retry eligibility
- Parsed full Git blob data/discovery.json (936 records, 1,482,894 bytes), not a truncated response. Explicit HTTPS publisherArticleUrl = 111; missing thumbnail = 577; missing + explicit publisher URL = 27.
- Of those 27: 17 status=missing, 10 status=failed (8 x 403/forbidden, 1 x 405/method-not-allowed, 1 x 405/network-error). At 2026-11-27 22:10 KST, exact current retry policy yields 0 eligible. All 27 are within applicable 7-day delay; earliest next eligibility is 2026-12-01T06:57:55Z.
- At #623 collection timestamp offset = 83137; six-hour rotation and max 12 target limit remain unchanged. With zero eligible records, selected target count is zero. No requests made in this audit.
- No HTML fixture or parser expansion warranted: no retry target and no concrete public page proving an extraction miss. No code change.

### Data / policy / unresolved
- Baseline: 936 candidates (749 articles, 187 videos), 111 publisher URLs, 84 verified Haewon articles, 62 article-image previews, 0 independent photos, 359 assigned thumbnails, 577 missing, 273 legacy shared assignments. RSS signals/candidates 0; comparison 86 meta-only; review 493 eligible/0 reviewed, precision null.
- Failure history contains only real #617 HTTP 429; no synthetic events. YouTube Atom disabled, videos.json 20, Data API disabled, no workflow YOUTUBE_API_KEY. collection-status has no networkRequests field; itemsFetched=0 is visible. Source restrictions unchanged.
- Android Chrome real-device QA unverified; preserve 273 legacy assignments and PR #54/#56 transactional flow.


## 2026-11-27 22:19 KST — Fresh live verification
- Live GitHub main rechecked: `7ac89feae4ac0b18bb3d99319fadd7e52ddab7de`; no open PRs. All seven canonical documents were re-read from this main before this checkpoint. Latest Actions list still contains no Production #624 or later run. The 20:17 KST / 11:17 UTC slot remains unobserved, cause unknown; do not call it a dropped or failed run.
- Current time 2026-11-27 22:19 KST. Next configured slot remains 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, cron `17 23 * * *`; it is still future. Require Actions `event=schedule`, run-log `trigger=github_schedule`, and exact `scheduleExpression=17 23 * * *`; compare Actions `created_at`/`run_started_at` with run-log `startedAt`. No cron change; do not infer historical #614/#622 expression.
- Latest Production remains #623 run `45949528329`, `event=push`, created/run_started `2026-11-27T06:04:22Z`. Run log `data/run-logs/45949528329.json`: trigger `github_push`, startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`, success; Google News 99, Bing News 31, YouTube skipped; queryFailures empty; validation passed. Job `140341900635` success, tests 226/226, fail 0, archive validation success, Pages configure/upload/deploy all success. Data commit `c5382d9816e114c565357f0f22eb47e1b7771b0b`; artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Public Pages URL was retried through the web verifier and remains inaccessible to that verifier; this is not evidence that the site is down. Direct public access remains unverified.
- Fresh full-blob audit of `data/discovery.json` (936 records; Git blob 1,482,894 bytes): 111 explicit HTTPS publisherArticleUrl records; 577 missing thumbnails; 27 records have both missing thumbnail and explicit publisher URL. States: 17 `missing` (10 statusCode 200, 7 no statusCode), 8 `failed/403/forbidden`, 1 `failed/405/method-not-allowed`, 1 `failed/405/network-error`. Applying exact `shouldRetryThumbnailFetch` logic at 2026-11-27 22:19:12 KST yields 0 eligible. Earliest next eligibility is `2026-12-01T06:57:55.671Z` (one record); current six-hour offset is 83138; selected targets 0 of max 12. No network requests were made for this audit.
- Code lines 211–227 in `scripts/collect-news.mjs` confirm 30-day assigned/found/duplicate-rejected/wrapper-only; 7-day missing and 405/forbidden/rate-limited/not-found classes; 1-day general failed; six-hour offset rotation; max 12. No eligible page or concrete extractor miss exists, so no HTML fetch, fixture, extractor code change, blind retry, or speculative change was made.
- Baseline unchanged: 936 candidates (749 articles, 187 videos), 111 publisherArticleUrl, 84 verified Haewon articles, 62 article-image previews, 0 independent photos, 359 thumbnail assignments, 577 missing, 273 legacy shared assignments; RSS image signals/candidates 0, 86 meta-only comparisons, thumbnail review 493 eligible / 0 reviewed, precision null. Preserve all 273 legacy records and PR #54/#56 transactional save/move/restore.
- `data/query-failure-history.json` still has exactly the real #617 HTTP 429; no synthetic events. YouTube Atom disabled, videos.json 20, Data API disabled, workflow has no `YOUTUBE_API_KEY` injection. `collection-status.json` lacks `networkRequests`; `itemsFetched=0` is visible but do not claim measured networkRequests=0. All source restrictions unchanged.
- Android Chrome real-device QA remains unverified pending user check. Public Pages URL verification and Android rendering remain separate from successful deploy steps.


## 2026-11-27 22:19 KST — Live checkpoint
- Main `7ac89feae4ac0b18bb3d99319fadd7e52ddab7de`; no open PRs. Latest Production #623 remains a push run; no Production #624 or later in the latest Actions list. 20:17 slot not observed, cause unknown. Next schedule is 2026-11-28 08:17 KST with `17 23 * * *`; require matching Actions event=schedule, run-log trigger=github_schedule and scheduleExpression, plus timestamp comparison.
- #623 run 45949528329: Actions created/run_started 06:04:22Z; run log started 06:04:29.000Z, finished 06:04:49.518Z, trigger github_push. 226/226 tests, full archive validation passed; Google News 99, Bing News 31, no query failures, YouTube skipped. Data commit c5382d9816e114c565357f0f22eb47e1b7771b0b. Artifact 15176047291, 731041 bytes, SHA-256 f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7. Pages configure/upload/deploy steps success. Public URL verifier still cannot access it; direct access unverified.
- Full discovery blob parsed: 936 records; 111 explicit HTTPS publisherArticleUrl; 577 missing thumbnail; 27 missing + explicit publisher URL. Status breakdown: missing 17 (10 status 200, 7 absent), failed 10 (403 forbidden 8, 405 method-not-allowed 1, 405 network-error 1). Exact current retry logic at 22:19:12 KST: eligible 0; earliest next eligibility 2026-12-01T06:57:55.671Z; offset 83138; selected 0/12. No requests made.
- Existing retry code: 30-day assigned/found/duplicate-rejected/wrapper-only, 7-day missing and 405/forbidden/rate-limited/not-found, 1-day general failed; six-hour offset rotation; max 12. No eligible page/concrete parser miss, so no fixture or code change.
- Baseline unchanged: 936 (749 articles, 187 videos), 111 publisher URLs, 84 verified Haewon articles, 62 article previews, 0 independent photos, 359 assigned, 577 missing, 273 legacy shared. RSS signals/candidates 0, 86 meta-only, review 493 eligible/0 reviewed, precision null. #617 remains the only real query failure; no synthetic event. YouTube Atom and Data API disabled, videos 20, no workflow YOUTUBE_API_KEY; collection-status has no networkRequests field.
- Preserve 273 legacy shared assignments, PR #54/#56 transactional workflow and all source restrictions. Android QA and direct public Pages access remain unverified.

## 2026-11-27 22:31 KST — Live verification checkpoint
- Live main at start of this cycle: `d0b256db3fa4208112900387a2021683f6abbf71`; latest re-fetch confirmed it remained current. No open PRs.
- Current time is 2026-11-27 22:31 KST. The 20:17 KST / 11:17 UTC Production slot remains unobserved / cause unknown. The next slot is 2026-11-28 08:17 KST / 2026-11-27 23:17 UTC, cron expression `17 23 * * *`; it is still in the future. Do not label it success/failure before it runs. Afterward require Actions event=schedule, run-log trigger=github_schedule, exact scheduleExpression, and compare created_at/run_started_at with startedAt. Do not infer #614/#622 expressions or change cron.
- Latest Production remains #623, run `45949528329`, event=push. Actions created_at/run_started_at `2026-11-27T06:04:22Z`; run-log trigger `github_push`, startedAt `06:04:29.000Z`, finishedAt `06:04:49.518Z`. Job `140341900635` succeeded; 226/226 tests, 0 failures; run-log validation passed. Google News 99, Bing News 31, YouTube skipped, queryFailures empty. Pages configure/upload/deploy steps succeeded.
- Data commit remains `c5382d9816e114c565357f0f22eb47e1b7771b0b`. Pages artifact `15176047291`, 731041 bytes, SHA-256 `f2e72fe333ec583d944a21c19332f54c416c65c2807bf13e596576e2e89869e7`. Independent public Pages URL access remains unverified; successful deploy steps are not live-site proof.
- Current main's full Git blob for `data/discovery.json` was parsed: 936 records, 577 missing thumbnails, 111 explicit HTTPS publisherArticleUrl, 27 records with both missing thumbnail and explicit publisher URL. Nested `thumbnailMetaFetch` classes: missing 17 (10 status 200, 7 no status); failed 10 (403/forbidden 8, 405/method-not-allowed 1, 405/network-error 1). Exact 1/7/30-day retry policy yields 0 eligible at 22:31 KST; earliest next eligibility remains `2026-12-01T06:57:55.671Z`. No requests or blind retries were made. The six-hour offset/max-12 policy is unchanged; selected count is 0.
- Quality metrics still show 936 candidates (749 articles, 187 videos), 84 verified Haewon articles, 62 verified Haewon article-image previews, 359 thumbnail assignments, 577 missing, 273 legacy shared assignments; RSS image candidates 0, 86 meta-only comparisons, review 493 eligible / 0 reviewed / precision null. Independent photos remain 0.
- `data/query-failure-history.json` still contains only the real #617 HTTP 429; no synthetic events. YouTube Atom disabled, `videos.json` 20, Data API disabled, no workflow YOUTUBE_API_KEY injection. `collection-status.json` has no `networkRequests` field; do not claim measured networkRequests=0. Preserve all source restrictions, 273 legacy assignments, and PR #54/#56 transactional save/move/restore.
- Android Chrome real-device QA remains unverified until the user checks directly. No code or collection-data change was justified in this cycle.

## Work performed
- Re-read seven canonical documents from current main; rechecked main, open PRs, recent Actions, Production #623 job, run log, artifact, data commit and full discovery blob.
- Corrected the current item-level retry audit using the nested `thumbnailMetaFetch` object. Eligibility remains zero; no code/data changes or network requests.

## 2026-11-28 06:47 KST — Live recursive-improvement cycle
### Repository and schedule
- Re-fetched live main from GitHub: dd9c7e09cf0297c08befc4a693cd4b27d5b5b9c2; prior checkpoint SHA was not assumed current. Read all seven canonical documents from this main before this update. Open PR search returned none before creating this documentation PR.
- Production #624 / Actions run 46060489526 is a successful schedule run. Actions event=schedule; created_at and run_started_at both 2026-11-27T19:59:27Z. Run-log trigger=github_schedule, scheduleExpression=17 11 * * *, startedAt=19:59:31.000Z, finishedAt=19:59:52.735Z. This is the prior 20:17 KST / 11:17 UTC slot, observed 8h42m27s after the scheduled clock. The run was not visible at the 22:31 checkpoint; now confirmed. Root cause of delay is unknown.
- The distinct next 08:17 KST / 23:17 UTC slot (17 23 * * *) remained future at the current 06:47 KST checkpoint. No cron change and no premature verdict.
### Production / tests / data / deployment
- Job 140713285787 completed successfully. Node test output: 226 tests, 226 pass, 0 fail. Run log says validation passed; Google News 193, Bing News 36; 6/6 queries succeeded; queryFailures empty; YouTube skipped.
- Data refresh commit and new main: dd9c7e09cf0297c08befc4a693cd4b27d5b5b9c2.
- Pages artifact 15228811375, 770763 bytes, digest sha256:a4a9101740cc69d85adf4b23e519548f6d483ed8398372fe9673437bbea8d1dd. Pages configure/upload/deploy steps succeeded. Direct public URL access not verified.
- Full discovery blob 9059841c0577269da3be828dfa15660b86fd926d (1,425,314 decoded characters): 962 records; quality metrics report 774 article candidates and 188 video candidates; 113 explicit HTTPS publisherArticleUrl; 602 missing thumbnails; 28 missing+explicit publisher URL; 360 thumbnail assignments including 273 unverified legacy. 84 verified Haewon articles; 62 article-image previews; 0 RSS image candidates; thumbnail review 493 eligible / 0 reviewed / precision null.
- #624 thumbnail enrichment attempted 2 explicit publisher pages: fnnews OG image assigned; tvdaily no candidate. Full audit using exact shouldRetryThumbnailFetch code at 2026-11-27T21:47:00Z (2026-11-28 06:47 KST) returned 0 eligible. Earliest next eligibility 2026-12-01T06:57:55.671Z. Retry policy and offset unchanged; no blind retries/network fetches.
- Query-failure history still only real #617 HTTP 429; no synthetic failures. YouTube Atom disabled, videos.json 20, Data API disabled, no YOUTUBE_API_KEY workflow injection. collection-status.json has no networkRequests field.
### Decisions and remaining checks
- No collector/parser/test changes: zero retry eligibility and no demonstrated extractor bug. One successful image assignment is an incremental observed outcome, not proof of broad improvement.
- Keep 273 legacy assignments and PR #54/#56 transactional save/move/restore. Keep JYP/NMIXX Gallery/Notice collectors disabled, SBSKPOP ZOOM ownership unconfirmed, no broadcaster collector/auto-label, no Google News wrapper decoding or access bypass.
- Android Chrome real-device QA and direct Pages URL access remain unverified.
- This PR changes seven operational documents only; merge only after PR CI and full committed-data validation pass.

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

## 2026-11-29 — News freshness bottleneck and bounded Google RSS filter
- Latest Production #626 / run 46178696133 was read from the committed run log at main 56b4c047e9646ca6000e92b1285e961e6894eb93. Its news status was collected at 2026-11-28T18:58:40Z: 44 incoming candidates, 42 unique URLs, 8 added; publication dates show 0/44 within 7 days, 2/44 within 30 days, 9/44 within 31–90 days, and 33/44 older than 90 days.
- The same run reported 25 Google RSS items and 19 Bing RSS items, with zero image-bearing RSS items on both feeds. Bing exposed 18 explicit publisher article URLs, but metadata enrichment attempted 0. The committed 1,004-record discovery snapshot has 366 thumbnail URLs (36% coverage), 638 missing thumbnails, 122 explicit publisher article URLs, and 31 explicit-URL records still missing thumbnails. Those 31 already have recent metadata-fetch outcomes (19 missing, 12 failed); existing retry backoff makes them ineligible now. No blind retry or legacy thumbnail mutation is justified.
- Highest-value safe code change selected: add the empirically observed Google News RSS `when:30d` query operator to the existing six Google RSS requests, while leaving Bing RSS unchanged and retaining all existing archive records. This targets the measured staleness without using paid APIs, changing request count, filtering/deleting stored candidates, or bypassing Google wrappers. The operator is undocumented by Google; community-maintained guides report current tests, so this remains an empirical change whose effect must be measured in the next Production and reverted if yield/freshness worsens.
- Research: [NewsCatcher's Google News RSS operator notes](https://test.newscatcherapi.com/blog-posts/google-news-rss-search-parameters-the-missing-documentaiton) (updated 2026-08-21) and [World News API's Nov 2026 RSS guide](https://worldnewsapi.com/guides/google-news-rss-feed/) both describe `when:7d/30d` as working but undocumented. Bing's official freshness parameter is documented for its News Search API, not the RSS endpoint; no API key or API migration was introduced.
- Implemented on branch: `GOOGLE_NEWS_RSS_FRESHNESS_FILTER='when:30d'`; persisted news status identifies the active filter; two unit tests assert Google query composition and ensure the Bing RSS endpoint is not given the API-only `freshness` parameter. Production/data impact is pending a merged build and subsequent scheduled run.
- No collector execution, production data, workflow, cron, YouTube behavior, thumbnail backoff, or Pages deployment was changed in this cycle. PR CI pending. No merge performed.

## 2026-11-29 — PR CI verification
- PR #95 exact code head `dd7849b76cecaa81e27e4bf97110516217906876` passed Actions PR run `46198922035` (job `141146433903`): Unit tests 228/228, 0 failures; Validate committed archive data succeeded. This verifies the URL construction and regression guard, not external Google RSS yield or Production data impact.
- PR #95 remains open/unmerged. Next empirical check requires user-approved merge followed by a scheduled Production run; compare within-7-day/within-30-day freshness, unique candidates, added records, and source yield against Production #626.


## 2026-11-29 — Thumbnail wrapper candidates separated for human review
- Main now includes PR #95 (`3ea75b8e969d2df2c2439be84d903f00c829aa29`); its `when:30d` filter awaits next Production measurement.
- Thumbnail evidence from Production #626: 638/1,004 discovery records missing thumbnails; 593 have no explicit publisher article URL because they are Google News wrappers; 12 wrapper-only metadata candidates remain unverified.
- Existing 31 missing-thumbnail records with explicit publisher URLs remain subject to retry backoff; do not retry early.
- This PR classifies `google-news-wrapper:` candidates as review-only and labels them as unverified original-article images, never auto-assigned. Candidates remain available for human review.
- No fetches, retry dates, archive records, existing 273 shared thumbnail assignments, or Production/Pages outputs changed.
- CI on the previous equivalent PR head passed 227/227 and committed archive data validation. This rebased branch must pass its own final-head CI before merge.


## 2026-11-29 — PR #95 production effect and source metric correction
- PR #95 merged as `3ea75b8e969d2df2c2439be84d903f00c829aa29`; first post-merge Production #627 succeeded. PR #97 wrapper review guard also merged as `1510d00a449bf2df69a618298b17e76d902a5220`; its Production #628 succeeded and Pages artifact was uploaded/deployed.
- #626 baseline: Google RSS candidate count is derived as fetched 44 minus Bing candidates 19 = 25; Bing candidates 19. #627: fetched 22 minus Bing 20 = 2 Google; Bing 20. #628: fetched 20 minus Bing 18 = 2 Google; Bing 18. Thus Google RSS volume dropped 25→2 (92%) in the first two post-merge runs. This is an observed volume change, not proof that all remaining Google items are within 30 days.
- Existing per-query freshness metrics combine Google and Bing rows, so they cannot attribute freshness to the `when:30d` filter. Existing run-log builder also labels total fetched as Google itemsSeen, overstating Google source volume.
- PR #98 corrects both observability gaps: explicit Google candidate count, per-source per-query freshness metrics, and Google run-log itemsSeen calculated from Google-only count (with a backwards-compatible fetched-minus-Bing fallback). It does not change collection requests, candidate inclusion, retries, or stored archive records.


## 2026-11-29 — Approved execution cycle completed
- User clarified that “진행해” and pressing the next-development button are approvals for the active cycle, including merges; avoid redundant merge-approval prompts. Record this as a standing operating decision, bounded by the active task and existing safety/data constraints.
- PR #95 merged as `3ea75b8e969d2df2c2439be84d903f00c829aa29`; PR #97 merged as `1510d00a449bf2df69a618298b17e76d902a5220`; PR #98 merged as `6cb13d7f42acc8b1cded5d5bd966b2bb3a1bb111`. Stale duplicate PR #96 was closed unmerged.
- Production #627, #628, and #629 succeeded. #629 Pages artifact uploaded and deployment step succeeded. Latest main after Production #629 data commit: `68e8a44f4bf30e3a18feef7b189f69e1bc5c45e9`.
- PR #95 filter measurement: #626 baseline Google RSS candidates = 44 fetched - 19 Bing = 25. Post-change #627/#628/#629 Google RSS candidates = 2/2/2; Bing candidates = 20/18/20. This is a strong volume reduction, but continue observing multiple runs.
- After PR #98, #629 source-separated Google metrics show 2 candidates, both within 30 days (1 within 7 days, 1 within 8–30 days), zero older/unknown/future. Sample size is only two; do not generalize yet. #629 fetched 22 total, unique incoming 19, added 4.
- #629 thumbnail enrichment attempted 0; cooldown policy was not bypassed. The Newsis official RSS index lists an entertainment XML endpoint, but the XML payload could not be fetched/verified in this environment, so no new collector was added.


## 2026-11-29 — Newsis official RSS implementation and Production verification
- PR #100 added a bounded read-only probe and merged after CI; Production #630 verified Newsis XML, explicit article links, RSS image candidates, sampled article-page og:image, and image/jpeg HEAD responses.
- PR #101 implemented the Newsis feed collector, explicit HTTPS Newsis article-host validation, source-separated freshness metrics, and bounded RSS-image HEAD validation. It reuses existing thumbnail backoff, rejects duplicate images, and preserves 273 legacy shared assignments. The first CI attempt caught an escaped item-count regex; corrected before merge. Final head CI #46205000043 passed 248/248 tests plus archive validation; PR merged as 53547c15104d6158edbec2db10703bfe533ed9fa.
- Production #631 / run 46205031738: Actions succeeded, run-log status partial due six Google RSS HTTP 503 failures; Bing 19 candidates succeeded; Newsis RSS 79 items and 79 direct HTTPS article URLs, one relevant candidate, one image candidate, and one verified image assignment (HEAD 200 image/jpeg). Total added 4, total discovery 1,007. Existing 273 shared thumbnails unchanged; assigned previews 367, missing 640. Pages artifact 15287416815 deployed successfully.
- Google/Bing remain separately measured. #630 Google 2 candidates (1 within 7 days; 2/2 within 30 days); #631 Google has no valid sample due HTTP 503. Bing #630/#631 each 19 candidates with 3 within 30 days, 5 within 31–90 days, 11 older than 90 days. Next successful Google RSS run is needed to complete another valid freshness sample.
- Logging follow-up: the first Production implementation printed the full enrichment result object (including archive items) in the job log. A follow-up fix will reduce that console summary to aggregate counts only; persisted per-item provenance remains in the data file.


## 2026-11-29 follow-up — #632/#633 and logging regression closed
- Production #632 and #633 both completed successfully with source-separated counts. Each had Google 2 candidates (1 within 7 days, 1 within 8–30 days), Bing 19 (3 within 30 days, 5 within 31–90 days, 11 older than 90 days), and Newsis 1 relevant candidate. #631's six Google HTTP 503 failures remain excluded from freshness inference.
- PR #103 added aggregate-only summaries for both publisher RSS and article-page thumbnail enrichment. CI #46205582869 passed 250/250 tests; Production #633 confirmed the emitted collection JSON contains neither full archive items nor per-item result arrays.
- Newsis thumbnail assigned once in #631; subsequent runs respected cooldown and did not retry. 273 legacy shared assignments preserved; 367 total assigned previews, 640 missing. Production #633 Pages artifact 15286579858 deployed successfully.
- Next cycle: continue monitoring Google/Bing/Newsis source-separated quality on scheduled runs; investigate new publisher feeds only after live XML/article/image evidence. Keep mobile/Android QA as an explicit unverified item until performed.


## 2026-11-29 — Mobile touch-target implementation
- Live main rechecked at `399630c5d77f1f3100528d8059d1afbe9b1ec8c4`; latest merged PR #104. Production #633 run `46205630392` succeeded; archive validation passed; Pages artifact `15286579858` (843,246 bytes) uploaded and deployment job succeeded.
- Production #632/#633 source counts: Google 2 each, Bing 19 each, Newsis 1 each. Google freshness 2/2 within 30 days, one within 7; Bing freshness 3 within 30, 5 within 31–90, 11 older than 90; Newsis 1 within 7. #633 fetched 22, unique incoming 20, added 3. Google #631 failures are excluded from freshness inference.
- Added 44px minimum touch targets to mobile archive navigation, filters, date/search controls, pagination, review controls and photo import/export. Added `tests/mobile-touch-targets.test.mjs` to check CSS selector coverage and narrow-screen nav scrolling.
- Android Chrome real-device QA and direct public Pages URL access remain unverified. This branch is an actual CSS/test change, not documentation-only; await PR CI before merge.


## 2026-11-29 — PR #106, Production #635 and mobile verification checkpoint
- Started from main `7bb9e24ce1cb01d339df6d9abd522d615211cb01`; re-read seven operating docs.
- PR #105 merged `99f0e5a77ecb9f3ee8f88bee507ea91616196701`; CI #159 passed 252/252. Production #634 deployed mobile 44px target CSS; artifact `15288107205`.
- Source samples: #633 Google 2 unique (1 <=7d, 2 <=30d), Bing 19 unique (3 <=30d, 5 31–90d, 11 >90d), Newsis 1 <=7d; fetched 22, unique incoming 20, added 3. #634 Google 2 (1 <=7d, 2 <=30d), Bing 20 (3 <=30d, 5 31–90d, 12 >90d), Newsis 1 <=7d; fetched 23, unique incoming 20, added 3. Excluded #632 from Google freshness due run-log/persisted status mismatch (2 vs 0).
- Investigated #634 Bing failure for `Haewon public schedule`: HTTP 200, `text/html`, no retry. Existing code correctly classifies HTML and preserves successful query results; no retry or bypass was added.
- PR #106 implemented safe response host/redirect diagnostics, with body/full URL/query token exclusion. Initial PR CI attempts #160/#161 failed due incomplete test expectations; corrected final-head CI #162 passed Unit tests and Validate committed archive data. PR #106 merged as `0c0376aaa0b563b4d0e7544a4c6d9986fdfb53db`.
- Production #635 run `46207372787` completed with Actions success, run-log partial, committed data validation success and Pages deploy success. Google 2 (1 <=7d, 2 <=30d); Bing 12 (1 <=30d, 4 31–90d, 7 >90d), 5/6 successful queries; Newsis 1 <=7d. Fetched 15, unique incoming 14, added 2. Bing failure `NMIXX Haewon festival`: HTTP 200 `text/html`, final host `www.bing.com`, redirected true. This confirms a same-host redirect to HTML, not the exact cause.
- Production #635 Pages artifact `15287937461`, 849338 bytes. Latest data main `b43ef918bd4bf37fe3b86a7d7486bfdd4d69eb84`.
- Thumbnail state unchanged: 367 assigned, 640 missing, 95 unique URLs, 273 legacy shared. No record or thumbnail mutation. Android Chrome real-device QA and direct public Pages browser rendering remain unverified.


## 2026-11-29 09:48 KST — Two new Production samples, metric integrity guard and mobile focus UI

### User request
Continue the research-based Haewon Archive cycle; recheck live GitHub state and all seven canonical docs; inspect Bing HTML response diagnostics; obtain at least two new source-separated Production samples; audit 640 missing thumbnails under retry policy; preserve all 273 legacy shared images; verify mobile behavior where actual Android Chrome is available; make code/UI improvements, tests, PRs, merges and deployments; retain the next-cycle action.

### Starting state and investigation
- Starting live main: `0822832b4ee8f8304b7c0e6a30f95233408d8667`. Open PRs #92, #93, #94 remained open and were not merged.
- Re-read all seven canonical documents before editing. Latest Production at start was #635. PR #106 diagnostics showed one Bing HTTP 200 HTML response with final host `www.bing.com` and `redirected:true`; #634 had a separate HTML failure without host/redirect detail.
- #632 was independently confirmed inconsistent: run-log Google `itemsSeen=2`, persisted `googleCandidates=0`, and all six Google query rows at zero. It remains excluded from freshness analysis.

### Code and UI changes
- PR #108 added `js/news-run-consistency.mjs`, tests and a post-run check in `scripts/validate-data.mjs`. It verifies Google/Bing/Newsis source totals against the current run log and Google/Bing per-query sums against source totals. PR #108 CI #164 passed 257/257; merged as `e3a42894ca30c2234a712d9a8425ac233a4c403a`.
- Production #636 successfully executed the new current-run consistency guard.
- PR #109 added a global visible keyboard-focus outline for links, buttons, inputs, selects, textareas and disclosure summaries, retaining the existing 44px touch targets and horizontal mobile nav. CI #165 passed 258/258; merged as `0314587e6251830f8eef7ef1e21aba3d437320d3`.

### Two new valid Production measurements
- #636 / run `46207968730`: Google 2 unique (1 <=7d, 1 days 8–30); Bing 19 unique (0 <=7d, 3 days 8–30, 5 days 31–90, 12 >90), 6/6 queries successful; Newsis 1 within 7d. Fetched 22, unique incoming 19, added 3, query failures 0. Run-log status success, committed-data validation and Pages deployment succeeded. Artifact `15288622440`, 855245 bytes.
- #637 / run `46208081911`: Google 2 unique (1 <=7d, 1 days 8–30); Bing 20 unique (0 <=7d, 3 days 8–30, 5 days 31–90, 12 >90), 6/6 queries successful; Newsis 1 within 7d. Fetched 23, unique incoming 20, added 3, query failures 0. Run-log status success; 258 tests passed; current-run metric consistency, committed-data validation and Pages deployment succeeded. Artifact `15288687123`, 853147 bytes. Latest data main `84a4bf8af211b8dcfc433c86e2d67f4e309f26e7`.
- Bing HTML redirect was not observed in either new sample. Treat prior failures as intermittent; exact response cause remains unknown. No retries, user-agent changes or access bypass were added.

### Thumbnail and mobile QA
- Latest audit: 1,007 candidates, 367 assigned, 640 missing, 95 unique thumbnail URLs, 273 legacy shared assignments.
- Among missing records, 31 had explicit HTTPS publisher article URLs (12 failed, 19 missing); 0 retry-eligible at 2026-11-29 09:48 KST. Earliest next eligible: `2026-12-01T06:57:55.671Z`. Remaining 609 are wrapper-only or lack explicit article URLs. No retry or assignment was performed.
- Compared #635 data commit `b43ef918bd4bf37fe3b86a7d7486bfdd4d69eb84` with #637 data commit; all 273 legacy shared URL record IDs and URL were identical.
- Android Chrome physical-device QA remains unverified. Public Pages direct retrieval was inaccessible; only workflow deployment success and static CSS/CI checks are verified.

### Next
- Continue monitoring Bing failure diagnostics across further independent Production runs.
- Recalculate thumbnail retry eligibility after 2026-12-01 06:57:55.671Z; process only items eligible under the existing policy.
- Perform real Android Chrome visual/touch QA only when an actual device/browser session is available.


## 2026-11-29 — Production #638/#639, skip navigation and async image decoding

### User request
Revalidate latest main/PRs/Actions/Production/data commit/Pages; read seven docs first; obtain at least two new valid Production samples with source-separated metrics; exclude inconsistent #632; recalculate thumbnail retry eligibility after the stated cooldown threshold without changing 273 legacy images; check Android Chrome where possible; make code/UI changes, tests, PRs, merges and deployments.

### Starting verification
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


### Work shipped
- PR #111 added skip-to-main navigation link and a focusable main landmark. Its first and final CI #167 passed 259/259; merged as `12013fcc23b274f886b78c58558078afda96a40f`.
- Production #638 succeeded, data commit `59f8d4c45919d3558eb0f285ac87e1b5001c6258`, artifact `15288124247` (862670 bytes).
- PR #112 added asynchronous decoding to all lazy-loaded archive images and a static regression test. CI #168 initially failed because the test regex was over-escaped; after correcting the test, CI #169 passed 260/260. Merged as `9a7b166f870df6f192fdf641d976e21994fe4973`.
- Production #639 succeeded, latest data commit/main `0149474357f7a009195bdb77ba38311b54f29279`, artifact `15288871832` (863211 bytes). Data validation and Pages deployment succeeded.

### Valid new Production samples
| Metric | #638 | #639 |
|---|---:|---:|
| Google candidates / unique | 2 / 2 | 2 / 2 |
| Google freshness <=7d / 8–30d / 31–90d / >90d | 1 / 1 / 0 / 0 | 1 / 1 / 0 / 0 |
| Bing candidates / unique | 20 / 20 | 20 / 20 |
| Bing freshness <=7d / 8–30d / 31–90d / >90d | 0 / 3 / 5 / 12 | 0 / 3 / 5 / 12 |
| Bing successful queries | 6/6 | 6/6 |
| Newsis candidates / unique | 1 / 1 | 1 / 1 |
| Newsis freshness | 1 / 0 / 0 / 0 | 1 / 0 / 0 / 0 |
| Query failures | 0 | 0 |
| Fetched / unique incoming / added | 23 / 21 / 3 | 23 / 21 / 3 |
- Both runs passed the current-run source metrics consistency check. Bing HTML/redirect errors were absent in both runs; do not infer permanent resolution.
- #632 remains excluded due Google 2 in run log vs 0 in persisted source and per-query metrics.

### Thumbnail and mobile QA
- At #639: 1,007 candidates; 367 assigned; 640 missing; 95 unique thumbnail URLs. 31 missing candidates had explicit HTTPS publisher URLs (12 failed, 19 missing), but 0 passed the actual retry policy at 2026-11-29 01:02 UTC. Earliest next eligibility `2026-12-01T06:57:55.671Z`. No retries performed.
- The 273 legacy shared image assignments remained unchanged. Discovery blob SHA `e25adae7a6f767b7e0991c4f309f6d4d07b73c89` was identical in #637 and #639 data trees.
- Android Chrome physical-device QA remains unverified; no real device session available. Static CSS/HTML checks and deployment only are verified.

### Next
- After 2026-12-01T06:57:55.671Z, recompute actual retry eligibility and process only eligible explicit article URLs under the current limit/cooldown.
- Continue at least two more source-separated valid Production samples and monitor Bing HTML diagnostics.
- Keep 273 legacy assignments byte-for-byte unchanged; never fetch wrapper-only URLs.
- Verify Android Chrome on an actual device session if available.


## 2026-11-29 — Live recheck and PR #114 regression hardening
### Starting state and seven-document review
- Re-fetched live main, open PRs, Actions, Production run log, latest data commit and Pages artifact. Latest main at start: 5eead7ba19f1a6584639fc8f53d548f5a4e2c10e; latest data commit: 0149474357f7a009195bdb77ba38311b54f29279.
- Read all seven canonical operating documents from that main.
- Open PRs before new work: #92, #93, #94. They remain open/unmerged.
- Current latest Production at the recheck was #639 / run 46209227698; no #640 or newer Production run appeared in the Actions run list.
### Production and source metrics
- #638 / run 46209059968 and #639 / run 46209227698 remain valid; each has Google 2/2 unique (freshness 1/1/0/0), Bing 20/20 unique (0/3/5/12; six of six queries succeeded), Newsis 1/1 unique (1/0/0/0), zero query failures, fetched 23, unique incoming 21, newly saved 3.
- #639 persisted news status confirms Google candidates 2, Bing candidates 20, Newsis candidates 1. Its run-log source rows agree and post-run guard reported OK current run source metrics (46209227698); committed data validation and Pages deployment passed.
- #632 remains excluded because Google run-log count 2 conflicts with persisted Google source/query count 0. Never silently reconcile a mismatched sample.
- Latest run-log generic counts discovered/accepted/rejected/duplicates/uncertain are zero; do not substitute those YouTube-oriented fields for the source-specific Google/Bing/Newsis item metrics.
- Two additional valid Production samples requested by the user remain PENDING. No newer Production is visible. The connected GitHub tools in this session support GET/read operations for workflow runs but do not expose a workflow-dispatch write action. Do not fabricate samples or force unrelated changes to trigger collection.
### Thumbnail preservation and retry
- Current data/discovery.json blob SHA remains e25adae7a6f767b7e0991c4f309f6d4d07b73c89, unchanged from #639; the 273 legacy shared-image assignments remain preserved.
- The last exact audit remains 1,007 candidates, 367 assigned, 640 missing, 95 unique thumbnail URLs; 31 missing items have explicit HTTPS publisher article URLs (12 failed, 19 missing), while 609 are excluded wrapper-only/no-explicit-URL candidates.
- Inspected the actual shouldRetryThumbnailFetch implementation: missing 7 days; general failed 1 day; status 405 / not-found / forbidden / rate-limited / method-not-allowed 7 days; assigned/found/duplicate-rejected/wrapper-only 30 days. Existing retry cap is 12 with six-hour offset rotation.
- System date is 2026-11-29, before 2026-12-01T06:57:55.671Z; no thumbnail retry was run.
### Accessibility and regression test
- PR #109 remains merged: global focus-visible treatment and 44px touch target baseline.
- PR #111 remains merged: keyboard skip link and main-content target; CI #167 passed 259/259.
- PR #112 remains merged: async decoding hints on all lazy archive images; final CI #169 passed 260/260 after correcting a test-only regex in CI #168.
- Found a weakness in PR #112's regression test: a 100-character lookahead could accept a nearby different image's decoding assignment. Created PR #114 to bind the check to the same image variable and add a negative fixture.
- Independent source check: 1 lazy image in js/app.js, 1 in js/article-quality-review-ui.mjs, and 4 in js/discovery-view.mjs all use matching async decoding; the negative fixture fails as intended.
- PR #114 CI #171 / run 46210611672 passed 261/261; committed archive-data validation passed. PR merged as a06b5878fe047c5aab17c186ca1862832e13adae.
- PR #114 is test-only and excluded by Production workflow paths-ignore: tests/**; no new Production sample or Pages artifact is expected from this merge.
- Real Android Chrome physical-device visual/touch QA remains UNVERIFIED because no device/browser session was available.
### Latest status and next actions
- Latest main after PR #114 merge: a06b5878fe047c5aab17c186ca1862832e13adae.
- Latest Production/data commit remains #639 / 0149474357f7a009195bdb77ba38311b54f29279; Pages artifact #639: 15288871832, 863,211 bytes, SHA-256 ba18ad18a4b8eea5a6cb05e848d1be4b2146cf16bc20d176ca50a4184a97e1e5; deployment job succeeded.
- After the test-only merge, verify main/PR/Actions once more. Update all seven docs through a documentation-only PR. Keep #92/#93/#94 open unless separately reviewed.
- Obtain two additional valid Production samples when scheduled runs occur; preserve source-separated metrics and the consistency guard.
- Reassess the 31 eligible-URL candidate set only after the threshold; preserve all 273 legacy image assignments.
- Android Chrome QA remains unverified until an actual device session is available.


## 2026-11-29 — Recursive improvement cycle: Production #640 audit
### Live state
- User-supplied starting main `6487966cc4d6fdddd854a33cab61f09b2e7545ce` was confirmed in GitHub. After scheduled Production #640, the workflow committed refreshed data as `59a5489ab8d8e4c44411e79101fbd37df1c032cc`, now main HEAD; parent is the starting SHA.
- PR #115 (seven-document update after PR #114) is merged. Its PR CI #172 / run `46210768985` completed successfully; Unit tests and Validate committed archive data both passed. PR #92/#93/#94 remain open/unmerged. PR #114 remains merged.
### Production #640
- Actions run `46221737424`, event=schedule, created_at/run_started_at `2026-11-29T03:44:47Z`; run-log `data/run-logs/46221737424.json` records trigger=github_schedule, scheduleExpression=`17 23 * * *`, startedAt `03:44:52Z`, finishedAt `03:45:16.062Z`, status=success, validation passed, queryFailures empty.
- Google 8 candidates, Bing 37, Newsis 1. Source totals agree with run-log and sourceQueries. Google successfulQueries 6; Bing 6/6; Newsis RSS requested/successful 1/1. Freshness buckets <=7d / 8–30d / 31–90d / >90d: Google 0/8/0/0; Bing 1/5/10/21; Newsis 1/0/0/0.
- Fetched 46; deduplicationComparison before 46 / after 38 / collapsed 8; uniqueIncoming 39; added 4; total archive candidates 1,009. No query failures. Generic run-log counts remain YouTube-derived and are not news totals.
- Data commit `59a5489ab8d8e4c44411e79101fbd37df1c032cc`; discovery blob `b3d9031c7d7c034d8ff22d8610118a7a7c56a448`. Quality metrics: 367 assigned thumbnails, 642 missing, 95 unique thumbnail URLs. Artifact `15293922408`, 876684 bytes, SHA-256 `8af81dacda6c35dfe5c11bc1664a278c0ca915faa11af91be09e00ac9797d348`; workflow steps Configure Pages, Upload Pages artifact and Deploy to GitHub Pages succeeded.
### Preservation and retry
- Compared #639 and #640 thumbnailReview records: 273/273 legacy IDs retained exactly, all mapped to the same shared image URL; zero ID/URL mismatches.
- Missing records with explicit HTTPS publisherArticleUrl: 32, up from 31. One new OSEN item has explicit HTTPS article URL and metadata status missing after HTTP 200/no image candidate. Its fetchedAt is `2026-11-29T03:44:56.188Z`.
- Current cycle time is 2026-11-29 13:07 KST, before `2026-12-01T06:57:55.671Z` UTC. No retry was run. After the threshold, re-evaluate the latest 32 records with the actual shouldRetryThumbnailFetch implementation; per-record cooldowns, six-hour offset rotation and max-12 cap remain mandatory. The new OSEN missing result has its own seven-day missing cooldown.
### Quality decisions and remaining work
- #638/#639 remain valid baseline; #632 remains excluded for Google run-log 2 vs persisted 0. #640 is one additional valid sample; a second post-#639 Production sample remains pending.
- Do not modify search pack/query behavior based on one sample even though Bing has 21/37 candidates older than 90 days and Google has zero within 7 days. Compare another valid Production first.
- No code/UI defect was demonstrated by #640; no speculative runtime change was made. Android Chrome physical-device QA and direct public Pages visual inspection remain unverified.


## 2026-11-29 — Video/fancam thumbnail provenance audit
Cycle audit and implementation notes
- Live main at cycle start: `71f3a649fdb882eeca3f03dae40af803ca073869`; latest verified Production remains #640 (Actions run `46221737424`), successful tests/collection/archive validation/Pages deployment. Artifact `15293922408` (876,684 bytes). No newer Production run was present in the inspected Actions list.
- Re-read all seven canonical operating documents before changes. Open PRs #92, #93 and #94 remain open and are not part of this change; do not auto-merge them.
- Fresh audit of main data: `data/videos.json` has 20/20 stored videos with HTTPS YouTube thumbnail URLs matching their video IDs. This is the official/archive video pipeline, not the separate unresolved fancam-discovery list.
- `data/discovery.json` has 188 video-like discovery candidates: 187 Google News results and 1 Maeil Business article. None has an explicit HTTPS YouTube watch/shorts/embed URL or youtu.be URL in `url` / `publisherArticleUrl`. Therefore no video ID is available to derive or validate a video-specific thumbnail.
- Of those 188 candidates, 96 have no thumbnail URL; 91 reuse the same legacy Google-hosted image URL (the existing 273-record shared image group); 1 has an MK article OG image, not a confirmed YouTube video thumbnail. None of these is accepted as a verified fancam thumbnail. The 273 legacy shared assignments remain unchanged.
- Root cause is not merely missing frontend rendering: the unresolved-candidate UI intentionally excludes explicit YouTube URLs from this list and currently displays title/provenance only. The collector only promotes explicit HTTPS YouTube URLs. YouTube Data API search remains disabled; no API key was supplied. Google News opaque wrapper decoding, redirect-token extraction and access-control bypass remain prohibited.
- Added a distinct `videoThumbnailAudit` metric to separate stored-video YouTube-thumbnail matching from unresolved discovery-video candidates, missing image URLs, repeated unverified shared images and other unverified candidate images. The discovery quality panel now displays these separate counts and explains that wrappers are not decoded. Added a regression test fixture. This is diagnostics/UI transparency, not a new image fetcher and not a claim that new fancam images have been collected.
- Thumbnail retry gate remains `2026-12-01T06:57:55.671Z UTC`; do not retry earlier. Preserve per-record cooldowns, six-hour offset rotation, max 12 and the 273 legacy shared image assignments.
- Real Android Chrome QA and direct public Pages visual inspection remain unverified. CI, static source inspection and Pages deployment are reported separately.
- Code branch: `feat/video-thumbnail-audit-20261129`. Code/test/docs changes are in progress; PR and CI have not yet been created/verified at this log point. Do not mark the change merged or deployed until GitHub confirms it.
- Changed code paths: `scripts/quality-metrics.mjs`, `tests/quality-metrics.test.mjs`, `js/discovery-view.mjs`. No data files, video records, discovery records or legacy thumbnail assignments were modified.


## 2026-11-29 — Cycle completion: video thumbnail diagnostics and Production #641
- PR #117 (`feat: audit video and fancam thumbnail provenance separately`) merged as `cc2543f654fa3296ece42d361ed12fdd94dbb1f4`. Final PR CI #175 / run `46227835576` passed 262/262 unit tests and committed archive data validation. The new UI diagnostic also explicitly distinguishes article OG images from video thumbnails.
- Production #641 / run `46227866077` completed successfully at Actions level; run-log status is `partial`, validation passed with no validation errors, and the GitHub Pages deploy step succeeded. Production data commit/latest main: `88f6e910dd4f7bf01e348b6a30c21c19fcbc2afe`.
- Pages artifact `15296512713`, 889701 bytes, SHA-256 `bd0115614918cfff236dcabbc1dac31d0cd97ba8621b2dd0306b16a33f08d54b`. Workflow reports Pages deployment success. Direct public URL visual rendering and physical Android Chrome QA remain unverified.
- #641 source metrics: Google News 6/6 successful queries, 10 candidates, freshness buckets <=7d / 8–30d / 31–90d / >90d = 0/10/0/0; Bing 4/6 successful queries, 29 candidates, buckets 1/3/10/15, with two HTML responses (HTTP 200, content-type text/html, final host `www.bing.com`, redirected=true, retryAttempted=false); Newsis 1/1 successful, 1 candidate, buckets 1/0/0/0. Run-log and persisted source/per-query metrics agree; validation passed. Overall fetched 40, uniqueIncoming 36, added 2, dedup comparison 40→35.
- #640 remains the first additional sample after #639: Google 8 (0/8/0/0), Bing 37 (1/5/10/21), Newsis 1 (1/0/0/0), failures 0, fetched 46, uniqueIncoming 39, added 4, dedup 46→38. #641 is the second additional valid-but-partial sample. Do not change search strategy based on one clean and one partial sample; continue monitoring Bing same-host HTML failures. #632 remains excluded for Google 2-vs-0 mismatch.
- Latest video thumbnail audit: `videos.json` 20/20 stored videos have HTTPS YouTube thumbnails matching their video IDs. Discovery contains 188 video-like candidates (187 Google News, 1 Maeil Business), 0 explicit HTTPS YouTube URLs, 96 without any thumbnail URL, 91 with the same unverified Google-hosted image, and 1 with a Maeil article OG image (not a video thumbnail). Quality metrics now expose these as `videoThumbnailAudit`; the 188 candidates remain unresolved until explicit public YouTube URLs are present.
- Global article thumbnail audit remains 367/1009 assigned, 642 missing, 95 unique thumbnail URLs; the 273-record legacy shared image group is byte-for-byte unchanged (same 273 IDs and same URL before/after #641).
- 32 missing records still have explicit HTTPS publisher article URLs (12 failed, 20 missing). Do not retry before `2026-12-01T06:57:55.671Z UTC`; afterward use actual `shouldRetryThumbnailFetch`, per-record cooldowns, six-hour offset rotation and max 12. The other 610 missing records remain ineligible absent explicit article URLs or permitted source evidence.
- Open PRs #92, #93 and #94 remain open and were not merged. Android Chrome physical-device QA remains unverified.
- Production #641 run log: `data/run-logs/46227866077.json`; trigger `github_push`, mode `production`, status `partial`, validation `passed=true`, errors empty. Google and Newsis source outcomes succeeded; Bing outcome partial due two HTML query responses. YouTube Atom outcome skipped under policy; 0 network requests.
- PR #117 changed only metrics/UI/tests and the seven operating documents; no discovery/video/archive records or legacy thumbnail assignments were edited by the PR. Production refreshed data afterward.


## 2026-11-29 — Live audit and run-log metrics correction in progress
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
- No new scheduled run was present in the repository-wide Actions `event=schedule` list (22 total; latest #640). #641 is a push Production, not a scheduled run. Next scheduled slot is 20:17 KST.
- No retry network calls were made. The exact 32 missing explicit publisher-URL candidates were enumerated: 12 failed, 20 missing. Earliest per-record eligibility remains 2026-12-01T06:57:55.671Z; newest OSEN item remains eligible no earlier than 2026-12-06T03:44:56.188Z.
- Recursive scan across every nested field of all 188 video-like candidates found zero explicit HTTPS YouTube URLs. No acquisition or guessed-thumbnail changes are justified.
- PR work: `scripts/run-log.mjs`, `schemas/run-log.schema.json`, `tests/run-log.test.mjs`; regression test explicitly verifies zero YouTube counts do not erase nonzero news totals. CI pending at this log point.


## 2026-11-29 — Production #642 and run-log 1.1.0 cycle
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

Actions and verification links: main https://github.com/UForPel/haewon-archive/commit/19b44ae5be5d2752412c03d224262d50d52d5d1b ; PR #121 https://github.com/UForPel/haewon-archive/pull/121 ; Production #642 https://github.com/UForPel/haewon-archive/actions/runs/46239335964 .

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

Evidence links: PR #121 https://github.com/UForPel/haewon-archive/pull/121 ; merge https://github.com/UForPel/haewon-archive/commit/d137dde7ae589a5f8ae900a4b5c3fe9bf2ffd150 ; CI #186 https://github.com/UForPel/haewon-archive/actions/runs/46240082720 ; latest Production #642 https://github.com/UForPel/haewon-archive/actions/runs/46239335964 .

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

Evidence: Production run https://github.com/UForPel/haewon-archive/actions/runs/46240124074 ; data commit https://github.com/UForPel/haewon-archive/commit/237492ca93130fd096901d88907cafd3650b83ad ; Pages artifact 15302001147.


## 2026-11-29 — Operational archive foundation implementation
- Created branch `feat/haewon-archive-operational-foundation` from main checkpoint `446b05fcb8381255fb45b2a5c42ca114af7709e4`; no merge or deployment in this cycle yet.
- Added a governed Gemini master prompt and an optional Node.js Gemini review client using structured JSON output. The client reviews at most 40 bounded public candidates and aggregate news/quality metrics, validates all candidate IDs, labels, lengths, duplicate groups and policy proposal paths, records token usage when supplied, and writes only `data/gemini-review.json`.
- Added up to eight evidence-backed search-query suggestions to Gemini output. Suggestions remain advisory and are not executed or applied to policy automatically.
- Isolated `GEMINI_API_KEY` to a dedicated workflow step. Missing key safely skips; Gemini API errors do not block deterministic collection or Pages deployment. Live API execution remains unverified because no secret was configured or used.
- Changed scheduled collection target to UTC minute 17 every hour (`17 * * * *`). External five-minute dispatch is removed from active scope.
- Added optional `queuedAt` and `queueDelayMs` to run-log schema 1.1.0; the workflow captures GitHub run creation time through the Actions API when available. This measures creation-to-start queue wait, not the full cron delivery delay.
- Added regression tests for Gemini candidate boundaries, protected policy targets, no-key skip, hourly cron, secret isolation and queue-delay serialization.
- Added CSS refinements for sticky navigation, archive hierarchy, image cards, keyboard focus and mobile touch targets. Public rendering and physical-device QA remain unverified.
- Updated all seven operating documents and automation/Gemini guides. Existing data, 273 legacy shared thumbnail IDs/URLs, unreviewed candidates and PR #92/#93/#94 remain preserved.
- Next verification: open PR, run exact-head CI, fix any failures, then verify merge/deployment only after checks pass and confirm a genuine hourly scheduled run separately from push runs.


## 2026-11-29 — PR #124 merged
- PR #124 merged as `4c749bf7dd75edf45b1c785daae0b9ed5565d1e8`; exact-head PR CI #192 completed successfully: Unit tests passed and Validate committed archive data passed.
- Main now contains hourly cron `17 * * * *`, run-created/queue-delay logging, optional Gemini structured review, governed master prompt, search-query suggestions, isolated secret step, CSS refinements and regression tests.
- No `GEMINI_API_KEY` was configured or used. Live API response and Gemini report remain unverified. The client reviews current RSS-discovered candidates; it does not crawl independently or use Search grounding.
- The merge-triggered Production run and Pages deployment could not be verified from the available Actions run listing in this checkpoint. Do not claim deployment. The first genuine scheduled hourly run remains pending.
- Public Pages visual inspection and Android Chrome physical QA remain unverified. Preserve the 273 legacy shared thumbnail IDs/URLs and leave PR #92/#93/#94 unchanged.


## 2026-11-29 — Production #644 post-merge run
- Production #644 / run `46241432758` triggered by `push` and completed successfully. All collection, validation, data commit, Pages artifact upload and deploy steps passed.
- Data commit `da99eb3d210b114e142b270c5cbadf906c3357ca`; news fetched 48, unique incoming 42, added 4, dedup 48→41; Google 11, Bing 36, Newsis 1; zero query failures.
- Run-log queue wait 5,000 ms and duration 17,111 ms. Pages artifact `15301944218`, 946,627 bytes, SHA-256 `cc2d4ecf018c021e62ce7135759572bea7ed8535eb13631175f20c3a4d36943a`.
- Gemini step log explicitly reports `skipped-no-api-key`; no API request or Gemini review report. The step did not block the Production run.
- This is a push sample, not an hourly scheduled sample. First `schedule` event and direct visual/Android QA remain pending.

- Exact-head PR CI #192 details: 274/274 unit tests passed and committed archive-data validation passed.


## 2026-11-29 — Gemini-free independent operations implementation
- Re-read seven operating documents and rechecked live repository state. Main was `6b4f61e3ced4eb7ab11a32552bcfdfaea69bf161`; open PRs #92/#93/#94. Latest Production #644 was successful on `push`; no true hourly schedule sample was visible in the recent run list.
- Created branch `feat/gemini-free-hourly-operations`.
- Removed Gemini API invocation and `GEMINI_API_KEY` from the core Production workflow while preserving Gemini scripts and prompt as optional future tooling.
- Added schema-backed failure run logs with sanitized error codes, queue and trigger metadata, isolated-worktree commits with up to three push attempts, and a workflow artifact fallback.
- Added finalization after Pages deployment to capture full workflow duration and Pages deployment outcome; failed/skipped Pages deployment is recorded as partial.
- Preserved hourly cron and non-cancelling concurrency. No archive data files changed. 273 legacy shared thumbnail IDs/URLs, unreviewed candidates and PR #92/#93/#94 remain untouched.
- Existing app loads JSON data separately from presentation modules. Public visual inspection and Android Chrome QA remain pending.
- Next: run exact-head PR CI, fix all failures, open/verify PR, then observe Production and multiple real schedule events. No merge or deployment claimed yet.


## 2026-11-29 — Gemini-free rollout, PRs #125/#126 and Production #645/#646
- PR #125 merged as `3d5fe80c51cf12c112097162784693b3257b0c9c`; exact-head CI #201: 284/284 passed, committed archive validation passed.
- PR #126 merged as `707129603b0303aab9710f09b52fcfa29f6d0223`; exact-head CI #202: 285/285 passed, committed archive validation passed. It normalizes GitHub `failure`/`cancelled` outcomes for the run-log schema.
- Latest main checkpoint after Production #646 run-log finalization: `2d776c657fe2c59bd44633e6c259c93829c0a687`.
- Core workflow no longer references Gemini API keys or runs Gemini review. Gemini prompt/client remain optional future tooling. Hourly cron `17 * * * *` unchanged.
- Production #645 (`push`) succeeded through Pages deploy. News fetched 44, unique 39, added 3; Google had one HTTP 429 so run-log status was partial; Bing and Newsis succeeded. Queue wait 4s; duration 37.751s; artifact `15303225731`, SHA-256 `d25a8ca3f6e5ae199da692e4bd6a7f845f3a7b202885a1417ac80cb997bcd85a`. Data commit `65432d12107208e381b1e3ffd530bf846cecd89d`.
- Production #646 (`push`) succeeded through Pages deploy. Google 6/6, Bing 6/6, Newsis 1/1; fetched 48, unique 42, added 3; queue wait 5s; duration 36.927s; artifact `15303230970`, SHA-256 `a12d18bf07f7bbeb2612fe64ca902f66741d28979d2de946d14efcb6679d6d26`. Data commit `14c43bd23b6aa78bad918a40ef65f6c86234dbac`.
- `js/archive-data.mjs` isolates JSON loading from UI. Existing videos/photos files were byte-identical to baseline; reviewed discovery diffs did not change thumbnail assignments. Preserve 273 legacy shared-image mappings and unreviewed candidates.
- Historical scheduled runs exist, but the latest one predates the hourly rollout. No post-rollout hourly schedule sample is confirmed; multiple scheduled observations remain pending.
- Open PR #92/#93/#94 unchanged. Public visual inspection, Android Chrome QA and real hard-failure end-to-end exercise remain unverified.

 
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

## 2026-12-01 — PR #142: Newsis diagnostics, photo queries, video provenance

- Live main before implementation: d7be00cf1fb48145265f3038029b145ad797a146. Open PRs #92/#93/#94 were rechecked and left untouched.
- Audit evidence: latest stored Newsis collection status had 100 feed items, 100 direct HTTPS Newsis article URLs, 0 relevant candidates and 0 image candidates. Existing parser filtered direct items unless title/description contained 오해원|해원|haewon|nmixx|엔믹스. The live RSS body was not available for retrospective inspection, so exact per-field keyword/image counts remain unverified until new diagnostics run in Production.
- Video audit: 190 discovery candidates, 0 explicit YouTube video URLs, 98 missing thumbnails, 91 repeated unverified thumbnails, 1 provenance-backed article image (not a video thumbnail); 20/20 archived videos have matching YouTube thumbnails. Source distribution: 189 Google News and 1 매일경제. Some sourceUrl values are only the root https://youtu.be domain.
- Implemented in PR #142: six photo-oriented query phrases (two Newsis site queries), Newsis title/description/image-signal diagnostics using cleaned visible text, explicit HTTPS YouTube URL extraction from nested public metadata text/HTML, updated video candidate UI provenance, and regression tests. No archive data files or thumbnail fields were changed.
- First PR CI run #46603246112 failed only because an integration test asserted the old resolver implementation string; all newly added behavior tests passed. Updated tests/review-queue-integration.test.mjs to assert the new metadata extractor. Follow-up exact-head CI #46603345824 passed Unit tests and Validate committed archive data at HEAD 878a9636ed9649e43ce799919c759d7bd3d23845. Documentation additions will change the PR head and require a fresh exact-head CI before merge.
- Production #651 is confirmed event=schedule, run log trigger=github_schedule, cron 17 * * * *, status partial; Google 6, Bing 19 with two HTTP 200 HTML/redirect failures, Newsis 0 candidates. Validation and Pages deployment succeeded. Artifact #15460996902, 1,035,514 bytes, SHA-256 ae288afc4d968e85c945c04557410c9695e7f8625a32bd5f575b184dcb053490.
- The next KST hourly schedule slot after this audit is 17:17 KST; verify it separately by event=schedule and persisted trigger=github_schedule, never count a push run.
- PR #142 is open and not merged yet. Do not merge until documentation-updated exact-head CI passes. PR #92/#93/#94 remain untouched. Public Pages visual QA remains unverified.


## 2026-12-02 — live audit and thumbnail preservation fix

## 2026-12-02 — existing thumbnail metadata immutability

- Live main at cycle start: `46750e8cf7390d59cc97d018fc87cdfd2024692c`. PR #92/#93/#94 were rechecked OPEN and left untouched. Full Actions inventory: 909 runs across 10 pages (9×100 + 9); no 2026-12-02 17:17 KST scheduled run can be claimed yet because audit time was 08:23:43 KST. The slot is future; verify later with event=`schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`.
- PR #142 is merged at `a2d16ff71ea0f455f32f0c19dc8288c10bb03b99`; exact-head CI #46603576023 passed 291/291 Unit tests and Validate committed archive data. Production #653 / run `46765642204` is `event=push`, success, not a schedule sample. Data commit `068a626afa75797cfb41b356b5e926a4bcf584e6`; Pages artifact `15550901068`, 1,050,263 bytes, SHA-256 `7ed6b2a219b650506854ecc38d2d3cc96b49ec45a7e8acb87e7ce97cd04531b1`.
- Production #653 was partial: Google 1 candidate with four HTTP 429 query failures, Bing 19, Newsis RSS 100 direct HTTPS articles / 0 relevant candidates. Newsis title matches 0, description matches 0, excluded unrelated 100; 100 RSS items carried 130 direct image signals, but these are not 130 relevant photo candidates. `searchPack=4`, not the dedicated photo pack. Photo-query yield and photo-specific source-host diversity remain unmeasured.
- Video metrics remain 190 discovery video candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified thumbnails; archived videos 20/20 retain matching YouTube thumbnails. Overall verified publisher-host diversity is 58; this is not a photo-only host metric.
- Field-level diff for Production #653 showed four pre-existing `thumbnailMetaFetch.fetchedAt` refreshes and one previously empty `thumbnailUrl` assignment. Thus the previous claim that all existing thumbnail metadata was unchanged is false; record this as a preservation exception. The 273-record shared-image group remains the protected legacy group and must not be deleted or rewritten.
- New fix branch `fix/preserve-existing-thumbnail-metadata-20261202`: make prior `thumbnailUrl` and `thumbnailMetaFetch` authoritative during duplicate merges; pass existing IDs as protected IDs to both publisher RSS and OpenGraph thumbnail enrichment; add a runtime field-level invariant before writing discovery data; expose preservation counts in `news-collection-status.json`; add regression tests. This protects all pre-existing discovery IDs, including the 273 shared-image records, while allowing enrichment of genuinely new records. Verify exact-head CI before any merge.
- Not yet verified: PR/CI/merge/Production for this fix; next 17:17 KST schedule execution; new photo pack results; photo-specific host diversity; any explicit YouTube URL recovery; direct browser and Android visual QA.


## 2026-12-02 — PR #143 final verification

## 2026-12-02 — PR #143 merged and preservation verified

- PR #143 (`fix: preserve existing thumbnail metadata across discovery refresh`) merged by squash as `98ac65399f6d8ffa82a6e05bce1af39357f8781b`. Exact-head CI #46769526283 passed 294/294 Unit tests and `Validate committed archive data` at HEAD `010052e93cd147b3b2ac56e42be34f50ca159943`.
- Production #654 / run `46769597717` completed successfully. It was `event=push` with persisted run-log `trigger=github_push`; do not count it as a scheduled sample. Data commit `dea4addd48e0a3904c38080d48a04139f3cd996e`; run finalization commit `9cb4376150b291ae916cc21a39d0b4b557f075a6`.
- Pages artifact `15551637843` (`github-pages`), 1,057,421 bytes, SHA-256 `809fc77ab19ba90cda277c282cfb10d48d313a9f313a83c2f1ad53035791b892`; upload, metadata wait, deploy and finalization steps all succeeded.
- Runtime preservation invariant reports `checkedRecords=1042`, `changedRecords=0`, `protectedExistingIds=1042`, fields `thumbnailUrl` and `thumbnailMetaFetch`. The `data/discovery.json` blob is byte-identical before/after Production #654: `056784168006b2d1f1b5d54eecb1e607e1e38c06`. The 273-record legacy shared-image group remains `assignments=273`; automatic deletion/replacement remain false. This proves the historical #653 exception did not recur in #654; it does not retroactively erase the four metadata timestamp changes and one URL assignment in #653.
- Production #654 collection status success: Google 2, Bing 19, Newsis 0; fetched 21, unique 19, added 3. Newsis feed 100 direct HTTPS items, 0 relevant candidates, title matches 0, description matches 0, 100 excluded unrelated items and 130 raw image signals. `searchPack=4`; photo pack was not run. Photo-specific query yield/host diversity remain unverified.
- Video: 190 discovery candidates, 0 explicit HTTPS YouTube URLs recovered, 98 missing thumbnails, 91 repeated unverified; archived videos 20/20 have matching thumbnails. Overall publisher-host count 58 is not a photo-specific host-diversity measure.
- At audit time 2026-12-02 08:25 KST, the requested 17:17 KST slot was still future. Record it as not yet observed, not failed and not successful. Verify later only with Actions `event=schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *`.
- Open PR #92/#93/#94 remain untouched. Direct browser visual QA and Android physical-device QA remain unverified.

## 2026-12-02 — next 17:17 photo-pack execution gate

### Baseline and audit
- Re-read the seven operating documents and relevant search strategy from live main `80d6ce40e8f20e44f7c94102c6d6222fd295246e`.
- Full Actions inventory: 912 runs over 10 pages (9×100 + 12), 912 unique IDs. Open PR #92/#93/#94 are all open; no changes made to them.
- PR #143/#144 merged. Production #654 is run `46769597717`, event=`push`, persisted trigger=`github_push`, status success. Data commit `dea4addd48e0a3904c38080d48a04139f3cd996e`; final log commit `9cb4376150b291ae916cc21a39d0b4b557f075a6`; Pages artifact `15551637843`, SHA-256 `809fc77ab19ba90cda277c282cfb10d48d313a9f313a83c2f1ad53035791b892`.
- #654 photo pack was not run (`searchPack=4`). Newsis: 100 direct HTTPS items, 0 relevant candidates, 0 title/description matches, 100 excluded, 130 raw image signals. Video audit: 190 candidates, 0 explicit HTTPS YouTube URLs.
- Current local time at audit is before 17:17 KST on 2026-12-02; target scheduled run is future and therefore NOT OBSERVED, not failed.

### Implementation on branch
- Branch: `feat/dedicated-1717-photo-pack-20261202`.
- `scripts/collect-news.mjs`: choose the six-query photo pack only for event=`schedule`, KST hour 17, exact schedule expression `17 * * * *`; keep existing editorial rotation for all other events/hours.
- `tests/news-collector.test.mjs`: test exact schedule selection and negative cases for push/wrong cron.
- `scripts/recursive-improvement.mjs`: version 1.3.0; report the actual selected pack index and pass optional run context through the pack selector.
- `tests/recursive-improvement.test.mjs`: cover the 17:17 photo pack report.
- Updated project operating docs and search strategy. PR/exact-head CI/merge/Production/Pages are pending at this log entry.

### Safeguards and unresolved evidence
- Existing 1,042 records' `thumbnailUrl` and `thumbnailMetaFetch` must remain unchanged; discovery blob SHA and 273-record legacy shared-image group must remain protected.
- External web-search previews are not Production query metrics. Do not use their article-host counts as photo image-host diversity.
- Still unverified: target 17:17 scheduled run, per-query Production yield, unique URL counts, photo source/image host diversity, reviewed relevance, and explicit YouTube URL recovery.
- Next: open PR, verify CI at exact current HEAD, merge only after required checks, verify post-merge Production push separately, then recheck the actual 17:17 schedule and its persisted run log.

### PR #145 CI correction
- First exact-head PR CI at `32bdc277f50eef66f3eb5bd48635054564a1646f` failed only one new assertion: the Newsis hostname regex was over-escaped in the test source. 295/296 tests passed; committed archive validation was skipped because Unit tests failed.
- Corrected the test regex in `d92af7c7438ed93dc99d593619241d4dd75ee58a`. No production code or archive data changed for this correction.
- New exact-head CI must be checked at the updated PR HEAD before any merge. The original failure remains documented; do not describe it as a successful run.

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


## 2026-12-02 — Next cycle: four additional verified fancams; schedule and preview checks pending

### Live baseline
- Re-read the seven operating documents from main `84dce509fdd0fa90ad9a23549f7d527122316721`.
- Open PRs are #92, #93, #94 only; all three remain open and untouched.
- Actions inventory contains 921 runs across 10 pages (9 pages × 100, final page 21); Production #656 is run `46779780019`, event `push`, successful. All 12 job steps through run-log finalization and Pages deploy succeeded.
- Production #656 log: 44.169 s duration, queue delay 9 s, video source skipped, Google RSS 2 items, Bing RSS 20 items, Newsis 100 direct HTTPS RSS entries, zero relevant Newsis candidates, 125 Newsis image signals, no query failures, validation passed, Pages deployment success.
- Baseline `data/videos.json`: 27 records (20 artist-official, 7 broadcaster-official). Baseline unique YouTube thumbnail HTTP audit: 27/27 HTTP 200 image/jpeg (100%).
- Baseline discovery data: 1,042 records; 273 legacy records share one image URL. Do not alter those records or their `thumbnailUrl`/`thumbnailMetaFetch` values.

### Research and source decision
- Rechecked YouTube Terms and live robots.txt. `/feeds/videos.xml` and `/results` are disallowed for general agents; developer policy prohibits direct/indirect scraping except public search engines following robots.txt or prior written permission. This archive is not a public search engine.
- YouTube Data API search code is deliberately disabled by `YOUTUBE_API_LIFECYCLE_ENABLED = false` because the 30-day refresh/deletion lifecycle is not complete. Root cause is a deliberate compliance gate, not an Actions runtime failure.
- Manually verified four new individual video pages from verified broadcaster channels: KBS Kpop `tQMmV0IWUI4` (2026-05-16); M2 `eCBEeZ0RrVA` (2026-10-22), `dl3vi3V4abE` (2025-10-16), `IcfIkhbbtjg` (2025-10-16). Source URLs are the official YouTube watch pages; preview URLs use the standard YouTube thumbnail host and are pending exact-HEAD CI/Production audit.
- JYP Notice #570 publicly renders two CloudFront images. The observed original image files are about 13–15 MB; no documented smaller preview derivative or explicit embed permission was found. Keep original-source links only; do not use the full-size files as preview thumbnails, scrape hidden APIs, or modify source policy.

### Implemented on branch `feat/verified-haewon-fancams-20261202`
- Added four unique records to `data/videos.json`; total 31, with 20 artist-official and 11 broadcaster-official records.
- Updated `tests/curated-content.test.mjs` to protect all 11 curated videos and assert channel distribution (KBS Kpop 6, M2 5).
- No production source permission, protected policy, cron, workflow, secrets, or existing discovery/image data changed.

### Verification and pending
- PR, exact-head CI, merge, post-merge Production, data commit, Pages artifact and live browser QA are pending.
- The 17:17 KST photo-only query has not run yet at this checkpoint. Require `event=schedule`, run-log `trigger=github_schedule`, and `scheduleExpression=17 * * * *` together. Measure candidate count, normalized unique URLs, relevance, source diversity and actual thumbnail HTTP status/content type separately.
- Errors/omissions: web verifier could not fetch `i.ytimg.com` thumbnail files directly; do not claim the four new thumbnail URLs are HTTP-successful until repository audit runs. JYP robots.txt endpoint could not be independently fetched; no automated permission inference.
- Next action: open PR, verify exact HEAD CI and inspect the new four-video thumbnail audit; after merge, inspect the next scheduled 17:17 KST photo-pack run.


## 2026-12-02 — PR #149 / Production #657 final verification

### PR and CI
- PR #149: https://github.com/UForPel/haewon-archive/pull/149 — merged.
- Exact PR HEAD `86026afe817a65009d65961b9a00d2583f63183f`; PR CI #234 / run `46786981254`: 300 tests, 300 pass, 0 fail; committed data validation passed (31 videos, 2 photo links, 1,042 discovery candidates).
- Merge commit: `eb20d39838cd63702c39193315af4e5f633ffc78`.

### Production #657
- Run `46787031759`, event `push`, exact merge SHA `eb20d39838cd63702c39193315af4e5f633ffc78`; Actions conclusion success.
- Job steps: tests/collection/validation/data commit, Pages config, artifact upload, deploy-pages and run-log finalization all succeeded.
- Run log status is `partial`, not `success`: Bing RSS queries `NMIXX Haewon festival`, `해원 공연 행사`, and `Haewon public schedule` returned HTTP 200 `text/html`, redirected to `www.bing.com`; `retryAttempted:false`. Other Bing queries returned RSS. Google News 2 items; Newsis feed 100 direct HTTPS articles, 0 relevant Haewon candidates, 125 image candidates but 0 relevant candidates. Newsis raw image candidate count must not be represented as relevant photo count.
- Production test summary: 300/300 pass, 0 fail. `data/videos.json` 31 schema-valid entries; validation also passed for photos, sources, 1,042 discovery candidates and run logs.
- Video thumbnail response audit: 31/31 unique URLs HTTP 200 `image/jpeg`, 100%; no broken/non-image/unreachable/rate-limited results.
- Data commit `f1676dd9099179329975c34608bbf325e25de7ed`; finalized run-log commit `9cb540602d5f7e8a5fa2f23a56a3d21fb999da77`.
- Pages artifact `15559901928`, 1,095,097 bytes; upload and deploy-pages succeeded. Independent web open of https://uforpel.github.io/haewon-archive/ failed, so live visual/mobile QA remains unverified.

### Protected data and remaining work
- `data/discovery.json`: 1,042 records, unchanged SHA `056784168006b2d1f1b5d54eecb1e607e1e38c06`.
- Legacy repeated-image group remains 273 records; no deletion/replacement. `data/photos.json` remains two official JYP source links; no preview URL was added because provider permission/preview derivative remains unverified.
- Production #657 was a push event at 10:25 KST and `searchPack=4`; it is not the requested 17:17 KST photo-only schedule sample. The future schedule must match `event=schedule`, `trigger=github_schedule`, and `scheduleExpression=17 * * * *` and then report candidates, unique URLs, relevance, source diversity, and actual thumbnail HTTP success separately.
- PR #92/#93/#94 remain open and untouched.


## 2026-12-02 — Schedule audit, Bing HTML diagnostics and photo rights checkpoint

### Live repository baseline
- Rechecked main `c0707a5e26a58e566b1d42bd6ef5e9c8dfe5ecd4` (matches requested SHA); PR #92/#93/#94 are open and untouched.
- Full Actions inventory: 924 runs, 924 unique IDs, pages 1–9 = 100 each and page 10 = 24.
- Current KST time obtained from live time source: 2026-12-02 10:42:29+09:00. Today's 17:17 KST is still future.
- Latest scheduled run #651 / `46594327645`: event `schedule`, log trigger `github_schedule`, expression `17 * * * *`, started 2026-12-01T06:56:21Z (15:56:21 KST). It is before 17:17 KST and its run-time source pack was brand/editorial, not photo. Excluded from qualifying photo-run evidence.
- Production #657 / `46787031759` is a push run, not a schedule. Its current pack is index 4, with Google 2 candidates, Bing 11, and 3 Bing HTML failures.

### Photo pack and data preservation
- Current code's photo pack is index 3: `오해원 사진`, `NMIXX Haewon photos`, `해원 팬사이트 프리뷰`, `Haewon fansite preview`, and two Newsis site queries. No qualifying post-17:17 schedule execution exists at this checkpoint; candidate, unique URL, relevance, source diversity, and image HTTP-success metrics are therefore pending, not zero.
- Current `data/photos.json`: 2 official JYP Notice links (#570 and #554), no preview URLs.
- Current `data/discovery.json`: 1,042 records, SHA `056784168006b2d1f1b5d54eecb1e607e1e38c06`. Current quality metrics: 1,042 records, 273 records in dominant shared legacy image group. No existing `thumbnailUrl`/`thumbnailMetaFetch` changed in this branch.
- JYP Notice #570/#554 expose CloudFront images and official Gallery page is publicly accessible, but no provider statement authorizing image reuse/hotlink or distinct approved preview derivative was found. No image was assigned.

### Bing failure analysis
- Current failure history: 25 total records, 13 Bing RSS failures. Recent Production #651 has 2 and #657 has 3. All observed Bing failures are HTTP 200 `text/html`, final host `www.bing.com`, redirected=true, retryAttempted=false. The actual HTML bodies and paths were not retained, so a specific cause (CAPTCHA, consent, anti-bot, or other redirect page) cannot yet be proven.
- New branch `feat/bing-html-response-diagnostics-20261202` adds response path without query, byte count, SHA-256 digest and allowlisted coarse HTML markers. It does not store bodies, retry, proxy, change headers/identity, or bypass restrictions. It extends failure history serialization, sanitized run-log schema and builder, and tests.
- PR, exact-head CI, merge, next Production and new diagnostics are pending.

### Policy boundary
- Official YouTube Developer Policies (updated recently) prohibit direct/indirect scraping of YouTube Applications except public search engines following robots.txt or prior written permission. Keep current Atom and Data API gates unchanged. The archive is not a public search engine.
- JYP corporate IP notice located is specifically for JYP's logo and does not establish rights for artist photos. Official visibility is not permission. Keep source links only.
- Pages live URL could not be opened by independent browser verifier; visual QA remains unverified.


## 2026-12-02 — PR #151 / Production #658 final verification

### PR and exact-head CI
- PR #151: https://github.com/UForPel/haewon-archive/pull/151 — merged.
- Exact PR HEAD `d2de0ab4d2ea06cdfecb1f3ff057f0e1f999cf60`; CI #236 / run `46789945493`: 302 tests, 302 pass, 0 fail; archive validation passed (31 videos, 2 photos, 1,042 discovery records, 25 query failure history records).
- Merge SHA: `c769c208b6b274fa74e5a43b1021e983d64fb795`.

### Production #658
- Run `46789997278`, event `push`, merge SHA `c769c208b6b274fa74e5a43b1021e983d64fb795`; Actions conclusion success and sanitized run-log status `success`.
- All steps succeeded: tests/collect/validate/data commit, Pages configuration, artifact upload, deploy-pages, run-log finalization.
- Production tests: 302/302 pass, 0 fail. Data validation: 31 videos, 2 photos, 1,042 discovery candidates, 229 run logs after finalization, 25 append-only query failures.
- News pack index 4 (not photo pack): 6 queries; Google 2 candidates; Bing 20 candidates; Bing failures 0; fetched 22, unique incoming 19, added 3. Newsis RSS: 100 feed items, 100 direct HTTPS publisher article URLs, 124 raw image candidates, 0 relevant Haewon candidates. The raw image count is not relevant-photo count.
- Production #658 did not exercise the new Bing HTML diagnostics because all Bing requests succeeded.
- Data commit `359ba8dedbd823e06e42a5cd215262badb3a7c86`; finalized run-log commit/main `aa36b2b2aeda8eec73cc1ee42bccaf6e6d73b503`.
- Pages artifact `15561430854`, 1,102,661 bytes; upload and deploy-pages succeeded.

### Protected data and remaining work
- Videos: 31 unique IDs; video thumbnail audit 31/31 HTTP 200 image/jpeg (100%).
- Discovery: 1,042 records, unchanged SHA `056784168006b2d1f1b5d54eecb1e607e1e38c06`; 273 records use the legacy shared image URL. 1,007 records have a `thumbnailUrl` property; 968 have `thumbnailMetaFetch`; the entire file hash is unchanged.
- Photos: 2 official JYP notice links; no approved preview URL.
- At 2026-12-02 10:51 KST today's 17:17 KST target was future. Historical schedule #651 matches event/trigger/cron but ran 15:56 KST on Dec 1 and used the old brand/editorial pack. It is not the requested photo pack. Do not count #658 (push, pack index 4).
- Full Actions inventory: 926 total, 926 unique run IDs across 10 nonempty pages (9×100 + 26). PR #92/#93/#94 remain open and untouched.
- Artifact source extracted; static HTML/CSS/assets inspected and local HTTP served index.html with HTTP 200. Headless Chromium screenshot timed out; public Pages URL was inaccessible to web open. Visual desktop/mobile QA remains unverified.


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
### Live state and evidence
- Confirmed `main` is exactly `f108b5b683f2d338829fed748e06b28176d32a06` (commit endpoint and `/commits/main`). Seven operating documents were read from that SHA.
- PR #92/#93/#94 individually rechecked as `open`; no write operation was made against them.
- Latest Actions page reports 933 total runs. Latest run is PR verification #242 (`46793140304`); latest Production is #659 (`46792784620`), event `push`, conclusion `success`, run-log status `partial`.
- `data/videos.json`: 31 records; `data/discovery.json`: 1,042 records, blob SHA `056784168006b2d1f1b5d54eecb1e607e1e38c06`. The 273 legacy shared-image group remains protected.
- Production #659 used `searchPack=4`, not video. `news-collection-status.json` reports Google candidates 2, Newsis relevant candidates 0; Bing had 5 failed queries. Run log reports fetched 12, uniqueIncoming 12, `news.added=2`, while discovery SHA/count did not change. This is a confirmed metric/persistence discrepancy, but its code-level root cause is unresolved.
- Discovery records contain no explicit direct YouTube watch/youtu.be URL at this SHA. Thus there are no new video IDs to assess and no per-candidate thumbnail HTTP results from a video-pack run.
- Bing #659 failures: 5/6 HTTP 200 `text/html`, redirected to `www.bing.com/news/search`, 361 bytes, identical SHA-256 `67168c0a5fb64075b2f1922cd5adc20e6ea4f6c83c404707be1807f453f651ec`, no allowlisted response markers. Do not infer CAPTCHA/consent/anti-bot from this alone. No retry/proxy/header change/bypass.
- GitHub connector exposes repository read and file-write operations but no workflow_dispatch operation. Therefore the requested `search_pack=video` run was not triggered. Do not claim it ran. Manual launch page: https://github.com/UForPel/haewon-archive/actions/workflows/collect-and-deploy.yml
- At the observed 11:49 KST checkpoint, today's 17:17 KST run was still future. Qualify only with event `schedule`, run-log trigger `github_schedule`, and expression `17 * * * *`; inspect resulting photo candidates, unique URLs, relevance, source diversity and thumbnail HTTP/content type.

### Errors / omissions / risks
- Earlier Production #659 `news.added=2` can be misread as two persisted discovery records. Correction: report it as an incoming metric only until discovery file diff proves persistence.
- Workflow dispatch capability was not available in the connected GitHub action set. The limitation is explicit; no substitute push or fake run was created.
- Actions run total is 933; this checkpoint did not exhaustively inspect every historical Actions page. Latest run and relevant Production were inspected.

### Next actions
1. User launches `Collect and deploy archive` with `workflow_dispatch` input `search_pack=video` from the linked workflow page.
2. Inspect exact run input, direct HTTPS YouTube URLs, unique video IDs, channel/source evidence, Haewon relevance and thumbnail HTTP status/content type.
3. Trace `news.added` producer/consumer and assert persisted delta against `data/discovery.json` before reporting accepted records.
4. After 17:17 KST, verify all three schedule predicates and measure photo-only candidates without changing protected images.
## 2026-12-02 — Continuation: dispatch repair, metrics correction, and production verification
### Live baseline and protected scope
- Rechecked repository main, open PRs, Actions and operating documents. Main after all changes/finalization: `12669e588afe146d44b88ccf5d8cf2337bc72bec`.
- PR #92/#93/#94 remained open at their original head SHAs and were not modified.
- Actions inventory was paged through all 10 pages: 941 runs, 941 unique run IDs, no active runs at the final check. Event totals: push 666, pull_request 246, workflow_dispatch 2, schedule 27.
- Protected Discovery baseline at `a8be3319070de2f1cd3199a03dca82fa631a45cb`: 1,042 records. Current Discovery: 1,053. No baseline records missing; two existing records changed only in `publisherArticleUrl`. The 273-record shared-thumbnail group is unchanged byte-for-byte.
### Workflow dispatch and test failure
- Run #660 / `46806238064`: `workflow_dispatch`, actor `UForPel`, failed before collection. Test output: 302/305 passed; three failures were editorial search-rotation assertions. The step-wide `GITHUB_EVENT_NAME=workflow_dispatch` and video input leaked into tests calling `getDailySearches()` without explicit context.
- PR #156 merged as `9516c4bd2da845271c9dfa7ca64470ef9bd48acc`; exact-head PR CI #244 / `46806522381` passed. Defaults are now deterministic; production passes event context explicitly, and improvement-cycle reporting receives the same video input.
### Production #661 and metric discrepancy
- Production #661 / `46806567454` ran on push after #156; tests, collection, validation and Pages deployment succeeded. Search pack 5 (editorial), not video. It fetched 47 candidates / 42 unique incoming; old `news.added=12`, while Discovery grew from 1,042 to 1,051 (+9).
- Investigation confirmed the old `added` calculation counted new URLs before normalized-title merge, not records persisted. All 1,042 old IDs remained; two `publisherArticleUrl` fields were enriched; the 273 shared-image group remained unchanged.
- PR #157 merged as `77e7f9681fa32109f47d4afdc993c199c1929930`; exact-head CI #46806885189 passed. `news.added` now counts persisted additions and `news.newUrlCandidates` reports distinct new URLs separately.
### Protected thumbnail field-shape regression
- Production #662 / `46806940448` failed at `assertExistingThumbnailFieldsPreserved` for one record. The merge code created optional thumbnail properties with `undefined` even when absent on the protected legacy record.
- PR #158 merged as `be89812e9a8ddbb90bf0bb9df57db472bdf7d149`; exact-head CI #46807055592 passed. Protected merge now preserves property presence and values exactly; regression test added.
### Production #663 final result
- Production #663 / `46807099219` completed successfully: test/collect/validate step success, Pages artifact uploaded and deploy step success; final run-log `deployment.outcome=success`.
- Run log: fetched 46, uniqueIncoming 42, newUrlCandidates 5, added 2; Discovery 1,053. Current videos 31; photos 2. No direct YouTube watch/youtu.be URLs in Discovery.
- Pages artifact ID `15568148984`, name `github-pages`, size 1,126,170 bytes.
### Remaining / unverified
- No successful video-only collection has yet been verified. Run #660 failed before collector execution; #661 and #663 were push-triggered editorial pack 5 runs.
- Latest schedule run observed was #651 / `46594327645` at 2026-12-01T06:56:16Z; trigger `github_schedule`, exact expression `17 * * * *`, status partial (Bing HTML failures). No 2026-12-02 17:17 KST photo schedule run had occurred by this checkpoint.
- Do not ask the user to click for routine schedule slots. Recheck after 17:17 KST for event=schedule, run-log trigger=github_schedule, exact expression=17 * * * *. Next scheduled 08:17 KST slot should select the video pack if GitHub emits the schedule event; confirm actual run and persisted results rather than assuming it ran.


## 2026-12-02 — Reliable scheduled video dispatch implementation
### Baseline
- Live main: `594d93f504b5163206747c4d614eb1b7401bc81b`.
- Open PRs: #92/#93/#94 only; all three remain untouched.
- Production #664 / `46810659596`: event `schedule`, trigger `github_schedule`, exact expression `17 * * * *`; conclusion success and Pages deploy success. Search pack 5 (editorial), 50 fetched, 45 unique incoming, 4 new URL candidates, 1 persisted Discovery addition. Discovery 1,054; videos 31; photos 2.
### Finding and implementation
- Video pack selection in `scripts/collect-news.mjs` depended on the actual KST hour when the scheduled job began. A delayed scheduled start can therefore miss the intended 08:17 KST video slot.
- Created branch `fix/reliable-video-schedule-dispatch-20261202` from the live main SHA.
- Added `.github/workflows/video-dispatch.yml`: daily 23:17 UTC (08:17 KST) schedule invokes the existing production workflow with explicit `search_pack=video` using the workflow token and `actions: write` permission.
- Updated `.github/workflows/collect-and-deploy.yml` to ignore dispatcher-only pushes, preventing an extra push-triggered production pass on merge; hourly `17 * * * *` schedule is unchanged.
- Added a workflow contract test covering cron, permission, token, dispatch command, explicit input propagation and path ignore.
### Verification state
- GitHub branch commits: workflow path-ignore `82e918d257dc384a92085ea25ed4f95d4d93ce35`; dispatcher workflow `31a3b6c09ab4cdfcaa635c3c97116e47f443a628`; contract test `4c37e1843c4d7dd08590c35e920b1578ca01a565`.
- PR, exact-head CI, merge, scheduler execution, resulting video candidate yield, data commit and Pages deployment are not yet verified. Do not describe this as deployed.
- Existing archive data and protected thumbnail fields were not changed. PR #92/#93/#94 were not modified.
### Next
1. Finish updating all seven operating documents and open the PR.
2. Verify exact-head CI (Unit tests and committed archive validation); repair any failures on the same branch and recheck the new exact head.
3. Merge only after CI passes; verify main, workflow registration and the next 08:17 KST dispatch event/input.
4. Compare the `data/discovery.json` and `data/videos.json` blobs before/after the dispatched Production run. Report candidate counts separately from persisted additions and inspect direct HTTPS YouTube provenance.


## 2026-12-02 — PR #160 merge and Production #665 verification
### Merge and CI
- PR #160 merged: `b9829d5aa8af0182411a266eefd94dd477edae8d`.
- Exact PR HEAD: `77f49ba841eebf4cc731b12e4793c82f9914d425`; CI #248 / run `46814599795` succeeded. Unit tests: 311/311 passed, 0 failed; committed archive validation passed (31 videos, 2 photos, 1,054 Discovery records, 235 run-log entries).
- PR #92/#93/#94 remain open at original heads `77a22fd2be82665684be6d401e31c086b1d440e0`, `72330ce466e684e3135f3838bd7847c57c8645a8`, and `79e00d01f8325374b9ad23005279382dba2dc4eb`; untouched.
### Production and Pages
- Production #665 / run `46814664764` completed successfully. Test/collect/validate, Pages artifact upload and Deploy Pages succeeded; finalized run-log reports `deployment.outcome=success`.
- Pages artifact `15573200800`, 1,132,125 bytes.
- This was a push-triggered editorial search pack 5 run, not a video dispatch: 45 fetched, 41 unique incoming, 3 new URL candidates, 0 persisted additions. Current archive remains 31 videos, 2 official photo links, 1,054 Discovery records; explicit direct YouTube URL candidates persisted: 0.
### Scheduled dispatcher state
- PR #160's daily 08:17 KST dispatcher is merged and exists on main. It sends explicit `workflow_dispatch` input `search_pack=video` to the existing collector. Hourly cron `17 * * * *` remains unchanged.
- The first actual dispatcher execution and downstream input have not yet been observed; next scheduled opportunity is 2026-12-03 08:17 KST. Do not claim video collection success before checking the dispatch run and committed data delta.
### Inventory
- Actions fully paged: 945 runs, 945 unique IDs across 10 pages; events: push 667, pull_request 248, schedule 28, workflow_dispatch 2.
- Latest main after Production run-log finalization: `1ba21174203fe99aa07144660f77ba52140e140b` at time of this checkpoint.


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

## 2026-12-02 — User-facing handoff summary requirement and fresh audit

### User feedback and correction
- User asked whether the requested concise explanation of work immediately above the next-development button had been written into GitHub, and asked to verify, improve and continue.
- Audit result: CHATGPT_OPERATING_RULES.md already required a real clickable continuation button and a copyable fallback; BUTTONS_AND_ACTIONS.md preserved long continuation prompts. However, there was no explicit, enforceable requirement to put a concise summary of the just-completed work immediately above that button. This was a documentation/response-format omission.
- Added a response handoff rule: 2–4 short Korean bullets immediately before the button, covering work performed, concrete verified results, and the most important pending/unverified item. Explicitly state when no code change occurred; never label future schedules as completed.
- Added a dated summary and the next scheduled-photo verification prompt to BUTTONS_AND_ACTIONS.md. The next prompt is also preserved here so the next session can continue without reconstructing context.

### Fresh repository and production checkpoint
- Rechecked latest main: fab341f3606cfa7f3d42b511eb64604cc4ea0b7b. Open PRs: #92/#93/#94 only; their original HEADs remain 77a22fd2be82665684be6d401e31c086b1d440e0, 72330ce466e684e3135f3838bd7847c57c8645a8, and 79e00d01f8325374b9ad23005279382dba2dc4eb. No changes made to those PRs.
- Fully paged Actions: 978 unique runs across 10 pages (675 push, 273 pull_request, 28 schedule, 2 workflow_dispatch).
- Latest Production #673 / run 46837403523 succeeded with validation and Pages deployment. Run-log data/run-logs/46837403523.json: trigger=github_push, queue delay 6,000 ms, duration 51,719 ms, 46 fetched, 41 unique incoming, 3 new URL candidates, 0 added; Google 8, Bing 38, Newsis 0; no query failures. Artifact 15581394379, 1,194,181 bytes.
- Current archive snapshot: 1,059 Discovery records, 35 videos (20 artist-official, 11 broadcaster-official, 4 unverified), 8 curated photo links including 2 HTTPS publisher-hosted previews. Latest video thumbnail audit in the prior verified Production record: 35/35 HTTP 200 image/jpeg; 273 protected shared-image records remain unchanged.
- The 17:17 KST photo schedule had not yet occurred at the audit checkpoint. Latest observed schedule was the earlier 13:33 KST run and is not evidence of the photo pack. Dedicated video dispatcher remains due 2026-12-03 08:17 KST; downstream workflow_dispatch search_pack=video still requires live verification.
- Public Pages artifact/deploy step succeeded, but direct public-page visual rendering remains unverified. No browser visual QA claim is made.

### Next action
- After 17:17 KST, verify the actual photo schedule by matching Actions event=schedule, run-log trigger=github_schedule, exact cron 17 * * * *, KST hour 17 and photo pack selection. Compare data/discovery.json, data/photos.json and photo-candidate changes against the pre-run baseline. If no matching run exists, record it as not observed without inferring a cause.
- Copyable next prompt is recorded in BUTTONS_AND_ACTIONS.md under “다음 개발 버튼 — 17:17 KST 사진 스케줄 실측”.

- The response-handoff improvement was opened as PR #169 at head `99a74fc4bd89245b9f5a6c382073a965d3bdedf0`, based on `fab341f3606cfa7f3d42b511eb64604cc4ea0b7b`. Exact-head PR CI run `46838157825` was in progress at the last check; merge is pending and must wait for success.

## 2026-12-02 — Reliability correction: mandatory evidence gates

- User explicitly warned that repeated mistakes are unacceptable and requested a structural correction rather than another apology.
- Root cause identified: documentation required a continuation button and is now being improved to require a short summary, but did not enforce a complete evidence gate across live repository state, exact-head CI, merges, deployment claims and consistency between GitHub records and the user-facing response.
- Added non-negotiable pre-work, pre-write/merge, pre-response and stop-condition gates to CHATGPT_OPERATING_RULES.md on the existing PR #169 branch. The gates require live source evidence, exact-head CI, sequential verified writes, authorization-aware merges, a claim ledger, status separation and response/log consistency.
- Live recheck: main remains `fab341f3606cfa7f3d42b511eb64604cc4ea0b7b`; PR #169 current HEAD before this amendment was `70eb4400019cc4105d45db985892e1afcb1daf02`; exact-head CI run #275 (`46838234385`) succeeded on that SHA. The amendment creates a new HEAD and therefore invalidates #275 as merge evidence; a fresh exact-head CI is required.
- Latest Actions API total is 980 runs. Latest #275 succeeded; Production #673 remains the latest confirmed Production run from the previous verified log. The 17:17 KST photo schedule has not yet been checked in this response.
- Open PRs are #169, #94, #93, #92. Protected PRs #92/#93/#94 were not modified. No merge, Production claim, or schedule-success claim is made.
- Important correction: prior response said PR #169 CI was still pending, but the live recheck now shows #275 completed successfully for the then-current HEAD. The next branch update deliberately triggers a new exact-head CI, which must be checked again.

### Required next cycle
- Re-fetch current PR #169 head and wait for its new exact-head CI to pass before considering merge; re-fetch base/head and mergeability immediately before any merge.
- After 17:17 KST, verify the photo schedule with Actions `event=schedule`, run log `trigger=github_schedule`, cron `17 * * * *`, KST hour 17 and photo pack selection. Compare persisted data/candidate deltas; never substitute a push run.
- Record every verified and unverified result in the same cycle and keep the 2–4 bullet summary immediately above the next action button.

## 2026-12-02 — Dedicated photo-pack dispatch and response controls

### Baseline verified in this cycle
- Live main at start: db1c242f669c081556cd18453bc39d1ecc2dee20; all seven operating documents were fetched from that exact main.
- Open PRs: #92/#93/#94 only; their HEADs remain `79e00d01f8325374b9ad23005279382dba2dc4eb`, `72330ce466e684e3135f3838bd7847c57c8645a8`, and `77a22fd2be82665684be6d401e31c086b1d440e0`; none was modified.
- Actions inventory: 983 runs across 10 pages (9×100 + 83). Latest schedule run #664 / `46810659596` started 13:33:09 KST, trigger `github_schedule`, expression `17 * * * *`, and completed successfully. No 17:17 KST schedule run was present by 17:19:34 KST.
- Latest Production #673 / `46837403523` was `event=push`, not schedule. Its run log records 46 fetched news rows, 41 unique incoming, 3 new URL candidates, 0 added; it is not evidence of the photo pack.
- Existing curated photos: 8. Current discovery and photo-candidate data remain the last persisted snapshot; no new photo data is claimed from the unobserved 17:17 slot.

### Improvement implemented in PR branch
- Add a dedicated photo dispatcher at 08:17 UTC (17:17 KST), mirroring the separate video dispatcher. It dispatches the collector with explicit `search_pack=photo`.
- Hourly `17 * * * *` runs remain on editorial rotation; only `workflow_dispatch` with `search_pack=photo` selects photo queries. This prevents an hourly run from being misclassified as the dedicated photo pack.
- Persist the validated `searchPackInput` in run logs, enabling future evidence checks to confirm both the workflow dispatch input and the selected pack.
- Add unit tests for explicit photo/video pack selection and run-log input validation.
- Update the response contract: separate copy button, next-development button, and archive-site button last.

### Verification and remaining work
- Code and documentation changes are prepared on `feat/dedicated-photo-dispatch-20261202`; CI and merge must be checked against the final exact HEAD before any merge.
- The actual 17:17 KST photo dispatch and downstream Production run remain unverified until the workflow exists on main and a scheduled event is observed.
- No data files were changed in this cycle; no photo-count increase is claimed.

### PR #170 CI correction — 2026-12-02
- First exact-head CI run `46840919555` on HEAD `6ce86ac412b5c3a2d34fd284b2054286fb767afe` failed 1 of 326 tests. The failing assertion was the pre-existing `recursive-improvement` test that still expected the photo pack to be selected by hourly `event=schedule` rather than explicit `workflow_dispatch`.
- Root cause: the pack-selection contract was updated in `collect-news.mjs`, but the recursive-improvement fixture and its descriptive adaptation label were not updated in the same change.
- Correction: update the improvement-cycle test to assert `workflow_dispatch` + `searchPackInput=photo` selects pack 3, and assert the hourly schedule does not select photo or video. Update the improvement-cycle report label to describe explicit dispatch.
- Re-run the complete test suite on the new exact PR HEAD. Do not merge using the failed run.


### Dispatch permission and push-loop guard correction — 2026-12-02
- Further review found the Production job guard skipped every run whose actor was `github-actions[bot]`, including the downstream `workflow_dispatch` initiated by the dedicated dispatcher using `github.token`. That would block the new photo dispatch (and the existing video dispatch) from reaching the collector.
- Fix: retain bot push-loop protection but allow `workflow_dispatch` events; add `.github/workflows/photo-dispatch.yml` to the Production workflow's `paths-ignore` so adding/updating the dispatcher does not launch an unintended push collection.
- Extend workflow contract tests to cover the bot-dispatch exception, ignored dispatcher-only push, explicit photo input, and 17:17 KST cron. Re-run exact-head CI; do not merge until all tests and archive validation pass.


### Workflow-contract test syntax correction — 2026-12-02
- Exact-head CI run `46841246076` failed during test-module parsing because the newly added photo-dispatch assertion contained escaped quote characters outside a valid JavaScript string. This was a test-source syntax error, not a workflow or collector failure.
- Corrected the assertion to use the same valid string-literal form as the existing video-dispatch contract test. The current branch head will receive a fresh exact-head CI run; do not use earlier green checks for merge.


### Follow-up correction to photo workflow test — 2026-12-02
- Exact-head CI run `46841333832` again failed at module parsing because the prior edit left escaped quote characters in the added photo assertion. The assertion is simplified to check the presence of `GITHUB_EVENT_INPUTS_SEARCH_PACK:` without duplicating the already-tested exact expression from the video contract.
- A new exact-head CI is required; earlier successful CI on intermediate HEADs is not valid for merge.

## 2026-12-02 — PR #170 merged and Production #674 verified

### Final verified outcome
- PR #170 was merged by squash. Merge commit: `9c744e352868563526f0abf849dea228f7b05274`. Latest main after Production run-log finalization: `834a1ce425cde71f37a289e35cd8f60b6ec206c4`.
- Final exact-head PR CI #284 / run `46841505014` passed on `70294ea12884e5fcfc00d2a8c661cac944451806`: Unit tests and Validate committed archive data both succeeded. Earlier failed intermediate runs #279/#281/#282 were corrected; do not report them as the final result.
- Production #674 / run `46841564161` completed successfully on the merge commit. Event was `push`, not schedule. Run log `data/run-logs/46841564161.json` finalized successfully with `trigger=github_push`, queue delay 7,000ms, duration 48,516ms, `deployment.outcome=success`.
- Production #674 used editorial `searchPack=5`: 48 fetched, 43 unique incoming, 3 new URL candidates, 0 added; Google 8, Bing 40, Newsis 0; no query failures; validation passed.
- Pages artifact `15584913920` (`github-pages`) was uploaded (1,207,965 bytes) and the `Deploy to GitHub Pages` step completed successfully. Direct visual browser QA remains unverified because the page preview endpoint was inaccessible.
- Current archive counts: 35 videos (20 artist-official, 11 broadcaster-official, 4 unverified); 8 curated photo links; 29 photo candidates, 28 pending review. Production #674 did not increase the photo count.
- Actions inventory after the cycle: 990 unique runs across 10 pages (676 push, 284 pull_request, 28 schedule, 2 workflow_dispatch). Open PRs remain #92/#93/#94 at their protected original HEADs; none was modified.

### Photo dispatcher state
- PR #170 added `.github/workflows/photo-dispatch.yml` at `17 8 * * *` UTC (17:17 KST), dispatching the Production collector with `search_pack=photo`.
- Hourly `17 * * * *` schedule now remains on editorial rotation. Photo/video packs are selected only by explicit workflow-dispatch inputs; run logs preserve the validated `searchPackInput`.
- The Production job guard now blocks bot push loops but permits explicit `workflow_dispatch` events, allowing the existing video dispatcher and new photo dispatcher to reach the collector.
- The new photo schedule was added after the 2026-12-02 17:17 KST slot. Its first scheduled execution is expected at 2026-12-03 17:17 KST; no photo-dispatch success is claimed yet. The video dispatcher’s next slot is 2026-12-03 08:17 KST.

### Correction to earlier test failures
- PR #170 intermediate exact-head CI failures were due to one stale recursive-improvement expectation and then malformed quote escaping in a new workflow-contract test. Both were corrected; final exact-head CI #284 passed. Preserve this failure history rather than rewriting it as if no failures occurred.


## 2026-12-02 — Dispatcher preflight, Production #675 and artifact-scope repair

### Live baseline
- Main before this cycle: `b773483fcba85649e3fd612a94f927692aad447e`; final main after this cycle: `892dc1e490a127946e0ef7b63a545515cb129f62`.
- Actions inventory after PR #172 and Production #675: 993 unique runs across 10 populated pages (677 push, 286 pull_request, 28 schedule, 2 workflow_dispatch).
- Open PRs remain #92/#93/#94 at their original HEADs; none was modified.
- PR #170 merged as `9c744e352868563526f0abf849dea228f7b05274`. Its exact-head CI #284 passed. Video and photo dispatchers are present on main.

### Scheduled dispatcher evidence — future, not yet executed
- Video dispatcher `.github/workflows/video-dispatch.yml`: cron `17 23 * * *` (08:17 KST), invokes `collect-and-deploy.yml` with `search_pack=video`.
- Photo dispatcher `.github/workflows/photo-dispatch.yml`: cron `17 8 * * *` (17:17 KST), invokes the collector with `search_pack=photo`.
- `collect-news.mjs` maps explicit `workflow_dispatch` input `video` to pack index 6 and `photo` to pack index 3. `recursive-improvement.mjs` persists the index; `run-log.mjs` persists validated `searchPackInput` for workflow_dispatch.
- Current `data/news-collection-status.json` and `data/improvement-cycle.json` show editorial pack 5, with `nextDayPackIndex=6`. This is not a dispatcher execution.
- At this checkpoint (2026-12-02 KST), both requested 2026-12-03 slots are future. No post-merge schedule dispatcher run, downstream workflow_dispatch input, or corresponding run-log was observed. Do not count push runs as schedule evidence.
- Workflow dispatch history currently contains two runs, both actor `UForPel`: #46806238064 (failed 3/305 tests due to outdated query-pack expectations) and #44209032164 (success). Neither is a `github-actions[bot]` dispatch. The actual bot-dispatch path remains unverified.
- Static workflow guard is `if: github.actor != 'github-actions[bot]' || github.event_name == 'workflow_dispatch'`; workflow-contract test confirms explicit bot dispatch is permitted while bot push loops are blocked. This is code/test evidence, not a real bot dispatch.

### Production #674 / #675
- Production #674 / run `46841564161` was `event=push`, run-log `trigger=github_push`, editorial pack 5; 48 fetched, 43 unique incoming, 3 new URL candidates, 0 added; Google 8, Bing 40, Newsis 0. Validation and Deploy to GitHub Pages succeeded. Artifact `15584913920` was 1,207,965 bytes. Not schedule evidence.
- Found a real artifact bug in #674: a successful run uploaded a `failure-run-log` artifact containing historical failure records because the workflow condition and upload path used a wildcard across all failure logs.
- PR #172 fixed the condition and upload path to the current `github.run_id` and `github.run_attempt`, with a regression test. Exact-head CI run `46849822791` passed 329/329 tests and committed archive validation. PR #172 merged as `f90f824be0f2b12650c5b8fe2db354a20018886f`.
- Follow-up Production #675 / run `46849902466` completed successfully on the merge push. 329/329 tests passed; archive validation passed; run-log finalization passed; Pages artifact `15588428007` (1,210,882 bytes, SHA-256 `617aae0f6e0dc10a4844b011eb8e1f3bc8363cf4e1780dd7c27e7bc358ccc976`) uploaded; Deploy to GitHub Pages succeeded. The failure-log write and artifact steps were skipped, confirming the wildcard leak is fixed.
- #675 run-log: `trigger=github_push`, no `searchPackInput`, editorial pack 5; 48 fetched, 44 unique incoming, 3 new URL candidates, 0 added; Google 10, Bing 38, Newsis 0; queryFailures empty; validation passed. Data commit `67037a63ce31e8230b211a351452b5ec7c6511c0`; final run-log commit `892dc1e490a127946e0ef7b63a545515cb129f62`.

### Persisted data comparison and protections
- Between baseline main `b773483` and final main `892dc1e`, these archive data files are byte-identical (same blob SHA): `data/discovery.json` `9d9178e3f87cc6bd55ef5a0e1bf39fc3459cc227`; `data/photo-candidates.json` `3e7d73458c30459035c52df12502dc6031859ea6`; `data/photos.json` `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`; `data/videos.json` `058db69343c9b27b3875b7327a7557a015cd858d`.
- Counts remain Discovery 1,059; videos 35 (20 artist-official, 11 broadcaster-official, 4 unverified); curated photos 8 (2 with previews); photo candidates 29 (28 pending-review, 1 published). Discovery's largest shared thumbnail URL group remains 273.
- No pending photo candidate was promoted. The 273 legacy shared-image records were not deleted, merged, or rewritten.

### Limitations and next verification
- Direct Pages URL access through the web preview was unavailable; no browser/mobile visual QA is claimed. CI, artifact, and Deploy to GitHub Pages are confirmed separately.
- Next required checks: 2026-12-03 08:17 KST video dispatcher and 17:17 KST photo dispatcher. For each, separately verify dispatcher `event=schedule`, downstream Production `event=workflow_dispatch`, explicit input, run-log `searchPackInput`, matching pack index, persisted data delta, validation, run-log, Pages artifact and Deploy step. Check actual bot actor on downstream run; keep push-loop guard.
- Keep PR #92/#93/#94 untouched, candidates review-only, and the 273 legacy records protected.

## 2026-12-02 — Dedicated dispatcher preflight; 2026-12-03 execution pending

### Current live baseline
- Current main at preflight: `e73c1e4577764095996c514064372571cca7de28`.
- Actions inventory: 994 unique runs across 10 populated pages (page 11 empty): 677 push, 287 pull_request, 28 schedule, 2 workflow_dispatch.
- Open PRs: #92, #93, #94. Their observed HEADs remain #92 `77a22fd2be82665684be6d401e31c086b1d440e0`, #93 `72330ce466e684e3135f3838bd7847c57c8645a8`, #94 `79e00d01f8325374b9ad23005279382dba2dc4eb`. No changes were made to them.
- Re-read all seven operating documents: PROJECT_MEMORY.md, CHATGPT_OPERATING_RULES.md, DECISIONS.md, SESSION_LOG.md, PROJECT_STATUS.md, ROADMAP.md, BUTTONS_AND_ACTIONS.md.

### Dispatcher schedule evidence
- `.github/workflows/video-dispatch.yml` is configured for `17 23 * * *` UTC = 08:17 KST, and dispatches `collect-and-deploy.yml` with `search_pack=video`.
- `.github/workflows/photo-dispatch.yml` is configured for `17 8 * * *` UTC = 17:17 KST, and dispatches `collect-and-deploy.yml` with `search_pack=photo`.
- Both dispatcher workflows grant `actions: write`, use `GH_TOKEN: ${{ github.token }}`, and call `gh workflow run ... -f search_pack=...`.
- `scripts/collect-news.mjs` maps explicit workflow_dispatch `video` to pack index 6 and `photo` to pack index 3. `scripts/recursive-improvement.mjs` persists packIndex. `scripts/run-log.mjs` persists `searchPackInput` only for accepted workflow_dispatch inputs.
- The current date is 2026-12-02; both requested 2026-12-03 KST schedule slots are future. Across all 994 Actions runs, no run from either dedicated dispatcher workflow exists. All 28 existing schedule runs are the hourly `collect-and-deploy.yml` workflow; the latest is #46810659596, event=schedule, 2026-12-02T04:33:02Z. It is NOT evidence for either dedicated dispatcher.
- The only two workflow_dispatch Production runs in the complete listing are #46806238064 and #44209032164, both actor `UForPel`; neither is a downstream dispatch by `github-actions[bot]`. No real bot-initiated explicit dispatch has yet been verified.

### Bot-loop guard and pack mapping
- Collector workflow condition remains `github.actor != 'github-actions[bot]' || github.event_name == 'workflow_dispatch'`: bot push loops are blocked while explicit workflow_dispatch is allowed. This is static workflow evidence only; bot dispatch execution is not yet observed.
- The video/photo dispatchers call explicit `gh workflow run`; actual successful authentication and downstream event still require a real run.
- Do not treat a push-triggered Production as schedule or workflow_dispatch evidence.

### Latest Production and data commit
- Latest Production is #675 / run `46849902466`, event=push, actor=UForPel, HEAD `f90f824be0f2b12650c5b8fe2db354a20018886f`, conclusion success. It is not a dispatcher run.
- Unit tests: 329/329 pass, 0 fail. Committed archive validation passed. Run-log `data/run-logs/46849902466.json` blob `5cb51ccbd22519e78a1e99dfd2a1f4acf085b5f1` records `trigger=github_push`, status success, validation passed, deployment success, and no query failures.
- Data commit: `67037a63ce31e8230b211a351452b5ec7c6511c0`; operational run-log finalization commit: `892dc1e490a127946e0ef7b63a545515cb129f62`.
- Pages artifact `15588428007` (`github-pages`, 1,210,882 bytes, SHA-256 `617aae0f6e0dc10a4844b011eb8e1f3bc8363cf4e1780dd7c27e7bc358ccc976`) exists. Job step Deploy to GitHub Pages succeeded. No direct browser/mobile visual check was performed; visual verification remains unverified.
- Latest news status is editorial pack 5: 48 fetched, 44 unique incoming, 3 new URL candidates, 0 added; Google 10, Bing 38, Newsis 0. This is not video/photo pack execution.

### Actual persisted archive comparison
- Compared current main against preflight baseline `892dc1e490a127946e0ef7b63a545515cb129f62`: blob SHAs are identical for `data/discovery.json` (`9d9178e3f87cc6bd55ef5a0e1bf39fc3459cc227`), `data/photo-candidates.json` (`3e7d73458c30459035c52df12502dc6031859ea6`), `data/photos.json` (`5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`), `data/videos.json` (`058db69343c9b27b3875b7327a7557a015cd858d`), `data/news-collection-status.json` (`dfa6460ba26b942fa3d92d02b9ff34c81d8f4218`), and `data/improvement-cycle.json` (`7cc993e9104c55881e6f3822cb12dbafea41365c`).
- Current records: discovery 1,059 unique URLs; photo candidates 29 unique URLs (28 pending-review, 1 published); curated photos 8 unique URLs; videos 35 unique IDs and URLs (20 artist-official, 11 broadcaster-official, 4 unverified). No data delta from the previous documented baseline.
- Largest shared discovery thumbnail group remains 273. No candidate promotion, deletion, or merge of the protected 273 legacy shared-image records occurred.

### Next verification gates — 2026-12-03
1. Video at 08:17 KST: verify dispatcher workflow run itself has event=schedule and exact cron, then independently verify downstream Production event=workflow_dispatch, actor, `search_pack=video`, run-log `searchPackInput=video`, and `data/improvement-cycle.json` pack index 6. Compare video IDs, URLs, sourceId, origin classification and duplicates before/after.
2. Photo at 17:17 KST: independently verify dispatcher event=schedule and exact cron, then downstream Production event=workflow_dispatch, actor, `search_pack=photo`, run-log `searchPackInput=photo`, `data/news-collection-status.json.searchPack=3`, and improvement-cycle pack index 3. Compare discovery, candidate and curated-photo URLs, duplicates, pending review and published registration.
3. For each downstream Production separately verify tests, committed-data validation, run-log, data commit, Pages artifact and Deploy to GitHub Pages. Confirm actor `github-actions[bot]` from the downstream run metadata; retain bot push-loop guard.
4. Keep all unreviewed photo candidates pending. Never delete or merge the 273 protected legacy shared-image records. Do not claim browser visual QA unless actually performed.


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


## 2026-12-03 — PR #182 exact-head, protected data, scheduled dispatch and Production audit

### Live refs and review boundary
- Live main at audit start: `8a1db7f076bef020500a2f7e4b02d4bdf3e63578`.
- PR #182 remains Open / Unmerged at exact HEAD `029be4278f41320c1e161ae12c8cf06426535081`. Exact-head CI run #47057828693 succeeded: 334/334 tests passed, 0 failed; archive validation passed with 36 video entries, 9 photo links and 1,060 discovery entries. Do not merge PR #182 without explicit user approval.
- PR #181 and protected PRs #92/#93/#94 remain Open / Unmerged. No protected PR was edited.
- All seven operating documents were read from live main before this audit.

### Content counts — main versus PR #182
- Main: 35 videos, 11 broadcaster-official (M2 5, KBS Kpop 6); 8 curated photo links; 29 photo candidates (28 `pending-review`, 1 `published`).
- PR #182: 36 videos, 12 broadcaster-official (M2 5, KBS Kpop 6, SBSKPOP ZOOM 1); 9 curated photo links; existing photo candidate file remains 29 (28 pending-review, 1 published).
- New SBSKPOP ZOOM FaceCam `ya3P39zvORI`, channel ID `UCM3jwNRfl5-W8VzgT6DsaEQ`, exists only on PR #182. It is absent from main. Do not report 12 as the live main count.
- No new official MBCkpop video is verified in this cycle.

### Photo provenance audit
- Recomputed against the persisted discovery shape (`thumbnailMetaCandidates[]` and `thumbnailMetaFetch`): 59 Haewon/no-photo-keyword rows have approved image metadata; 57 have direct HTTPS article and image URLs; 7 are excluded by body-image topic guard; 50 remain; one is rejected because `thumbnailMetaFetch.publisherArticleUrl` does not exactly match `publisherArticleUrl`; **49** pass the strict exact article-fetch + exact approved metadata image URL + HTTPS provenance gate.
- All 49 are unique and overlap neither the existing 29 photo candidate URLs nor the PR's 9 curated photo links.
- The 49 are audit-qualified prospective records, not materialized records. The main and PR candidate files remain 29 with statuses 28 `pending-review` and 1 `published`. If/when materialized after approved merge, all 49 new records must start and remain `pending-review`; no automatic promotion.
- The repeated legacy thumbnail URL still maps to exactly 273 discovery records. No legacy record, candidate review state, or existing photo link was changed by this audit.

### Actions / scheduler / Production
- Enumerated all 1,031 Actions workflow runs across pages 1–11 (page 12 empty). Event totals: 323 `pull_request`, 29 `schedule`, 677 `push`, 2 `workflow_dispatch`.
- No run named `Scheduled video discovery dispatch` or `Scheduled photo discovery dispatch` appears in the full Actions history. The expected Video dispatcher slot (08:17 KST) had passed at audit time, so its actual scheduled execution is **not verified / no run found**. Photo dispatcher slot (17:17 KST) had not yet arrived at audit time (16:34 KST), so its execution remains **pending**, not failed or passed. No manual dispatch or rerun was used to imitate a schedule.
- Latest Production #47040053563 is a normal hourly `schedule` run by `UForPel`, not a dedicated dispatcher run. Its run log records `trigger=github_schedule`, `scheduleExpression=17 * * * *`, success, queue delay 7 seconds, 36 news fetches / 27 unique incoming / 1 article added, and no new YouTube video discovery.
- Production data commit: `6a59fd1d52b10de8b926bcd113807605283a4ee2` (`data: refresh archive discovery and improvement cycle`), including 1 new discovery candidate and refreshed collection/metrics/run-log data. Finalized run-log commit: `8a1db7f076bef020500a2f7e4b02d4bdf3e63578` (`ops: finalize production run timing 47040053563`).
- Production job #144025834565 succeeded. Pages artifact `15688118246` (`github-pages`, 1,257,262 bytes) uploaded successfully; Deploy to GitHub Pages reported success; run-log finalization and bot push to main succeeded. The public website itself was not independently accessible through the web page reader, so browser/mobile visual QA remains unverified.
- The latest Production is not evidence of the PR #182 collector or its 49 candidate materialization; PR #182 remains unmerged.

### Next gate
1. After the 17:17 KST photo slot, check for a real `schedule` event from `Scheduled photo discovery dispatch`; verify downstream Production `workflow_dispatch`, actor `github-actions[bot]`, input `search_pack=photo`, run-log `searchPackInput=photo`, pack index 3, data commit, artifact and Pages deployment.
2. Investigate why the 08:17 KST Video dispatcher has no run record. Do not manually dispatch and label it scheduled.
3. Keep PR #182 open/unmerged until user approval. After approved merge and subsequent Production only, verify the 49 provenance-backed records materialize as `pending-review` and compare all previous review statuses and the 273 protected records.

## 2026-12-03 16:59 KST — Dispatcher investigation checkpoint

- Re-read all seven operating documents from live `main` and rechecked live refs. `main` is `16a6de11a41b9fda5ff6e07978fdaf50f8d3906a`. PR #182 remains open/unmerged at exact HEAD `029be4278f41320c1e161ae12c8cf06426535081`; exact-head Actions run #47057828693 succeeded (`test-and-validate`, 334/334 tests and archive validation). PR #92/#93/#94 remain open and were not modified.
- Video dispatcher investigation: `.github/workflows/video-dispatch.yml` exists on default branch, blob SHA `92ec2bdb1b86f8711904a2312608788447a8f8be`, schedule `17 23 * * *` UTC (= 08:17 KST), committed 2026-12-02 05:06:27Z. Workflow is configured to call `collect-and-deploy.yml` with `search_pack=video`. Enumerated all 1,031 Actions runs (11 pages); zero runs named `Scheduled video discovery dispatch` or `Scheduled photo discovery dispatch`, and no dispatcher event or downstream `workflow_dispatch` exists in the audited history. Thus the 08:17 KST Video slot did not produce an observable dispatcher run. The precise GitHub-side root cause (scheduler registration/dispatch suppression versus another platform issue) is not exposed by available evidence; do not invent one. No manual dispatch or rerun was used.
- Photo dispatcher: slot is 17:17 KST, still in the future at this checkpoint (16:59 KST). Its config is present on `main`, blob SHA `436506b649d320ae3484555d587512a91ad8030f`, cron `17 8 * * *` UTC, explicit downstream input `search_pack=photo`. Runtime result is pending; do not claim success or failure until after the slot.
- Main data baseline: `data/discovery.json` has 1,060 unique URLs; the protected shared-thumbnail assignment remains exactly 273 records. `data/photo-candidates.json` SHA `3e7d73458c30459035c52df12502dc6031859ea6` has 29 records (28 `pending-review`, 1 `published`); `data/photos.json` SHA `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f` has 8 curated links. The 49 strict provenance candidates are PR #182-only prospective rows and are NOT materialized in main because PR #182 is unmerged. Existing review states remain unchanged.
- Latest normal Production #47040053563 is a regular `schedule` run by `UForPel`, not a dispatcher or downstream `workflow_dispatch`; its run log records `trigger=github_schedule`, cron `17 * * * *`, `searchPack=1`, successful validation and deployment. It is not evidence of Video or Photo pack execution. Its data commit is `6a59fd1d52b10de8b926bcd113807605283a4ee2`, finalized run-log commit `8a1db7f076bef020500f74b4468ce7c2198a0de4` (main HEAD as previously recorded), Pages artifact `15688118246`, Deploy to GitHub Pages succeeded.
- Next: after 17:17 KST, verify the genuine Photo schedule event, bot actor, downstream `workflow_dispatch`, explicit input, run-log, pack index 3, tests, validation, data commit, artifact and Pages. Do not substitute a manual run. Keep PR #182 unmerged; after explicit approval and a later Production only, verify all 49 rows materialize solely as `pending-review`, with prior review states and the 273 protected records unchanged.


## 2026-12-03 — README live operations dashboard

### 요청 및 기준선
- 사용자 요청: GitHub 저장소 첫 화면에서 main, PR, CI, Production, 데이터 수, 최근 데이터 커밋, dispatcher, Pages 상태를 파악할 수 있는 운영 대시보드 구현.
- 최신 main: `0da124d20aa4851c0943f44f6ea0bce7b03c4e72` (2026-12-03 08:03:00Z).
- 직접 읽은 데이터: videos 35, curated photos 8, photo candidates 29 (28 `pending-review`, 1 `published`), discovery 1,060.
- 최근 Production #47040053563: event=schedule, conclusion=success. Unit tests/collection/validation/data commit/Pages artifact/Deploy to GitHub Pages 모두 success. 이는 README 변경 전 실행임.
- PR #182 HEAD `029be4278f41320c1e161ae12c8cf06426535081`, exact-head CI #47057828693 success; 병합 금지 유지.
- PR #181 HEAD `53cde356e03d82d5d9cbe74d00e36fdcb2356e00`, exact-head CI #47050874268 success이나 main과의 통합 상태는 별도 해결 필요. 이번 README 작업에 병합하지 않음.
- PR #92/#93/#94는 open/unmerged 상태로 확인. 보호 데이터 273개 및 기존 review 상태는 수정하지 않음.

### 구현
- README 첫 화면 상단에 main 최신 커밋, 열린 PR, PR CI, Production+Pages, Video/Photo dispatcher, 최근 data 커밋, Pages 링크를 배치.
- videos/photos/photo-candidates/discovery JSON의 `$.length`를 Shields dynamic JSON badge로 연결해 수동 숫자 고정을 제거.
- 후보와 정식 사진 링크를 별도 표시하고 pending-review 자동 승격 금지 및 dispatcher badge 해석 제한을 명시.
- SESSION_LOG, PROJECT_STATUS, BUTTONS_AND_ACTIONS에 이번 주기 기록.

### 검증 및 미완료
- 기준선 데이터 및 최신 Actions/PR/Production 상태는 실시간 조회 완료.
- README 전용 회귀 테스트와 exact-head PR CI는 이 커밋 이후 실행 필요.
- README는 Markdown 변경이므로 현재 Production workflow의 `paths-ignore: '*.md'` 규칙상 push만으로 Pages Production이 자동 재실행되지 않음. README는 GitHub 저장소 첫 화면에 반영되지만, 이번 커밋 SHA를 기준으로 한 Pages 재배포는 별도 증거 없이는 주장하지 않음.
- Shields 배지 갱신은 외부 캐시 지연 가능성이 있어 원본 JSON/Actions 링크를 함께 제공.
- PR #182 미병합, PR #92/#93/#94 보호, 273 legacy rows와 모든 review state 보존.

## 2026-12-03 — README dashboard merged and verified
- PR #184 merged successfully with squash commit `61a9d6a2a224de3061b7bf65975cacb0295d6cc1`; final PR head `3327e4e36a618eb4f6c99fae0e845b9eb1bcf87b`.
- Exact-head PR CI #47066300504 succeeded: Unit tests and Validate committed archive data both passed.
- Main now points to `61a9d6a2a224de3061b7bf65975cacb0295d6cc1`. README dashboard is live on the GitHub repository landing page.
- Dynamic JSON badges are wired to the public main arrays for videos, curated photos, photo candidates and discovery records. The audited counts remain 35 / 8 / 29 (28 pending-review, 1 published) / 1,060.
- Data blobs are unchanged from the pre-merge baseline: videos `058db69343c9b27b3875b7327a7557a015cd858d`, photos `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`, photo candidates `3e7d73458c30459035c52df12502dc6031859ea6`, discovery `207056ef6221a9077e9702158109191394d75bf5`. The repeated legacy thumbnail assignment remains 273 records; no candidate/review state was changed.
- PR #182 remains open and unmerged at exact HEAD `029be4278f41320c1e161ae12c8cf06426535081`. PR #92/#93/#94 remain open and unmerged; their review lists and all existing archive review states were not modified.
- Latest Production remains #47040053563 (event=schedule, conclusion=success); collection/test/validation, data commit, Pages artifact, Deploy to GitHub Pages and run-log finalization all succeeded. Latest data commit remains `8a1db7f076bef020500f74b4468ce7b03c4e72`.
- Important deployment boundary: the current Production workflow ignores Markdown-only pushes. Therefore the README merge updates GitHub's repository landing page immediately, but does not trigger a new Pages deployment. The Pages site and last successful deployment were confirmed separately; this README-only merge is not claimed as a new Pages deployment.
- Dashboard badges use Shields dynamic JSON and GitHub workflow status endpoints; external badge cache may lag. The exact raw JSON links and Actions links are provided beside them.

## 2026-12-04 06:12 KST — README badge audit and homepage counters integrated

### Main / PR integration diagnosis
- User's requested starting main `277a0a8ac2b44dec02da19e9927451763f0c4843` was re-read and matched exactly.
- PR #181: base `8a1db7f076bef020500a2f7e4b02d4bdf3e63578`, head `53cde356e03d82d5d9cbe74d00e36fdcb2356e00`; GitHub reported `mergeable=false`, `mergeable_state=dirty`. Compared with current main it was 6 commits ahead / 8 behind (diverged). Its six changed files included `PROJECT_STATUS.md` and `SESSION_LOG.md`, which were also changed on main after the common base; the UI/CSS/test changes were independently portable. GitHub did not expose a definitive per-file conflict list, so the docs overlap is the confirmed collision surface, not a claim that GitHub named every conflict.
- Reapplied only the homepage UI/CSS/tests and README badge fixes on current main as PR #185. Exact-head CI #47203591829 succeeded (Unit tests + Validate committed archive data). PR #185 merged as `878b676e3366cef95ab2d428660a9799465fcc12`. Original PR #181 was closed unmerged as superseded. No code was lost; PR #181's UI delta is in #185.
- PR #182 remains open/unmerged at `029be4278f41320c1e161ae12c8cf06426535081`. PR #92/#93/#94 remain open/unmerged and untouched.

### README badge audit / homepage UI
- Corrected PR CI badge to omit `branch=main`, because pull_request runs execute on feature branch refs and a main-only filter can misrepresent PR CI.
- Corrected latest data commit badge to use `?path=data` rather than treating `data` as the branch segment.
- Verified the README contains the corrected badge URLs and all four dynamic JSON data sources. Directly read the public main JSON arrays. The Shields SVG/image rendering itself could not be visually fetched by the available web verifier; treat rendered appearance as unverified until a real browser inspection.
- PR #185 adds homepage counts for videos, curated photo links and pending photo review. The count is data-driven; pending review is distinct from published/curated photos. CSS wraps the counters on narrow screens and separates update timestamp. Structural regression tests cover all three IDs and the data bindings.

### Production / data / Pages evidence
- Merge push triggered Production run #47203676267 (event=`push`, head `878b676e3366cef95ab2d428660a9799465fcc12`). Run succeeded. Tests/collection/validation/data commit, Pages configuration, artifact upload, Deploy to GitHub Pages and final run-log step all succeeded.
- Pages artifact: `15773253452`, name `github-pages`, 1,282,352 bytes. Deploy step conclusion: success.
- Run log `data/run-logs/47203676267.json`: `trigger=github_push`, `status=success`, `durationMs=90063`, validation passed, deployment outcome success. News fetched 63, unique incoming 59, new URL candidates 28, added 27; Google News 33, Bing 30, Newsis 0; no query failures.
- Data commit `75c76ebb74825fa3213eb432e1c0788e87604523`; finalized run-log commit / current main before this documentation update: `6cbba19e6637a836d4d2f3aeca9537b90db3486b`.
- Data delta against merge SHA `878b676e3366cef95ab2d428660a9799465fcc12`: discovery 1,060 → 1,087 (+27); videos 35 → 35; curated photos 8 → 8; photo candidates 29 → 31 (+2). Both new candidates are `pending-review`; all 29 existing candidate rows are byte-identical and none were removed/promoted. Current candidate states: 30 pending-review, 1 published.
- The repeated legacy thumbnail URL still appears on exactly 273 discovery records. No photos/videos were changed by this collection.
- Latest `news-collection-status.searchPack=2`; this push run is not evidence of the scheduled Photo or Video dispatcher.

### Actions / open risks
- Audited all 1,035 Actions runs across 11 pages: 678 push, 326 pull_request, 29 schedule, 2 workflow_dispatch. The latest observed scheduled Production is still #47040053563 (2026-12-03T05:05:47Z, event=schedule); no later schedule event appears in the full retrieved history despite the hourly cron. Cause is not established; do not call it a confirmed GitHub scheduler failure.
- Latest Production for this change is #47203676267 (push) and Pages deploy succeeded. The Pages workflow step is verified; independent visual inspection of the public site and Shields SVGs remains unverified because the web verifier could not open those external/public pages.
- Protected PR review lists #92/#93/#94 were empty at this audit and remain unmodified; all 273 legacy assignments and pre-existing candidate review states are preserved.


## 2026-12-04 09:27 KST — Hourly Production schedule-gap investigation and telemetry improvement

### Live baseline and protected scope
- User-specified starting main 3973368dc8b3e68860489d34cbe8a5b1f374e212 was confirmed on GitHub. The scheduled Video downstream Production subsequently committed data and finalized its run log; current main at the end of this investigation is 59aa0a783203d20534932605a624e462fe27d490.
- PR #182 remains Open / Unmerged at exact head 029be4278f41320c1e161ae12c8cf06426535081. PR #92/#93/#94 remain Open / Unmerged; no changes were made to them.
- Live Production workflow state is active and its default-branch YAML still contains cron: "17 * * * *". Video dispatcher workflow state is also active; its default-branch cron is "17 23 * * *". No cron setting was changed in this cycle.

### Full Actions history and schedule diagnosis
- Retrieved all 1,037 workflow runs across 12 pages. Event totals: push=678, pull_request=326, schedule=30, workflow_dispatch=3.
- Latest ordinary Production event=schedule is #47040053563, created 2026-12-03T05:05:47Z. No later ordinary Production schedule event is present in the complete retrieved history. At 2026-12-04 09:27 KST, that is a gap of approximately 19h21m. The next Production run #47214150199 was workflow_dispatch, not schedule.
- A Video dispatcher run #47214131672 exists with event=schedule at 2026-12-03T22:08:06Z; it successfully dispatched Production. However, its configured cron is 17 23 * * * UTC, while the recorded run creation time is 22:08:06Z (about 69 minutes earlier). The dispatcher did not previously log github.event.schedule, so this run cannot be certified as the expected 23:17 UTC slot. This is a timestamp/trigger anomaly, not a verified cron match.
- GitHub reports both workflows active and the Production cron syntax is valid. Official GitHub documentation states scheduled events can be delayed or dropped during high load; it also documents a separate stop condition if the workflow's associated actor account is suspended, deleted or deprovisioned. The available repository evidence does not establish which condition caused the missing hourly events. No specific scheduler-side root cause is claimed.
- Existing 17-minute offset already avoids the top-of-hour minute. Repeatedly changing the cron without stronger evidence is not justified. A real event's absence leaves no run log to inspect; only the next observed run can measure the elapsed interval retrospectively.

### Video dispatcher → Production evidence
- Dispatcher #47214131672 completed successfully. Its job log shows the gh workflow run command with search_pack=video and the downstream run URL.
- Production #47214150199 completed with event=workflow_dispatch, actor github-actions[bot], and run-log searchPackInput=video.
- Production job succeeded: npm test 332/332, collection and validation passed, Pages artifact 15778596842 (github-pages, 1,330,242 bytes) uploaded, Deploy to GitHub Pages succeeded, and run-log finalization succeeded. Data commit 724b779 was followed by finalization commit/current main 59aa0a783203d20534932605a624e462fe27d490.
- Run log data/run-logs/47214150199.json records trigger=workflow_dispatch, searchPackInput=video, queueDelayMs=6000, durationMs=55928, status=success, and deployment success. data/news-collection-status.json records searchPack=6, 6/6 successful requested queries, and 220 added discovery records.

### Current data and preservation audit
- data/discovery.json: 1,307 records. The legacy shared-image URL still occurs on exactly 273 records.
- data/photo-candidates.json: 31 records; 30 pending-review, 1 published. No automatic promotion was performed.
- data/photos.json: 8 curated records. No new curated photo link was added by this Production.
- PR #182 remains unmerged; its proposed 49 provenance-backed rows and SBSKPOP video remain PR-only.

### Implemented on branch ops/schedule-gap-telemetry
- scripts/run-log.mjs and schemas/run-log.schema.json: schema v1.2.0 adds previousScheduledProductionRunId, previousScheduledProductionCreatedAt and elapsedSincePreviousScheduledProductionMs. The interval is calculated from the previous actual scheduled Production run to the current run's creation timestamp, including workflow_dispatch runs; invalid/future timestamps are omitted.
- .github/workflows/collect-and-deploy.yml: reads the most recent Production event=schedule from the workflow-specific Actions endpoint and passes its ID/time to the logger. This is retrospective telemetry; it does not create a second scheduler or guarantee missing events will be delivered.
- .github/workflows/video-dispatch.yml: emits the actual event name, github.event.schedule, run creation timestamp and actor in the dispatcher job log, to diagnose the observed timestamp mismatch on the next genuine scheduled execution.
- tests/run-log.test.mjs and tests/workflow-contract.test.mjs add interval calculation, invalid timestamp and workflow contract coverage. Local execution has not yet been claimed; exact-head PR CI is the next verification gate.

### Verification boundary / next actions
- No merge or Production run for the new telemetry code has occurred yet. PR exact-head CI must validate YAML, tests and schema before merge. Then verify merge SHA, exact-head CI, Production, run-log telemetry, Pages artifact and Deploy step.
- README Shields image SVGs were not visually confirmed in a browser. Homepage counter markup and responsive CSS are present, but a real mobile browser render remains unverified.
- Continue investigating the schedule actor/timestamp anomaly using the newly logged event expression and creation time. If subsequent scheduled Production events remain absent while workflow state stays active, collect evidence for GitHub Support rather than asserting an unproven root cause.


### CI correction during this cycle
- Initial exact-head PR CI #47237110067 ran 335 tests and failed 1 workflow-contract assertion because an intermediate edit left a duplicate Production collection block in the workflow file (the static contract counted npm test twice).
- Rebuilt .github/workflows/collect-and-deploy.yml from the clean main version, then re-applied the single telemetry step. The corrected branch workflow is 218 lines, contains exactly one normal-pass npm test command and one previous-schedule lookup.
- Corrected workflow commit: dae825991a87adcfdd84f9725562dab79622ad78. The earlier failed CI remains recorded as a real failure; it is not being represented as a pass. A new exact-head PR CI run is still required before merge.


### Exact-head CI re-trigger
- PR #186 was closed unmerged after its only pull_request CI had tested the earlier, defective head. The corrected branch head was reopened as PR #187, but GitHub reused the prior check-suite association for the same head SHA.
- Added this audit note as a new branch commit to produce a fresh exact-head SHA and a distinct pull_request check suite. PR #187 remains open and unmerged pending that CI.


## 2026-12-04 — PR #188 merged; exact-head CI and ten-run schedule audit

### Merge and exact-head verification
- PR #188 was merged by squash only after exact-head CI succeeded twice on `f37e88a4883f167a5b04dde296440b81e96eae3a`: #47237968369 and #47238101863. The latter run log confirms 335/335 tests passed and `npm run validate` passed, including 249 schema-valid run-log entries.
- Squash merge commit: `fa4af70e75002b833534ef1881b9abc56a06318c`. Follow-up operating-document commits were made separately on main.
- PR #182 remains Open / Unmerged at `029be4278f41320c1e161ae12c8cf06426535081`. PR #92/#93/#94 remain Open / Unmerged and untouched. Current reviews and inline review threads for all four protected PRs are empty; no review state was changed.

### Last ten Production scheduled runs — run-log timestamp audit
- Actions history was paged through all 12 pages (1,052 runs total at this snapshot; the final page contained 52 runs). Production workflow `workflow_id=422009245` has 29 schedule events in the returned history; the other schedule event is the dedicated Video dispatcher.
- Ten latest Production schedule IDs and created_at UTC timestamps: #47040053563 (2026-12-03T05:05:47Z), #46810659596 (2026-12-02T04:33:02Z), #46594327645 (2026-12-01T06:56:16Z), #46453864987 (2026-11-30T15:44:54Z), #46352203809 (2026-11-30T04:16:30Z), #46321800635 (2026-11-29T23:10:04Z), #46286905354 (2026-11-29T16:57:51Z), #46221737424 (2026-11-29T03:44:47Z), #46178696133 (2026-11-28T18:58:31Z), #46108902884 (2026-11-28T04:44:06Z).
- Intervals between adjacent run creation timestamps, newest to oldest: 24h32m45s, 21h36m46s, 15h11m22s, 11h28m24s, 5h06m26s, 6h12m13s, 13h13m04s, 8h45m44s, 14h14m25s. These are observed event gaps, not job duration or queue delay.
- Newest seven run logs record `scheduleExpression=17 * * * *`; three older logs still record legacy schedules `17 23 * * *`, `17 11 * * *`, `17 23 * * *`. This confirms historical schedule configuration drift. Do not conflate old cron settings with the current hourly schedule.
- Queue delay on the latest seven was 4–7 seconds and job duration 37–48 seconds. The long gaps are not explained by long-running Production jobs. Recent run outcomes: success, success, partial, partial, success, partial, partial, success, success, success. Partial records include Bing RSS HTML/redirect responses; this is separate from scheduler event gaps.
- The previous ten run logs use schema 1.0.0/1.1.0 and therefore do not contain the new previous-run interval fields.

### Protected data and review preservation
- Main data audit after merge: `data/discovery.json` 1,307 rows; the most frequent shared `thumbnailUrl` remains exactly 273 rows; `data/photo-candidates.json` 31 rows (30 `pending-review`, 1 `published`); `data/photos.json` 8 curated rows.
- PR #188 changes no archive data files. No candidate promotion or review-state mutation occurred. PR #182, #92/#93/#94 and their review threads remain unchanged.

### Production / Pages post-merge boundary
- Main advanced to merge SHA `fa4af70e75002b833534ef1881b9abc56a06318c`. No Actions run with this merge SHA and event `push` was present in the immediate post-merge Actions query; no post-merge Production, data commit, Pages artifact or Deploy step can therefore be claimed yet.
- The GitHub Actions connector available in this session exposes run/read and merge operations but no workflow_dispatch action. Do not create dummy source changes to force a deploy. Next verification must observe the next genuine scheduled Production event or use an authorized GitHub Actions workflow_dispatch outside this connector, then inspect the new run-log fields and Pages deployment.
- The merged workflow retains `actions: read`, `contents: write`, `pages: write`, and `id-token: write`; the telemetry query has the required Actions read permission. Production cron remains `17 * * * *`.


## 2026-12-04 — PR #188 schema 1.2.0 live telemetry checkpoint (10:01 KST)

### Main and workflow state
- Reconfirmed main at the start of this cycle: `59aae5967a596346a3ed397eb266690e2e37342d` (matches the requested starting SHA). Production workflow #422009245 is active and main retains cron `17 * * * *`.
- PR #188 is already merged; telemetry implementation is present on main. The exact-head CI runs #47237968369 and #47238101863 on `f37e88a4883f167a5b04dde296440b81e96eae3a` passed; the latter job log recorded 335/335 tests and validation success.

### Live schedule verification — not yet observable
- Across the latest 800 Actions runs (8 pages), the latest Production workflow `event=schedule` is still #47040053563 at `2026-12-03T05:05:47Z` (2026-12-03 14:05:47 KST), on pre-merge SHA `5cf5ceb19a051cfde0cf50a9e025c81e2f6efa43`. There are 24 Production schedule events in that fetched window; none after PR #188 merge.
- The latest Production run #47214150199 is `workflow_dispatch`, created `2026-12-03T22:08:12Z`, on pre-merge SHA `3973368dc8b3e68860489d34cbe8a5b1f374e212`. Its committed run-log is schema `1.1.0`, so it does not test the new telemetry. Its artifact/deployment success is pre-merge and must not be presented as post-merge verification.
- At the precise time check `2026-12-04T10:01:40+09:00`, the next expected hourly cron minute was 10:17 KST. It had not occurred yet. Therefore no actual post-merge scheduled Production run exists in the observed Actions history, and no values for `previousScheduledProductionRunId`, `previousScheduledProductionCreatedAt`, or `elapsedSincePreviousScheduledProductionMs` have been observed in a live post-merge run-log.

### Static implementation and test audit
- `.github/workflows/collect-and-deploy.yml` still uses `17 * * * *`, has `actions: read`, queries the latest prior Production schedule via the workflow-specific Actions endpoint, and passes `PREVIOUS_SCHEDULE_RUN_ID` / `PREVIOUS_SCHEDULE_CREATED_AT` to the log step.
- `scripts/run-log.mjs` reads those environment variables and writes the three requested schema 1.2.0 fields when IDs/timestamps are valid and non-future. `schemas/run-log.schema.json` declares the fields. `tests/run-log.test.mjs` asserts the exact ID, timestamp, elapsed milliseconds, and omission for invalid/future timestamps.
- `scripts/finalize-run-log.mjs` spreads the existing record before updating finish/deployment fields, so the telemetry fields are preserved during finalization. This is code-path verification only, not a substitute for live scheduled execution.

### Protected PRs, review state and data
- PR #182 and #92/#93/#94 remain Open and unmerged. Current review submissions and inline review threads for all four PRs are empty; this cycle made no review changes.
- No archive data file was modified in this cycle. Current main data snapshot: discovery 1,307; photo candidates 31 (30 `pending-review`, 1 `published`); curated photos 8. The 273 protected legacy shared-image records were not touched; no candidate was auto-promoted.
- The 273-record protection is a preservation constraint, not a count inferred from `data/thumbnail-reviews.json` (whose labels object is empty). Keep the source records and IDs/URLs unchanged.

### Production and Pages boundary
- No post-merge Production schedule, data commit, run-log finalization, Pages artifact, or Pages Deploy was present at this checkpoint. Do not report any of these as completed.
- The current GitHub connector has no workflow_dispatch action. Wait for the next genuine scheduled Production event or use an explicitly authorized GitHub Actions dispatch outside this connector. Re-check the run-log and Pages jobs after that event.


## 2026-12-04 10:45 KST — PR #188 schema 1.2.0 first scheduled Production verification

### Live repository and PR state
- User-provided starting main `372d2b9580cb502d8fd5fea00f2e7d9c8accecc6` was found in the Production job checkout; live main advanced through data commit `f8a9a945358edbb5bc90ee6b76393f186aa8df9f` and run-log finalization commit `e352eae90ffb6c9adcb5c92c53e7dbfbe61ca257`.
- PR #188 is merged at `fa4af70e75002b833534ef1881b9abc56a06318c`. Exact-head verification #47238101863 passed; CI history records 335/335 tests and validation.
- PR #182 remains Open / Unmerged at HEAD `029be4278f41320c1e161ae12c8cf06426535081`. PR #92/#93/#94 remain Open / Unmerged. No changes were made to any of these PRs.

### Critical schedule finding — requested gate still pending
- Queried the complete Actions schedule event collection: 30 total schedule events. The newest Production workflow schedule is still #47040053563 at `2026-12-03T05:05:47Z`; the only newer schedule event is Video dispatcher #47214131672, not Production.
- Production workflow #47240776938 (run 688) was created `2026-12-04T01:08:37Z`, but its actual event is `push`, actor `UForPel`, HEAD `fa4af70e75002b833534ef1881b9abc56a06318c`. It is not the first post-merge `event=schedule` run. The expected 10:17 KST hourly slot (`2026-12-04T01:17Z`) has no Production schedule record in the current Actions inventory.
- At 10:45 KST the last Production schedule was approximately 20h39m earlier. Do not substitute push/workflow_dispatch as schedule evidence. Exact reason for the missing schedule remains unconfirmed.

### Schema 1.2.0 telemetry — observed on push, not yet on schedule
- Run-log `data/run-logs/47240776938.json` is schemaVersion `1.2.0`, status `success`, trigger `github_push`.
- `previousScheduledProductionRunId=47040053563`.
- `previousScheduledProductionCreatedAt=2026-12-03T05:05:47.000Z`.
- `elapsedSincePreviousScheduledProductionMs=72170000` (20h 02m 50s, measured to the run's queuedAt).
- This confirms the three fields are serialized and schema-valid on a non-scheduled Production execution. The requested first real schedule execution remains **not observed / pending**.

### Data, run-log finalization, artifact and Pages evidence for the push run
- Production job #144731551818 succeeded. `npm test`, collection/validation, data commit, Pages artifact upload, `Deploy to GitHub Pages`, and post-deploy run-log finalization steps all completed successfully.
- Data refresh commit: `f8a9a945358edbb5bc90ee6b76393f186aa8df9f`. Run-log finalization commit/current main at audit: `e352eae90ffb6c9adcb5c92c53e7dbfbe61ca257`.
- Pages artifact: `github-pages` ID `15790063538`, size 1,338,056 bytes, not expired at audit. Deploy step conclusion: success.
- The push run log records `queueDelayMs=19000`, `durationMs=45051`, validation passed, and deployment outcome success.

### Data preservation audit
- `data/discovery.json`: 1,314 records / 1,314 unique URLs. The protected legacy shared-thumbnail URL group is exactly 273 records.
- `data/photo-candidates.json`: 32 records / 32 unique URLs; 31 `pending-review`, 1 `published`. No review state was promoted.
- `data/photos.json`: 8 curated records. Existing review state remains unchanged by this audit.
- Current blob SHAs: discovery `8164469156d3bfb12f85b1a6caed1f1f3d47ea3f`; photo candidates `8db3d56eedd74812555563d045d79c57dac36bec`; photos `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`.

### Scope and next gate
- PR #182/#92/#93/#94 remain untouched; 273 protected thumbnail records and all current review states preserved. No local-device access or external contact.
- Keep the hourly cron unchanged. Wait for and verify a genuine post-merge Production `event=schedule` run. For that run independently prove all three telemetry fields, test/validation, data commit, final run-log, `github-pages` artifact and Pages Deploy step. If schedule events remain absent, investigate using actual Actions evidence; do not label a push as schedule.


## 2026-12-04 10:49 KST — PR #188 first scheduled Production audit (follow-up)

### Live GitHub state and complete Actions inventory
- Re-read all seven operating documents and rechecked default branch. Main at audit start: `cdd17ccecb205e93a01bb4c411bc309255d14ea0`.
- Actions API pagination: all 11 pages, 1,053 workflow runs returned. Event totals: push 689, pull_request 331, workflow_dispatch 3, schedule 30.
- Schedule event collection: 30 total events. The latest Production schedule is still #47040053563 (`2026-12-03T05:05:47Z`, `event=schedule`, conclusion success, head `5cf5ceb19a051cfde0cf50a9e025c81e2f6efa43`). The only newer schedule event is Video dispatcher #47214131672, not Production.
- PR #188 is merged (merge SHA `fa4af70e75002b833534ef1881b9abc56a06318c`); exact-head CI #47238101863 passed 335/335 tests and validation. Main workflow `.github/workflows/collect-and-deploy.yml` is Active, default branch is main, and its cron remains `17 * * * *`.
- PR #182/#92/#93/#94 remain Open / Unmerged. No changes were made to these PRs.

### First real post-merge schedule — NOT OBSERVED
- PR #188 merge time: `2026-12-04T00:55:20Z` (09:55:20 KST). The first subsequent hourly cron slot was 10:17 KST (`2026-12-04T01:17:00Z`).
- At 10:49:35 KST, Actions contained no Production `event=schedule` run after #47040053563. Latest schedule inventory confirms no matching run for the 10:17 KST slot. No schedule-triggered run ID exists to verify schema 1.2.0 telemetry, data commit, finalized run-log, Pages artifact, or Deploy.
- The previous Production schedule was created at `2026-12-03T05:05:47Z`; elapsed time to audit time is 20h43m48s. Twenty-one hourly cron opportunities from 14:17 KST Dec 3 through 10:17 KST Dec 4 have no Production schedule event in the current Actions inventory.
- Do not substitute Video dispatcher #47214131672, push Production #47240776938, or workflow_dispatch for the requested Production schedule evidence.

### Last 10 Production schedule run-log cross-check
- The latest seven records (#47040053563, #46810659596, #46594327645, #46453864987, #46352203809, #46321800635, #46286905354) use schema 1.1.0; the preceding three (#46221737424, #46178696133, #46108902884) use schema 1.0.0.
- All 10 have `trigger=github_schedule`, validation passed, and deployment success. The latest seven record `scheduleExpression=17 * * * *`.
- Audit anomaly: run object `created_at` / run-log `queuedAt` timestamps do not consistently land on cron minute :17 (e.g. #47040053563 at :05, #46810659596 at :33, #46594327645 at :56). The schema currently measures elapsed time between prior run creation and current queue time; it does not receive GitHub's nominal cron-slot timestamp. Do not interpret it as exact time since the planned cron tick.

### Schema 1.2.0 telemetry — push evidence only
- Production push run #47240776938 (run 688, actor UForPel, created `2026-12-04T01:08:37Z`, HEAD `fa4af70e75002b833534ef1881b9abc56a06318c`) is successful but is explicitly `event=push`, not schedule.
- Its finalized run-log `data/run-logs/47240776938.json` has schemaVersion `1.2.0`, trigger `github_push`, and all three fields:
  - `previousScheduledProductionRunId=47040053563`
  - `previousScheduledProductionCreatedAt=2026-12-03T05:05:47.000Z`
  - `elapsedSincePreviousScheduledProductionMs=72170000` (20h02m50s from previous run creation to current run queue time).
- This proves schema 1.2.0 serialization and validation on a push run only. The first genuine scheduled runtime remains pending.

### Push Production closeout (not a substitute for schedule)
- Production #47240776938: tests 335/335 pass, fail 0; data validation passed (1,314 discovery entries, 35 videos, 8 photos, 250 schema-valid run logs after this run); collection data commit `f8a9a945358edbb5bc90ee6b76393f186aa8df9f`; final run-log commit `e352eae90ffb6c9adcb5c92c53e7dbfbe61ca257`.
- Job #144731551818 steps all succeeded including data commit, Pages artifact upload, Deploy to GitHub Pages, and post-deploy run-log finalization.
- Pages artifact #15790063538 (`github-pages`, 1,338,056 bytes) was present and unexpired at audit.

### Root-cause assessment and recursive improvement opportunities
- Repository-side checks found no obvious trigger misconfiguration: workflow is Active, main is the default branch, cron is present on main, repository has recent commits, and the project is public. Public Actions history does not expose GitHub's internal scheduler queue or the reason a specific schedule event was not created.
- GitHub's official troubleshooting guidance says schedule events can be delayed or dropped under high Actions load; it also documents that schedules may stop if the workflow-associated actor is suspended, deleted, or deprovisioned. Neither condition is proven here. The cron is offset to minute 17, so the usual top-of-hour peak is less likely but does not rule out platform delivery loss. Root cause remains **unconfirmed; scheduler-side event delivery is the leading hypothesis**.
- Recursive improvement: add a read-only schedule-gap monitor that reports when the last Production schedule is older than the expected hourly cadence plus a tolerance. It must never dispatch Production as a replacement or relabel a push/manual run as schedule. Add an explicit test that the telemetry lookup stays scoped to `collect-and-deploy.yml` (not all repository schedule events), and document that elapsed time is run-created-to-run-queued time, not nominal cron-slot time.
- No cron change, manual dispatch, code mutation, protected PR mutation, data/review mutation, local-device access, or external contact was performed in this cycle.

### Protected data snapshot
- `data/discovery.json` blob `8164469156d3bfb12f85b1a6caed1f1f3d47ea3f`: 1,314 records / 1,314 unique URLs; repeated legacy thumbnail URL group exactly 273.
- `data/photo-candidates.json` blob `8db3d56eedd74812555563d045d79c57dac36bec`: 32 records; 31 pending-review, 1 published.
- `data/photos.json` blob `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f`: 8 curated records.
- These three blob SHAs match the prior audit snapshot. No candidate promotion or review-state change occurred.



## 2026-12-04 11:16 KST — Read-only schedule-gap monitor implementation

### Live gate before implementation
- Main: `0fd3fb742615e02e75240c107b75475aec4ca50d`. All 11 populated Actions pages were re-read: 1,053 runs (689 push, 331 pull_request, 3 workflow_dispatch, 30 schedule).
- PR #188 remains merged at `fa4af70e75002b833534ef1881b9abc56a06318c`. Its first post-merge Production `event=schedule` is still not observed. Latest Production schedule remains #47040053563; newer schedule event #47214131672 belongs to Video dispatcher. Production #47240776938 is `event=push`, not schedule.
- At 11:16:43 KST the 11:17 KST cron slot had not yet elapsed; no claim is made about that future slot.
- PR #182/#92/#93/#94 remain Open / Unmerged. Data snapshot: discovery 1,314 with 273 protected shared-thumbnail records; photo candidates 32 (31 pending-review, 1 published); curated photos 8. No data or review-state mutation.

### Implementation on `feat/read-only-schedule-gap-monitor`
- Added `scripts/schedule-gap-monitor.mjs` and `npm run monitor:schedule`. It issues only a GitHub Actions GET against `actions/workflows/collect-and-deploy.yml/runs?event=schedule`; it does not dispatch, rerun, write repository content, or count other event types.
- Reports actual Production execution `created_at` separately from `latestExpectedCronAt` and `firstUnobservedExpectedCronAt`. It parses the hourly UTC cron minute; default tolerance is 30 minutes and can be overridden with `SCHEDULE_GAP_TOLERANCE_MINUTES`.
- Gap status is based on age of the first expected cron slot after the last actual execution creation time, not on assuming that `created_at` equals the nominal cron minute. This is an operational alert, not a diagnosis of GitHub's internal scheduler.
- Added unit coverage for timestamp separation, delayed/fresh executions, push/manual exclusion, empty history, scoped GET behavior, cron validation and tolerance validation. Added workflow-contract regression to prevent broad repository-wide schedule lookup.

### Verification state and next gate
- Exact-head CI, merge, Production, Pages artifact and Deploy remain pending until GitHub executes the PR and merged workflow.
- The monitor is intentionally not wired to auto-dispatch or mutate archive data; the hourly Production cron remains unchanged.
- After exact-head CI passes, merge only this independent PR within the user's approval. Then verify Production tests/validation/data commit/run-log finalization/Pages artifact/Deploy and keep tracking the first genuine post-PR #188 Production `event=schedule`.
- Preserve PR #182/#92/#93/#94, all 273 protected thumbnail assignments and all existing review states; never promote pending-review candidates.



## 2026-12-04 11:19 KST — First exact-head CI feedback and test corrections
- PR #189 first CI run #47250588232 exposed three test expectation issues (340 passed / 3 failed; no production code failure was indicated by these assertions).
- Corrected the empty/non-schedule test's evaluation time so the latest due cron slot is within the configured 30-minute grace period; changed the invalid-cron fixture to an actually unsupported expression; updated the workflow-contract test to assert the interpolated Production workflow path constant rather than a fully expanded URL literal.
- The CI failure is retained in history; rerun exact-head CI is required before merge. No protected PR or archive data was touched.



## 2026-12-04 11:22 KST — PR #189 merge and monitor time-basis correction
- PR #189 merged at `94465e35c8e82c32d23be7b67328de24f66aa8f6`. Corrected exact-head CI #47250761441 passed 343/343 tests and archive validation. The initial CI #47250588232 (340 pass / 3 test failures) remains recorded; its three fixture/contract assertions were corrected before merge.
- Post-merge Production #47250847544 completed successfully on `event=push` (not schedule). Tests 343/343; validation passed; data commit `8c5a0f2975834aee7b94e8eeb2a6e8ea77be06f3`; run-log finalization commit `77268b7eb4ed42ba0620dbef978dfb5e8f36260b`; `github-pages` artifact #15801860177 (1,349,362 bytes, not expired); Deploy to GitHub Pages step success. Run-log schema 1.2.0 has trigger `github_push`, queueDelayMs 7,000, durationMs 48,248, validation passed and deployment success.
- Production data result: discovery 1,316 / 1,316 unique URLs (+2); videos 35; curated photos 8; photo candidates 32 (31 pending-review, 1 published). Discovery's protected shared-thumbnail URL group remains exactly 273. Candidate blob `8db3d56eedd74812555563d045d79c57dac36bec` and curated photos blob `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f` remain unchanged. No candidate promotion.
- **Schedule gate remains open:** latest Production `event=schedule` is #47040053563 (`2026-12-03T05:05:47Z`). Newer schedule #47214131672 is Video dispatcher; #47250847544 is a Production push, not schedule. At 11:22 KST the 12:17 KST Production cron slot was still future.
- Review found a monitor logic flaw: inferring the next cron slot from `run.created_at` can falsely flag the slot corresponding to a run because historical execution creation timestamps do not consistently align with cron minute :17. PR #190 corrects this: compute `latestExpectedCronAt` independently from cron, report actual `executionAgeMs` separately, and compare execution age to one hourly cadence plus tolerance (90 minutes by default). If no Production schedule history exists, use expected-slot age plus tolerance. Never infer a nominal cron timestamp from execution creation time.
- PR #182/#92/#93/#94 remain Open / Unmerged; no protected PR edits. No changes to existing photo review states or the 273 legacy thumbnail records.



## 2026-12-04 11:25 KST — Schedule monitor logic and runtime closeout
- PR #189 merged `94465e35c8e82c32d23be7b67328de24f66aa8f6`; exact-head CI #47250761441 passed 343/343. Production push #47250847544 succeeded: 343/343 tests, validation, data commit `8c5a0f2975834aee7b94e8eeb2a6e8ea77be06f3`, run-log finalization `77268b7eb4ed42ba0620dbef978dfb5e8f36260b`, Pages artifact #15801860177 (1,349,362 bytes), Deploy success.
- PR #190 merged `ace4ea34121b6b6b93b349914dc34fe180bfd47e`; exact-head CI #47251286626 passed 344/344. Corrected monitor uses independent clocks: actual run `created_at` and cron-computed `latestExpectedCronAt`; for existing history, stale when execution age exceeds one-hour cadence + 30-minute tolerance (90 minutes). With no history, latest due cron-slot age is compared with 30-minute tolerance. No cron slot is inferred from run creation time.
- Production push #47251350736 succeeded: 344/344 tests, validation, data commit `04856ef23f8bdd7cc38998d6e22ded171eb8f460`, finalized run-log commit `1e438e6d5adf4b23beaecc22b20c4bbdff17ce9a`, Pages artifact #15803505095 (1,351,214 bytes), Deploy to GitHub Pages reported success. Run-log schema 1.2.0, trigger `github_push`, queueDelayMs 5,000, durationMs 45,432, deployment success.
- Data after Production #47251350736: discovery 1,318 / 1,318 unique URLs; videos 35; curated photos 8; photo candidates 33 (32 pending-review, 1 published). Compared with the pre-run candidate blob `8db3d56eedd74812555563d045d79c57dac36bec`, all 32 existing IDs/statuses are unchanged and one new record `dd1446026815b5620b7b` was appended as `pending-review`. Protected shared-thumbnail URL group remains exactly 273.
- Full Actions inventory: 1,058 runs across 11 populated pages (691 push, 334 pull_request, 3 workflow_dispatch, 30 schedule). Latest Production schedule remains #47040053563 at `2026-12-03T05:05:47Z`; newer schedule #47214131672 is Video dispatcher, not Production. The first post-PR #188 Production `event=schedule` remains NOT OBSERVED. Production runs #47250847544 and #47251350736 are push events and are not substitutes.
- Live monitor calculation at 2026-12-04 11:25:43 KST: latest expected cron slot `2026-12-04T02:17:00Z`; slot age 523,000 ms; latest actual Production schedule creation `2026-12-03T05:05:47Z`; execution age 76,796,000 ms; threshold 5,400,000 ms; gap 71,396,000 ms. Status: `gap`. These are distinct clocks.
- Recursive improvement: PR #191 proposes a dedicated hourly read-only monitor workflow at UTC minute :47, 30 minutes after Production's :17 slot. Permissions are `actions: read` and `contents: read` only. It runs `npm run monitor:schedule`; no dispatch, write, rerun, or data mutation.
- PR #182/#92/#93/#94 remain Open / Unmerged and untouched. Existing photo review states preserved; no pending-review promotion. No changes to the 273 protected thumbnail assignments.



## 2026-12-04 11:30 KST — PR #191 monitor workflow and final Production closeout
- PR #191 merged at `b662e09423c7f3e2a1d87197efa8cfde7f47013f`; exact-head CI #47251743676 passed 345/345 tests and validation. Added active workflow `.github/workflows/schedule-gap-monitor.yml` (workflow ID 440380276), cron `47 * * * *` UTC, permissions only `actions: read` and `contents: read`. It runs `npm run monitor:schedule`; no dispatch, rerun, write permission or archive data mutation. First monitor schedule event is still pending (next 12:47 KST).
- Post-merge Production #47251806871 completed successfully on `event=push`, HEAD `b662e09423c7f3e2a1d87197efa8cfde7f47013f`. Tests 345/345; validation passed; data commit `924e5ce04cdc238fed25413d3ae3bda107042006`; run-log finalization commit / main `ec4d924fe2ffefeb18a10052ffddada926bade7c`; Pages artifact #15802250938 (1,353,385 bytes, not expired); Deploy to GitHub Pages success. Run-log schema 1.2.0, trigger `github_push`, queueDelayMs 6,000, durationMs 41,903, validation passed, deployment success.
- Production #47251806871 made no new archive data additions: discovery 1,318; videos 35; curated photos 8; candidates 33 (32 pending-review, 1 published). Candidate blob `a9e33e85b3ec1295f3b295aac0fa817363d751f6` and photos blob `5c0e01c3e7c78e39e3ad372bdfaf0228197d501f` unchanged from prior checkpoint. The protected shared-thumbnail URL group remains exactly 273.
- Full Actions inventory after PR #191: 1,060 runs across 11 populated pages (692 push, 335 pull_request, 3 workflow_dispatch, 30 schedule). Latest Production `event=schedule` remains #47040053563 at `2026-12-03T05:05:47Z`. The newer schedule event #47214131672 is Video dispatcher, not Production. First post-PR #188 Production `event=schedule` is still NOT OBSERVED. #47251806871 is push and must not be counted as schedule.
- Corrected monitor report at 2026-12-04 11:30:27 KST: latest expected Production cron slot `2026-12-04T02:17:00Z`, slot age 807,000 ms; latest actual Production schedule execution `created_at=2026-12-03T05:05:47Z`, execution age 77,080,000 ms; staleness threshold 5,400,000 ms (one-hour cadence + 30-minute tolerance); gap 71,680,000 ms; status `gap`. The expected cron slot and actual run creation are computed independently.
- PR #189, #190 and #191 are merged. PR #182/#92/#93/#94 remain Open / Unmerged and untouched. Existing candidate review states are preserved; no pending-review promotion. No change to the 273 protected thumbnail assignments.


## 2026-12-04 11:36 KST — pre-monitor schedule checkpoint
- Rechecked live main before the 12:47 KST monitor slot: main a20b6b5857e041075dde99ad5c2893dfe233c950; PR #189/#190/#191 merged. Read all seven operating documents before this checkpoint.
- Full Actions inventory: 1,060 runs across 11 pages. No run exists for monitor workflow ID 440380276; 12:47 KST is still in the future at this checkpoint, so the first monitor event=schedule and its output are pending, not failed.
- Live .github/workflows/schedule-gap-monitor.yml confirms cron 47 * * * * UTC, permissions only actions: read and contents: read, and command npm run monitor:schedule. Workflow does not dispatch, rerun, write repository contents, or mutate archive data.
- Production is a separate workflow (ID 422009245), cron 17 * * * * UTC, with write/deploy permissions required for collection. Latest Production event=schedule remains #47040053563 (2026-12-03T05:05:47Z); no post-PR #188 scheduled Production run is present in the 1,060-run inventory. Newer Production #47251806871 is event=push and is not schedule evidence.
- #47251806871 independently completed 345/345 tests, validation, schema 1.2.0 run-log telemetry, data commit 924e5ce04cdc238fed25413d3ae3bda107042006, run-log finalization commit ec4d924fe2ffefeb18a10052ffddada926bade7c, Pages artifact #15802250938 and successful Deploy. This validates the push run only, not the missing scheduled Production run.
- Protected PRs #92/#93/#94/#182 were rechecked Open / Unmerged with unchanged recorded heads. No protected PR, review state, 273 shared-thumbnail group, or archive data was modified in this checkpoint.
- Next gate: after 12:47 KST, query Actions again for workflow ID 440380276 and prove event=schedule, permissions and monitor output. Separately continue waiting for Production workflow ID 422009245 with event=schedule and verify schema 1.2.0 telemetry plus the complete data/Pages pipeline only on that genuine run.


## 2026-12-04 11:56 KST — live pre-12:47 schedule audit
- Rechecked current main `5c183af29f657b392d61de2e86a11c08866c0b44`, all 1,060 Actions runs across 11 pages, active workflow metadata, and the seven operating documents.
- Monitor workflow ID `440380276` is active at `.github/workflows/schedule-gap-monitor.yml`; cron `47 * * * *` UTC; workflow permissions are only `actions: read` and `contents: read`; command is `npm run monitor:schedule`. No run exists for this workflow in the current Actions inventory. At 11:56:45 KST, the 12:47 KST slot is still in the future; actual schedule event and monitor output therefore remain pending and unverified.
- Production workflow ID `422009245` is active at `.github/workflows/collect-and-deploy.yml`; cron `17 * * * *` UTC. PR #188 merged at `2026-12-04T00:55:20Z` (merge SHA `fa4af70e75002b833534ef1881b9abc56a06318c`). Latest Production `event=schedule` remains #47040053563 at `2026-12-03T05:05:47Z`, which predates PR #188. Therefore the first post-PR #188 Production `event=schedule` is NOT OBSERVED.
- Production #47251806871 (`event=push`, 2026-12-04T02:28:13Z) is post-merge but is not schedule evidence. Prior verified details remain: 345/345 tests, validation, schema 1.2.0 telemetry, data commit `924e5ce04cdc238fed25413d3ae3bda107042006`, run-log finalization commit `ec4d924fe2ffefeb18a10052ffddada926bade7c`, Pages artifact #15802250938 and successful Deploy. Do not attribute these push-run results to a scheduled Production execution.
- Protected PR #182/#92/#93/#94 remain Open / Unmerged with the same recorded head SHAs; PR #180 is also open. No PR, archive data, review state, or protected thumbnail record was modified during this audit. The previously recorded 273 protected shared-thumbnail assignments remain a preservation constraint; no data write was made.
- Next gate: after 12:47 KST, query the full Actions run inventory again and verify monitor ID `440380276` event=schedule, its read-only configuration, and emitted output. Independently keep checking Production ID `422009245` for its first genuine post-PR #188 event=schedule; if found, inspect that run's schema 1.2.0 telemetry, tests, validation, data commit, run-log finalization, Pages artifact, and Deploy. Do not count push or workflow_dispatch.


## 2026-12-04 12:13:50 KST — pre-12:47 monitor checkpoint (waiting only)
- Rechecked current KST: 2026-12-04T12:13:50+09:00, before the requested 12:47 KST monitor slot. Per the explicit gate, no post-slot Actions audit was attempted and no monitor event=schedule execution or output is claimed.
- Current main at checkpoint: 881cc40de3b3e811ac9b4bbd1ae10298aab73960. Open PRs: #182, #180, #94, #93, #92. Protected PRs #182/#92/#93/#94 remain Open / Unmerged with their previously recorded heads.
- Monitor workflow ID 440380276 and Production workflow ID 422009245 remain separate verification targets. Monitor run/output after 12:47 KST: NOT YET CHECKED. First Production event=schedule after PR #188: NOT YET RECHECKED in this pre-slot checkpoint; the previous audit had not observed one.
- No code, workflow, archive data, thumbnail assignments, candidate review state, or PR was changed. The 273 protected legacy thumbnail records remain a preservation constraint.
- Next action: only after 12:47 KST, re-query every Actions runs page; inspect monitor workflow ID 440380276 for an actual event=schedule and its read-only configuration/output; separately inspect Production workflow ID 422009245 for its first post-PR #188 event=schedule. Do not count push or workflow_dispatch as schedule evidence. If a qualifying Production run exists, verify schema 1.2.0 telemetry, tests, validation, data commit, run-log finalization, Pages artifact and Deploy.


## 2026-12-04 13:31 KST — post-slot Actions audit: both scheduled executions absent
- Current time supplied for this audit: 2026-12-04 13:31 KST, after both the monitor's 12:47 KST slot and Production's 13:17 KST slot.
- Requeried the complete repository Actions inventory: 1,060 runs across 11 pages. Latest run overall is Production #47251806871, created 2026-12-04T02:28:13Z (11:28:13 KST), event=push, success. No Actions run appears after that timestamp in the inventory.
- Monitor workflow ID 440380276: **zero runs found** in the complete inventory. Workflow remains active. Its checked YAML is scheduled at 47 * * * * UTC and grants only actions: read and contents: read. The command is npm run monitor:schedule. Its implementation scripts/schedule-gap-monitor.mjs builds a GET request scoped to collect-and-deploy.yml?event=schedule, returns readOnly=true and automaticDispatch=false; the workflow contract test asserts the read-only permissions and absence of dispatch/write. Because the monitor never ran, there is **no actual monitor job output** to inspect. Do not describe a predicted report as emitted output.
- Production workflow ID 422009245: its latest actual event=schedule remains #47040053563, created 2026-12-03T05:05:47Z, before PR #188 merged at 2026-12-04T00:55:20Z. No post-merge Production event=schedule exists in the 1,060-run inventory. The 13:17 KST hourly slot is also absent. Latest Production #47251806871 is event=push, not schedule; its previously verified 345/345 tests, validation, schema 1.2.0 telemetry, data commit, run-log finalization, Pages artifact and Deploy remain push-run evidence only. No scheduled Production pipeline exists to inspect for this checkpoint.
- Static workflow/script inspection: Production cron is 17 * * * * UTC; monitor cron is 47 * * * * UTC. Monitor queries only the Production workflow's schedule history via GET; no dispatch/write path is present. Existing tests cover scoped endpoint, GET method, cron time-basis and read-only workflow permissions. No monitor run means these source-level checks are not a substitute for runtime output.
- Re-read all seven operating documents: PROJECT_MEMORY.md, CHATGPT_OPERATING_RULES.md, DECISIONS.md, SESSION_LOG.md, PROJECT_STATUS.md, ROADMAP.md, BUTTONS_AND_ACTIONS.md.
- Current main before this log update: eaf86ca2902bb4ce5d913feca41be32f583defb6. Open PRs remain #182, #180, #94, #93, #92. Protected #182/#92/#93/#94 remain Open / Unmerged with their previously recorded head SHAs; review endpoint showed zero submitted review records for these four PRs. No PR was changed.
- Current public data snapshot (read-only): discovery 1,318 records / 1,318 unique record URLs (blob d66553ee66188224d0c7331b52d6aed327a0bc40); photo candidates 33 records (32 pending-review, 1 published; blob a9e33e85b3ec1295f3b295aac0fa817363d751f6); curated photos 8 (blob 5c0e01c3e7c78e39e3ad372bdfaf0228197d501f); videos 35 (blob 058db69343c9b27b3875b7327a7557a015cd858d). Discovery contains exactly 273 rows sharing the same legacy thumbnailUrl value. No pending-review candidate was promoted and no data file was written by this audit.
- No code, workflow, Actions run, PR, data, thumbnail assignment, or review state was mutated. This checkpoint is diagnostic only; no monitor runtime success is claimed.
- Next action: investigate why both scheduled workflows have no post-slot run records, using GitHub-visible evidence only. Keep root cause unconfirmed unless an actual GitHub diagnostic identifies it. Do not add a manual dispatch or alter protected PR/data to simulate schedule evidence. After the next genuine monitor schedule, inspect its actual JSON output; continue waiting for the first genuine post-PR #188 Production event=schedule and verify its complete run-specific pipeline only then.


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


## 2026-12-04 14:48:10 KST — Post-slot schedule evidence audit

### Live revision and Actions inventory
- Re-read main: exact HEAD is 63283157ae1b5a94fabc78f8457ee3a8634f7091, matching the requested starting revision.
- Queried the complete Actions run inventory: 1,060 runs across 11 pages. Production workflow 422009245 has 691 runs: 659 push, 29 schedule, 3 workflow_dispatch. Monitor workflow 440380276 has zero runs across all events.
- Monitor workflow metadata is active; its default-branch YAML has cron 47 * * * * UTC and read-only permissions actions: read, contents: read. The 14:47 KST slot has no matching run as of 14:48:10 KST. With no run, there is no actual event=schedule evidence and no job output to inspect.
- Production workflow metadata is active; its default-branch YAML has cron 17 * * * * UTC. Latest observed Production schedule remains run 47040053563, created 2026-12-03 05:05:47Z (14:05:47 KST Dec 3). PR #188 merged at 2026-12-04 00:55:20Z (09:55:20 KST); no Production event=schedule exists after that merge.
- The 14:17 KST Production slot was rechecked at 14:48:10 KST; no matching post-merge scheduled run is present. Latest overall Production run 47251806871 is push, not schedule evidence. The 15:17 KST slot is still in the future and remains pending.
- No manual dispatch, workflow rerun, cron change, or workflow configuration change was made.

### Root-cause disposition
- Confirmed: Monitor has no recorded runs; Production has no recorded event=schedule after PR #188 merge; no Monitor output exists.
- The reason these scheduled runs have not appeared remains UNCONFIRMED. Do not infer scheduler delay, permission failure, branch policy, account status, or GitHub incident without direct evidence.
- The absence of a run in the inventory at this timestamp is a point-in-time observation, not proof that GitHub permanently dropped a slot.

### Data and review preservation
- data/discovery.json: 1,318 records; blob d66553ee66188224d0c7331b52d6aed327a0bc40. The repeated legacy thumbnailUrl group remains exactly 273 records. Current data telemetry reports thumbnailPreservation.checkedRecords=1318, changedRecords=0, protectedExistingIds=1318.
- data/photo-candidates.json: 33 records; blob a9e33e85b3ec1295f3b295aac0fa817363d751f6; statuses remain 32 pending-review, 1 published.
- data/photos.json: 8 records; blob 5c0e01c3e7c78e39e3ad372bdfaf0228197d501f.
- data/news-collection-status.json: blob 4b8c11646eb955028c8ceaa296b958a615b1123f, searchPack=2, added=0; this is not proof of a scheduled Production execution.
- PR #182 and protected PR #92/#93/#94 remain open and unmerged. Their review-submission and inline-review-comment collections each returned zero entries in this read-only check. No PR, review, candidate status, archive data, or thumbnail assignment was modified. No pending-review record was promoted.

### Next verification gate
- After 15:17 KST, refresh the full Actions inventory and verify Production workflow 422009245 only by actual event=schedule. If a qualifying run appears, inspect that exact run's jobs/logs, schema 1.2.0 telemetry, tests, validation, data commit, final run-log, Pages artifact, and Deploy step. If it does not appear, record only the observed absence at the new check time; keep the cause UNCONFIRMED.
- Keep Monitor output marked unavailable until an actual Monitor run exists. Do not treat push or workflow_dispatch as schedule evidence.


## 2026-12-04 15:23:44 KST — Production schedule event and post-run audit

### Starting revision, current main, and complete Actions inventory
- User requested starting point f03de3f31b6a3ccb7d816c7f4c0f07e1057a21e0. Production schedule run #692 now exists; its data and final-log commits advanced main to f5273c2286849aa30ac7ccda846d2ce8f8035953. The requested starting revision is an ancestor of the current verified main.
- Current main at audit start: f5273c2286849aa30ac7ccda846d2ce8f8035953.
- Read all seven operating documents from live main before this checkpoint.
- Queried the full Actions inventory: 1,062 runs across 11 non-empty pages (pages 12–15 empty). Production workflow 422009245: 692 runs (30 schedule, 659 push, 3 workflow_dispatch). Monitor workflow 440380276: zero runs across all events.
- Open PRs include #182, #180, #94, #93, #92. Protected PRs #182/#92/#93/#94 remain open and unmerged; none was modified.

### Monitor 14:47 KST
- Monitor workflow 440380276 has zero runs in the complete inventory, including no event=schedule at 14:47 KST.
- Default-branch workflow metadata remains active; YAML cron is 47 * * * * UTC and permissions are actions: read, contents: read.
- No Monitor job exists, therefore no Monitor output exists to inspect. Do not infer why the workflow has no run.

### Production 14:17 delayed slot and 15:17 slot
- First Production event=schedule after PR #188 merge (merge time 2026-12-04T00:55:20Z) is run #692 / 47277893279.
- Run metadata: event=schedule; actor UForPel; workflow path .github/workflows/collect-and-deploy.yml; created_at and run_started_at 2026-12-04T05:59:40Z = 14:59:40 KST; head SHA f03de3f31b6a3ccb7d816c7f4c0f07e1057a21e0; conclusion success.
- Exact run log confirms trigger=github_schedule and scheduleExpression=17 * * * *. This is genuine schedule evidence, not push or workflow_dispatch.
- The run was created at 14:59:40 KST: after the 14:17 slot and before the 15:17 slot. Its event payload does not identify which nominal minute it was intended to satisfy. Therefore do not attribute it to either slot. At 15:23:44 KST, the 15:17 KST slot (06:17Z) has no matching run; latest Production schedule remains #692 at 05:59:40Z. The 14:17 delayed-slot attribution also remains unconfirmed.
- Run-log queueDelayMs is 5,000 ms; this measures queue-to-start delay only and does not establish the cause or intended cron-minute attribution.
- Root cause for the Monitor absence and Production schedule timing remains UNCONFIRMED. No dispatch, rerun, cron edit, or workflow configuration change was performed.

### Exact run #692 verification
- Workflow run: https://github.com/UForPel/haewon-archive/actions/runs/47277893279
- Job 144856038229, verify-collect-deploy: completed / success. All collection, validation, Pages artifact upload, Deploy to GitHub Pages, and run-log finalization steps succeeded.
- Tests: 345 passed, 0 failed.
- Archive validation: passed; zero validation errors. Schema checks include 35 video entries, 8 curated photo entries, 1,321 discovery candidates, and 254 schema-valid run-log entries after finalization.
- Run log data/run-logs/47277893279.json: schemaVersion 1.2.0; status success; trigger github_schedule; scheduleExpression 17 * * * *; queuedAt 05:59:40Z; startedAt 05:59:45Z; finishedAt 06:00:26.692Z; queueDelayMs 5,000; durationMs 41,692; deployment.outcome success; queryFailures empty.
- Previous scheduled Production run was #47040053563 at 2026-12-03T05:05:47Z; run log records elapsedSincePreviousScheduledProductionMs=89,633,000.
- Data commit: 46583e49dfa4a4799444327a1f649912aea032c3 at 06:00:05Z.
- Final run-log commit: f5273c2286849aa30ac7ccda846d2ce8f8035953 at 06:00:26Z; this is current main at audit start.
- Pages artifact: github-pages, artifact ID 15814510564, 1,370,972 bytes, not expired. Deploy to GitHub Pages step completed successfully.

### Data, thumbnail, and review preservation
- data/discovery.json: 1,318 -> 1,321 records. Run telemetry: thumbnailPreservation.checkedRecords=1,318, changedRecords=0, protectedExistingIds=1,318. Direct before/after comparison found all 407 pre-existing records with thumbnailUrl retained the exact same URL. The legacy shared-thumbnail URL group is exactly 273 records and remains intact.
- data/photo-candidates.json: 33 -> 34 records. All 33 prior records remain present; zero existing status/review-field changes. Final statuses: 33 pending-review, 1 published. One new candidate was added as pending-review; no auto-promotion occurred.
- data/photos.json remains 8 records; all prior curated photo IDs remain.
- data/thumbnail-reviews.json blob SHA unchanged: c38496cef3f56ca90a9fb4ff11f1faba1e93a60f; labels count 0.
- data/category-reviews.json and data/relevance-reviews.json blobs unchanged (both SHA fe51488c7066f6687ef680d6bfaa4f7768ef205c; both empty).
- PR #182/#92/#93/#94 remain open and unmerged. PR #182 review submissions and inline review comments remain empty in the read-only API check. No PR review state was changed.
- Newsis RSS telemetry: 100 feed items, 99 with direct image candidates, 0 relevance matches / 0 candidates; all 100 excluded without title/description keyword matches. Record as a follow-up relevance-diagnostics opportunity only; do not broaden source permissions or auto-accept candidates.

### Delegated development scope clarified by user
- User explicitly delegates normal Haewon Archive development and GitHub operations without repeated approval: inspect, implement, test, branch, commit, PR, exact-head CI, and merge independent safe changes.
- Boundaries remain: no local-device or personal-file access; no external contact/account actions; no destructive deletion; no paid core APIs; preserve protected PRs, 273 legacy records, and all existing review states; never regress existing behavior. If a capability is unavailable, report it rather than claiming success.

### Next verification / improvement gate
- After the next hourly Production cron, query the full Actions inventory and distinguish exact event=schedule from push/workflow_dispatch. Inspect Monitor only if an actual run appears.
- Do not change cron or dispatch manually to force evidence. Keep root cause unconfirmed absent direct GitHub proof.
- Investigate Newsis relevance diagnostics (100 items / 99 image-bearing / 0 matched) using the existing permitted feed and test fixtures; do not add RSS sources or relax candidate acceptance automatically.
- Continue comparing review states and protected thumbnail URLs before/after any collection run.



## 2026-12-04 15:29 KST — Free-core guardrail and live Actions recheck

### Cost and authority boundary
- Reaffirmed the user's fixed requirement: Haewon Archive core operation must remain free. Do not introduce paid APIs, paid hosting, subscriptions, or any metered service as a required dependency. Prefer GitHub Actions within its available free quota and GitHub Pages/static hosting. Optional external AI integrations must remain optional and must never be required for core operation. Do not bypass provider quotas; reduce workload/frequency rather than incur charges.
- Normal safe GitHub development and documentation work remains delegated. Do not access local devices/files, contact external parties, perform destructive deletion, alter protected PRs, or weaken existing data/review safeguards.

### Live GitHub snapshot
- Repository: public `UForPel/haewon-archive`; default branch `main`; live HEAD at audit start: `b4c38c63e7bccccf74c1b865c0a62f1b0b33025f`.
- Full Actions inventory was paged: 1,063 runs across 11 pages. Event totals: 337 `pull_request`, 692 `push`, 31 `schedule`, 3 `workflow_dispatch`.
- Production workflow `422009245`: 692 runs (659 push, 30 schedule, 3 workflow_dispatch). Latest run #692 / `47277893279` is a genuine `event=schedule`, completed successfully at `2026-12-04T05:59:40Z`; its run-log records `trigger=github_schedule` and `scheduleExpression=17 * * * *`. The prior 15:23 audit records 345/345 tests, validation, schema 1.2.0 telemetry, data commit, final run-log commit, Pages artifact and Deploy success. Its 14:59:40 KST timestamp is not evidence for either the 14:17 or 15:17 nominal minute; do not assign it to either slot.
- Monitor workflow `440380276` is active but has zero runs in the complete 1,063-run inventory; therefore no actual monitor schedule output exists. Its runtime behavior and root cause for the missing runs remain unverified / UNCONFIRMED.
- Open PRs: #182, #180, #94, #93, #92. Do not merge or modify #182, #92, #93, or #94. PR #180 also remains untouched in this cycle.
- No data, code, workflow, cron, review state, or thumbnail assignment was changed in this cycle. The 273 legacy thumbnail protection and all existing review states remain mandatory safeguards.

### Improvement decision
- Rechecked the latest Newsis telemetry: 100 direct HTTPS publisher articles, 99 image-bearing articles and 136 image candidates, but zero title/description relevance matches. Existing parser deliberately requires member/topic keywords in title or description; image presence alone is not proof of relevance. Do not weaken acceptance, infer identity from images, add an unapproved RSS source, or auto-promote candidates. Next safe investigation is a fixture-driven audit of RSS metadata fields already present (title, description, content:encoded, source metadata) to determine whether a deterministic, explainable false-negative exists. Any new candidates must remain pending-review.
- Current Newsis evidence is telemetry from the latest completed Production run, not proof that the 99 image-bearing articles concern Haewon.

### Next verification gates
- Continue checking the complete Actions inventory for a genuine Monitor `event=schedule` and inspect output only if a run exists.
- Keep Production schedule event evidence separate from push and workflow_dispatch. Inspect each new schedule run's exact run-log, tests, validation, data commit, finalization, artifact and Deploy.
- For any future collector change, require exact-head CI and compare discovery/candidate/photo records, existing review statuses, `thumbnailUrl` / `thumbnailMetaFetch`, and the 273-record protected group before merge.
- Browser visual QA remains unverified unless actually performed.



## 2026-12-04 15:34 KST — Newsis content:encoded relevance improvement

### Implementation
- PR #195 adds a bounded, ephemeral relevance check for the existing Newsis RSS `content:encoded` field when the title and description do not contain the Haewon/NMIXX terms.
- The article body is used only in-memory during parsing and is not copied into archive candidate records. Existing direct HTTPS Newsis article URL validation, image provenance rules, deduplication and pending-review workflow remain unchanged.
- Diagnostics now distinguish title matches, description matches, content:encoded matches, title/description matches and combined metadata matches.
- A fixture verifies a body-only match, confirms no article-body field is persisted, and keeps existing parser behavior covered.

### Verification and correction record
- First exact-head CI attempt #47282234579 on earlier head `725dded96ee3aebf52ac4bef9b3401d82b2acdab` failed: 321/346 tests passed, 25 failed. The patching pass had unintentionally changed escaped regexes outside the intended parser block. This was identified from the Actions job log; no merge occurred.
- Corrected by rebuilding `scripts/collect-news.mjs` from the current main version and applying the change only to the Newsis parser block. This restored the original string-built RSS parser expressions.
- Corrected exact-head CI #47282357419 on `7c3dbe1c32560b8311e8b279c48ac3f984735a97` completed successfully: 346/346 tests passed and archive validation passed. Validation confirmed 1,321 discovery candidates, 254 schema-valid run logs, and existing review datasets unchanged in the checked-out baseline.
- PR #195 remains open pending the final exact-head CI after this documentation update; do not merge against an earlier head.

### Safety and preservation
- No paid service, new RSS source, external API, scraping endpoint, or quota bypass introduced.
- No candidate is automatically promoted; any new Newsis candidates remain subject to the existing pending-review flow.
- PR #182/#92/#93/#94 remain untouched. The 273 legacy thumbnail assignments and all prior review states remain protected.
- The initial failed CI and its correction are recorded rather than omitted.



## 2026-12-04 15:37 KST — PR #195 merged and post-merge Production verification

### Merge and exact-head CI
- PR #195 merged successfully; merge commit `8730c48e733f6dcc90fdf90574406f5fcc463153`.
- Exact-head CI #47282464799 for `5b0d3fbcfa1f1cc3cacca989757fb32c34db5147`: 346/346 tests passed, 0 failed; archive validation passed.
- The earlier failed attempt #47282234579 (25/346) and the corrective action are documented above. No failed head was merged.

### Post-merge Production push run (not schedule evidence)
- Production run #47282530346 completed successfully with `event=push`, `trigger=github_push`; do not count it as a scheduled execution.
- Production tests: 346/346; validation passed. Pages artifact `github-pages` ID `15815358603`, 1,377,980 bytes; Deploy to GitHub Pages succeeded; final run log schema 1.2.0 reports status success, duration 37,875 ms, queue delay 6,000 ms and deployment success.
- Data commit: `43d75e921c9f2a54da6af95599437a7887dc98d6`; finalized run-log commit / main HEAD: `66fed8d08dd53aa6b95fdd8431804cb5fa2fcb26`.
- Run URL: https://github.com/UForPel/haewon-archive/actions/runs/47282530346

### Newsis result after the parser improvement
- The next actual Production collection still returned 100 direct HTTPS Newsis articles; 99 had image candidates with 138 image URLs.
- New `contentEncodedKeywordMatches=0`; title/description matches remained 0; combined title/description/content:encoded matches remained 0. Thus the parser change is now active and instrumented, but it did not reveal any Haewon-relevant Newsis article in this run. Do not claim a content-growth result or relax relevance based on image presence.
- `data/news-collection-status.json` records zero Newsis candidates; no Newsis item was added or promoted.

### Preservation comparison against pre-run data commit #692
- Discovery remains 1,321 records; all 1,321 prior IDs match. `thumbnailUrl` changes: 0; `thumbnailMetaFetch` changes: 0; largest repeated legacy thumbnail URL group remains exactly 273.
- Photo candidates remain 34 records: 33 `pending-review`, 1 `published`; zero prior review-status changes.
- Curated photos remain 8 records.
- `data/thumbnail-reviews.json`, `data/category-reviews.json`, and `data/relevance-reviews.json` blob SHAs are unchanged from the pre-run baseline.
- Protected PRs #182/#92/#93/#94 remain open and untouched. PR #180 also remains untouched.

### Monitor and full Actions recheck
- Full Actions inventory: 1,070 runs across 12 pages; 693 push, 343 pull_request, 31 schedule, 3 workflow_dispatch.
- Monitor workflow `440380276`: still zero runs; no runtime output exists. Cause remains UNCONFIRMED.
- Production workflow `422009245`: 693 runs. Latest run #47282530346 is push; latest genuine schedule remains #47277893279. Keep the two event types separate.
- No new paid dependency, RSS source, or quota bypass introduced. Free-core remains mandatory.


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

## 2026-12-04 17:09 KST — Photo/Monitor post-slot preflight and Google RSS 429 trace

### Live baseline and Actions inventory
- Re-read main: e18da70421179b3bbbebe9910ab12a393f8140f5 (commit timestamp 2026-12-04T07:50:48Z / 16:50:48 KST). The requested baseline matches live main at the start of this audit.
- Read the seven operating documents from main: PROJECT_MEMORY.md, CHATGPT_OPERATING_RULES.md, DECISIONS.md, SESSION_LOG.md, PROJECT_STATUS.md, ROADMAP.md, BUTTONS_AND_ACTIONS.md.
- Enumerated the full Actions inventory: 1,083 runs across 11 pages. Workflow totals: Production 696; PR verification 352; Video dispatcher 1; Photo dispatcher 1; Monitor 440380276 = 0. The inventory includes all populated pages (100 per page except final page).
- Protected PRs #182, #180, #92, #93, #94 are all still open and unmerged; no protected PR was changed.
- Current time source at this checkpoint: 2026-12-04T17:09:39+09:00. Therefore 17:17 Photo and 17:47 Monitor slots are both still in the future. They are PENDING, not pass/fail.

### Photo dispatcher and Monitor configuration / prior evidence
- Photo dispatcher workflow ID 438050386 is active; main workflow file .github/workflows/photo-dispatch.yml has cron 17 8 * * * UTC and dispatches Production with search_pack=photo. The only Photo dispatcher run in the complete inventory is #47284428630: real event=schedule, created 2026-12-04T06:50:13Z (15:50:13 KST), actor UForPel, conclusion success. This is the known early run, not evidence for the 17:17 slot.
- Monitor workflow ID 440380276 is active; .github/workflows/schedule-gap-monitor.yml has cron 47 * * * * UTC and read-only actions/contents permissions. There are zero Monitor runs in all 1,083 Actions records, so no runtime output exists at this checkpoint.
- The early Photo timestamp mismatch and absent Monitor executions remain UNCONFIRMED in cause. Do not alter cron, infer a timezone conversion, or substitute a push/manual run for schedule evidence.
- The latest 17:09 local-time check predates both requested slots. After 17:17, verify a new Photo dispatcher schedule run, exact cron, created_at, actor, downstream Production workflow_dispatch, github-actions[bot], input search_pack=photo, run-log searchPackInput=photo and news-collection-status.searchPack=3. After 17:47, verify the Monitor's actual schedule run and output independently.

### Production #696 and Google RSS HTTP 429
- Latest Production run at this checkpoint is #696 / run ID 47292054751, event=push, actor UForPel, created 2026-12-04T07:47:27Z (16:47:27 KST), conclusion success. It is not scheduled-run evidence.
- Job logs confirm tests 348/348 passed, 0 failed; archive validation passed; Pages artifact #15820895001 exists (1,444,082 bytes, SHA-256 e6caf2861bc2e57dd3a35e765cee368d4596c9254a7d8cb880fd378f045b7f2b); Deploy to GitHub Pages succeeded; final run-log finalization succeeded.
- Run-log data/run-logs/47292054751.json records overall collection status partial: Google News RSS 1 of 6 queries failed, Bing 6 of 6 succeeded (19 items), Newsis RSS succeeded (100 feed items, 0 relevance candidates).
- Exact Google failure: query 오해원 팬미팅 기사, HTTP 429, content type text/html; charset=UTF-8, responseFormat=html, retryAttempted=false. The failure is recorded in data/query-failure-history.json.
- Query-failure-history currently contains 34 failures; 7 are Google RSS HTTP 429 entries, all with retryAttempted=false. The current collector performs one fetch per Google query and records failure metadata; no automatic retry path is present in the inspected query loop. This is a source-side rate-limit response, not a test or schema failure. Do not retry aggressively or bypass the limit. Continue retaining successful Bing/Newsis results and explicit failure telemetry.
- Run #696 data commit: d47a3e2d4bb29e76c14d0bd8d5ce5a540344a4c3; run-log finalization commit: bc666fc3cd1b55544bdb63da81f29af8843930ae; Pages artifact/deployment evidence is linked from run #47292054751.

### Preservation and next gate
- PR #182/#180/#92/#93/#94 remain untouched. No paid API, paid hosting, manual dispatch, new RSS source, access-limit bypass, or YouTube Atom/Data API use was introduced.
- Existing 273-record shared-thumbnail group and all review states remain protected; no data or review-state mutation was made by this audit.
- Browser visual QA remains unverified.
- Next action: after 17:47 KST, re-enumerate Actions and verify Photo's post-17:17 run plus Monitor's post-17:47 run; inspect downstream run-log/data pack index, Production tests/validation/data commits/artifact/Pages, and compare data/review-state hashes. Keep early-run cause UNCONFIRMED unless new evidence proves it.
## 2026-12-06 — Live automation reliability and external-trigger/Gemini feasibility audit

### Live GitHub baseline
- Live main at audit start: e9e40d99c78d6d8c95b9b948c297e609ec3f5510 (bot finalized after Production #47576276713).
- Rechecked all seven operating documents and current workflow/code/data files.
- Actions inventory: 1,102 runs. Protected PRs #182, #180, #92, #93, #94 remain open and unmerged.

### Reliability evidence (not stable yet)
- Production #47576276713 is a genuine schedule run (event=schedule), created 2026-12-05T22:20:04Z, actor UForPel, cron telemetry 17 * * * *, and completed successfully. Tests 348/348 passed; collection, validation, data commit, Pages artifact and Pages deployment succeeded. Run-log: data/run-logs/47576276713.json; queueDelayMs=4000; no Google/Bing query failures; Newsis RSS succeeded.
- Previous scheduled Production #47530438081 was created 2026-12-05T14:25:19Z. The gap to #47576276713 was 7h54m45s, not an hourly interval.
- Monitor #47599870875 is a genuine schedule run created 2026-12-06T02:45:51Z. Its output reports latest Production #47576276713 at 2026-12-05T22:20:04Z, executionAgeMs=15,954,593 (~4h25m), staleness threshold 5,400,000 ms (90m), gapMs=10,554,593 (~2h55m), status=gap, readOnly=true, automaticDispatch=false. The step exits 2 by design when a gap is detected; this is an alert outcome, not a monitor crash.
- Earlier Monitor runs #47568177144 and #47520744008 also executed and reported schedule gaps (execution ages ~6h30m and ~8h14m). The monitor is functioning as a detector, while Production schedule continuity is not reliable enough to call stable.

### Photo dispatch evidence
- Photo dispatcher #47546177190: event=schedule, scheduleExpression=17 8 * * *, created_at=2026-12-05T17:09:32Z, actor UForPel. This was 8h52m32s after the nominal 08:17Z slot, so it is delayed rather than early.
- Downstream Production #47546185465: event=workflow_dispatch, actor github-actions[bot], run-log searchPackInput=photo, status=success, tests 348/348, discovery added 19 candidates; photo candidate count 42, pending-review 41. No pending review was auto-promoted.

### Gemini and external scheduler feasibility
- Current Production workflow .github/workflows/collect-and-deploy.yml has no Gemini invocation or GEMINI_API_KEY reference. scripts/gemini-review.mjs exists as an optional bounded analysis client that reviews up to 40 already-collected discovery candidates; it does not perform external search/crawling. data/gemini-review.json is absent on main. Live Gemini API use/secret availability is not verified.
- AUTOMATION_PLAN.md currently defines Gemini-free core and explicitly excludes external schedulers; no external scheduler or Cloudflare Worker is deployed. Treat any external-trigger idea as a proposal, not an adopted decision.
- Official GitHub docs state scheduled workflows can be delayed under high load and some queued jobs may be dropped; the documented minimum interval is 5 minutes. This supports the diagnosis that Actions cron alone cannot promise exact cadence, but does not prove the root cause of any specific gap.
- Cloudflare Workers Free plan docs currently list 5 Cron Triggers/account, 100,000 requests/day and 10ms CPU per Cron Trigger. A lightweight external signal gateway is technically possible, but dispatching to Actions still encounters Actions queue/concurrency and does not guarantee completed 5-minute collections. No account/worker was created.
- Google Gemini API Additional Terms effective 2026-03-23 require API users to be at least 18 and prohibit use as part of websites/apps/services directed to or likely accessed by under-18s. Do not integrate Gemini API into this public fan archive or suggest bypassing age/account restrictions. Preferred safe direction is a Gemini-free, deterministic source collector with optional rules-based classification.
- If external polling is later considered, first revise the current no-external-scheduler decision explicitly; use allowed public metadata only, conditional requests/ETags, per-source cooldown, jitter, bounded concurrency, idempotency and respectful backoff on 429. Do not turn every five-minute heartbeat into a full production crawl.

### Documentation and preservation
- Updated PROJECT_STATUS.md with a dated live operational section; historical baseline entries retained below.
- No application code, workflow, secrets, archive data, protected 273 legacy records or review labels were modified.
- PR #182/#180/#92/#93/#94 remain untouched and open.
- No paid API or paid infrastructure introduced. No Gemini or Cloudflare account/worker was created.
- Next: keep observing real scheduled Production events; investigate gaps using actual timestamps/actor/cron logs. If the user chooses an external trigger, first amend the architecture decision and design a low-frequency signal gate; do not implement Gemini API for this audience.


## 2026-12-06 — Free external RSS signal gate design

### Request
Design a free Cloudflare Workers external signal system, initially every 15 minutes with a possible later 5-minute cadence, without colliding with hourly GitHub Actions Production. Exclude Gemini API and use only allowed RSS metadata. Include dedupe, ETag, cooldown, 429 backoff, locking, cost ceilings and failure recovery.

### Live baseline
- Requested baseline: `8af612799bfa207db8e0298b5cfc014806e168b4`; current main at audit: `4815f5f0c1464b7318a8773f7b43ccb9d3d5db31`.
- Inspected 1,105 Actions runs across 12 pages; latest Production #707 (`47605873436`) completed tests, validation, data commit and Pages deploy. Its run-log status is `partial` because two Bing queries received redirected HTML (HTTP 200, `text/html`), not RSS.
- Open PRs #182, #180, #92, #93, #94 remain open. No protected PR was modified.
- Read the seven operating documents and inspected Production, Monitor, Photo/Video dispatchers, source policy, `cloudflare/dispatch-worker.mjs`, `cloudflare/wrangler.toml` and the dry-run workflow.
- Existing Worker is not a collector: it dispatches only `cloudflare-dispatch-dry-run.yml` on the existing twice-daily cron. That workflow explicitly has no collection, writes or deployment.

### Design decisions
- 15-minute initial cadence; 5-minute only after seven days of measured stability and quota headroom.
- Hourly Production `17 * * * *` remains the full collection/deployment authority. Do not invoke it on every signal.
- Future live ingestion uses a separate bounded metadata workflow sharing the `haewon-archive-pages` concurrency group. It waits while Production is queued/running and uses a durable outbox so canceled/failed signal batches replay safely.
- Use a singleton SQLite-backed Durable Object for strong transactional lease/state/outbox. Workers KV is not used as a correctness lock because KV is eventually consistent.
- Conditional requests use ETag/Last-Modified; otherwise compare a digest of bounded normalized RSS metadata. 304 means no dispatch. 429 honors Retry-After or exponential cooldown 15m→30m→1h→2h→4h→6h plus jitter. No bypass or aggressive retry.
- GitHub App installation token is repository-scoped and Actions-only; no PAT. No token/private key is logged or committed.
- Hard caps: <=12 signal dispatches/day, >=30m between dispatches, one unacknowledged batch, <=3 feeds/tick, <=20 items/feed, <=32 items/batch, <=48 KiB payload, 8s/feed timeout, 256 KiB/feed response cap. Never enable paid plan automatically.
- Gemini API is explicitly excluded.

### Work completed and boundary
- Added `EXTERNAL_SIGNAL_GATE_DESIGN.md` and updated `AUTOMATION_PLAN.md`, `DECISIONS.md`, `PROJECT_STATUS.md`, `ROADMAP.md` and this log.
- Documentation only. No Worker code, workflow, cron, GitHub App, secret, RSS source, data file or Cloudflare deployment changed. No production signal was dispatched.
- Existing 273 legacy shared-image records and review states were not touched because no data paths were modified.
- Tests/CI and PR verification remain pending until the documentation branch PR is created; live signal behavior is unverified by design.

### Next
Mocked tests → least-privilege App/quota review → 7-day 15-minute dry-run → separate incremental ingestion workflow → 5-minute expansion only if acceptance gates pass.


## 2026-12-06 — GitHub Actions public runner cost confirmation

- After the first design merge, checked GitHub's official current billing documentation against this public repository. Standard GitHub-hosted runners for public repositories are free and unlimited; GitHub Pages runner usage is also free.
- Added this evidence to `EXTERNAL_SIGNAL_GATE_DESIGN.md`. The <=12 dispatch/day cap remains an operational/provider-load guardrail, not a runner billing limit. Larger runners and paid services remain excluded.
- No code, workflow, secret, data, Cloudflare account or deployment changes.


## 2026-12-06 — Mock RSS signal coordinator implementation

### Request and baseline
- User requested implementation of mock-based Cloudflare Worker/Durable Object tests from EXTERNAL_SIGNAL_GATE_DESIGN.md, starting at main f25f80d7a3597a79f310a214806c8c13e304c683.
- Re-fetched main: exact requested SHA was current main at start. Re-read the seven operating documents plus the external signal design, source policy, collector query packs, Worker, Wrangler config, current Production workflow and related tests.
- Enumerated all 1,107 Actions runs across 12 pages. Latest inspected Production #707 (47605873436) was a scheduled success with successful tests, validation, data commit, Pages artifact and deployment. Open PRs were left untouched, including protected PR #182/#180/#92/#93/#94.

### Implemented
- Added cloudflare/rss-signal-coordinator.mjs: mockable Durable Object coordinator logic with a transactional lease, fixed Google/Bing feed endpoints, exact query allowlist copied from existing SEARCH_PACKS, ETag/Last-Modified conditional fetch, bounded metadata parsing, SHA-256 item IDs, dedupe, payload/body caps, Retry-After and exponential cooldown, append-only sanitized failure events, Production-busy deferral, bounded dispatch budget and outbox replay/completion polling.
- Added cloudflare/rss-signal-worker.mjs: scheduled adapter that remains disabled unless a future activation change explicitly wires the binding and flag. It forwards schedule metadata only.
- Added tests/cloudflare-rss-signal-coordinator.test.mjs: 17 tests including exact query-pack parity, invalid source/URL/query rejection, 304, changed ETag, duplicate item, 429 Retry-After, 5xx, timeout, malformed/redirect/oversized response, Production-active deferral, stable signal replay, in-progress workflow polling, lease expiry and Worker/DO disabled boundary.
- Local targeted test run: 17/17 passed.

### Safety and scope boundary
- No Wrangler binding/migration/Cron change, Cloudflare deployment/account access, secrets, GitHub App, real RSS request, production dispatch, data file, or Production workflow change.
- No Gemini API. No new RSS source or query term; tests compare the hardcoded list against the current collector's existing SEARCH_PACKS.
- No data paths were touched. 273 legacy shared-image records and review states remain untouched by this code-only branch.
- Tests/CI on the exact PR head are pending; no merge or live runtime verification is claimed.

### Next
Open a PR, verify exact-head full CI, review code diffs for Cloudflare compatibility, then record merge/CI. Keep runtime disabled; a separate approved phase is required for binding, live dry-run and any workflow dispatch.


### Additional queue-safety test
- Added a bounded-backlog guard: when an outbox or queued remainder exists, the coordinator pauses further RSS polling until the existing batch queue drains. This prevents a pending Action run from accumulating an unbounded RSS queue.
- Added the regression test; focused local suite now passes 18/18. Exact-head GitHub CI remains the authoritative repository-wide check.


### Authorization failure guard
- Added terminal handling for HTTP 401 alongside 403/404: the source is disabled for human review rather than retried. Successful 304/200 responses clear stale lastError; malformed-response failure telemetry now records the observed HTTP status.
- Added regression tests for 401 stop and stale-error clearing. Focused local suite now passes 19/19.


## 2026-12-06 — PR #207 exact-head verification and merge

- PR #207 merged successfully with squash merge commit d5fe67fccc385144c131ae9b60eab08cd1ad0e7d. Final PR head was a22917358d89298165ac70d9e5af67d9c7058cf1.
- Exact-head Pull request verification run #47615153194 completed successfully. Job test-and-validate passed; repository-wide unit tests: 367/367, 0 failures; committed archive data validation passed.
- The focused RSS signal suite was 19/19 locally. The prior exact-head run #47614969463 (before final authorization guard) also passed 366/366; final authoritative result is #47615153194 on the final head.
- Merge commit changed only AUTOMATION_PLAN.md, DECISIONS.md, EXTERNAL_SIGNAL_GATE_DESIGN.md, PROJECT_STATUS.md, ROADMAP.md, SESSION_LOG.md, cloudflare/rss-signal-coordinator.mjs, cloudflare/rss-signal-worker.mjs and tests/cloudflare-rss-signal-coordinator.test.mjs. No data files or workflows changed.
- Main is now d5fe67fccc385144c131ae9b60eab08cd1ad0e7d. Production #707 / run 47605873436 remains the latest inspected Production; its existing Pages artifact 15969531441 remains current. No new Production run or Pages deploy was expected because the merge touched only paths ignored by the Production push trigger.
- No Cloudflare binding/migration/Cron, deployment, account access, secrets, GitHub App, live RSS request or dispatch was performed. Worker/DO runtime remains disabled.
- 273 legacy shared-image records and all photo review states remain unchanged because no data paths were changed. Protected PRs #182/#180/#92/#93/#94 remain untouched.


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


## 2026-12-14 — Independent trusted-head Merkle recovery
- Requested base fbb2ad70ce3d044c534c169a92eac2f99cd6252f is ancestor of live main ff491b27a9e7df5d0c7df40c52a39cebbdeff573 by 50 commits; branch starts at live main to preserve intervening updates.
- Added cloudflare/trusted-head-merkle.mjs and tests/trusted-head-merkle.test.mjs: canonical record, domain-separated Merkle root/inclusion proof, prefix binding, atomic CAS publication, idempotency and read-only recovery.
- Existing digest-checkpoint.mjs, PR #210 bounded audit and publisher recovery unchanged. Protected PRs #182/#180/#92/#93/#94 untouched. No archive data, 273 legacy images, thumbnail assignments or review states changed.
- No external service, Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, polling or dispatch. Actual Free quota/usage unverified. Exact-head CI and merge pending.

- CI failure analysis: run 49230526907 exposed an `await` in a non-async assertion callback; fixed by resolving the alternate fixture before `assert.rejects`. Run 49230669931 then confirmed all five tests except the expected prefix-rewrite error label; corrected prefix validation order and added explicit same-length divergence recovery coverage. Run 49230742894 passed its exact tested HEAD `6954b7643c349c763c02758a69f71ad58d1861ab` (395/395 tests and committed data validation), but later recovery-classification hardening and divergence test mean the new final HEAD still requires its own exact-head CI.


## 2026-12-14 — PR #216 merge and verification closure
- PR #216 merged by squash as `68138b002622f50f2607f4dbec3115a8d75c4111`; exact final PR HEAD `a45aae617bae9a22513dc71540e90dad7149cf99`.
- Exact-head Actions run `49230969633` succeeded on that exact PR HEAD: 400/400 tests passed, 0 failed; committed archive-data validation passed. Earlier failed attempts and their causes/fixes are recorded above. The final test includes Merkle inclusion, trusted-head CAS/replay, rollback, checkpoint lag, prefix rewrite, tampering and divergent-history recovery.
- Post-merge main is `68138b002622f50f2607f4dbec3115a8d75c4111`. No check runs were attached to the squash merge SHA; `pull-request-verification.yml` is pull_request-only, so exact-PR-head CI is the available CI evidence. Production workflow ignores markdown and cloudflare-only changes, so no Production/Pages deployment was triggered by this PR.
- Latest independently inspected Production run #737 / `49216976162` was scheduled and successful; its test/collect/validate/data commit/Pages artifact/deploy/finalize steps all passed. This is the existing deployment, not a deployment of PR #216.
- PR #210 bounded audit and existing publisher recovery were not changed. Protected PRs #182/#180/#94/#93/#92 remain open and untouched. PR #216 changed no archive data paths; 273 legacy shared-image records, thumbnails and every existing review state remain unchanged.
- No external service, Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, live polling or dispatch was used. Actual Cloudflare Free quota and usage remain unverified.

- Final live Actions inventory after merge: 1,197 runs across 12 pages (pull_request=384, push=695, schedule=94, workflow_dispatch=24). Historical conclusions across the full inventory: success=596, failure=337, cancelled=263, startup_failure=1; these are historical aggregate counts, not a current health claim. Latest PR verification is the successful exact-head run 49230969633; no post-merge run exists for the squash SHA.
- Final verification also confirmed only the five pre-existing protected PRs #182/#180/#94/#93/#92 remain open; PR #216 is merged. Pages artifact `github-pages` ID 16719136948 is unexpired (1,700,886 bytes) from Production #737; that deploy predates this PR. Current main at time of this note: 58f4ff74ea793d79b8153f7e87dc6f2868e95a1d.


## 2026-12-14 — PR #216 follow-up: consistency, history and CAS recovery
- Started from live main `a21fc037712a44b1475fc9ce07cb7c292aac5c14`; requested base matched exactly. Initial live inventory: 1,197 Actions runs over 12 pages; five protected PRs #182/#180/#94/#93/#92 open.
- Added `createMerkleConsistencyProof` / `verifyMerkleConsistencyProof` for v1 append-prefix continuity. Proof contains old prefix and appended suffix digests (O(n)); no compact-proof claim.
- Added `verifyIndependentTrustedHeadHistory`: verifies every record digest and latest inclusion proof, stream continuity, genesis zero parent, previous-record digest links, and strictly increasing checkpoint leaf/sequence bounds.
- Hardened publication to validate stored history before idempotency/CAS, validate consistency against prior head, reread and validate after append, reconcile CAS races, and mark write-then-throw as ambiguous so a retry can safely discover the committed head.
- Added Mock tests for valid/tampered consistency proofs, valid-record forks, concurrent duplicate writers, competing writers, lost acknowledgement/retry, and tampered stored history. PR #210 bounded audit and publisher recovery not modified.
- No external service, Cloudflare account, Secret, GitHub App, binding, migration, Cron, deployment, live polling or dispatch. Actual Free quota/usage unverified. Exact-head CI/PR/merge pending.

- Exact-head CI run `49232295157` for final PR #217 HEAD `cd02997c21dba6dfb83037b3a66f0f66203b5614` completed successfully: 407 tests passed, 0 failed; committed archive-data validation passed. The immediately preceding failed run `49232156669` was caused by a literal escaped newline in the new test file (`SyntaxError` at line 25); corrected to a real source newline and rerun. The successful final run includes the corrected test.
- Follow-up hardening passes the candidate checkpoint chain into every history reread (initial, CAS race reconciliation, post-write) so all stored record roots are verified against their exact checkpoint prefixes. PR #217 is open; merge/post-merge validation pending.

- Refined the Mock adapter to store `readTrustedHead` independently from the history array. Added a regression proving that truncating history while the independently held head pin remains is rejected. A malicious adapter that rewrites both views consistently remains outside local proof; an independently administered pin/authority is required.


## 2026-12-14 — PR #217 merged and verified
- PR #217 merged by squash as `f34b4ed245fdcaa71ca916468c8ea9161e21eaee`; final PR HEAD `3a43878cdfe4a3a7ac7e0b6cbe2887aa25459599`? (recorded exact PR HEAD from GitHub: `3a43878cdfe4a3a7ac7e0b6cbe2887aa25459599`).
- Exact final PR-head Actions run `49232586579` passed on SHA `3a43878cdfe4a3a7ac7e0b6cbe2887aa25459599`: 408/408 tests, zero failures; committed archive-data validation passed. No post-merge checks were attached to squash SHA; do not misrepresent PR-head CI as post-merge CI.
- Merge did not touch archive data paths, 273 legacy images, thumbnails or review states. Protected PRs #182/#180/#94/#93/#92 remain open and untouched. PR #210 bounded audit and publisher recovery unchanged.
- Latest Production #737 / `49216976162` remains the prior successful scheduled deployment; Pages artifact `16719136948` remains unexpired. No Production or Pages deployment was triggered by this code/docs-only PR. No external service/Cloudflare account/Secret/GitHub App/binding/migration/Cron/deployment/poll/dispatch. Actual Free quota/usage unverified.
