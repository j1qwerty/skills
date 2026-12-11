# App deployment setup: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: netlify-skill.md, firebase-skill.md, project-release-management (proposed)

## Existing assessment / scope

General hosting specialist beyond Netlify/Firebase.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### deployment-1: Environment plan

Priority: High

Reason: Hosting choices depend on actual architecture.

Proposed text: Confirm target, resources, networking, domain/TLS, environment variables, data persistence, backups and operational ownership. Use approved environment; do not expose secrets.

### deployment-2: Safe rollout

Priority: High

Reason: Deployment can affect users and data.

Proposed text: Verify build and staging, plan migrations and rollback, require explicit production approval, monitor health and smoke tests; do not enable automatic deploy by default.

### deployment-3: Operations handoff

Priority: Normal

Reason: Recovery matters after installation.

Proposed text: Document reproducible setup, backup/restore test, logs, health checks, update procedure and known limits.
