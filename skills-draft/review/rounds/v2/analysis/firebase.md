# Firebase: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: react-pnpm-skill.md, new-project-scope-skill.md, code-skill.md

## Decision review

All V1 suggestions accepted. The old rules-deploy command remains in the body, so final consolidation must distinguish emulator/staging from approved production.

## Avoid

Do not add Firebase as an implicit React dependency or deploy merely to verify a rule.

## Focused candidate additions

### firebase-v2-1: Consolidate target-specific commands

Priority: High

Reason: Original workflow has an unconditional deploy step.

Proposed text: At final consolidation replace unconditional rules/index deploy steps with target checks, emulator or authorized staging verification and a separately approved production deployment command. Document project alias/ID, affected resources, denial tests and rollback/recovery; never log credentials.

### firebase-v2-2: Local setup documentation

Priority: Normal

Reason: Project-init and deployment skill should own general setup.

Proposed text: Record actual Firebase emulator/start scripts and required environment variable names in README or the existing environment guide. Use project-init for common pnpm/Git setup and app-deployment-setup for approved target preflight.
