---
name: app-deployment-setup
description: App deployment setup for approved project work.
---

<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJkZXBsb3ltZW50LXYyLTEiLCJkZXBsb3ltZW50LXYyLTIiLCJkZXBsb3ltZW50LXYyLTMiXSwibm90ZXMiOnsiZGVwbG95bWVudC12Mi0xIjoiIiwiZGVwbG95bWVudC12Mi0yIjoiIiwiZGVwbG95bWVudC12Mi0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Deployment checklist in Markdown

Create or update docs/deployment/DEPLOYMENT_CHECKLIST.md (or agreed existing location) with separate development/staging/production sections. Cover actual toolchain/runtime versions, dependencies, environment variable names, config, ports, database/storage, migrations, build, TLS/domain/network, permissions, backup/restore, health checks, rollback and owner/manual actions as applicable. Mark automated versus manual, required versus optional, status and evidence.

### Automated preflight scripts

Create stack- and OS-appropriate scripts (for Windows prefer PowerShell .ps1; for Linux shell script where appropriate). Provide explicit development/production mode or separate commands, check only relevant configured items, print named PASS/WARN/FAIL/SKIP results, mask values, return nonzero for blocking failures, and show actionable fixes. Default to read-only checks; never deploy, migrate, delete, install or modify production as a side effect of preflight.

### Deployment scripts and verification

If deployment automation is needed, use a separate explicit deploy command/script with target confirmation, preflight, progress messages, build/artifact identity, backup/migration plan, health smoke checks and rollback instructions. Document invocation and prerequisites in README. Test checks in a safe environment, include negative cases and clearly mark production checks not executed.

<!-- skills-review:v2:end -->


<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJkZXBsb3ltZW50LTEiLCJkZXBsb3ltZW50LTIiLCJkZXBsb3ltZW50LTMiXSwibm90ZXMiOnsiZGVwbG95bWVudC0xIjoiIiwiZGVwbG95bWVudC0yIjoiIiwiZGVwbG95bWVudC0zIjoiIn0sImN1c3RvbSI6ImNoZWNrbGlzdCBpbiBtZCBmaWxlIGFuZCBzY3JpcHRzIHRoYXQgY2hlY2sgYXV0b21hdGljIHJlbGV2YW50IHN0dWZmIGZvciBkZXBsb3ltZW50IGZvciBkZXZlbG9wbWVudCBhbmQgcHJvZHVjdGlvbnMgZW52aXJvbm1lbnRzIn0= -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Environment plan

Confirm target, resources, networking, domain/TLS, environment variables, data persistence, backups and operational ownership. Use approved environment; do not expose secrets.

### Safe rollout

Verify build and staging, plan migrations and rollback, require explicit production approval, monitor health and smoke tests; do not enable automatic deploy by default.

### Operations handoff

Document reproducible setup, backup/restore test, logs, health checks, update procedure and known limits.

### Additional user instructions

checklist in md file and scripts that check automatic relevant stuff for deployment for development and productions environments

<!-- skills-review:v1:end -->


# App deployment setup

## Purpose

General hosting specialist beyond Netlify/Firebase.

## Draft status

Proposed skill skeleton for review, not a finalized or installed skill. Apply only reviewed additions and consolidate after approval.

## Boundaries

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.
