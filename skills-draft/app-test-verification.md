---
name: app-test-verification
description: Plan, execute and report risk-based application tests with requirements traceability and actual runtime evidence.
---

# App test verification

## Plan

Inspect actual stack, README/AGENTS.md, existing test tools, scope, acceptance/scenario IDs, roles, environment and branch/commit. Confirm authorized test scope. Prioritize data loss, authorization and core workflows; select suitable unit, integration, contract, browser/device and regression checks. Use existing tools; add focused tests only within scope. Safe local checks by default; hosted CI/remote tests and destructive/production operations require approval.

## Execute

Use isolated synthetic fixtures and reproducible starting state. Cover normal and negative paths, role/record/tenant denial, protected fields, transitions/approvals, duplicate submission, validation, persistence/reload/migration, failure/retry/recovery, API contracts and relevant responsive/keyboard flows. Verify actual UI outcome and stored state, not clicks or test existence. Never use real sensitive data. Record exact commands, environment, revision, exit/output and evidence; distinguish pass, fail, skipped, blocked, static-only. No invented results.

## Report

Maintain a concise Markdown test report in agreed docs location:

| ID / requirement | Role / prerequisites | Steps | Expected | Actual | Status / evidence |
|---|---|---|---|---|---|

Link screenshots/logs or machine-readable output when available; failures include repro, affected files and risk. Re-run failed/affected checks after authorized fixes. Report coverage, remaining risks and unexecuted commands, not a blanket pass. For audit-only findings use gap-report; for implementation use gap-implementation; for CI policy use project-init.
