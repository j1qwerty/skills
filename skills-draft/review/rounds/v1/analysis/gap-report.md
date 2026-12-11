# Gap report: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: new-project-scope-skill.md, react-pnpm-skill.md, skills-draft/design.md, gap-implementation-skill.md

## Existing assessment / scope

Existing evidence, priority, task template and feature approval rules are robust. Audit scope needs active-phase clarity.

## Avoid / rejected candidate

Do not classify every postponed feature or backend as a defect.

## Candidate additions

### gap-report-1: Audit the active phase

Priority: High

Reason: Frontend-only projects intentionally defer a server.

Proposed text: Record approved phase, storage, integrations and explicit exclusions in report baseline. Do not list intentionally deferred backend implementation as a defect; report local data integrity and simulated permission limitations separately.

### gap-report-2: Local persistence and shared UI checks

Priority: Normal

Reason: Existing audit checklist can be more specific.

Proposed text: Check schema version upgrades, transactions, duplicate IDs, reload persistence, quota/error recovery, safe reset, and design.md's overlay, collection controls, focus and responsive states when applicable. Include actual evidence and a reproduction.

### gap-report-3: CI and test evidence

Priority: High

Reason: Audit and implementation must not trigger expensive CI by default.

Proposed text: Use safe existing local checks; hosted CI only when requested or approved. List code-inspected, runtime-verified, unverified and blocked findings separately with exact test commands and results.
