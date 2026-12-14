---
name: demo-scenarios-docs
description: Create project-independent client and technical scenario guides in Markdown and accessible interactive offline HTML, including actual operations and branching workflows.
---

# Demo scenarios documentation

## 1. Inspect and prepare

For any web/mobile/desktop/CLI/API/library or offline project, confirm repo/revision or local location and agreed scope if missing. Read requirements, actual UI/entry points, roles, permissions, contracts, services, storage, workflows, tests and docs. Trace behavior rather than infer from names. Mark runtime verified, code verified, partial, planned, unavailable or N/A; label local persistent/mock/real backend modes. Documentation only: do not modify app functionality or use real confidential data.

Create or update `docs/demo-scenarios/DEMO_SCENARIOS.md`, `index.html` and `styles.css`. Prefer one HTML and shared CSS/embedded script; split large guides by module when useful, with shared navigation/assets. Markdown is canonical.

## 2. Scenario coverage

Create index with stable scenario/phase IDs (DS-001 etc.), module, roles/actors, purpose, dependency, stage and verification status. Include project version/revision, glossary, role overview, demo preparation (synthetic accounts/fixtures, prerequisites, order, safe reset), and coverage matrix linking modules/features/roles/operations to IDs. Update continuously as features are discovered.

Cover meaningful CRUD, search/filter/export, roles and restrictions, multi-step approvals/reviews/feedback, return/resubmit, reject/reopen/cancel, alternate inputs, errors/validation/duplicates, admin/settings and automatic actions where implemented. Include actual status transitions and manual/automatic handoffs. Group related actions; don't make trivial clicks separate scenarios. List unimplemented/uncertain features separately.

## 3. Canonical scenario template

### DS-001: Scenario name

Module; what happens and why; roles/responsibilities; prerequisites/permissions/data; trigger; expected outcome; execution mode and verification status.

**Quick walkthrough:** 3–7 plain-language steps where practical. Break complex flows into named phases; normal route first, alternate branches after. Explain terms/statuses once. Make role changes explicit.

| Step | Actor | Screen/entry | Action/input | API or operation | Purpose | Expected result/state/next actor |
|---|---|---|---|---|---|---|
| 1 | Actual role | Actual label | Synthetic example | Actual call(s) | Why | Observable outcome |

| Decision at step | Condition/choice | Result | Next role/state | Continue at |
|---|---|---|---|---|
| ... | ... | ... | ... | Step/DS-ID/End |

Show loops, retries, joins and branch links; reuse existing scenario instead of repeating the whole process. Use compact timeline/swimlane/decision diagram only when clearer. Add technical details, source paths/symbols and demo checks/cleanup as needed.

Trace every meaningful actual operation in order: HTTP method/path, GraphQL/RPC/event/CLI/service/IndexedDB or other equivalent. Multiple calls get separate purposes/results; include page-load, lookups, saves, validation, refresh and relevant conditional/background actions. Group repetitive polling. Record sanitized relevant inputs, responses, permissions, state changes, side effects/failure and routing. Distinguish actual network calls from server-internal/local/mock operations and planned API contracts. Use "No API call" where appropriate. Never invent endpoints, server authorization or runtime evidence. Link exhaustive API schemas rather than duplicate them.

## 4. HTML presentation

Clean responsive offline HTML with clear hierarchy and accessible controls. Default compact client view (roles, actions, phases, outcomes); technical view reveals full details using the same content. Sidebar/module index, direct IDs, search over all details including collapsed content, module/role filters (status/type if useful), reset/no results and next/previous where useful. Deep links reveal target despite filters.

Use expandable rows/details, expand/collapse all, short hover/focus/tap help for optional definitions; long details expandable. Never hide critical warnings/branches behind hover. Color distinction with labels: blue user actions, purple roles/handoffs, green success, amber pending/review/correction, red error/rejection, teal API/automation, gray prerequisites/reference. Maintain contrast, keyboard focus, wrapping/scrollable tables, responsive controls and print expansion; omit controls from print. No required CDN, external fonts or server; use safe escaped text and shared CSS. Make complex flows easy to digest without removing technical facts.

## 5. Maintain and verify

After each module, update Markdown, HTML and coverage together; review against actual source/runtime. Reuse stable IDs in workflow-demos, screenshot capture, app-user-guide and client-demo-pptx; provide compact handoff index with branch links. For updates compare revisions, retain IDs, revise affected scenarios/HTML and coverage instead of regenerating unnecessarily.

Verify roles, actual steps, endpoints, state changes, all branch links and source references; check client/technical parity, search/filter/reset, deep links, expand/collapse, keyboard/touch, viewport, print and offline rendering when possible. Report actual coverage, unresolved areas, output paths and unrun checks. No commit/push unless authorized.
