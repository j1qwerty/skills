# Project scope: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: react-pnpm-skill.md, frontend-via-backend-skill.md, code-skill.md

## Decision review

V1 accepted acceptance IDs and proposal handoff, but not the frontend-first phase-gate suggestion in this skill. Preserve that choice. Related React skill owns its own stack defaults; project-init will own setup.

## Avoid

Do not re-propose the declined React/IndexedDB mandate here or make a proposal an implementation approval.

## Focused candidate additions

### scope-v2-1: Requirement change traceability

Priority: Normal

Reason: Approved IDs should survive changes.

Proposed text: Keep requirement IDs stable across revisions. Mark superseded or removed requirements with a reason and link dependent scenarios/tests; avoid renumbering unrelated items. Capture approvals and unresolved decisions in the existing scope or decision register.

### scope-v2-2: Separate planning from initialization

Priority: Normal

Reason: Project-init should operate after the scope decision, not override it.

Proposed text: When the user authorizes repository setup, hand the confirmed stack, phase, existing repository/branch, environment and acceptance constraints to project-init. Do not create branches, files or deployments merely because they were discussed in scope discovery.
