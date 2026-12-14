# Frontend via backend: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: react-pnpm-skill.md, new-project-scope-skill.md, skills-draft/design.md

## Decision review

No V1 decisions were saved for this existing skill. Retain it unchanged for now and offer the important specialist boundary for review; not treated as approved.

## Avoid

Do not assume silence means approval or create separate backend architecture/integration skills.

## Focused candidate additions

### backend-ui-v2-1: Existing backend versus local phase

Priority: High

Reason: Avoid creating APIs when a project deliberately has none.

Proposed text: Use this skill when an existing backend is the source of truth or integration is approved. If the user chooses frontend-only development, use the approved local repository contract; label planned APIs as planned, not implemented.

### backend-ui-v2-2: Adapter and permission parity

Priority: Normal

Reason: A backend migration should preserve UI behavior and actual enforcement.

Proposed text: Map actual DTOs, permission checks, validation and error formats in one adapter boundary. Test role/record access, pagination and workflow state against real endpoints where available; never silently substitute mock success for an API error.
