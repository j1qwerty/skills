# Frontend via backend: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, new-project-scope-skill.md, skills-draft/design.md

## Existing assessment / scope

Backend inspection, adapter architecture, missing APIs and tests are already covered. The no-backend section needs a clear phase decision.

## Avoid / rejected candidate

Do not duplicate the full React setup or invent network endpoints.

## Candidate additions

### backend-ui-1: Select the appropriate phase

Priority: High

Reason: This specialist should not override frontend-first default.

Proposed text: Use this skill when an existing backend is the source of truth or real integration is approved. If no backend exists and the project is in frontend-only phase, route to React/local persistence and preserve proposed API contracts as planned, not implemented.

### backend-ui-2: Adapter parity

Priority: High

Reason: Swapping storage must preserve behavior.

Proposed text: Keep one typed async repository contract. Map response DTOs and errors explicitly, preserve pagination, filtering, permissions and workflow transitions, and run identical contract/workflow tests against local and real adapters where feasible. Do not silently fall back to mocks after real API failure.

### backend-ui-3: UI authority

Priority: Normal

Reason: Design conventions are shared across projects.

Proposed text: Follow design.md for component, accessibility, overlay and collection controls; use existing application patterns rather than introducing a separate style system.
