---
name: task-execution
description: Execute assigned tasks using a persistent temporary checklist, continuous progress tracking, final verification, and a separate report of useful findings. Use for multi-step tasks, implementations, fixes, reviews, and project updates.
---

# Task execution instructions

## 1. Track tasks

Before starting, create `TASK_TRACKER.tmp.md` in the working directory or an accessible temporary workspace. Resume an existing tracker for the same task. Never overwrite an unrelated tracker.

Copy these instructions to the top of the tracker.

- List all tasks, requirements, constraints, priorities, dependencies and acceptance criteria.
- Assign task IDs and statuses: `Pending`, `In progress`, `Completed`, `Blocked`, `Verified`.
- Include implementation, review, testing, documentation and verification tasks as applicable.
- Update the tracker immediately after each task, status change or discovery. Record changes, affected files, test results and blockers.
- Read the tracker before each new task, after interruptions, context resets and agent handoffs.
- Use a shared tracker when working with multiple agents.

## 2. Execute tasks

- Inspect relevant code, documentation, dependencies, instructions and existing issues before making changes.
- Preserve user changes and agreed requirements. Distinguish existing failures from new regressions.
- Work in priority and dependency order. Complete, check and record each task before starting the next.
- Add newly discovered required tasks to the tracker and execute them.
- Continue until all in-scope tasks are verified or genuinely blocked.
- Document blockers, attempt safe alternatives and continue independent tasks. Ask questions only when necessary.
- Fix in-scope issues. Report unrelated improvements instead of expanding scope without approval.
- Avoid unauthorized destructive actions, breaking changes, permission bypasses and secret exposure.
- Follow project-specific instructions. Keep CI opt-in unless explicitly requested otherwise.

## 3. Record useful findings

Create or update `USEFUL_FINDINGS.md` whenever meaningful issues, risks or improvements are discovered, including:

- Missing core features and workflow improvements.
- UI/UX, accessibility, API, database and architecture improvements.
- Bugs, security, privacy and data integrity issues.
- Performance, scalability, reliability, maintainability and compatibility concerns.
- Missing tests, documentation, backups, monitoring and deployment safeguards.

For each finding, record priority, location, evidence, impact, recommended solution and status (`Fixed`, `Recommended`, `Blocked`).

Distinguish confirmed issues from potential risks. Escalate serious risks promptly. Avoid unnecessary suggestions and never record secrets.

## 4. Verify everything again

After completing all tasks:

- Reread the original requirements and tracker.
- Revisit every task individually against its acceptance criteria.
- Check for omissions, regressions, inconsistencies and unintended changes.
- Run applicable functional, edge-case, integration, regression, build, lint, type, security, permission and UI checks. For non-code tasks, verify accuracy, completeness and consistency.
- Add discovered issues to the tracker, fix them and repeat verification until all required checks pass or remaining blockers are documented.

Mark tasks `Completed` only after implementation and `Verified` only after successful checks. Never claim unperformed tests passed. Document failed or unavailable checks.

## 5. Final handoff

Report completed tasks, verification results, affected files, blockers, unresolved tasks, assumptions, decisions and useful findings. Include commit or PR references where applicable.

Link `USEFUL_FINDINGS.md` and highlight critical and high-priority findings. If there are no findings, state so without creating an empty file.

Retain the tracker until verification and handoff are complete. Do not commit it unless requested. Remove it only when no further work needs to resume and deletion is appropriate; otherwise retain it and report its location. Preserve the findings report.
