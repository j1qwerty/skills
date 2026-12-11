# Code implementation: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: gap-implementation-skill.md, react-pnpm-skill.md, GAP-REPORT-SKILL.MD

## Existing assessment / scope

Main Rule 7 currently forbids running server, tests, builds, migrations, seeders or checks unless asked. That conflicts with tested atomic gap work. Existing safeguard register should remain.

## Avoid / rejected candidate

Do not relax production/migration restrictions in the name of testing.

## Candidate additions

### code-1: Resolve test-policy conflict

Priority: High

Reason: The current blanket prohibition can leave changes unverified.

Proposed text: Replace Main Rule 7's blanket prohibition with this higher-priority rule: run relevant safe, non-destructive local checks and isolated test servers by default when implementing changes, unless the user explicitly prohibits them. Obtain authorization for dependency installation where required, destructive tests, real-data migrations/seeders, production access, deployments and hosted CI. Record checks run and unavailable.

### code-2: Small verified changes

Priority: High

Reason: Gap implementation already uses one-task verification.

Proposed text: For each approved logical change, inspect relevant safeguards, implement the smallest coherent change, verify affected behavior, update docs/implementation.md only for durable rules or decisions, then commit only if authorized. Avoid unrelated refactors and preserve user changes.

### code-3: Active phase and boundaries

Priority: Normal

Reason: Avoid treating a simulated frontend as full-stack security.

Proposed text: Record whether implementation is frontend-only, existing-backend integration or approved backend work. Keep domain invariants and authorization boundaries explicit; avoid introducing real services in a deferred phase.
