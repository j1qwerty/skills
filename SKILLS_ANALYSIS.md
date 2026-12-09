# Skills library analysis

Baseline: [master @ 3ea21b4](https://github.com/j1qwerty/skills/tree/3ea21b4fcb18204307a703a5017170eca346faa4) · 9 December 2026

Scope: all 103 tracked Markdown files (16 root, 5 under ignore, 82 unpacked Vercel reference Markdown files). No ZIP archive opened or modified. This is a static skill audit, not a runtime test or installation certification. Status labels are recommendations, not release maturity claims.

## Root skill analysis

| File | Disposition | Strength / specific change |
|---|---|---|
| new-project-scope-skill.md | Targeted update | Strong discovery, clarification, scope, technical and quality gates. Make React/IndexedDB the default web-app Phase 1, explicitly defer real backend until frontend approval; keep existing backend/Firebase exceptions. Add proposal DOCX/PPTX handoff and traceable acceptance IDs. |
| react-pnpm-skill.md | High priority update | Already covers React/TypeScript, pnpm, design.md, environments, optional Firebase, Netlify, validation and delivery. Add IndexedDB/Dexie repository interfaces, versioned schema, seed/reset, transactional writes, quota/recovery, test reloads; avoid treating frontend-only as production security. Make branch/PR/ZIP delivery user-directed; don't silently change lockfile on npm fallback. Reference opt-in CI. |
| code-skill.md | High priority update | Good safeguards, docs/implementation.md and protected-user/data visibility guidance. Explicit rule forbidding tests/builds unless asked conflicts with verified implementation workflow; make relevant non-destructive checks default, keep production/deploy/migration permissions separate. |
| frontend-via-backend-skill.md | Retain as specialist; update | Strong backend inspection, adapters, permissions, coverage and testing. Rename only if desired; use for existing backend or phase 2 integration. For no backend, delegate to React/IndexedDB setup rather than inventing API behavior. design.md wins on UI defaults. |
| design.md | Preserve; targeted patch | Shared theme tokens, tables, dialogs, InfoTip, responsive UX, accessibility and quality checklist. Existing viewport rule lacks concrete clipping/portal/collision guidance; add help interaction, filter/sort/reset and optional view switch rules, and verification. |
| GAP-REPORT-SKILL.MD | Stable core; small update | Evidence-first findings, severity/dependencies, continuous reports, small-model task templates and feature approval. Record active phase, explicitly exclude deferred backend from defects, include IndexedDB/data integrity and shared design checklist, no CI by default. |
| gap-implementation-skill.md | Stable core; small update | One-task loop, independent verification, atomic commits, PR strategies, regression. Add phase boundary, [CI] convention, test without hosted CI by default, and adapter/migration safeguards. |
| demo-scenarios-docs.md | Stable core; small update | Scenario IDs, roles, branches, API mapping, MD/HTML parity and progressive disclosure. For frontend-only scenarios show repository/service/IndexedDB operation and planned API separately; do not mislabel simulated behavior. |
| workflow-demos-skill.md | Stable core; small update | Real UI playback, bottom controls, adjustable speed, pause/resume/stop, combined demos and isolation. Add explicit IndexedDB demo namespace/reset and phase-aware data adapter; never mutate real records. |
| workflow-app-Screenshot-skill.md | Stable core; small update | Real capture matrix, role-specific screenshots, HTML source, PPTX verification. Mark demo vs real backend, redact sample/private information, reuse shared scenario IDs and capture tested view modes. |
| firebase-skill.md | Targeted update | CLI-first Firestore/Auth setup, rules and emulators. Explicit exception to frontend-first; require approved target before production rule deployment, emulator denial tests, separate staging, scoped temporary probes. |
| netlify-skill.md | Consolidate | Repeated versions of same CLI workflow; merge into one. Preview first, production only when approved, no auto-deploy by default, keep SPA rewrite and environment rebuild guidance. |
| cms-skill.md | Keep as optional specialist | Draft/publish, soft delete, versioning, media, shared content, permissions and fallback. Add storage adapter, atomic publish and safe preview; local-only publishing is not public multi-user publishing. |
| command-palette.md | Convert example into reusable skill | Documents AppShell/store/nav paths and cmdk; valuable reference but app-specific. Generalize paths, keyboard/focus behavior, lazy permitted entity search and use design.md as authority. |
| bot-page-content.md | Keep as optional integration | Version-specific launcher, CDN and evaluation endpoint; verify current package and terms when invoked, require approval before external data/LLM use, don't expose real API keys or confidential page content. |
| taste-skill.md | Keep optional, not default | Anti-template design, design-system mapping, motion/density dials, redesign audit and preflight. Use for public/marketing UI when appropriate; design.md owns admin/business UI and conflicts. Avoid copying reference blocks blindly. |

## Nested personal prompts (5 files)

| Path below ignore/system_prompts/ | Disposition | Analysis |
|---|---|---|
| agent_refactor.md | Fold into code/gap skills | Good layer boundaries, dead-code cleanup. 300 lines and 20 files/folder are arbitrary caps; use complexity/cohesion and measured evidence instead. Do not refactor unrelated code. |
| analyse-create.md | Optional new feature-reconstruction skill | Useful reverse-engineering and runnable reconstruction guide. Resolve contradiction between complete code and excerpts; redact secrets and respect licenses; document dependencies and verification rather than copying entire repositories. |
| learn_system-prompt.md | Keep personal learning prompt | Detailed .NET/React/SQL learning, multiple approaches and interview preparation. Not an app-delivery skill; avoid forcing the full template for simple requests. |
| qna.md | Keep personal Q&A prompt | Practical keywords, related concepts, alternatives and prerequisites; overlaps learning prompt but intentionally shorter. |
| skills/react-analyse.md | Merge into gap-report checklist | Useful React audit categories. Avoid arbitrary component-size, memoization or file-count mandates; validate runtime evidence, React version compatibility and actual data risks. Add IndexedDB, offline and shared UI checks. |

## Design update applied

Commit [9d9b995](https://github.com/j1qwerty/skills/commit/9d9b995c4dd3bfe824b372700cf01000aee8a90f). Original design rules retained. Added to sections 11, 19 and 37: portal-based floating UI, collision flip/shift/size, viewport padding and reflow, modal stacking/focus, hover/focus/touch; shared filter/sort/reset controls, active states, compact responsive toolbars, useful view modes (table/list/cards/calendar/board/timeline) with preserved state/permissions, and edge-case verification. No ZIP updated. Static documentation change only.

## Review progress
- Root file inventory and targeted content review complete.
- All five personal prompt files reviewed; unpacked vendor references in progress.
- Design patch applied.
- Lifecycle coverage and prioritized roadmap pending.
