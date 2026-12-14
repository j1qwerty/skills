<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJuZXRsaWZ5LXYyLTEiLCJuZXRsaWZ5LXYyLTIiXSwibm90ZXMiOnsibmV0bGlmeS12Mi0xIjoiIiwibmV0bGlmeS12Mi0yIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### One canonical deploy workflow

At final consolidation merge the two existing Netlify workflows. Default to local build and approved preview, and show --prod only as an explicitly approved production step. Keep actual build/output settings, SPA fallback when applicable, environment rebuild and deep-link checks.

### Deployment preflight handoff

Use the deployment checklist for environment, target, build, health and rollback checks. Record actual Netlify commands and site configuration in the project README; avoid duplicating a general-purpose deploy script here.

<!-- skills-review:v2:end -->

<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJuZXRsaWZ5LTEiLCJuZXRsaWZ5LTIiLCJuZXRsaWZ5LTMiXSwibm90ZXMiOnsibmV0bGlmeS0xIjoiIiwibmV0bGlmeS0yIjoiIiwibmV0bGlmeS0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Preview-first workflow

Build and verify locally, then deploy a preview when approved. Production deploy requires explicit approval of site, environment and version. Do not enable repository auto-deploy by default.

### Consolidate duplicate instructions

During final consolidation merge duplicate CLI workflows into one; retain telemetry options where supported, masked environment handling, SPA redirects, rebuild after environment changes, and deep-link verification.

### Release evidence

Record deployed commit/build, preview or production target, smoke test, rollback path and any manual steps. Never print environment values or access tokens.

<!-- skills-review:v1:end -->

# Netlify skill

CLI-first workflow for static-site deploys (Vite/React SPA).

## Agent can do (CLI, non-interactive)

- `netlify status` — verify user + linked project (needs `NETLIFY_DISABLE_TELEMETRY=1` + `--telemetry-disable` in scripts).
- `netlify env:list` / `netlify env:set KEY value` — audit vs `.env.local`, fill gaps (e.g. `VITE_FIREBASE_MEASUREMENT_ID`). Mask values in output.
- `pnpm run build` then `netlify deploy --prod --dir=dist` — ship local build to the live base URL.
- Fix `public/_redirects`: comments must use `#` (a `/* */` line breaks parsing — CLI warns "Could not parse redirect").

## SPA requirements

- **Base URL**: production site serves at `https://<project>.netlify.app` (project URL in `netlify status`).
- **Redirects**: `public/_redirects` must contain `/* /index.html 200` or BrowserRouter deep links/refreshes 404 on the CDN.
- **Env changes need a redeploy** — setting a var alone does nothing until the next build/deploys.

## Manual steps (human in dashboard/CLI)

- `netlify login` + `netlify link` (first time per machine/repo).
- Connect repo for auto-deploys, or keep CLI deploys; set build command `pnpm run build` + publish dir `dist` if dashboard builds are used.
- Custom domain + HTTPS via dashboard; confirm env vars under Site settings → Environment.
# Netlify Skill

CLI-first workflow for deploying static Vite/React SPAs to Netlify.

## Rules

* First check whether Netlify CLI is installed and available on PATH/known install paths.
* If missing or the path is invalid, ask the user to provide/confirm the path or install the CLI.
* If not logged in, ask the user to run `netlify login`.
* CLI capabilities change over time, so first attempt **all steps**, including steps normally described as manual/dashboard work, using the current CLI where possible.
* Only report something as manual when the CLI cannot perform it.
* Never expose secrets; mask environment values in output.

## Agent Workflow

1. Verify CLI/login/project:
   `netlify status`
2. Audit environment:
   `netlify env:list`
3. Compare with `.env.local` and set missing values:
   `netlify env:set KEY value`
4. Verify `public/_redirects` contains:
   `/* /index.html 200`
5. Ensure redirect comments use `#`; never use `/* */` comments.
6. Build:
   `pnpm run build`
7. Deploy:
   `netlify deploy --prod --dir=dist`
8. Verify the deployed project/base URL and report the result.
9. Environment changes require a new build/deploy.

## SPA Requirements

* Production URL is normally `https://<project>.netlify.app`.
* `public/_redirects` must contain `/* /index.html 200` for BrowserRouter deep links and refreshes.

## Manual / Remaining Work

Only after attempting CLI completion, report remaining tasks such as:

* First-time interactive `netlify login` or `netlify link`.
* Repository auto-deploy configuration if unavailable through CLI.
* Custom domain/HTTPS configuration if dashboard-only.
* Dashboard build settings when required:

  * Build command: `pnpm run build`
  * Publish directory: `dist`
