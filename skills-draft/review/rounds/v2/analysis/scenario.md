# Demo scenarios documentation: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: workflow-demos-skill.md, workflow-app-Screenshot-skill.md, react-pnpm-skill.md

## Decision review

All V1 suggestions accepted. Stable scenario IDs and provenance are now shared with workflow playback, screenshots and user guide. No additional broad requirement needed.

## Avoid

Do not duplicate user-guide or client-deck content; do not invent APIs or screenshots.

## Focused candidate additions

### scenario-v2-1: Scenario reuse and readable output

Priority: Normal

Reason: Different artifacts should share facts without repeating everything.

Proposed text: Publish a compact scenario index with IDs, roles, stages and links to detailed branches. Use it as the handoff to playback, screenshots, user guide and client demo deck; keep detailed API information in this canonical scenario document. For large HTML split by module with shared CSS/navigation and print-friendly expanded content.
