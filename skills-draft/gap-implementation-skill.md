---
name: gap-implementation
description: Execute approved gap reports one task at a time with dependency-aware ordering, verification, atomic commits and final regression.
---

# Gap implementation

## 1. Confirm execution

Read repository instructions, README, AGENTS.md, gap reports, current branch/worktree, prior decisions and actual tools. Ask only missing choices together: repo/local path, base and working branch, selected reports/scope, approval-required features, delivery (default one PR with separate tested commits; alternatively one PR per priority group or agreed module/phase), and local agent models/effort for exploration, analysis, implementation, review, tests/browser. Use actual available agents, or perform roles sequentially and label self-review. No fake agent calls. Preserve dirty changes and existing branches; no force push, reset, merge or deployment without permission.

Respect approved phase/storage; new services, real API integration, business changes and migrations affecting real data require applicable approval. Collect proposed feature decisions together. A gap report is not permission to implement unapproved features or push/merge/deploy. If report missing, request it or authorized audit.

## 2. Build and maintain task queue

Reconcile report baseline and task statuses against actual code, commits and tests. Keep stable IDs, priorities, dependencies, approval and evidence. Recheck previously done items if evidence missing; mark Already satisfied with evidence, not a new change.

Use dependency-aware order: highest-priority existing fixes first, then lower-priority fixes, then approved features. Small necessary prerequisites can precede a higher-priority item with reason; no unapproved feature via dependency shortcut. Keep statuses Pending, In progress, Verified/Commit pending, Done (verified and committed), Already satisfied, Blocked, Approval pending, Deferred/Rejected/Superseded as appropriate. Update report/progress throughout, including resume point.

## 3. Mandatory one-task loop

Only one task is implemented at a time. Parallel agents may inspect/review/test the same task read-only; coordinate any test edits to keep one writer.

1. **Revalidate:** reread task, relevant docs/code and prior changes; refine vague acceptance criteria, check dependencies and scope. Record relevant paths and expected outcomes.
2. **Implement:** make the smallest complete change; use code-skill and design.md safeguards; preserve working behavior and user changes. No unrelated refactors. Use compatible migrations/backup or isolated fixtures where applicable.
3. **Test:** run focused safe local checks using actual project commands. Test happy and negative paths, role/record permission, state transitions, data persistence, error/loading/empty behavior and regression around the changed feature. For UI use actual browser interaction where available (including viewport, focus, overlays, forms, filters, navigation); assert persisted result, not clicks alone. Hosted CI/remote test service only with approval; never trigger CI on every commit.
4. **Review/verify:** inspect diff against task acceptance, independently verify via available reviewer or disclosed self-review, fix failures and rerun. Record test commands/results, requirement IDs, affected roles, persisted outcome and blockers. Do not mark unrun checks passed.
5. **Report/commit:** update task entry and progress, include report updates in the authorized atomic commit, confirm commit succeeded and no task edits were omitted. Follow existing commit convention; otherwise use fix/feat(scope) with task ID. Record hash in a later report/checkpoint if needed (a commit cannot contain its own hash). Resolve a failed commit or explicitly defer safely before the next task; then reread relevant code/report.

A task packet to a worker includes ID, evidence, scope, allowed files, dependencies, rules, acceptance/tests and forbidden unrelated changes. Require concrete diff/evidence and limitations; lead verifies before commit.

If blocked, diagnose safely, record exact unrun checks and pending prerequisite. Do not quietly mark done or continue dependent tasks. Continue unrelated authorized tasks only if risk/dependencies permit and blocked edits are safely resolved. Distinguish partially implemented from verified.

## 4. Delivery and final regression

Default single PR for approved scope, separate meaningful verified commits. If agreed priority-group/module PRs, respect base/stacked or sequential strategy; never assume merge permission. Ready-for-review only when required checks pass; disclose partial delivery. Follow project-init for branch and opt-in CI policy (manual dispatch/tags; optional [CI] gate can create skipped runs).

After all tasks, reread reports and changed code; reconcile each ID with commits/evidence. Run comprehensive relevant local regression using app-test-verification: build/lint/types, core workflows, role boundaries, data integrity/reload, errors, affected integrations and UI. Fix newly introduced defects, verify again and update reports. Do not add unrelated features. If tools unavailable, report exact blocked checks.

Deliver actual branch, commits/PR links, completed/already satisfied/blocked/deferred IDs, checks and limitations. Commit/push/PR only as agreed. Do not claim completion where approval or verification is outstanding.
