# App deployment setup: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: netlify-skill.md, firebase-skill.md, project-init (proposed)

## Decision review

All V1 suggestions accepted, plus explicit user input: create a Markdown deployment checklist and scripts that automatically check relevant development and production environment requirements. This is the key V2 expansion.

## Avoid

Do not deploy automatically, expose secrets, or write a universal script that assumes the wrong operating system or stack.

## Focused candidate additions

### deployment-v2-1: Deployment checklist in Markdown

Priority: High

Reason: Directly implements your additional instruction.

Proposed text: Create or update docs/deployment/DEPLOYMENT_CHECKLIST.md (or agreed existing location) with separate development/staging/production sections. Cover actual toolchain/runtime versions, dependencies, environment variable names, config, ports, database/storage, migrations, build, TLS/domain/network, permissions, backup/restore, health checks, rollback and owner/manual actions as applicable. Mark automated versus manual, required versus optional, status and evidence.

### deployment-v2-2: Automated preflight scripts

Priority: High

Reason: Checks should be runnable and useful on your local machine and server.

Proposed text: Create stack- and OS-appropriate scripts (for Windows prefer PowerShell .ps1; for Linux shell script where appropriate). Provide explicit development/production mode or separate commands, check only relevant configured items, print named PASS/WARN/FAIL/SKIP results, mask values, return nonzero for blocking failures, and show actionable fixes. Default to read-only checks; never deploy, migrate, delete, install or modify production as a side effect of preflight.

### deployment-v2-3: Deployment scripts and verification

Priority: High

Reason: Preflight and actual deployment must remain distinct.

Proposed text: If deployment automation is needed, use a separate explicit deploy command/script with target confirmation, preflight, progress messages, build/artifact identity, backup/migration plan, health smoke checks and rollback instructions. Document invocation and prerequisites in README. Test checks in a safe environment, include negative cases and clearly mark production checks not executed.
