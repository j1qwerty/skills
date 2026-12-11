# Project scope: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, frontend-via-backend-skill.md, code-skill.md

## Existing assessment / scope

Discovery, requirement state and approval gates are already strong. Sections 9–15 cover technical discovery, but do not define frontend-first execution or traceable acceptance IDs.

## Avoid / rejected candidate

Do not replace the existing discovery rounds or force a backend document for a local-only app.

## Candidate additions

### scope-1: Phase gates

Priority: High

Reason: Scope and React skill need a consistent starting point.

Proposed text: For a new web app, default to a complete working React frontend with IndexedDB persistence and typed async repositories. Define the intended backend contract without implementing real APIs until frontend workflows are approved. Existing backend, Firebase, or another explicitly approved service overrides this default.

### scope-2: Traceable acceptance criteria

Priority: High

Reason: Gap and test skills need stable requirements.

Proposed text: Assign stable requirement and acceptance IDs to confirmed features, role permissions and workflow transitions. Record exclusions, unresolved decisions and phase-specific acceptance criteria; link implementation tasks and tests to the IDs.

### scope-3: Proposal handoff

Priority: Normal

Reason: Separate approved requirements from commercial proposals.

Proposed text: Offer proposal DOCX/PPTX deliverables only when requested; reuse confirmed scope, clearly mark assumptions, leave unknown prices and dates blank, and distinguish mockups from implemented screenshots.
