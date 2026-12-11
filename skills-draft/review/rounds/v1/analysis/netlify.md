# Netlify: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, project-release-management (proposed), github-ci-setup (proposed)

## Existing assessment / scope

File repeats two versions of the same CLI workflow and directs --prod by default.

## Avoid / rejected candidate

Do not introduce auto-deploy or remove SPA deep-link requirements.

## Candidate additions

### netlify-1: Preview-first workflow

Priority: High

Reason: Existing commands can deploy live without a separate gate.

Proposed text: Build and verify locally, then deploy a preview when approved. Production deploy requires explicit approval of site, environment and version. Do not enable repository auto-deploy by default.

### netlify-2: Consolidate duplicate instructions

Priority: Normal

Reason: Repeated sections create ambiguous source of truth.

Proposed text: During final consolidation merge duplicate CLI workflows into one; retain telemetry options where supported, masked environment handling, SPA redirects, rebuild after environment changes, and deep-link verification.

### netlify-3: Release evidence

Priority: Normal

Reason: A URL is not proof of a healthy deploy.

Proposed text: Record deployed commit/build, preview or production target, smoke test, rollback path and any manual steps. Never print environment values or access tokens.
