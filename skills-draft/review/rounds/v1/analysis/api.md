# Backend API architecture: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: new-project-scope-skill.md, code-skill.md, frontend-via-backend-skill.md

## Existing assessment / scope

Specialist for approved real backend phase.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### api-1: Phase and contracts

Priority: High

Reason: Backend must follow confirmed workflows.

Proposed text: Start only for an existing or approved backend. Map domain models, relations, endpoints/commands, validation, error formats, pagination and workflow states to acceptance IDs.

### api-2: Authorization and integrity

Priority: High

Reason: UI permissions alone cannot protect data.

Proposed text: Enforce server-side authorization, tenant isolation, atomic transitions, concurrency/idempotency where needed, audit and safe file handling. Document threat and data boundaries.

### api-3: Migration and tests

Priority: High

Reason: Schema changes can destroy data.

Proposed text: Plan versioned migrations, backups, rollback and contract/authorization tests in isolated environments. Separate design approval from production deployment.
