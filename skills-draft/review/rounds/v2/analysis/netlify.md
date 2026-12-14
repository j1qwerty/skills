# Netlify: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: react-pnpm-skill.md, project-init (proposed)

## Decision review

All V1 suggestions accepted including duplicate consolidation. Original file still contains two production deploy workflows.

## Avoid

Do not preserve duplicate production recipes as independent defaults or enable automatic deployment.

## Focused candidate additions

### netlify-v2-1: One canonical deploy workflow

Priority: High

Reason: Two original versions both use --prod.

Proposed text: At final consolidation merge the two existing Netlify workflows. Default to local build and approved preview, and show --prod only as an explicitly approved production step. Keep actual build/output settings, SPA fallback when applicable, environment rebuild and deep-link checks.

### netlify-v2-2: Deployment preflight handoff

Priority: Normal

Reason: General scripts belong in app-deployment-setup.

Proposed text: Use the deployment checklist for environment, target, build, health and rollback checks. Record actual Netlify commands and site configuration in the project README; avoid duplicating a general-purpose deploy script here.
