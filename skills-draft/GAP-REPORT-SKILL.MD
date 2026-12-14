---
name: gap-report
description: Audit software and incrementally create evidence-based, prioritized gap reports with tasks executable by smaller coding models.
---

# Gap report

## 1. Setup and scope

Audit and plan, not implement. Read instructions, README, existing reports, requirements and repository status. Confirm only missing choices: local or remote repository, branch/revision, frontend/backend/both, report path and constraints. Inspect Git state without changing branches or discarding work. Record approved phase, storage/integrations and exclusions. Do not classify intentionally deferred backend work as a defect.

For local subagents ask which available models and reasoning effort to use for exploration, frontend/backend analysis, review, implementation planning, testing/browser; accept a default with overrides. For remote work use supported authorized agents only; otherwise work sequentially and disclose limitations. Lead owns reports; assign distinct read-only areas, merge evidence and avoid concurrent edits to one report.

## 2. Outputs and audit loop

Use agreed paths (default root `FRONTEND-GAP-REPORT.md` and/or `BACKEND-GAP-REPORT.md` for the selected layers; use an agreed combined report if requested). Preserve existing IDs, status, useful findings and requested prefixes (e.g. newc); mark invalidated/superseded items with evidence rather than deleting. If the source is read-only, deliver reports from a writable output location and disclose that they were not committed.

1. Establish revision, architecture, modules, routes, roles, data and workflows; read manifests, schemas, migrations, API registrations and existing tests as applicable.
2. Trace main user journeys and the user's named pain points end to end. Review code plus adjacent dependencies; use safe existing local checks and browser verification when available/authorized. No hosted CI by default. No external services, destructive tests, dependency installs or production data without applicable approval.
3. Record each verified finding immediately in its report. Group by module/category and severity. Distinguish static code evidence, runtime verified, unverified and blocked. Record exact commands, environment, exit/results, repro and relevant file/symbol.
4. Continue module by module; update coverage, dependencies, progress and resume point. Revisit report against source before final delivery.

## 3. Coverage checklist

Frontend: routes/navigation, layout and reusable components, design.md controls (overlay collisions, filters/sort/reset, views, focus, responsive and empty/loading/error states), meaningful forms/validation, roles/visibility, workflow transitions, adapter/API usage, caching, performance, accessibility, security, search/pagination, upload/preview/download, reporting and tests. In local-only apps check IndexedDB/schema upgrades, transactions, duplicate IDs, reload persistence, reset, quota/recovery and simulated permission limits.

Backend when in scope: routes/contracts, validation, auth/session, action/record/tenant permissions and protected fields, data leakage across lists/search/export/logs, schemas/indexes/transactions, concurrency/idempotency, workflow history, jobs/retry/cancel, file security, integrations, performance, migrations/backups and observability/tests. Trace frontend/backend mismatches and record linked tasks.

For long operations (OCR/upload/export/jobs), show real queued/running/completed/failed states, useful progress only if measurable, retry/cancel only when supported, and allow work context/results to coexist where helpful. No fake percentages or success.

Also identify essential missing features/workflow branches by actual purpose and requirements; separate proposed features from fixes. Group all approval-required features in one section with benefit, roles, flow, dependencies, trade-offs and essential/optional label. Inclusion in report does not authorize implementation. Separate setup/operations gaps (README/toolchain/CI/preflight) and refer to project-init or app-deployment-setup.

## 4. Prioritize and write executable tasks

Use P0 critical (security/data loss/core outage), P1 high, P2 medium, P3 low/optional; justify impact/likelihood. Track effort XS/S/M/L separately; split large tasks into small independently verifiable changes. Order by dependencies and risk; a prerequisite may precede a higher-priority task. Fix existing problems before approved new features where possible.

Report structure: baseline/scope; where to start; executive summary; project/workflow map; findings index; grouped tasks; essential proposed features; optional/deferred; approvals/open decisions; dependency execution order; verification/regression; coverage/resume and changelog.

For every task include:

| Field | Required content |
|---|---|
| ID / title | Stable FE-001, BE-001 or shared ID; action-oriented |
| Group / priority / effort / status | Reason for severity; Open, Needs verification, Approval pending, Blocked, Done, Superseded |
| Evidence / repro | Actual paths/symbols, role, prerequisites, steps, expected vs actual; screenshots/test logs when available |
| Impact / cause | Affected workflow/users/data and confirmed or suspected cause |
| Implementation | Small numbered steps, exact relevant files/areas, proposed UI/API/business contract, constraints, what not to change |
| Dependencies / approvals | Linked task IDs, cross-layer order, decisions needed |
| Acceptance / tests | Observable outcomes, relevant requirement/scenario/test IDs, positive/negative paths, role and persistence checks |
| Verification state | Static/runtime/blocked, exact commands/evidence and unrun checks |

Avoid vague tasks such as "improve UI"; specify placement, behavior, states and outcome. Give small models enough context to execute without re-auditing the whole project. Do not invent code paths or test results.

## 5. Final review

Review all modules in scope, check duplicates, dependencies, priority and coverage; distinguish missing evidence and excluded areas. Report recommended starting tasks, approval list, actual checks and blockers. Use app-test-verification for authorized executable regression. Commit/push/PR only if requested. Hand approved reports to gap-implementation; do not modify application code during an audit.
