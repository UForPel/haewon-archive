# Haewon Archive

해원 관련 공개 콘텐츠를 출처와 함께 모아보는 모바일 우선 팬 아카이브입니다.

- 사이트: https://uforpel.github.io/haewon-archive/
- 저장소: https://github.com/UForPel/haewon-archive
- 현재 자동 수집: 승인된 Google News/Bing News/Newsis RSS 후보 발견과 기존 영상·사진 데이터 검증. YouTube Atom 자동 수집은 정책 검토로 비활성화
- 기존 자동 실행: GitHub Actions 시간당 1회 목표 (UTC 매시 17분, 실제 실행은 Actions 대기열에 따라 지연될 수 있음)

## 운영 대시보드 (실시간)

> 배지는 GitHub의 현재 `main` 및 공개 데이터 JSON을 조회합니다. 배지 캐시/외부 Shields 갱신 지연은 있을 수 있으므로, 상세 판단은 각 원본 링크와 Actions 실행 기록을 확인하세요. 숫자 배지는 저장된 레코드 수이며, 후보는 정식 아카이브 수에 합산하지 않습니다.

| 영역 | 현재 상태 | 상세 확인 |
|---|---|---|
| Main | ![main](https://img.shields.io/github/last-commit/UForPel/haewon-archive/main?label=main) | [최신 커밋](https://github.com/UForPel/haewon-archive/commits/main) |
| 열린 PR | ![open PRs](https://img.shields.io/github/issues-pr-raw/UForPel/haewon-archive?label=open%20PRs) | [전체 PR](https://github.com/UForPel/haewon-archive/pulls) |
| PR CI | ![PR CI](https://img.shields.io/github/actions/workflow/status/UForPel/haewon-archive/pull-request-verification.yml?branch=main&label=PR%20CI) | [CI 실행 이력](https://github.com/UForPel/haewon-archive/actions/workflows/pull-request-verification.yml) |
| Production + Pages | ![Production and Pages](https://img.shields.io/github/actions/workflow/status/UForPel/haewon-archive/collect-and-deploy.yml?branch=main&label=Production%20%2B%20Pages) | [Production 실행 및 배포 단계](https://github.com/UForPel/haewon-archive/actions/workflows/collect-and-deploy.yml) |
| Video dispatcher | ![Video dispatcher](https://img.shields.io/github/actions/workflow/status/UForPel/haewon-archive/video-dispatch.yml?branch=main&label=Video%20dispatcher) | [Video dispatcher 실행 이력](https://github.com/UForPel/haewon-archive/actions/workflows/video-dispatch.yml) |
| Photo dispatcher | ![Photo dispatcher](https://img.shields.io/github/actions/workflow/status/UForPel/haewon-archive/photo-dispatch.yml?branch=main&label=Photo%20dispatcher) | [Photo dispatcher 실행 이력](https://github.com/UForPel/haewon-archive/actions/workflows/photo-dispatch.yml) |
| 최근 데이터 커밋 | ![data commit](https://img.shields.io/github/last-commit/UForPel/haewon-archive/main/data?label=data) | [data 변경 이력](https://github.com/UForPel/haewon-archive/commits/main/data) |
| GitHub Pages | [서비스 열기](https://uforpel.github.io/haewon-archive/) | [배포 workflow](https://github.com/UForPel/haewon-archive/actions/workflows/collect-and-deploy.yml) · [Pages 설정](https://github.com/UForPel/haewon-archive/settings/pages) |

### 저장 데이터 (main 기준, 자동 갱신)

| 데이터 | 현재 레코드 수 | 원본 |
|---|---:|---|
| 영상 아카이브 | ![videos](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FUForPel%2Fhaewon-archive%2Fmain%2Fdata%2Fvideos.json%3Fraw%3D1&query=%24.length&label=videos&color=blue) | [data/videos.json](data/videos.json) |
| 정식 사진 링크 | ![curated photos](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FUForPel%2Fhaewon-archive%2Fmain%2Fdata%2Fphotos.json%3Fraw%3D1&query=%24.length&label=curated%20photos&color=blue) | [data/photos.json](data/photos.json) |
| 사진 검토 후보 | ![photo candidates](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FUForPel%2Fhaewon-archive%2Fmain%2Fdata%2Fphoto-candidates.json%3Fraw%3D1&query=%24.length&label=photo%20candidates&color=blue) | [data/photo-candidates.json](data/photo-candidates.json) |
| 발견 기사 후보 | ![discovery candidates](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FUForPel%2Fhaewon-archive%2Fmain%2Fdata%2Fdiscovery.json%3Fraw%3D1&query=%24.length&label=discovery%20candidates&color=blue) | [data/discovery.json](data/discovery.json) |

**지표 해석 및 보호 규칙**
- 사진 검토 후보는 정식 사진 링크가 아닙니다. `pending-review` 상태는 사람의 검토 전까지 유지하며 자동 승격하지 않습니다.
- Video/Photo dispatcher의 workflow 배지는 마지막 workflow 상태만 나타냅니다. `event=schedule` 실행 증거, cron, bot actor, downstream `workflow_dispatch` 입력은 실행 상세를 열어 각각 확인해야 합니다.
- Production + Pages 배지는 하나의 Production workflow 상태입니다. Pages가 실제 배포됐는지는 해당 실행의 `Deploy to GitHub Pages` step 성공 여부로 확인합니다.
- PR #182는 별도 승인 전 병합하지 않습니다. 보호 PR [#92](https://github.com/UForPel/haewon-archive/pull/92), [#93](https://github.com/UForPel/haewon-archive/pull/93), [#94](https://github.com/UForPel/haewon-archive/pull/94) 및 273개 레거시 썸네일 기록과 기존 review 상태를 변경하지 않습니다.

---

## 자동 발견 및 개선 루프

- 공개 뉴스 RSS 검색어 4개를 자동 탐색해 `data/discovery.json` 후보를 축적
- 후보별 키워드 관련성 점수 표시 및 점수 우선 정렬 (확정 분류가 아닌 검토 보조 지표)
- 뉴스 후보는 확정 아카이브와 분리하고 사이트에서 출처 링크로 확인
- `SELF_IMPROVEMENT_LOOP.md`에 관찰 → 진단 → 가설 → 수정 → 검증 → 측정 → 기록 반복 원칙
- AI API 없이 RSS/키워드 기반 수집부터 실행 (AI 판단과 자동 수집은 구분)

## 현재 MVP 기능

1. 기존에 수집한 영상 기록을 보존하고 원문 YouTube 링크로 제공 (신규 Atom 수집은 비활성화)
2. 영상 ID 기준 중복 검사 및 최신순 표시
3. 제목·설명에서 해원 관련 키워드 표시
4. 모바일 웹에서 검색, 필터, 영상 링크 열기
5. 수집 결과와 마지막 실행 시각을 JSON으로 기록
6. 영상·사진 링크 통합 검색, 자료 유형 및 출처 필터
7. 영상·사진 항목의 상세 정보 펼쳐보기
8. 공개 사진 게시물의 HTTPS 원문 링크를 브라우저에서 임시 등록·가져오기·내보내기
9. 사진 링크 메타데이터 JSON 관리 및 검증

## 프로젝트 연속성

새 ChatGPT 대화는 먼저 [PROJECT_MEMORY.md](PROJECT_MEMORY.md)를 읽고, [CHATGPT_OPERATING_RULES.md](CHATGPT_OPERATING_RULES.md)의 순서에 따라 최신 상태를 확인합니다.

## 자동화 거버넌스

- [GEMINI.md](GEMINI.md): Gemini 행동강령과 출력 규칙
- [SECURITY_POLICY.md](SECURITY_POLICY.md): 변경 보호되는 보안·개인정보·접근 경계
- [COLLECTION_RULES.md](COLLECTION_RULES.md): 수집 가능 출처, 검증, 중복 제거 및 쓰기 게이트
- [SOURCE_POLICY.md](SOURCE_POLICY.md): 실제 출처별 허용 상태
- [SEARCH_STRATEGY.md](SEARCH_STRATEGY.md): 검색어·검색 조합·우선순위
- [CLASSIFICATION_RULES.md](CLASSIFICATION_RULES.md): 게시자 유형과 해원 관련성의 분리 분류
- [POLICY_CHANGELOG.md](POLICY_CHANGELOG.md): 정책 변경 이력
- [schemas/archive-record.schema.json](schemas/archive-record.schema.json): 영상·사진 링크 데이터에 실제 적용되는 스키마
- [schemas/run-log.schema.json](schemas/run-log.schema.json): 자동화 실행 로그 목표 스키마
- [AUTOMATION_PLAN.md](AUTOMATION_PLAN.md): 외부 스케줄러 + Gemini 설계
- [DECISIONS.md](DECISIONS.md): 확정 결정과 미확정 사항
- [PROJECT_STATUS.md](PROJECT_STATUS.md): 실제 구현·테스트 상태
- [SESSION_LOG.md](SESSION_LOG.md): 작업 세션 기록
- [ROADMAP.md](ROADMAP.md): 개발 계획

## 현재 자동화 상태 — 주의

Gemini API는 핵심 수집·검증·배포의 필수 의존성이 아닙니다. Production은 GitHub Actions 시간당 1회(UTC 매시 17분)를 목표로 실행하며, 외부 5분 스케줄러는 사용하지 않습니다. 실제 시간당 안정성은 여러 번의 event=schedule 실행과 run-log로 별도 검증해야 합니다. YouTube 팬 영상 자동 검색, 사진 자동 크롤러 및 정책 자동 업데이트는 활성화되어 있지 않습니다.

아카이브 레코드 스키마는 `npm run validate`에서 영상·사진 링크 항목에 실제 적용됩니다. 실행 로그 스키마는 향후 자동화 로그 기능을 만들 때 적용할 예정입니다.

## GitHub Pages 최초 설정

Pages가 아직 구성되지 않은 경우 저장소 Settings → Pages → Build and deployment에서 Source를 GitHub Actions로 선택한 뒤 Actions 탭에서 워크플로를 실행합니다.

## 로컬 테스트

Node.js 20 이상에서 다음 명령을 실행합니다.

```bash
npm test
npm run collect
npm run validate
```

기존 영상 기록은 보존됩니다. YouTube의 현재 robots.txt는 /feeds/videos.xml을 일반 사용자 에이전트에 대해 차단하므로 Atom 폴링은 비활성화했습니다. YouTube Data API도 30일 갱신/삭제 lifecycle이 구현되고 검토되기 전까지 비활성 상태입니다.

## 사진 링크 등록

- 사진 원본 파일은 저장하지 않고 원문 URL과 출처 메타데이터만 관리합니다.
- 등록한 항목은 현재 브라우저의 로컬 저장소에 임시 보관됩니다.
- JSON 내보내기 후 `data/photos.json`에 반영하고 커밋해야 모든 방문자에게 공개됩니다.
- 로그인/접근 제한이나 플랫폼의 자동화 제한을 우회하지 않습니다.

## 권리 안내

이 저장소는 비공식 팬 프로젝트입니다. 각 영상·이미지의 권리는 원저작자 및 권리자에게 있습니다. 썸네일은 제공자가 공개한 미리보기 주소를 허용 범위에서 사용하며, 영상은 원문으로 연결합니다. 권리자의 요청이나 플랫폼 정책 변경이 있으면 해당 항목을 검토하고 조정합니다.


## UI action inventory

Every user-facing button/control must be present, functional, accessible, tested where feasible, and documented. See [BUTTONS_AND_ACTIONS.md](BUTTONS_AND_ACTIONS.md); future UI work must update this inventory and session/status records.


## Gemini-free Production architecture

- Production workflow does not require `GEMINI_API_KEY` or any paid AI service.
- Deterministic collectors, deduplication, classification hints, validation, sanitized run logs and GitHub Pages deployment run as one hourly Actions pipeline.
- Run logs are finalized after Pages deployment and record queue wait, end-to-end duration and deployment outcome. Hard failures produce sanitized failure logs with bounded push retries and an Actions artifact fallback.
- Gemini prompt/client files are optional future tooling only and are not invoked by the Production workflow.
