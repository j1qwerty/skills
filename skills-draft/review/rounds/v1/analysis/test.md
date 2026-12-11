# App test verification: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: GAP-REPORT-SKILL.MD, gap-implementation-skill.md, demo-scenarios-docs.md

## Existing assessment / scope

An executable verification specialist complements gap reports.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### test-1: Risk and acceptance matrix

Priority: High

Reason: Coverage should reflect workflows, not only line counts.

Proposed text: Map requirement/scenario IDs to roles, normal/negative paths, transitions, permissions and persistence. Prioritize data loss, authorization and core business workflow risks.

### test-2: Actual test execution

Priority: High

Reason: Written tests are not proof they passed.

Proposed text: Use isolated fixtures for unit, integration, contract and browser tests as appropriate. Verify UI outcomes and persisted state; distinguish passed, failed, skipped and unavailable with exact commands and evidence.

### test-3: Safe regression and CI

Priority: Normal

Reason: Testing must not alter production or run hosted CI unasked.

Proposed text: Run safe local checks by default; hosted CI only if approved. Never use real data or destructive production tests; record blockers and repro steps.
