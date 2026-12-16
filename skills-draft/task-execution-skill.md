---
name: task-execution
description: Execute assigned tasks using a persistent temporary checklist, continuous progress tracking, final verification, and a separate report of useful findings. Use for multi-step tasks, implementations, fixes, reviews, and project updates.
---

# Task execution

## 1. Create and maintain a task tracker

Before starting any work, create `TASK_TRACKER.tmp.md` in the working directory. If a tracker already exists for this task, read it and resume it instead of creating another. Do not overwrite an unrelated tracker. If the working directory is read-only, use an accessible temporary workspace.

Copy these instructions to the top of the tracker:

> Record all tasks before execution. Update the tracker immediately after each task or status change. Add newly discovered tasks as they arise and continue executing all in-scope tasks. After implementation, revisit every task individually, verify and test it, fix any issues, and retest. Record useful findings and recommendations in a separate Markdown report. Read this tracker again before resuming work or handing it off.

- Break the request into actionable tasks, including review, implementation, testing, documentation, and final verification where relevant. Record requirements, constraints, priorities, dependencies, and acceptance criteria.
- Give each task a stable ID. Use statuses: `Pending`, `In progress`, `Completed`, `Blocked`, and `Verified`. Record relevant files, changes, test results, and blockers against each task. Mark a task completed only when its deliverable exists; mark it verified only after the applicable checks pass.
- Read the tracker before starting the next task and after any interruption or context reset. Keep it current throughout the work, not just at the end. Use a shared tracker if multiple agents are working on the same task.

## 2. Execute the tasks

- Inspect the relevant existing work, documentation, instructions, and dependencies before changing anything. Preserve existing user changes and agreed requirements. Check the starting state and distinguish pre-existing failures from new regressions.
- Work in dependency and priority order. Complete, check, and record one logical task before moving to the next. Add newly discovered work to the tracker immediately; include necessary fixes and missing steps that affect the requested outcome.
- Continue until every in-scope task is verified or genuinely blocked. If blocked, record the reason, attempt safe alternatives, and continue independent tasks. Ask for clarification only when a material decision or required access cannot be resolved safely.
- Keep changes focused. Do not implement unrelated features, redesigns, or breaking changes without approval. Record them in the findings report instead. Do not bypass permissions, expose secrets, or perform unauthorized destructive actions.
- Follow project-specific instructions for branches, commits, dependencies, and deployment. Do not enable automatic CI on every commit unless explicitly requested; prefer opt-in triggers when configuring CI.

## 3. Record useful findings

Create or update `USEFUL_FINDINGS.md` in the working directory whenever you discover something worth reporting. Keep it separate from the temporary tracker. Include:

- Missing or valuable core features, workflows, UI/UX improvements, API changes, and database or architecture improvements.
- Bugs, security and privacy risks, data integrity issues, performance, accessibility, reliability, maintainability, deployment, and future compatibility concerns.
- Missing tests, documentation, monitoring, backups, or other safeguards that could cause future issues.

For each finding, record its priority (`Critical`, `High`, `Medium`, or `Low`), relevant location or evidence, impact, recommended action, and status (fixed during this task, recommended, or blocked). Distinguish confirmed issues from possible risks. Avoid speculative or cosmetic suggestions with little practical value, and never include secret values.

Fix issues necessary to complete the assigned scope safely. Report unrelated improvements or risks rather than silently expanding the scope. Escalate serious risks promptly. If no useful findings arise, state that in the final report; an empty findings file is unnecessary.

## 4. Verify everything again

After completing implementation, reread the original request and tracker. Revisit every task individually, compare the actual result with its acceptance criteria, and inspect the final changes for missing requirements, regressions, unintended changes, and inconsistencies.

Run appropriate checks for the work: functional and edge-case tests, integration or regression tests, build, lint, type checks, security or permission checks, and UI checks where applicable. For non-code work, verify accuracy, completeness, consistency, and deliverables.

Fix failures and omissions, add any new tasks to the tracker, and repeat the affected checks and final review until all required checks pass or remaining failures are documented as blockers. Do not claim a check passed if it was not run. Record unavailable checks and remaining blockers with reasons.

## 5. Final handoff

Report completed work, verification results, relevant files, unresolved tasks, blockers, important assumptions or decisions, and useful findings. Link or identify `USEFUL_FINDINGS.md` if created, highlighting critical and high-priority items. Include commit or PR references if applicable.

Keep the temporary tracker available until final verification and handoff are complete. Do not commit it unless requested. Remove it only if no work needs to resume and deletion is appropriate; otherwise retain it and report its location. Preserve the findings report as a deliverable.
