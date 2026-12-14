# React + pnpm: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: new-project-scope-skill.md, skills-draft/design.md, frontend-via-backend-skill.md, code-skill.md

## Decision review

All four V1 suggestions accepted. IndexedDB, simulation boundary, CI policy and design checks now establish the defaults. Project-init should hold repo setup/README specifics; React skill should retain frontend architecture.

## Avoid

Avoid introducing a standalone IndexedDB skill, a second package manager or a real backend by default.

## Focused candidate additions

### react-v2-1: Project initialization handoff

Priority: High

Reason: Prevent duplicate or contradictory setup rules.

Proposed text: For an approved new React project, use project-init for Git/GitHub CLI, branch plan, package manager pinning, README and optional setup scripts. Keep React-specific architecture, IndexedDB repositories and UI implementation in this skill. Respect existing project's package manager if migration has not been approved.

### react-v2-2: Persistent workflow completion criteria

Priority: Normal

Reason: Make the accepted local-first contract testable.

Proposed text: Verify a representative create/edit/approval workflow through reload and a new browser session, schema upgrade with existing synthetic records, and an isolated reset. A browser-only data layer is device/profile-local unless an explicit sync/export mechanism exists; do not promise shared multi-user persistence.
