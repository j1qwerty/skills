# Design system: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: react-pnpm-skill.md, command-palette.md, frontend-via-backend-skill.md

## Decision review

All V1 suggestions accepted. Earlier draft already covers portals, collision-safe help, shared controls and view modes. Limit V2 to a remaining cross-skill issue: demo and normal action feedback.

## Avoid

Do not rewrite the manually authored design, add arbitrary style changes, or duplicate the accepted responsive rules.

## Focused candidate additions

### design-v2-1: Shared interaction primitives

Priority: Normal

Reason: Command palette, docs and demo controls should stay consistent.

Proposed text: Reuse shared buttons, dialogs, popovers, progress/status indicators and accessible labels instead of per-feature variants. Prefer compact progressive disclosure for dense information; essential actions must work with keyboard and touch, not hover alone. Verify clipping and stacking in real scroll/modal contexts.

### design-v2-2: Avoid fake or disruptive feedback

Priority: Normal

Reason: UI automation and real operations should use the same meaningful states.

Proposed text: Keep demo playback controls visually distinct from normal app actions and avoid covering primary controls. Show actual outcome, errors and recovery actions; avoid toasts for every trivial click or moving layout during async updates.
