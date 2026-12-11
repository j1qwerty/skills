# Gap implementation: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: GAP-REPORT-SKILL.MD, code-skill.md, react-pnpm-skill.md

## Existing assessment / scope

One-task loop, dependency ordering, atomic commits and final regression already exist. Clarify CI and phase boundaries rather than rewriting.

## Avoid / rejected candidate

Do not introduce concurrent implementation or bypass feature approval.

## Candidate additions

### gap-implementation-1: Opt-in CI

Priority: High

Reason: Each atomic commit must not automatically start hosted CI.

Proposed text: Prefer safe local checks. Do not add or trigger hosted CI by default; use manual dispatch or explicit release tags. If [CI] commit gating is chosen, explain that normal pushes may still create skipped runs. Run a final CI pass only if authorized.

### gap-implementation-2: Phase and migration guard

Priority: High

Reason: Report scope can conflict with deferred backend work.

Proposed text: Respect the approved phase and storage. Treat real API integration, schema migration affecting existing data, or new services as separate decisions. Use compatible migrations, backups or safe synthetic fixtures and verify persistence/rollback where applicable.

### gap-implementation-3: Verification handoff

Priority: Normal

Reason: Existing final regression can link back to acceptance IDs.

Proposed text: For each task record actual commands/results, acceptance IDs, affected roles and persisted workflow outcome; distinguish locally verified, CI-verified and blocked items. Keep report and commit evidence synchronized.
