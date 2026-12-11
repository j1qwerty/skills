# GitHub CI setup: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, gap-implementation-skill.md, netlify-skill.md

## Existing assessment / scope

A dedicated trigger policy prevents expensive per-commit runs.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### ci-1: Opt-in triggers

Priority: High

Reason: Normal commits must not launch CI by default.

Proposed text: Default to workflow_dispatch and explicit approved release tags. If user chooses [CI] commit marker gating, use a job condition and explain skipped workflow runs; do not claim it prevents run creation. Do not add unconditional push or PR triggers.

### ci-2: Reproducible checks

Priority: High

Reason: CI should mirror actual project commands.

Proposed text: Use pinned supported toolchain, lockfile install, least permissions, bounded caching, concurrency and timeouts; separate lint/typecheck/test/build artifacts. Do not store secrets in logs.

### ci-3: Branch protection and release

Priority: Normal

Reason: Required checks can conflict with opt-in triggers.

Proposed text: Check required status rules and coordinate manual checks before merging. No auto deployment unless specifically approved. Record workflow files, trigger behavior and actual run evidence.
