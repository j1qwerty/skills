---
name: gap-implementation
description: Execute approved software gap reports in dependency-aware priority order, one task at a time, with independent verification, atomic Git commits, continuous report updates, final regression testing, and an agreed pull request strategy. Use for local repositories or GitHub projects after a gap audit.
---

<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJnYXAtaW1wbGVtZW50YXRpb24tdjItMSIsImdhcC1pbXBsZW1lbnRhdGlvbi12Mi0yIl0sIm5vdGVzIjp7ImdhcC1pbXBsZW1lbnRhdGlvbi12Mi0xIjoiIiwiZ2FwLWltcGxlbWVudGF0aW9uLXYyLTIiOiIifSwiY3VzdG9tIjoiIn0= -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Use agreed branch and verification commands

Read project-init outputs (README and AGENTS.md where present) and current Git state. Follow the agreed branch/PR strategy and actual package scripts. Run focused safe checks after each logical change and the agreed final regression; do not trigger hosted CI unless approved.

### Explicit blocked-task continuation

If runtime or environment verification is unavailable, record the blocker and exact unrun checks, keep status distinct from verified completion, and continue independent authorized tasks only when dependencies and risk allow.

<!-- skills-review:v2:end -->


<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJnYXAtaW1wbGVtZW50YXRpb24tMSIsImdhcC1pbXBsZW1lbnRhdGlvbi0yIiwiZ2FwLWltcGxlbWVudGF0aW9uLTMiXSwibm90ZXMiOnsiZ2FwLWltcGxlbWVudGF0aW9uLTEiOiIiLCJnYXAtaW1wbGVtZW50YXRpb24tMiI6IiIsImdhcC1pbXBsZW1lbnRhdGlvbi0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Opt-in CI

Prefer safe local checks. Do not add or trigger hosted CI by default; use manual dispatch or explicit release tags. If [CI] commit gating is chosen, explain that normal pushes may still create skipped runs. Run a final CI pass only if authorized.

### Phase and migration guard

Respect the approved phase and storage. Treat real API integration, schema migration affecting existing data, or new services as separate decisions. Use compatible migrations, backups or safe synthetic fixtures and verify persistence/rollback where applicable.

### Verification handoff

For each task record actual commands/results, acceptance IDs, affected roles and persisted workflow outcome; distinguish locally verified, CI-verified and blocked items. Keep report and commit evidence synchronized.

<!-- skills-review:v1:end -->


# Gap implementation skill

## 1. Purpose and mandatory rules

Turn an existing gap report into verified, maintainable software changes. This is the implementation companion to `GAP-REPORT-SKILL.MD` (or the installed `gap-report` skill). It also accepts reports from other sources when they contain enough actionable information.

The lead agent owns the implementation queue, scope, verification, Git history and delivery. A smaller implementation model should receive only one bounded task at a time, with the context needed to complete it safely.

Mandatory rules:

1. Fix existing defects first, starting with the highest priority: P0, P1, P2, P3. Implement approved new features afterward, also in priority order. Respect documented dependencies and the narrow exceptions in section 5.
2. Implement exactly one task at a time. Do not begin another implementation while the current task is being edited, tested, reviewed or committed.
3. For each task: revalidate → implement → test → review → verify → update report → commit → confirm commit → select next task.
4. A task is not done just because code was written or a build passed. Verify its actual acceptance criteria and relevant regressions.
5. Default to one PR for the complete approved scope, with a separate verified commit for each task. Do not wait until the end to make one giant commit.
6. Do not implement unapproved new features or change business rules without approval. Collect all such decisions together at setup.
7. After all planned tasks, run full regression checks, fix newly discovered implementation regressions one at a time, and repeat verification until the applicable gates pass or a real blocker is documented.
8. Never invent agent calls, command results, browser interactions, commit hashes, pushes, PR URLs or completed work.

## 2. Initial setup: ask only what is missing

Read the current conversation, workspace context, repository instructions, available reports and tool capabilities before asking. Reuse decisions already provided, including the model choices recorded during the audit. Present outstanding questions together in one compact setup message. Do not make the user answer every field if it is already known or irrelevant.

### 2.1 Project, reports and scope

| Question | When required | Recommended default |
| --- | --- | --- |
| Which project: current local repository, local path, or GitHub URL? | No unambiguous active repository. | Current local repository when known. |
| Which report files should be executed? Root, `docs/`, or another path? | Relevant reports cannot be uniquely identified. | Existing `FRONTEND-GAP-REPORT.md` and `BACKEND-GAP-REPORT.md`. |
| Frontend only, backend only, or both? | Scope not stated. | Both existing reports, subject to approval. |
| Execute all approved findings, specific priorities, or selected task IDs? | Scope ambiguous. | All approved applicable tasks. |
| Continue previous implementation or start a fresh execution? | Reports or history show partial implementation. | Resume from verified state. |
| Are there constraints on design, dependencies, data, architecture, or features? | Material constraints are unknown. | Preserve existing working behavior and project conventions. |
| Which new features should be implemented? | Unapproved feature proposals exist. | No unapproved features; ask for grouped approval. |

If the report is missing, do not invent a task queue or silently conduct a full audit. Ask for the report or permission to run the gap-report skill first. If an item is vague, refine that item against the actual code before delegating it. If the refinement reveals a business decision, request approval rather than guessing.

### 2.2 Branch and delivery strategy

Ask for missing branch decisions even when a report mentions a baseline branch; the implementation target may differ.

| Decision | Options / default |
| --- | --- |
| Base branch | Existing target branch; verify rather than assuming `main`, `master` or `production`. |
| Working branch | Reuse an explicitly designated implementation branch or create a new branch from the agreed base. Suggested name: `fix/gap-implementation`. |
| Delivery | Local commits only, push a branch, or push and open PR(s). |
| PR grouping | Default: one PR for the full approved scope. Alternatives: one PR per priority group, module, or explicitly approved phase. |
| Multi-PR sequencing | Stacked PRs or sequential PRs after merge, as agreed. Never assume permission to merge. |
| Commit convention | Use existing repository convention; otherwise `fix(scope): ...` / `feat(scope): ...` with the task ID. |
| PR status | Draft or ready for review, as requested. Default to ready only when verification gates pass. |

Explain that one PR still contains multiple small commits. Recommend it for a bounded set of changes and recommend priority-group PRs when review size, deployment risk, migrations, or release cadence make separate delivery useful. Do not split the PR without agreement.

Verify remotes, repository access, branch existence, HEAD, clean/dirty state and permissions. Never commit directly to a protected/default/release branch unless explicitly authorized and permitted. Never force-push, reset, rewrite existing commits, discard changes, or merge PRs without explicit permission. Do not silently switch away from a dirty worktree. Offer a separate branch/worktree when safe; preserve user changes.

### 2.3 Agents and subagents in local environments

Ask which actual available model and reasoning effort to use for each role. Allow one default model with role-specific overrides. Ask whether exploration and analysis should share a model and whether independent read-only agents may run concurrently. Ask about preferred agent runner, worktree isolation, and browser/computer-use tools only when the environment supports those choices.

| Role | Responsibility |
| --- | --- |
| Lead / orchestrator | Own task order, decisions, scope, report status, commits, integration and PRs. |
| Exploration subagent | Inspect project structure and current source, map dependencies, and identify the minimum context for the next task. |
| Analysis / planning subagent | Revalidate findings, refine unclear tasks, assess risk and dependencies. Use distinct frontend/backend roles where useful. |
| Implementation subagent | Implement exactly one task within its allowed files and behavior. |
| Review subagent | Independently inspect the diff, security, maintainability, scope and acceptance criteria. |
| Testing subagent | Run targeted tests, add or update regression tests within scope, reproduce edge cases and report evidence. |
| Browser / computer-use subagent | Verify real UI workflows, desktop/mobile layouts, state transitions, keyboard behavior and visual regressions in a safe environment. |
| Final verification subagent | Check cumulative changes and full regression coverage independently, where available. May reuse the testing/review roles. |

Example configuration: a strong reasoning model for analysis/review, a small model for implementation, and a testing or browser-capable model for independent verification. Model names, effort labels and tool access are runner-specific; never claim a requested model is available without checking.

Remote GitHub execution may support fewer roles. Use available agents where authorized; otherwise perform the roles sequentially in the current agent. Record which requested capabilities were unavailable and what substitutions were actually made. Do not misrepresent self-review as independent review. Do not skip testing because subagents are unavailable.

Parallelism is limited to compatible read-only exploration, review or verification of the current task. No concurrent implementation of different tasks, even when the gap report marks them parallel-safe. The lead agent serializes edits and commits. A testing agent that needs to edit tests must coordinate with the implementation agent so there is only one writer at a time.

### 2.4 Example consolidated setup message

Adapt this example to ask only unanswered questions:

> Which repository and base branch should I use, and should I reuse an existing working branch or create a new one? Which gap reports and scope should I execute? I recommend one PR with a separate tested commit per task; do you prefer one PR or one per priority group? For local subagents, which models and reasoning effort should I use for exploration, analysis, implementation, review, testing and browser/computer use? You can specify one default with overrides. Here are the new-feature proposals that need your approval: [grouped list with task IDs, benefits, workflow impact and dependencies].

Explicit permission to implement a report is not automatically permission to implement every proposed feature, push to a remote, open a PR, merge, deploy or alter production data. Follow the agreed delivery scope. Do not ask for the same approval twice.

## 3. Establish the baseline and resume safely

Before modifying application code:

1. Read all applicable repository instructions (`AGENTS.md`, `CLAUDE.md`, contribution rules), README, manifests, CI workflows, test configuration, migration/configuration conventions and the selected reports.
2. Confirm current branch, commit, working-tree changes, staged files, remote and agreed target branch. Create/switch branches only when safe and authorized.
3. Inspect report baseline revisions, task IDs, priorities, approval states, dependencies, existing completion notes and relevant Git history. A stale report is guidance, not proof that a defect still exists.
4. Discover actual project commands for formatting, lint, type checking, build, unit, integration, E2E and browser tests. Use the project's existing package manager and tooling; do not replace them unnecessarily.
5. Run suitable baseline checks in a safe environment. Record exact commands, exit status, known failures, missing prerequisites and test data constraints. Distinguish pre-existing failures from regressions introduced later.
6. Confirm the environment can verify each high-risk task. Use local or authorized test data, not live user data. Do not run destructive migrations, access secrets or deploy without separate authorization.
7. Create the implementation queue and progress section in the existing reports. Preserve old findings, IDs, priorities, evidence and user notes. If reports cannot be edited, create an agreed companion progress file or provide a patch; explain the limitation.

For continuation, reconcile report statuses against actual source, commits and tests. Recheck tasks marked `Done` when evidence is missing or later changes may have invalidated them. Do not duplicate an already implemented change. Mark a task `Already satisfied` only with current evidence and distinguish it from a new implementation commit.

## 4. Task inventory and live progress

Use stable report IDs (such as `FE-001`, `BE-001`). If a task has no ID, assign a stable one without renumbering existing IDs. If one finding is too large for a small model, split it into bounded subtasks (for example `BE-010.1`, `BE-010.2`), each with its own acceptance criteria and commit. The parent is complete only when all required subtasks and the integrated outcome are verified.

Maintain an execution index across frontend and backend reports. Shared changes should have one implementation owner and linked references, not duplicated fixes.

```markdown
## Implementation progress

- Base branch / starting revision: ...
- Working branch: ...
- Scope and approvals: ...
- PR strategy: Single PR / Priority-group PRs / Other
- Baseline checks and known failures: ...
- Current task: ...
- Next ready task: ...

| Order | ID | Priority | Type | Depends on | Status | Commit / evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | BE-001 | P0 | BUG | None | Open | Pending |
| 2 | FE-004 | P1 | WORKFLOW-GAP | BE-001 | Open | Pending |
```

Use real IDs, not these examples. Keep status values consistent with the original report, extending them only where necessary:

- `Open` / `Needs verification`: not yet completed.
- `Approval pending`: requires user approval; not eligible to implement.
- `In progress`: current task under implementation or verification.
- `Verified / Commit pending`: all required task checks passed, but no successful commit yet.
- `Done`: task verified and committed; record the actual commit reference in the log or subsequent report checkpoint.
- `Already satisfied`: source and verification show the requirement was met before this run.
- `Blocked` / `Partial`: explain remaining work, failed checks, prerequisite and next action; not a successful task.
- `Deferred` / `Rejected` / `Superseded`: explain the decision and approval/evidence where applicable.

Update the progress index and affected task entry throughout execution, especially after verification, blockers and commits. Include report updates in the corresponding task commit where possible. Do not try to embed a commit's own hash in its contents; capture the hash after committing, then persist it in the next task commit or a final documentation-only checkpoint commit. Clearly distinguish these checkpoints from implementation commits. Never amend verified task commits just to add their hashes.

## 5. Priority and execution order

Use the report's priority definitions: P0 Critical, P1 High, P2 Medium, P3 Low. Preserve original priorities unless current evidence supports a documented adjustment; explain any change.

Default sequence across all in-scope reports:

| Stage | Work |
| --- | --- |
| 0 | Baseline verification and prerequisites. |
| 1 | P0 existing fixes, security, integrity, recovery and blocked core workflows. |
| 2 | P1 existing fixes. |
| 3 | P2 existing fixes. |
| 4 | P3 existing fixes. |
| 5 | Approved essential new features, highest priority first. |
| 6 | Approved optional new features, highest priority first. |
| 7 | Full cumulative regression and delivery checks. |

Existing fixes include defects, security issues, broken/incomplete existing workflows, UX problems, performance issues, necessary technical debt, testing and operational gaps. A genuinely new capability is a feature even if classified as essential. Do not rename a feature as a fix to bypass approval.

Use a dependency graph, not just a sorted priority list. If a lower-priority foundation is necessary for a higher-priority fix, complete the smallest prerequisite first and document the exception. If a new feature is truly required to repair an existing workflow, explain the dependency and obtain approval before implementing it out of order. Do not use dependencies as a reason to bring forward unrelated features. Resolve dependency cycles by splitting shared foundations or seeking a design decision.

For tasks of equal priority and eligibility, prefer those that unblock other work, reduce data/security risk, or restore important user journeys. Keep the agreed scope: frontend-only does not authorize backend changes; local-storage-only does not authorize adding a server.

When a high-priority task is blocked, attempt bounded diagnosis and record the blocker. Do not quietly skip it or work on dependent tasks. Continue only with unrelated ready tasks if the user has authorized such deferrals or the agreed scope permits it, and the workspace contains no uncommitted implementation edits from the blocked task. Report explicitly that the highest-priority item remains unresolved. Otherwise stop at the blocker and request the missing prerequisite/decision.

## 6. The mandatory one-task implementation loop

Apply this entire loop to every fix, feature and regression repair. The next task cannot start until the current task has a successful verified commit, is already satisfied with evidence, or is explicitly set aside according to the blocker rules. Do not batch several independent tasks into one change or commit.

### A. Select and revalidate

- Select the highest-priority ready task from the agreed queue and confirm dependencies, approval and scope.
- Read the task's expected behavior, evidence, relevant files/symbols, boundaries, acceptance criteria and verification steps.
- Inspect current source and tests. Reproduce the failure or establish the missing capability before changing it, where practical.
- If the report is stale, update the finding with evidence. If already satisfied, verify and record it without creating unnecessary code changes.
- Mark the task in progress. Explain what is being implemented and which checks will prove completion.

### B. Implement the smallest complete change

- Assign exactly one task to the implementation agent with bounded file context and explicit non-goals.
- Use existing architecture, design system, components, data contracts, authorization and testing conventions. Avoid speculative abstractions and unrelated cleanup.
- Preserve public interfaces, compatibility, working workflows and user data unless the task explicitly authorizes changing them.
- Include relevant failure handling, validation, accessibility, state cleanup, concurrency and recovery behavior.
- Add or update regression tests as part of this same task when practical. A failing reproduction test before the fix is preferred where the existing tooling permits it.
- If the work expands beyond the task, stop expanding, refine/split it and obtain approval for material scope changes.

### C. Test the task properly

Run targeted checks relevant to the change and the report's acceptance criteria. Examples are not assumed commands; discover real commands from the repository.

| Change | Minimum relevant verification |
| --- | --- |
| Frontend UI / workflow | Targeted component tests where available; actual browser interaction for changed flows; loading, empty, failure, retry, keyboard and responsive states as applicable. |
| API / service | Unit and integration/contract checks; validation, authorization, normal and failure paths, side effects and data consistency. |
| Database / migration | Safe test database, migration/compatibility and recovery strategy, constraints, transaction and integrity checks. |
| Background job | Status transitions, progress, result propagation, failures, retry, cancellation where supported, idempotency, reload/navigation and cleanup. |
| Auth / permissions | Positive and negative role/tenant tests, direct API access checks, session behavior and unauthorized actions. |
| Performance | Reproduce comparable baseline and post-change measurements; report actual method and results. |
| Tooling / configuration | Relevant build, lint, typecheck, CI/config validation and reproducible execution. |

Run applicable lint, formatting checks, type checking and build checks before committing each task, using scoped checks where the project supports them. Run broader checks immediately when a shared contract, schema, global component or foundational behavior changes. A skipped check must have a concrete reason and must not be represented as a pass.

### D. Review and independently verify

- Inspect the actual diff and changed files, not just the implementation agent's summary.
- Match each acceptance criterion to observed evidence. Check scope creep, secrets, unintended generated files, data-loss risks, permissions, error handling, tests and compatibility.
- Use the selected review/testing/browser agents where available. A test agent should report actual commands, observations and failures, not merely approve code based on a description.
- If a check fails, remain on the same task. Diagnose whether it is introduced, pre-existing or environmental. Fix introduced problems and rerun the relevant checks. Do not suppress a failure by weakening tests or changing CI thresholds.
- Do not mark the task verified when a required acceptance criterion cannot be checked. Use `Partial` or `Blocked`. Any exception allowing an incomplete verification commit requires explicit user approval and a clear non-complete status; such a commit is not a verified task commit.

### E. Update the report, commit and confirm

Only after the task's required verification gate passes:

1. Update the task entry with actual changes, criteria results, commands and remaining limitations. Mark completion conditional on the pending Git commit. The committed report may say the task is done as of that commit; if the commit fails, restore the live status to `Verified / Commit pending`.
2. Inspect the staged and unstaged diff, and stage only files belonging to the current task, its tests and progress updates. Do not use indiscriminate staging when unrelated files are present.
3. Create one task-specific commit. Follow existing convention and include the task ID where compatible.
4. Verify the commit succeeded, record its actual hash and check the resulting worktree. Ensure no current-task changes were accidentally omitted.
5. Persist the post-commit progress state and select the next eligible task. If the commit fails, do not start the next task until the Git problem is resolved or the task is explicitly deferred safely.

Example commit messages:

```text
fix(viewer): preserve document selection during reload (FE-014)
fix(jobs): return live job progress and final result (BE-022)
feat(studio): add approved document comparison flow (FE-031)
test(auth): cover cross-role access regressions (BE-040)
docs(gaps): finalize implementation verification and commit index
```

Do not squash per-task commits locally by default. Do not amend unrelated commits. If the repository uses a squash-merge policy, preserve the individual branch commits during implementation and explain that the final merge policy is controlled by the repository/user.

## 7. UI, workflow and browser verification

Frontend changes must be evaluated as real interactions, not just visual snapshots or a passing compile. For each relevant task, test the actual role and route in a local or authorized test environment, including data setup and expected results.

- Verify the entire affected flow from entry point to completion; check action labels, placement, navigation, dialogs, input validation, confirmation and feedback.
- Check desktop and narrow viewports, overflow, focus, keyboard interaction and accessible labels where relevant. Preserve user-approved visual conventions unless the task calls for a redesign.
- For loading or background operations, check immediate acknowledgement, truthful progress/status, duplicate-click protection, failure and retry, navigation/reload recovery where supported, and automatic display of the final result. Never fabricate percentage progress when the backend cannot report it. Do not add cancellation unless the underlying operation supports it safely.
- Check that state changes actually persist and remain correct after refresh, route changes and role changes where relevant.
- Use screenshots or traces as supporting evidence when useful and permitted. Avoid capturing sensitive records or credentials. Do not claim visual verification without real browser/computer-use evidence.

If a real browser is unavailable, use available automated component/E2E checks and mark the unverified visual/interaction criteria. Do not treat a screenshot, source review or build as a substitute for mandatory browser verification. Ask for the missing capability if it blocks completion.

## 8. Worker assignment templates

The lead agent should provide a compact task packet rather than dumping both reports into every small model's context. All placeholders below must be replaced with actual project information.

### 8.1 Exploration / analysis packet

```text
Role: Exploration and analysis
Repository / revision: [actual]
Current task: [ID, type, priority, expected behavior]
Constraints: [scope, project rules, approved decisions]
Read: [specific files, symbols, relevant tests and contracts]

Revalidate the finding against current source. Identify root cause, dependencies,
minimum safe change boundary, relevant acceptance criteria and exact verification
commands. Flag stale findings and unclear business decisions. Read only; do not edit,
commit or begin implementation. Return evidence and unresolved assumptions.
```

### 8.2 Implementation packet

```text
Role: Implementation worker
Repository / branch / starting revision: [actual]
Task: [one ID, title, type and priority]
Approval and dependencies: [actual status and completed prerequisites]
Problem and evidence: [verified current behavior]
Expected behavior: [normal, failure and recovery paths]
Read first: [paths, symbols, contracts and tests]
Allowed change boundary: [files/modules, proposed additions]
Preserve / out of scope: [explicit boundaries]
Implementation steps: [small concrete steps]
Acceptance criteria: [observable checks]
Verification commands: [actual commands and manual steps]

Implement only this task. Inspect the actual source before edits. Add or update
relevant tests. Run the assigned checks and report changed files, exact commands,
results, assumptions and blockers. Do not begin another task, commit, push or open
PRs unless the lead has explicitly delegated that operation. Do not claim success
without verification. Escalate unexpected scope expansion or conflicting contracts.
```

### 8.3 Review / testing / browser packet

```text
Role: [review / automated testing / browser verification]
Task and starting revision: [actual]
Changed files / diff: [actual]
Acceptance criteria and regression scope: [actual]
Environment and test data: [safe authorized setup]
Checks and flows: [commands, route, role, inputs, expected result]

Verify independently of the implementation summary. Return pass/fail/not-run for
each criterion, commands and exit codes, actual observations, regressions, and
limitations. For UI flows, use the browser when available and record observed
interaction results. Do not silently fix unrelated issues, weaken tests, mark the
report done, commit or push. Coordinate with the lead before any test-file edits.
```

## 9. Task completion evidence

Append a completion record to each original report task. Keep the original problem and instructions so future agents can understand why the change exists.

```markdown
#### Implementation record
- Status: Done / Blocked / Partial / Already satisfied
- Implemented on branch: [actual]
- Starting revision: [actual]
- Commit: [actual hash, recorded after commit; pending if not committed]
- Change summary: [what changed and why]
- Changed files: [relative paths]
- Acceptance criteria: [each with pass/fail/not-run and evidence]
- Automated checks: [command, exit status, result]
- Browser/manual checks: [environment, role, route, steps, observed result]
- Review: [actual reviewer or lead self-review]
- Baseline failures / limitations: [actual]
- Follow-up IDs: [if any]
```

A task's status must match reality. Do not count pre-existing satisfied tasks as newly implemented. Do not count tests that were merely written as tests that passed. Record agent roles and model names only when actually used and known.

## 10. Handling failures, unexpected findings and blockers

- Keep the current task active while fixing regressions or correcting failed acceptance criteria. Rerun affected checks after edits.
- If an unrelated pre-existing defect is discovered, add a new finding with evidence, priority, dependencies and approval requirement. Insert it into the queue only if it belongs to the agreed scope. Do not expand the PR with unapproved features or unrelated work.
- If a newly discovered security/data-integrity issue makes continued work unsafe, contain the risk within authorized scope or stop and escalate. Do not expose credentials or sensitive records in reports or PRs.
- For missing dependencies, credentials, test data, access, model or browser capability, state what is blocked and what can still be verified. Ask only for the missing requirement. Never use production as a substitute test environment.
- If a task cannot finish, preserve its work safely with an agreed strategy. Do not silently discard it, stage it with another task, or use a partial commit as proof of completion. Do not continue unrelated implementation with mixed uncommitted changes.
- If tools cannot commit/push/open PRs, produce the actual edits and available verification results when possible, and state exactly which delivery operations remain unperformed. Never fabricate a commit or PR.

## 11. PR strategies

### A. Single PR (default)

Use the agreed working branch for the full approved implementation. Make a separate tested commit for each task as it completes. Update the same branch throughout. Open one PR after the cumulative verification phase, unless the user requests an earlier draft. Do not open a PR per task or squash the branch into one commit.

### B. One PR per priority group

Use a separate branch/PR for each agreed priority batch, in execution order. A batch must contain only its intended scope plus explicitly documented prerequisites. For fixes-first execution, use P0 fixes, P1 fixes, P2 fixes, P3 fixes, then approved essential and optional feature batches by priority, omitting empty groups. Do not let a feature's P0 label bypass the fixes-first rule.

Within every batch, still implement, test, verify and commit one task at a time. Run integration/regression checks for that batch before opening its PR.

If sequential PRs depend on earlier merges, use the merged revision as the next base only after the merge is actually confirmed. If merges are not yet authorized or available, use explicitly agreed stacked PRs with the correct predecessor branch as base, or stop at the dependency. Never create duplicate-diff PRs from an outdated base. Do not claim to merge or automatically merge without authorization. After the final batch, verify cumulative changes on the integrated branch or an authorized integration workspace; if integration cannot be tested, state that limitation.

### C. Module or phase PRs (only if agreed)

Group by the approved boundaries, preserving dependency order, individual task commits and the same per-batch and cumulative gates. If a cross-layer task spans modules, avoid splitting it into nonfunctional halves. Use a safe contract prerequisite and linked frontend/backend tasks when appropriate.

For all strategies: confirm the base/head, inspect the final diff for accidental changes, push only when authorized, use CI where available, and report actual PR status and links. Do not assume opening a PR means it has merged or CI passed. Do not deploy as part of this skill unless separately authorized.

## 12. Final comprehensive verification

After every approved task has been processed and before declaring the implementation complete, run a separate cumulative verification pass. Do not rely solely on the earlier task-by-task checks; later commits may have broken earlier fixes.

1. Reconcile every in-scope report ID with actual status, acceptance evidence and commit history. Identify unresolved items, unapproved features and missing checks.
2. Run the project's applicable full formatting/lint, typecheck, build, unit, integration, contract and E2E suites in a safe environment. Record actual commands and results. Compare failures with baseline and investigate any new failure.
3. Verify cross-layer integration, role-based access, key business workflows, data persistence, navigation, recovery and long-running jobs where relevant. Revisit previously fixed paths and approved feature flows.
4. Perform actual browser/computer-use checks on affected UI workflows and relevant viewports where required and available. Review visual consistency and state transitions. Use the final verification subagent independently where supported.
5. Inspect the complete diff from the agreed base; check for accidental scope expansion, secrets, unnecessary dependencies, untracked generated files, missing migration/config/docs updates and user changes accidentally included.
6. If a regression or acceptance failure is found, create a linked regression task (for example `REG-001`), implement only that fix, test it, review it, update the report and commit separately. Then rerun affected checks and repeat the cumulative gate. Do not combine all regression fixes into an unreviewed final commit.
7. Finalize the report progress index, including actual task commits, test results, known baseline failures, deferred items and unresolved blockers. If necessary, commit this documentation-only checkpoint separately, with no unrelated code changes.
8. Verify branch/worktree state and agreed PR grouping. If a PR was already open, update it within the authorized scope. If CI fails, inspect the failure and follow the same one-task loop for fixes. Reverify before claiming a green final state.

Do not endlessly retry an unavailable external dependency or pretend it passed. Stop at a genuine blocker with exact evidence and explain the next required action. The project is fully verified only when the required gates actually pass; otherwise distinguish implementation complete from verification incomplete.

## 13. Delivery and final response

Keep the final response concise but factual. The report files contain the full implementation details. Include:

- Repository, base/working branch and delivery strategy actually used.
- Counts of tasks newly verified and committed, already satisfied, blocked/partial, deferred, and features awaiting approval. Separate fixes from new features.
- Report paths and important completed changes grouped by priority or module.
- Actual test/build/browser results and any baseline failures or checks not run.
- Individual commit references or the report's commit index; actual PR URL(s) if created.
- Any unexpected design/implementation decisions, limitations, scope changes, and the next action for unresolved work.

Do not claim all tasks are complete while any required item remains blocked or only partly verified. If a PR was requested but could not be created, explicitly state that it was not created and why.

## 14. Completion checklist

- [ ] Repository, base branch, working branch, reports and scope confirmed.
- [ ] Local agent/subagent model and effort choices collected or availability limitations documented.
- [ ] PR strategy agreed; single PR used by default when PR delivery is authorized and no alternative selected.
- [ ] Baseline checks and pre-existing failures recorded.
- [ ] New-feature approvals collected together; unapproved items not implemented.
- [ ] Highest-priority fixes executed before features, with dependency exceptions documented.
- [ ] One task at a time; no overlapping implementation work or mixed task commits.
- [ ] Each completed task independently checked where possible, verified against acceptance criteria and committed before the next task.
- [ ] Reports updated continuously with task status, evidence, commit index and remaining work.
- [ ] Final cumulative regression, cross-layer and relevant browser checks run or explicitly blocked.
- [ ] Every discovered implementation regression fixed, tested, committed separately and reverified, or accurately reported unresolved.
- [ ] Final branch, diff, worktree, PR base/head and authorized delivery verified.
- [ ] Actual commit/PR links and test results reported; no unverified success claims.

The governing rule is simple: one task, one complete verification cycle, one task commit, then the next task. The final PR is a collection of verified changes, not a collection of unfinished attempts.
