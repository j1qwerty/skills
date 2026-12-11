# App user guide: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: demo-scenarios-docs.md, workflow-demos-skill.md, workflow-app-Screenshot-skill.md

## Existing assessment / scope

End-user guidance distinct from technical scenario/API docs.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### guide-1: Role-based plain language

Priority: High

Reason: Users need tasks, not architecture.

Proposed text: Organize by role and goal, prerequisites, click-by-click instructions, expected result and common mistakes. Reuse stable scenario IDs; explain complex workflows in short phases.

### guide-2: Single content source

Priority: Normal

Reason: In-app guide, Markdown and DOCX should not drift.

Proposed text: Maintain a canonical guide and derive requested formats; use real versioned screenshots and accessible help. Keep API internals in technical docs.

### guide-3: Verification and maintenance

Priority: High

Reason: Outdated steps mislead users.

Proposed text: Walk through actual screens/labels and role permissions, mark unverified steps, track revision and update affected guides when features change.
