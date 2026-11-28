# Conversation Recording Protocol

Last updated: 2026-11-29

## Purpose
Preserve the minimum durable project context needed to continue Haewon Archive accurately across conversations. GitHub is the canonical project memory, but it is not a transcript archive.

## Non-goals
- Do not store every user or assistant message.
- Do not create a commit for greetings, routine small talk, or a status exchange that adds no new evidence or decision.
- Do not claim automatic/background capture of ChatGPT conversations. Recording occurs when the assistant deliberately performs the documented project-cycle update.
- Do not store personal details, credentials, API keys, cookies, tokens, private messages, or irrelevant verbatim quotations in this public repository.

## Recordability test
Record an event only when at least one is true:
1. The user changes or clarifies project goals, priorities, scope, constraints, or acceptance criteria.
2. The user makes, confirms, rejects, or supersedes a durable decision.
3. The user explicitly approves or refuses an action, merge, source, or policy.
4. A real unresolved choice requires user input before work can safely proceed.
5. A meaningful work cycle produces a verified result, failure, blocker, or change in next action.
6. A correction materially changes an earlier factual project record.

Otherwise omit it. Repeated unchanged status is not a new event.

## Canonical destination map
| Information | Canonical file | Rule |
|---|---|---|
| Chronological request/action/result | `SESSION_LOG.md` | One concise entry per meaningful work cycle |
| Durable user decisions and approval/rejection | `DECISIONS.md` | Include status: proposed, confirmed, rejected, or superseded |
| Current implementation/verification snapshot | `PROJECT_STATUS.md` | Replace stale state; do not turn it into a second timeline |
| Next prioritized work | `ROADMAP.md` | Only update when priorities or next steps change |
| Questions awaiting user choice | `OPEN_QUESTIONS.md` | Keep only actionable unresolved questions |
| Reusable prompts and ChatGPT action controls | `BUTTONS_AND_ACTIONS.md` | Keep button intent and prompt text aligned |
| Operating procedure | `CHATGPT_OPERATING_RULES.md` | Link to this protocol; avoid duplicating detailed history |
| Long-lived handoff summary | `PROJECT_MEMORY.md` | Keep a short pointer and only the highest-value durable context |

Do not update every file for every event. Update only the canonical destination(s) affected by a real change, plus SESSION_LOG for a meaningful work cycle. Cross-reference instead of copying the same detail into multiple documents.

## Event record format
Use a short dated Markdown entry. Include only applicable fields:
- **Type:** request / decision / approval / rejection / open-question / result / blocker / correction
- **Summary:** one or two sentences, paraphrased; preserve exact wording only when the precise wording is operationally important
- **Status:** proposed / confirmed / rejected / implemented / tested / deployed / blocked / unverified
- **Reason or impact:** why this changes the project
- **Evidence:** exact commit, PR, Actions run, test result, or data artifact URL when available
- **Next action / owner:** a concrete next step, or state that user input is required

Never promote a proposal to confirmed without an explicit user decision. Never label work tested/deployed without evidence. Keep "not yet checked" distinct from "failed".

## Work-cycle recording procedure
1. Read the current operating documents and identify the latest canonical state.
2. Classify the new interaction using the recordability test.
3. If recordable, summarize the event once and update only its canonical destination(s).
4. At the end of meaningful work, append one SESSION_LOG entry with changed files, verification state, evidence links, blockers, and next action.
5. Update PROJECT_STATUS only if implementation or verification state changed. Update ROADMAP only if the next priority changed.
6. Add/remove an OPEN_QUESTIONS item only when a real user decision is pending/resolved.
7. Before creating a documentation PR, inspect open PRs and reuse a compatible current-base documentation PR rather than creating overlapping changes. Never merge without explicit user approval.
8. Report the distinction between documentation proposal, code implementation, tests, production collection, data changes, and deployment.

## User-controlled direction interview
- The interview is optional and starts only when the user presses the **방향 인터뷰** button or explicitly asks to begin it.
- No weekly/monthly interview schedule, no unsolicited interview questions, and no repeated questions about already-confirmed constraints.
- Ask one decision-relevant question at a time. First summarize recent measured outcomes and the current bottleneck. Stop after the user's answer if another question is not yet needed.
- The **다음 개발 주기** action remains independent, so the user can continue implementation without interviewing.

## Button contract
- In substantive Haewon Archive work replies, present two separate actions: **다음 개발 주기** and **방향 인터뷰**.
- The next-development action continues the highest-value implementation task; it must not default to another documentation-only checkpoint.
- The interview action starts an interview only on explicit user selection.
- These are ChatGPT conversation actions. They do not exist as website UI controls unless separately implemented in the repository's web app.

## Scenario test matrix
The following cases were checked against the rules when drafting this protocol. Expected classification must remain deterministic:

| # | Example interaction | Expected record | Destination | Result |
|---:|---|---|---|---|
| 1 | Greeting or casual chat with no project impact | Omit | — | PASS |
| 2 | User changes a collection priority | Record material request/decision | SESSION_LOG; DECISIONS if confirmed | PASS |
| 3 | User explicitly approves or rejects a merge | Record approval/rejection | DECISIONS + SESSION_LOG | PASS |
| 4 | User says interviews only when they choose the button | Record confirmed preference | DECISIONS + BUTTONS_AND_ACTIONS | PASS |
| 5 | A decision is needed but user has not answered | Track one actionable question | OPEN_QUESTIONS | PASS |
| 6 | CI fails or a task is blocked | Record failure and evidence; do not call it success | SESSION_LOG + PROJECT_STATUS | PASS |
| 7 | CI and data validation pass on an exact commit | Record verified result and links | SESSION_LOG; PROJECT_STATUS if state changed | PASS |
| 8 | Message contains credentials or private personal details | Exclude sensitive content; log only safe project impact if needed | — / sanitized canonical entry | PASS |
| 9 | Same status is repeated with no new evidence | Do not duplicate the entry | — | PASS |

**Test scope:** 9/9 manual scenario classifications passed. This is a documentation-level rule test, not an automated unit test. The repository's PR CI remains the automated regression gate.

## Current implementation boundary
- Implemented in this proposal: written rules, canonical destination map, pending-question register, and reusable ChatGPT prompt definitions.
- Not implemented: automatic ingestion of ChatGPT conversation history, background synchronization, or persistent UI widgets outside the current conversation.
- Public-repository warning: only safe, project-relevant summaries belong here.
