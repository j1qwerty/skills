# Workflow playback: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: demo-scenarios-docs.md, react-pnpm-skill.md, skills-draft/design.md

## Decision review

All V1 suggestions accepted, including local demo namespace and opt-in remote testing. Focus on practical execution with the scenario guide and existing app.

## Avoid

No new demo-only product features, fake success or production role switching.

## Focused candidate additions

### demos-v2-1: Demo reset and interruption contract

Priority: High

Reason: Pause/stop/replay must not leave pending mutations or duplicate runners.

Proposed text: Define what happens to a running async operation when paused/stopped. Cancel where safe or wait for the current operation to settle, prevent new steps, release listeners/timers, and reset only the demo namespace. Verify repeat playback and failure recovery without touching normal records.

### demos-v2-2: One scenario inventory

Priority: Normal

Reason: Avoid separate manually maintained lists.

Proposed text: Use the canonical scenario IDs and documented role/branch prerequisites when available; record unsupported playback branches and link to the manual scenario instead of pretending automation covers them.
