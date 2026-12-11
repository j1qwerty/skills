# Firebase: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, new-project-scope-skill.md, code-skill.md

## Existing assessment / scope

Current workflow directly deploys Firestore rules and indexes after edits; emulator support exists. Explicit approval and target separation are needed.

## Avoid / rejected candidate

Do not force Firebase into all frontend-first projects.

## Candidate additions

### firebase-1: Explicit service exception

Priority: High

Reason: Firebase is not an automatic Phase 1 dependency.

Proposed text: Use Firebase only for an existing project or explicitly approved service integration. Confirm project ID and environment; use emulators or a dedicated staging project by default.

### firebase-2: Rules deployment gate

Priority: High

Reason: Rule changes can affect real users immediately.

Proposed text: Override automatic deployment instructions: test allow/deny cases in emulator, including cross-tenant and unauthorized reads/writes; deploy rules/indexes to production only after explicit approval of the exact target and change. Never expose service-account secrets.

### firebase-3: Safe probes and cleanup

Priority: Normal

Reason: Temporary tests can leave real records behind.

Proposed text: Use isolated synthetic test IDs and least-privilege accounts, record created documents and remove only those fixtures. Do not probe or mutate production without authorization.
