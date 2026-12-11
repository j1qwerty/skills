# React + pnpm: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: new-project-scope-skill.md, skills-draft/design.md, frontend-via-backend-skill.md, code-skill.md

## Existing assessment / scope

Stack, environment detection, optional Firebase and delivery are established. Persistence and phase-aware verification are missing as defaults.

## Avoid / rejected candidate

Do not add Redux, Dexie or a second query library solely to follow a generic pattern.

## Candidate additions

### react-1: Local-first data contracts

Priority: High

Reason: Persistent workflows should survive refresh without requiring a server.

Proposed text: Default to IndexedDB for persistent domain data, typed asynchronous repository interfaces and versioned schema migrations. Dexie is optional. Use atomic multi-record writes, deterministic synthetic seed/reset, quota and failure handling, and test reload persistence. Use localStorage for small preferences only unless the project explicitly specifies otherwise.

### react-2: Phase-aware security

Priority: High

Reason: Frontend role simulation is not a production security boundary.

Proposed text: In frontend-only mode model permissions, validation and workflow rules in the repository/service layer and UI; label these simulated. Do not store real confidential data or claim server-enforced access. Real authorization and tenant isolation are required when a backend is approved.

### react-3: Delivery and checks

Priority: High

Reason: Existing environment-specific delivery may conflict with user branch choices.

Proposed text: Run relevant safe local lint, typecheck, tests and build before delivery; follow the agreed branch/PR/ZIP strategy. Do not change package manager or lockfile without agreement. Hosted CI is opt-in: manual dispatch or explicit release tags; a [CI] push-job condition is optional if skipped runs are acceptable.

### react-4: UI verification

Priority: Normal

Reason: Design draft adds collision-safe contextual help and collection controls.

Proposed text: Apply design.md as the primary UI authority. Verify keyboard/touch, viewport-edge overlays, filter/sort/reset, responsive layouts, empty/error states and shared view state in real browser flows where available.
