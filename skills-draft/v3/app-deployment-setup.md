---
name: app-deployment-setup
description: Prepare project-specific deployment checklists, automated read-only environment checks and approved rollout scripts for development and production.
---

# App deployment setup

## 1. Inspect target and plan

Read architecture, README/AGENTS.md, manifests/scripts, current hosting, environment and approved target. Confirm OS, development/staging/production, runtime versions, resources, network/domain/TLS, storage/database, config, access and operational owner as applicable. Do not assume every stack needs the same checks. Use project-init for common Git/pnpm setup, provider skills for Firebase/Netlify.

## 2. Markdown checklist (required)

Create/update `docs/deployment/DEPLOYMENT_CHECKLIST.md` or existing agreed path. Separate development, staging if used, and production. Cover relevant prerequisites/runtime/dependencies, environment variable names/config, ports/connectivity, build/artifacts, database/storage/migrations, permissions, domain/TLS, backup/restore, logs/health, update and rollback. Include required/optional, automatic/manual, status, evidence, remediation and owner/manual tasks. Never store secret values.

## 3. Automated preflight (required)

Create actual stack/OS-appropriate check scripts (Windows PowerShell .ps1 preferred, Linux shell where appropriate), explicit dev/prod mode or separate commands. Check only configured relevant items; print named PASS/WARN/FAIL/SKIP with actionable fixes, mask sensitive values and return nonzero on blocking failures. Default read-only; never install, deploy, migrate, delete or modify production as a side effect of checking. Provide clear progress and actual README invocation. Test positive/negative cases in safe environment; mark unavailable production checks.

## 4. Optional deployment scripts and rollout

If needed create separate explicit deploy script/command with target/version confirmation, preflight, progress, reproducible build/artifact ID, backup and migration plan, staging verification, approved rollout, health smoke tests and rollback instructions. Production deployment requires explicit authorization of target/version; no auto-deployment on ordinary pushes. Separate checks from changes. Test restore/recovery safely and document logs, health checks, manual steps, update procedure and limitations.

Deliver checklist, scripts and actual verification results; distinguish preflight pass from deployment success.
