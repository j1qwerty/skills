---
name: app-test-verification
description: App test verification for approved project work.
---

<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJ0ZXN0LXYyLTEiLCJ0ZXN0LXYyLTIiLCJ0ZXN0LXYyLTMiXSwibm90ZXMiOnsidGVzdC12Mi0xIjoiIiwidGVzdC12Mi0yIjoiIiwidGVzdC12Mi0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Test plan and executable evidence

Inspect project stack, existing test tooling, README/AGENTS.md and approved acceptance/scenario IDs. Create or update a concise test matrix with ID, role, prerequisites, steps, expected result, actual result, evidence and status. Use existing unit/integration/browser tooling; add focused tests only within approved scope.

### Risk-based regression and environment

Use synthetic isolated fixtures, test denial paths, transitions, duplicate submissions, reload/storage, recovery and API contracts where applicable. Run relevant checks locally; distinguish pass/fail/skipped/blocked and record commands, commit and environment. Do not trigger hosted CI or destructive production operations without approval.

### Delivery format

Default to a Markdown test report in the agreed docs location, with machine-readable test output or screenshots when available. Link failing cases to exact files/reproduction and separate unexecuted checks from observed results.

<!-- skills-review:v2:end -->


<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJ0ZXN0LTEiLCJ0ZXN0LTIiLCJ0ZXN0LTMiXSwibm90ZXMiOnsidGVzdC0xIjoiIiwidGVzdC0yIjoiIiwidGVzdC0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Risk and acceptance matrix

Map requirement/scenario IDs to roles, normal/negative paths, transitions, permissions and persistence. Prioritize data loss, authorization and core business workflow risks.

### Actual test execution

Use isolated fixtures for unit, integration, contract and browser tests as appropriate. Verify UI outcomes and persisted state; distinguish passed, failed, skipped and unavailable with exact commands and evidence.

### Safe regression and CI

Run safe local checks by default; hosted CI only if approved. Never use real data or destructive production tests; record blockers and repro steps.

<!-- skills-review:v1:end -->


# App test verification

## Purpose

An executable verification specialist complements gap reports.

## Draft status

Proposed skill skeleton for review, not a finalized or installed skill. Apply only reviewed additions and consolidate after approval.

## Boundaries

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.
