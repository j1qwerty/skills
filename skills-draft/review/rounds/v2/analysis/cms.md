# CMS: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: react-pnpm-skill.md, code-skill.md, skills-draft/design.md

## Decision review

All V1 suggestions accepted. Atomic publish and storage mode are the key safeguards; local-only CMS remains a demo.

## Avoid

Do not force a full production CMS or unrelated workflow complexity.

## Focused candidate additions

### cms-v2-1: Version conflicts and rollback tests

Priority: Normal

Reason: Accepted atomic publish needs concrete verification.

Proposed text: Test draft isolation, failed publish retaining previous published content, concurrent version conflict where relevant, restore creating a new history entry, and soft-delete recovery. Verify both editor and public consumer views using the actual storage mode.
