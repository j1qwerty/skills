# Code implementation: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: gap-implementation-skill.md, react-pnpm-skill.md, GAP-REPORT-SKILL.MD

## Decision review

All V1 rules accepted. The original Main Rule 7 still contradicts the accepted safe-check default until consolidation. Project-init and verification should provide reusable commands and evidence.

## Avoid

Do not remove production safety or let generated AGENTS.md override explicit user instructions.

## Focused candidate additions

### code-v2-1: Consolidate conflicting test rule

Priority: High

Reason: The old sentence and approved V1 replacement are contradictory.

Proposed text: At final consolidation replace Main Rule 7 itself with the accepted safe-local-check rule; remove the contradictory blanket prohibition instead of keeping two instructions. Distinguish read-only/non-destructive tests from migrations, seeders, installs, external services and production actions.

### code-v2-2: Read repository instructions first

Priority: Normal

Reason: Project-specific commands belong in AGENTS.md and README.

Proposed text: Before edits read applicable AGENTS.md files and README, identify available package scripts, branch and worktree state; preserve user changes. Use actual project commands rather than inventing a universal build/test command. Refer to app-test-verification for larger regression work.
