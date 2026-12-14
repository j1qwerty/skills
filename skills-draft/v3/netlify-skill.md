---
name: netlify-skill
description: Configure and verify approved Netlify static-site deployments with the CLI, SPA routing and explicit production gates.
---

# Netlify skill

Use for approved Netlify hosting. Check CLI availability and authentication; guide `netlify login` and `netlify link` when needed. Use `netlify status` to verify actual account/site. Prefer current CLI for authorized operations; report only unavailable manual steps. Use telemetry-disable settings where supported by the installed CLI.

## Workflow

1. Confirm site, target environment, version/commit, actual build command and publish directory. Use app-deployment-setup for preflight and rollback; project-init for README.
2. Audit environment variable names and scopes via `netlify env:list`; set approved missing values using `netlify env:set` or dashboard as appropriate. Mask values and avoid exposing credentials; public frontend variables are not secrets. Rebuild/redeploy when build-time configuration changes.
3. For Vite/React BrowserRouter SPA, ensure an appropriate fallback, e.g. `public/_redirects` with `/* /index.html 200` (comments start with #), or equivalent Netlify config. Do not shadow existing APIs/assets. Use actual build/output, commonly `pnpm run build` and `dist`.
4. Build and verify locally, then with approval deploy a preview (e.g. `netlify deploy --dir=dist`). Check site, assets, direct deep links/refresh and relevant flows.
5. Production deploy only after explicit approval of site, target and version, e.g. `netlify deploy --prod --dir=dist`. Do not enable repo auto-deploy by default.

Document actual commands, build/publish settings, environment names, preview/live URL, deployed revision, smoke result, rollback path and remaining manual custom domain/HTTPS or account steps. No claim of successful deployment without actual confirmation.
