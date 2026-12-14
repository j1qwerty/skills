# Command palette: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: skills-draft/design.md, react-pnpm-skill.md, code-skill.md

## Decision review

All V1 suggestions accepted. Current school-app paths remain as examples until consolidation. Design skill is the authority for shared overlay behavior.

## Avoid

Do not force cmdk/Zustand or copy school-specific routes into other projects.

## Focused candidate additions

### palette-v2-1: Consolidate example and reusable contract

Priority: Normal

Reason: The original file is a project-specific reference.

Proposed text: During final consolidation move original paths, commands and school entity examples into a clearly labeled example section. Define the reusable navigation/search contract first, including role-scoped entity results, keyboard/touch entry, focus restoration and bounded queries.

### palette-v2-2: No duplicate search infrastructure

Priority: Normal

Reason: The app may already have a search service.

Proposed text: Reuse existing route metadata, permission logic and search/cache adapter. Keep one query path and cancel stale work; no restricted entity metadata in UI results or client caches beyond authorized scope.
