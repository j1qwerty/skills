---
name: gap-report
description: Audit an existing software project, discover verified gaps and essential missing features, and maintain prioritized, implementation-ready frontend and backend Markdown reports for small AI coding models. Use for local repositories and remote GitHub projects, including continuation of existing reports.
---

<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJnYXAtcmVwb3J0LXYyLTEiLCJnYXAtcmVwb3J0LXYyLTIiXSwibm90ZXMiOnsiZ2FwLXJlcG9ydC12Mi0xIjoiIiwiZ2FwLXJlcG9ydC12Mi0yIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Evidence handoff to verification

For high-risk findings record role, prerequisites, reproduction, expected versus actual behavior, evidence location and proposed acceptance test IDs. Reuse app-test-verification when executable testing is authorized; otherwise explicitly mark static evidence and runtime verification pending.

### Separate setup gaps from product gaps

Classify missing README commands, inconsistent toolchain, branch/CI setup or deployment preflight as project setup/operations gaps; reference project-init or app-deployment-setup rather than adding unrelated app features.

<!-- skills-review:v2:end -->


<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJnYXAtcmVwb3J0LTEiLCJnYXAtcmVwb3J0LTIiLCJnYXAtcmVwb3J0LTMiXSwibm90ZXMiOnsiZ2FwLXJlcG9ydC0xIjoiIiwiZ2FwLXJlcG9ydC0yIjoiIiwiZ2FwLXJlcG9ydC0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Audit the active phase

Record approved phase, storage, integrations and explicit exclusions in report baseline. Do not list intentionally deferred backend implementation as a defect; report local data integrity and simulated permission limitations separately.

### Local persistence and shared UI checks

Check schema version upgrades, transactions, duplicate IDs, reload persistence, quota/error recovery, safe reset, and design.md's overlay, collection controls, focus and responsive states when applicable. Include actual evidence and a reproduction.

### CI and test evidence

Use safe existing local checks; hosted CI only when requested or approved. List code-inspected, runtime-verified, unverified and blocked findings separately with exact test commands and results.

<!-- skills-review:v1:end -->


# Gap report skill

## 1. Purpose

Understand the project as it exists today, identify what is broken, incomplete, unnecessarily complex, inconsistent, insecure, slow, or difficult to use, and produce a practical plan to improve it. The reports must be detailed enough for a small coding model with limited context to execute one task at a time without guessing requirements or reading the entire repository.

This is an **audit and planning skill**, not an implementation skill. Unless the user explicitly authorizes implementation, modify only the agreed report files. Do not change application code, dependencies, tests, database schemas, workflows, or infrastructure. Do not create commits, push changes, or open pull requests unless requested. Running safe existing checks is permitted when the environment and user authorization allow it.

## 2. Initial setup

Read the current conversation, repository context, existing instructions, and available tools first. Ask only for information that is missing. Do not repeat questions the user has already answered. Present all outstanding setup questions together, rather than asking one at a time.

### 2.1 Project and scope questions

| Question | When to ask | Suggested default |
| --- | --- | --- |
| Which project should be audited? Provide a local path or GitHub repository URL. | No active project or repository is known. | Current working repository, if unambiguous. |
| Which branch or revision should be audited? | A repository is known but the target branch/revision is not. | Current checked-out branch locally; remote default branch for GitHub. Confirm rather than silently selecting a different branch. |
| Where should the reports be stored, repository root or `docs/`? | No location has been specified and no established report location exists. | `docs/` if the project already uses it for technical documentation; otherwise root. |
| Audit frontend only, backend only, or both? | Scope is unspecified. | Both, when both exist. |
| Is this a fresh audit or a continuation of an existing report? | Existing gap reports are discovered or the user refers to previous work. | Continue existing reports without deleting earlier findings. |
| Should any modules, workflows, or known issues receive extra attention? | No focus has been supplied and the answer would materially affect the audit. | Audit all in-scope modules. |

For GitHub, verify the repository and branch exist and that the available credentials can read them. For a local project, inspect the current directory, Git root, checked-out branch, revision, and worktree status. If a branch is specified but differs from the working branch, use a safe read-only revision inspection or ask before switching. Never reset, stash, overwrite, or discard user changes.

If the user specifies frontend-only, backend-only, local-storage-only, prototype-only, no new features, or another boundary, record that constraint prominently at the top of every applicable report. Do not recommend implementing out-of-scope architecture as though it were required.

### 2.2 Subagent configuration for local agent environments

When working locally, ask for these preferences together if they are not already specified. Reuse explicit choices from the current conversation.

| Agent role | Model and reasoning effort to request | Responsibility |
| --- | --- | --- |
| Exploration | User-selected model/effort | Map the repository, modules, dependencies, routes, and workflows. |
| Analysis | User-selected model/effort | Identify, validate, and prioritize findings. Split frontend and backend analysis when both are in scope. |
| Implementation | User-selected model/effort | Execute approved individual tasks in a later implementation phase. |
| Testing | User-selected model/effort | Run checks, build, write or execute approved tests, and verify acceptance criteria. |
| Browser/computer use | User-selected model/effort | Walk through real UI flows, inspect responsive behavior, collect screenshots and reproduce UI issues. |

Ask whether exploration and analysis should share a model or use separate models. Ask how much parallelism is permitted if the runner supports concurrent agents. A user may select a high-reasoning model such as GPT-6.2 Sol High for analysis and a small model for implementation, but these names are examples, not guaranteed available models.

Example setup message:

> I need the following choices before starting: target branch, report location (root or `docs/`), and audit scope (frontend, backend, or both). For local subagents, which model and reasoning effort should I use for exploration, analysis, future implementation, testing, and browser/computer use? You can provide one default model and override individual roles.

Adapt this message to include only missing information. If models are unspecified and the user delegates the choice, choose from the models actually exposed by the runner. Prefer stronger reasoning for cross-module analysis and smaller models for bounded implementation tasks. Do not claim to launch a model or subagent that is not available. If subagents, a browser, or a requested model are unavailable, record the limitation and use the available tools for the audit. Do not invent a test run or browser observation.

For remote GitHub work, use subagents if the environment supports them and the user has authorized or requested them. Do not ask about local-only tooling when the project is clearly remote and those controls are unavailable.

Implementation-agent selection does not authorize implementation. Store it for later execution.

## 3. Deliverables and ownership

Use the requested directory and existing report naming convention. For a new audit, use:

| Scope | Files |
| --- | --- |
| Frontend | `FRONTEND-GAP-REPORT.md` |
| Backend | `BACKEND-GAP-REPORT.md` |
| Both | Both files, with cross-references for shared tasks |

For projects with no conventional frontend or backend, adapt the categories to the actual architecture and explain the mapping. A desktop or mobile application may contain UI, native services, and local persistence; classify by responsibility rather than folder name alone.

The lead agent owns the report files and merges verified findings. Assign workers distinct audit areas and ask them to return evidence and task drafts. Avoid multiple agents editing the same report simultaneously. If direct writing by workers is necessary, assign distinct files or sections and serialize changes. Do not create temporary files in the repository unnecessarily.

If continuing an existing report, preserve the established format, IDs, priorities, and useful content. Add a date/revision to new findings. Follow any requested prefix convention for new items. Do not silently remove or renumber old tasks. Mark superseded, duplicated, fixed, or invalidated findings explicitly, with evidence.

If the source is read-only, create the Markdown files in an available writable output location and deliver them separately, with a clear note that they were not committed to the repository.

## 4. Audit workflow

### Phase 0. Establish the baseline

1. Identify repository root, target branch, exact commit/revision, worktree status, project instructions (`AGENTS.md`, `CLAUDE.md`, etc.), and existing reports.
2. Read README, manifests, build scripts, CI configuration, environment variable examples, architecture documents, route registrations, database schema/migrations, and test configuration where present.
3. Identify actual technology stack, entry points, app/service boundaries, dependency directions, authentication and roles, data stores, external integrations, and deployment approach.
4. Identify which commands are safe to run. Do not install dependencies, start external services, alter real data, or access production without authorization. Never print secrets or sensitive records.
5. Create the applicable report files immediately with scope, baseline, a provisional starting order, and audit coverage. If reports already exist, update their baseline and continuation section without replacing earlier work.

### Phase 1. Map the system and important flows

Map the repository by responsibility, not just directory names. Trace important workflows from user action through UI, state, API/service logic, data storage, side effects, and back to UI feedback.

For each relevant flow, record:

- Entry point, actor/role, prerequisites, pages/routes, components, endpoints/services, and storage involved.
- Normal path and expected result.
- Alternate paths, validation, permission boundaries, loading, empty, error, retry, cancellation, duplicate submission, and recovery behavior.
- Side effects such as files, notifications, background jobs, audit events, caching, or state changes.
- Where the implementation stops short of a complete user workflow.

Prioritize the main business flows and workflows the user specifically mentions. Do not spend the entire audit on style or lint issues while core functionality is broken.

### Phase 2. Parallel exploration and analysis

If supported, dispatch independent frontend and backend agents concurrently. Further split large areas into bounded assignments. Give every worker the target revision, scope, project constraints, existing report IDs, audit categories, evidence requirements, and return schema.

Recommended worker boundaries:

- Frontend: routes/navigation, UI/UX and accessibility, forms and CRUD, state/data loading, error recovery, responsiveness, performance and frontend tests.
- Backend: API and authorization, domain logic/workflows, data integrity, persistence, async processing, files, integrations, operations, security and backend tests.
- Browser: critical user journeys, interactive states, visual consistency, responsive layouts, keyboard accessibility and reproducible defects.
- Cross-cutting: API contracts, permission alignment, end-to-end workflow completeness and deployment compatibility.

Workers must return findings incrementally in manageable batches. Do not ask every worker to inspect the whole codebase. Read enough adjacent code to validate a finding before reporting it.

### Phase 3. Write findings continuously

As soon as a finding is verified, write it into the appropriate report. Then continue the audit. Do not hold all findings in memory until the end. For a large repository, use checkpoints after each module or meaningful batch.

At each checkpoint:

1. Add new findings, or update existing ones if new evidence changes them.
2. Deduplicate overlapping findings and link related frontend/backend tasks.
3. Update audit coverage, current priorities, starting order, and unresolved questions.
4. Save the Markdown files and verify their contents.
5. Continue with the next unreviewed module or workflow.

An interrupted audit should leave useful, valid reports with a clear resume point. Never label incomplete coverage as a completed full audit. Record the last reviewed revision/module, remaining areas, blocked checks, and next actions.

### Phase 4. Validate findings

Use static inspection, existing tests, safe local builds, browser/computer interaction, and reproducible checks when available. Distinguish what was observed from what was inferred. Check the target branch, not a different branch or stale report.

Use these evidence labels:

| Label | Meaning |
| --- | --- |
| `STATIC-VERIFIED` | Confirmed from source/config/schema at the audited revision. |
| `RUNTIME-VERIFIED` | Reproduced through a safe run, browser interaction, or test. |
| `TEST-VERIFIED` | Confirmed by a specific test result. |
| `NEEDS-VERIFICATION` | Plausible issue with incomplete evidence or inaccessible runtime. |
| `PROPOSED` | Improvement or missing feature, not a confirmed defect. |

Record the exact command, exit status, relevant output, and environment limitations for tests that were actually run. If a check could not run, say why. Screenshots may support findings, but should not replace source evidence or reproduction steps. Do not expose tokens, credentials, or private production data.

### Phase 5. Finalize and hand off

Review coverage against actual modules and flows. Check every finding for evidence, an actionable plan, prerequisites, acceptance criteria, and tests. Review priorities and dependency order. Verify all referenced paths/symbols exist at the baseline unless explicitly labeled proposed. Record any unresolved decisions and remaining coverage gaps.

Deliver the reports with a concise summary: scope, branch/revision, output paths, highest-priority work, recommended starting tasks, tests actually run, and blockers. Commit/push/open a PR only if explicitly requested. Do not claim the audit is exhaustive if areas were inaccessible or skipped.

## 5. Frontend audit checklist

Apply only categories relevant to the project. Record not-applicable areas rather than creating generic tasks to fill every category.

| Group | Inspect |
| --- | --- |
| Routing and navigation | Missing pages, broken links, deep links, route guards, breadcrumb consistency, back navigation, URL state, refresh behavior. |
| User workflows | Incomplete create/edit/delete/submit/approve flows, unclear next steps, missing confirmations, recovery after errors, draft handling and unsaved changes. |
| UI/UX and design system | Layout hierarchy, spacing, typography, color, theme consistency, page density, component reuse, dialogs, toolbars, icons, action placement and discoverability. |
| Forms and tables | Validation, field labels, keyboard controls, disabled states, duplicates, pagination, filtering, sorting, column consistency, selection and destructive actions. |
| Feedback and async operations | Loading, progress, success/error messages, queued/running/completed/failed/cancelled states, retries, live result updates and stale data. |
| State and data | Source of truth, duplicated state, cache invalidation, race conditions, optimistic updates, request cancellation, lazy loading and over-fetching. |
| Responsive and accessibility | Mobile/tablet/desktop, overflow, touch targets, focus, tab order, screen-reader names, contrast, zoom, reduced motion and accessible status announcements. |
| Performance | Render hotspots, bundle size, expensive computations, virtualization, large files, image handling, memory cleanup and unnecessary network requests. |
| Frontend security | Safe rendering, sensitive data in browser storage/logs, frontend-only permission assumptions, CSRF integration where relevant, untrusted content and unsafe URL handling. |
| Architecture | Folder boundaries, duplicated components, coupling, obsolete files, error boundaries, reusable hooks/services, type safety and dependency direction. |
| Testing | Missing unit, integration, accessibility and browser flow coverage, brittle fixtures, CI and reproducible test commands. |
| Essential additions | Missing usability, navigation, workflow completion, history, recovery, or feedback features required by the existing product purpose. |

### 5.1 UI and UX findings must be specific

Do not write only "improve the UI" or "make it modern". Describe the existing screen, user problem, affected workflow, desired hierarchy, component placement, interaction states, keyboard behavior, and responsive behavior. Respect the existing design system unless the user approves a redesign. Preserve working functionality and avoid adding decoration that impairs clarity.

For significant UI changes, include a textual layout specification (or a small ASCII wireframe if useful), interaction sequence, and acceptance criteria. Reference exact routes/components and existing reusable controls. Label subjective design preferences separately from reproducible usability defects.

### 5.2 Long-running operations and live progress

Inspect any long-running operation such as OCR, document processing, report generation, uploads, exports, synchronization, or imports. A background job may be architecturally correct yet still create a poor UI if the user cannot see progress or retrieve the result.

Check whether the UI exposes the actual job state, prevents unintended duplicate requests, survives navigation/reload when appropriate, handles failures and retry, and refreshes the result when the operation completes. Examine whether polling, server events, WebSockets, or another existing mechanism is available before proposing a new one.

Example desired interaction, adaptable to the project:

1. User starts or reruns a job from the relevant screen.
2. A nearby status panel immediately shows `Queued` or `Running`, with progress and current step only if the backend can supply them accurately.
3. Existing output remains visible and usable where appropriate. The user can distinguish previous output from new output.
4. Completion updates the result automatically, without forcing the user to refresh or reopen the page. Preserve unsaved user edits and ask before overwriting them.
5. Failure displays a meaningful error and retry action. Cancellation is shown only if supported; never pretend that closing a panel cancels a server job.
6. Navigation/reload restores job status when durable job state is part of the workflow.

Do not fabricate percentages. Use an indeterminate progress indicator when completion cannot be measured. If backend support is missing, add linked backend and frontend tasks with a contract and dependency order. For document viewers, editors, studios, or similar workspaces, examine whether the document and live operation/result panel can coexist without blocking the main task.

## 6. Backend audit checklist

| Group | Inspect |
| --- | --- |
| API contracts | Endpoint coverage, request/response schemas, validation, consistent errors/status codes, pagination, versioning, idempotency and compatibility. |
| Authentication and authorization | Identity, token/session lifecycle, role/permission checks, resource ownership, tenant/organization boundaries, privilege escalation and server-side enforcement. |
| Domain and workflows | Invalid state transitions, incomplete workflows, concurrency, approval rules, duplicate requests, side effects, retry and rollback. |
| Data integrity | Constraints, foreign keys, uniqueness, transaction boundaries, race conditions, migrations, indexing, deletes, retention and auditability. |
| Data access | N+1 queries, unbounded reads, inefficient projections, connection lifetime, query parameters and transaction handling. |
| Background jobs | Durable status, queueing, cancellation, retries, backoff, timeouts, worker recovery, duplicate protection, progress and result persistence. |
| Files and integrations | Upload limits, content validation, path traversal, access control, storage failures, partial writes, cleanup, external API failures and secrets management. |
| Security and privacy | Injection, unsafe deserialization, untrusted input, rate limits, secret handling, sensitive logging, CORS/CSRF where applicable and least privilege. |
| Performance and reliability | Bottlenecks, caching and invalidation, resource limits, timeouts, backpressure, memory, CPU, graceful shutdown and failure recovery. |
| Observability and operations | Structured logs, correlation IDs, meaningful errors, health/readiness checks, metrics, configuration, backups, restore verification and deployment. |
| Architecture | Layer boundaries, duplicated logic, dependency injection, unused code, inconsistent abstractions, maintainability and configuration drift. |
| Testing | Unit, integration, authorization, contract, migration, concurrency, job lifecycle and regression tests; CI coverage. |
| Essential additions | Missing capabilities required for existing business rules, data safety, operational continuity, or completing an end-to-end flow. |

For frontend-only prototypes, do not invent a backend audit. Evaluate local data persistence and simulated workflows within the requested constraints instead. If backend capabilities will eventually be needed, place them in a clearly deferred section only if relevant.

## 7. Missing features and workflow improvements

The audit must include essential things that do not exist yet, not only defects in existing code. Identify missing capabilities by tracing product requirements, user journeys, existing domain rules, and operational needs. Compare against the project's actual purpose, not a generic feature wish list.

Classify each item:

| Type | Meaning |
| --- | --- |
| `BUG` | Existing behavior violates an established requirement or intended behavior. |
| `SECURITY` | Confirmed or suspected security/privacy weakness. |
| `WORKFLOW-GAP` | An existing business flow cannot be completed or recovered reliably. |
| `UX` | Usability, accessibility or interaction improvement. |
| `ESSENTIAL-FEATURE` | Missing capability needed for a complete, safe or usable existing product. |
| `OPTIONAL-FEATURE` | Useful expansion beyond current essential scope. |
| `PERFORMANCE` | Measurable or evidenced efficiency/reliability problem. |
| `TECH-DEBT` | Maintainability or architecture issue with a concrete consequence. |
| `TESTING` | Missing verification or regression protection. |
| `OPERATIONS` | Deployment, monitoring, recovery, or configuration issue. |

New features and changes to business rules require explicit user approval before implementation unless already clearly authorized. Include them in the report even when approval is pending. Group all pending feature decisions into a single approval section with the benefit, expected flow, affected roles/modules, dependencies, trade-offs and whether the feature is essential or optional. Ask for approval together when entering implementation, not separately for every feature. Do not interpret inclusion in a report as approval.

## 8. Priority, effort and ordering

| Priority | Definition |
| --- | --- |
| `P0 Critical` | Active or highly credible severe security/data-loss risk, system unusable, or critical business workflow blocked without a workaround. |
| `P1 High` | Major functional gap, permission/integrity issue, frequent workflow failure, severe accessibility barrier, or important operational risk. |
| `P2 Medium` | Meaningful usability, performance, maintainability, or coverage problem with a workaround or limited impact. |
| `P3 Low` | Localized polish, minor debt, or low-impact optional improvement. |

Assign priority based on impact, likelihood, affected users, data/security risk, and workflow importance. Explain the reason. Do not inflate every finding to high priority. Missing features can be high priority when essential, but must retain their proposal/approval status.

Track effort separately: `XS` (single small change), `S` (bounded change), `M` (multiple tightly related changes), `L` (needs decomposition). An `L` task must be split into independently executable subtasks before delegation to a small model. Avoid unreliable time estimates; describe the actual change boundary.

Order tasks by dependencies and risk. For example, a P2 contract prerequisite may need to precede a P1 UI task. Do not equate priority with execution order. Recommend a safe sequence:

1. Establish baseline checks and resolve blocking decisions.
2. Contain critical security, integrity, data-loss and broken core-flow problems.
3. Add required shared contracts and foundations.
4. Complete existing business workflows and their error/recovery paths.
5. Improve UI/UX, accessibility and performance in context.
6. Address remaining debt and approved optional features.
7. Run regression and end-to-end checks.

Adapt this order to the actual dependency graph. Put the exact first tasks at the top of each report, not just a generic phase list.

## 9. Report structure

Each report should be independently useful, even if the other report is not in the implementation agent's context. Use stable IDs such as `FE-001`, `BE-001`; subtasks may use `FE-001.1`. Existing IDs take precedence. Shared problems have one owner and linked tasks in the other report, not two conflicting solutions.

Recommended Markdown structure:

```markdown
# Frontend gap report / Backend gap report

## Audit baseline and instructions
- Repository:
- Branch/revision:
- Audit date:
- Scope and constraints:
- Selected agent models and actual capabilities:
- Audit status: In progress / Complete within stated coverage / Blocked
- Report-only unless implementation is explicitly approved.

## Where to start
| Order | Task ID | Why now | Depends on | Approval required |
| --- | --- | --- | --- | --- |

## Executive summary
Brief description of the current architecture and most consequential gaps.

## Project map and key workflows
Actual entry points, modules, routes/services, roles, data, and workflow dependencies.

## Findings index
| ID | Group | Type | Priority | Effort | Evidence | Status | Depends on |
| --- | --- | --- | --- | --- | --- | --- | --- |

## Group 1: [Actual area]
### P0 / P1 / P2 / P3
[Detailed tasks using the template below.]

## Group 2: [Actual area]
[Continue by group and priority.]

## Essential missing features and workflow additions
[Detailed tasks, linked to the findings index.]

## Optional improvements and deferred items
[Separate from essential work.]

## Feature approvals and open decisions
[Consolidated decisions, proposed defaults, impacts, and linked task IDs.]

## Execution phases and dependencies
[Ordered IDs, parallel-safe groups, and validation gates.]

## Verification and regression plan
[Exact available commands, coverage, and manual steps.]

## Audit coverage and resume point
[Reviewed/partial/unreviewed/blocked areas; last checkpoint and next area.]

## Change log
[Date/revision, added or updated IDs, and reason.]
```

Use grouped headings and a priority-sorted index for quick navigation. Store the full detailed task once and link it from other sections. Update the index as findings are added.

## 10. Detailed task template for small implementation models

Every actionable item needs enough information to execute in isolation. Use this template for each task, adapting non-applicable fields without dropping essential evidence or verification. Distinguish existing files/symbols from proposed new ones.

```markdown
### FE-001: [Specific action-oriented title]

- Type: BUG / UX / WORKFLOW-GAP / ESSENTIAL-FEATURE / ...
- Priority: P1 High
- Priority reason: [Impact and likelihood.]
- Effort: S
- Evidence: STATIC-VERIFIED / RUNTIME-VERIFIED / TEST-VERIFIED / NEEDS-VERIFICATION / PROPOSED
- Status: Open / Needs verification / Approval pending / Blocked / In progress / Done / Superseded
- Depends on: None or task IDs
- Related tasks: IDs
- Approval required: Yes/No; state why
- Target baseline: [Revision]

#### Problem and evidence
- Current behavior and exact failure or missing capability.
- Source: `relative/path/file.ext`, `SymbolName`, line range at baseline (if available).
- Reproduction or supporting observation. Mark unverified assumptions.
- Affected roles, screens, endpoints, data, or services.

#### Expected behavior
Explain what should happen, including normal and relevant alternate paths.
For a UI change, describe layout, action placement, state transitions and responsive behavior.
For a backend change, describe input/output, authorization, validation, side effects and failure behavior.

#### Context to read first
1. `relative/path/file.ext` — why this file matters; relevant symbols.
2. Existing related component/service/test/contract to reuse.
3. Minimal dependencies or prior task outputs needed.

#### Change boundary
- Files/symbols to modify: [Verified paths and names.]
- Files to create: [Proposed paths, clearly labeled.]
- Files/behavior to preserve: [Existing working contracts and features.]
- Out of scope: [What the model must not change.]

#### Implementation steps
1. Inspect the specified symbol and verify the baseline still applies.
2. Make a narrowly defined change with a clear expected result.
3. Implement the relevant error, empty, loading, permission or recovery states.
4. Add or update the specified tests.
5. Run the available checks and review the diff.

Replace generic steps with task-specific instructions. Include data shapes, API contracts,
state transitions or UI structure where required. Reuse existing conventions. Do not invent
requirements, create parallel systems, or perform unrelated refactors.

#### Acceptance criteria
- [ ] Observable result with a clear pass/fail condition.
- [ ] Relevant edge/failure case works.
- [ ] Existing working behavior is preserved.
- [ ] Permissions, validation and data integrity are preserved where applicable.

#### Verification
- Automated: exact test path/name and command, if available; label new tests as proposed.
- Manual: prerequisites, actor, numbered steps, expected results.
- Browser: viewport/keyboard/reload states where relevant.
- Regression: related flows and contracts to recheck.
- If blocked: what is missing and how to report it without claiming success.

#### Completion and rollback notes
- Expected changed files, documentation/config/migration implications, if any.
- Safe rollback or recovery considerations for risky changes.
- Report actual tests run, results, and unresolved limitations.
```

### 10.1 Task quality rules

- A task should have one clear outcome and a bounded change surface. Split broad redesigns, schema changes, and cross-module refactors into dependent tasks.
- Use precise repository-relative paths, real identifiers, routes and relevant contracts. Line numbers are supplemental because they drift.
- Describe the implementation approach, not imaginary code. Include short pseudocode or examples only when they reduce ambiguity.
- Specify what must remain unchanged, especially working workflows, public contracts, existing storage and design conventions.
- Give the model the minimum files it needs to read, but require it to inspect actual source before editing. Never assume code remains identical after earlier tasks.
- Include concrete acceptance criteria for happy path, failure path and important regressions. Avoid vague criteria such as "looks good", "works properly", or "is optimized".
- Do not create separate tasks for every trivial symptom of one root cause. Fix shared causes through a foundational task with linked follow-ups.
- For genuinely unknown behavior, create a bounded verification task rather than prescribing a speculative fix.

## 11. Cross-layer dependencies and execution batches

When frontend and backend are audited separately, explicitly document contract dependencies. For example, a UI job-progress panel depends on a backend status/result contract if the current API lacks one. The backend task should define statuses, permissions, response schema, lifecycle and tests; the frontend task should reference that contract and specify polling/subscription behavior, cleanup, rendering and completion updates.

Use an execution table:

```markdown
| Batch | Task IDs | Prerequisites | Parallel safe? | Completion gate |
| --- | --- | --- | --- | --- |
| 0 | BE-001 | None | No | Contract tests pass |
| 1 | FE-004, BE-003 | BE-001 | Yes, distinct files | Feature tests pass |
```

IDs above are examples, not findings. Replace them with actual report tasks. Mark tasks as parallel-safe only after checking shared files, schema, interfaces, and mutable state. If multiple tasks modify the same foundational module, serialize them or split the shared prerequisite first.

## 12. Browser and testing protocol

Use safe local/dev environments or authorized test environments only. Do not perform destructive actions against real user data. Prefer seeded test data or disposable fixtures. If credentials, fixtures, services, or browsers are unavailable, document the blocked flows rather than fabricating results.

For each critical flow, where applicable, inspect:

- Happy path, invalid inputs, duplicate submissions, permission-denied roles, empty states, server/network failures, retry/reload and back navigation.
- Desktop and narrow viewport; keyboard navigation and focus for interactive controls.
- Long-running operations, navigation away and return, stale results, cancellation if supported and completion feedback.
- Data consistency after create/edit/delete, refresh and logout/login where relevant.

Record role, test data description (no secrets), route, steps, expected vs observed result, and supporting source/screenshots. Use existing project commands rather than assuming package managers or frameworks. Tests that require code changes belong in the report until implementation is approved. An existing failing test is a finding only after confirming its relevance and environment assumptions.

## 13. Subagent assignment template

Use this as a starting prompt for each audit worker. Substitute actual context and available tools.

```text
Role: [Frontend / Backend / Exploration / Browser / Testing audit worker]
Repository and target revision: [exact target]
Assigned modules/workflows: [bounded list]
Scope and constraints: [user instructions]
Existing finding IDs: [relevant IDs]
Model: [actual selected model, if configurable]

Audit the assigned area. Read the relevant project instructions and actual source.
Trace the normal and failure paths. Identify existing defects, essential missing
features, workflow gaps, UI/UX issues, security/data risks, and testing gaps as relevant.
Do not implement fixes. Do not change files other than assigned reports if explicitly allowed.

Return findings in batches as soon as verified. For each finding return: proposed title,
classification, priority and reason, evidence label, exact path/symbol, reproduction,
expected behavior, bounded implementation steps, required files, dependencies,
acceptance criteria, test instructions, approval requirement, and open assumptions.
Distinguish observed facts from proposals. Do not invent paths, tools, test results or features.
Include reviewed areas, unreviewed areas, blocked checks and the next recommended area.
```

The lead agent verifies meaningful claims, assigns stable IDs, merges each batch into the report, and continues dispatching work until stated coverage is complete or a real blocker is encountered.

## 14. Later implementation mode (only with explicit approval)

When the user asks to execute the reports, read the latest versions and revalidate task applicability against the current revision. Confirm all new-feature decisions together before implementing any unapproved features. If requested, use the earlier selected implementation, testing, and browser agents. Do not silently substitute unavailable models.

Implement one bounded task or explicitly parallel-safe batch at a time. Give the implementation agent the task record, required files, dependencies, acceptance criteria, and relevant project rules. Do not send the entire repository/report when a narrow context is enough. Require actual code inspection before edits.

After each task:

1. Review changes against the task scope and user constraints.
2. Run applicable checks and independent testing/browser verification when available.
3. Record what changed, evidence, commands/results, blockers and follow-up tasks.
4. Mark the task done only if the acceptance criteria have been verified; otherwise mark partial/blocked and explain.
5. Update the report immediately and select the next ready task.

Do not let a small model implement speculative features, silently change contracts, delete working functionality, or expand scope because it encountered difficulty. Escalate conflicting requirements, irreversible changes, unclear business rules, and serious security risks to the lead agent/user as needed.

## 15. Completion checklist for the audit

- [ ] Correct repository, branch and revision recorded.
- [ ] Requested scope and report directory followed.
- [ ] Existing report content preserved on continuation.
- [ ] Applicable frontend/backend reports exist and were updated incrementally.
- [ ] Project structure and major workflows mapped.
- [ ] Relevant modules reviewed or explicitly marked unreviewed/blocked.
- [ ] Existing defects and essential missing features both covered.
- [ ] UX findings include actionable flow and layout instructions.
- [ ] Priorities justified; dependencies and execution order documented.
- [ ] Every actionable task has evidence, file/symbol context, bounded instructions, acceptance criteria and verification.
- [ ] Unverified assumptions and new-feature approvals clearly separated.
- [ ] Actual checks and unavailable capabilities honestly documented.
- [ ] No unauthorized application changes, commits, pushes or PRs.
- [ ] Reports contain a clear starting point and resume point.

A useful report is not measured by how many findings it contains. It is measured by whether another agent can understand each problem, execute the right change safely, verify the result, and continue without repeatedly asking what the task means.
