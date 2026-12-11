# Design system: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, command-palette.md, frontend-via-backend-skill.md

## Existing assessment / scope

The existing draft already adds portal/collision handling, filter/sort/reset, view modes and their checks. Preserve these; target remaining states and measurable behavior.

## Avoid / rejected candidate

Do not repeat the already applied tooltip/filter patch or impose a universal visual redesign.

## Candidate additions

### design-1: Responsive data-heavy screens

Priority: Normal

Reason: Existing responsive and table sections benefit from a concrete overflow rule.

Proposed text: Keep primary actions and row identity accessible on narrow screens; choose horizontal table scroll, responsive columns or a card view based on actual data. Never crop menus, focus indicators or important values. Preserve filters and selection intentionally across layouts.

### design-2: Async actions and feedback

Priority: High

Reason: Workflow approvals and destructive actions need consistent states.

Proposed text: Prevent duplicate submissions while a mutation is pending, show per-action progress and actionable errors, preserve form values on failure, confirm irreversible actions, and reflect actual persisted outcomes rather than optimistic success when correctness matters.

### design-3: Permission and state checks

Priority: Normal

Reason: Shared UI rules must work for all roles.

Proposed text: Verify representative restricted and full-access roles, empty/loading/error/success states, keyboard focus restoration and long text at narrow and wide viewports; do not rely on color, hidden controls or a hover-only interaction for essential information.
