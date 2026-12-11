# Frontend/backend integration: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: frontend-via-backend-skill.md, react-pnpm-skill.md, backend-api-architecture (proposed)

## Existing assessment / scope

Focused on switching an already verified local frontend to a real backend.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### integration-1: Adapter migration

Priority: High

Reason: UI should not be rewritten just to swap persistence.

Proposed text: Inventory local repository contracts, map real DTOs and endpoints, preserve errors and workflow behavior; avoid silent mock fallback. Integrate in small verified groups.

### integration-2: Data and auth

Priority: High

Reason: Migration and security require explicit decisions.

Proposed text: Plan local data migration versus fresh start, conflict handling, session/auth refresh, server-side authorization and tenant filtering; use synthetic data until approved.

### integration-3: Parity verification

Priority: High

Reason: Working UI must remain working after integration.

Proposed text: Run contract and end-to-end tests for all core roles, status transitions, errors, pagination and reload; retain a controlled local demo mode only if requested.
