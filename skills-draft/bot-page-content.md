<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJib3QtdjItMSJdLCJub3RlcyI6eyJib3QtdjItMSI6IiJ9LCJjdXN0b20iOiIifQ== -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Verify vendor integration on use

When the skill is invoked, verify current official package docs and actual installed version, then record the approved integration and data boundaries. Treat old version-specific launcher code as an example; provide a safe disabled/failure state if the service is unavailable.

<!-- skills-review:v2:end -->

<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJib3QtMSIsImJvdC0yIiwiYm90LTMiXSwibm90ZXMiOnsiYm90LTEiOiIiLCJib3QtMiI6IiIsImJvdC0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### External data approval

Before integration, verify current official documentation, terms and package version. Obtain approval for external model/service use and define which page content and user data may leave the app; never expose confidential records or secrets to an evaluation endpoint.

### Safe credentials and lifecycle

Do not embed private model keys in browser code. Use approved scoped proxy/credentials where needed; require clear start/stop, dispose on unmount, and restrict sensitive actions to explicit user approval. Validate CSP and graceful failure.

### Keep optional

Use only when explicitly requested; preserve existing launcher behavior when compatible and test language, accessibility and external service failure.

<!-- skills-review:v1:end -->

# Page-agent bot skill (bot-page-content)

Floating in-page AI assistant via Alibaba `page-agent`, with our own launcher UI.

## Facts (bundle-verified, v1.12.4)

- Package is `page-agent` (NOT `@alibaba/page-agent` — that 404s on npm/unpkg).
- CDN: `https://cdn.jsdelivr.net/npm/page-agent@1.12.4/dist/iife/page-agent.demo.js` (pin version, verify HTTP 200, load `async`).
- `?autoInit=false` stops the default auto panel (which is Chinese-first).
- Auto-init reads script URL params: `lang` (default `zh-CN`!), `showPanel` (default `true`), `model`/`baseURL`/`apiKey`.
- Manual start: `window.pageAgent = new window.PageAgent({ model, baseURL, apiKey, language })` + `window.pageAgent.panel.show()` / `.dispose()`. Demo LLM baked in: `qwen3.5-plus` + free testing endpoint, `apiKey: "NA"` — evaluation only (their terms apply).
- Bot UI language supports **only `en-US` / `zh-CN`** — map everything else to `en-US`.

## Our launcher pattern (reuse as-is)

- Dark pill button, fixed upper-right: violet-glow pulse + float animation, bot SVG + bold **AI** text.
- Click → card with 2-line description (EN + HI) → Start boots bot in site language, Stop disposes. Click-outside closes; flex-column `align-items: flex-end` so the button never shifts when the card opens.
- Admin control: launcher mounts in both site + admin shells; popup shows **Hide** next to Start/Stop on `/admin/*` only (persisted per-browser flag, admin-pages-only); unhide via Admin → Settings toggle synced by a window event. Public pages always show the launcher.

## Manual steps (human)

- Accept demo-LLM terms for evaluation; for production, instantiate with your own model key instead of the demo endpoint.
- If the bot never appears: allow `cdn.jsdelivr.net` in the content blocker and reload.
