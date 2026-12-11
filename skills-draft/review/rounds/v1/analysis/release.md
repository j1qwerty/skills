# Project release management: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, gap-implementation-skill.md, netlify-skill.md

## Existing assessment / scope

Package verified releases without coupling deployment.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### release-1: Release checklist

Priority: High

Reason: Release must identify exactly what was tested.

Proposed text: Confirm version, branch and commit; verify changes, tests and release notes; identify limitations and rollback. Create tag/release only as authorized.

### release-2: Clean deliverable

Priority: High

Reason: Archives should be reproducible and safe.

Proposed text: Exclude node_modules, secrets, local caches and irrelevant build artifacts; include lockfile, setup instructions, environment examples and manifest. Verify archive contents and installation/build when possible.

### release-3: Deployment separation

Priority: Normal

Reason: Publishing a release is not deploying it.

Proposed text: Do not deploy or enable auto deployment unless approved. Record artifact checksums and actual URLs/status when available.
