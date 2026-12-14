---
name: app-screens-walkthrough
description: Capture verified real application screenshots by role and screen and generate a compact editable widescreen PowerPoint walkthrough with reusable HTML source.
---

# App screens walkthrough

## 1. Establish and inspect

Confirm local repo, remote branch/tag/commit or running URL, access and scope if missing. Preserve worktree, do not deploy or modify app for nicer screenshots. Detect actual runtime/browser/conversion capability; do not expose a local server externally without approval. Inspect routes, nav, roles/permissions, UI, project guide, demo scenarios and existing capture matrix. Map real screens and allowed roles, not just navigation visibility. Resolve discrepancies; mark unknown/conditional access. Use authorized synthetic accounts/fixtures, redact private information and avoid real production writes.

## 2. Capture matrix and assets

Create agreed project-relative workspace/output with raw screenshots, `capture_manifest.json`, `capture-report.md`, `slides/global.css` and per-slide HTML (cover + content), and `<AppName>_Screens_Walkthrough.pptx`. Reuse existing stable scenario/capture IDs and assets for updates; recapture affected states only.

Inventory public/login, each authorized role's core pages, meaningful tabs, dialogs, wizard steps, workflow states, dashboards, reports, settings and admin as in scope. Group complex workflows logically; capture distinct meaningful screens, deduplicate identical states without losing role coverage. Record omissions/blockers rather than fake captures. Matrix: img_name | roles | page | tab/dialog | one-line description | status; include actual capture role, scenario ID, source revision, viewport, data mode, state, dimensions, SHA-256 and evidence. Use stable sortable `NNN_page[_tab][_dialog][_variant].png` names, descriptions factual ~6–14 words.

Open real screen with browser, wait for correct content, dismiss unrelated overlays, choose appropriate viewport, perform safe actions where needed, capture actual screenshot and visually inspect it; verify file exists, dimensions, hash and intended role/state. Update manifest after each capture. No generated/reconstructed UI or source-code screenshots. Label local demo/mock/live accurately; do not present simulated data as production.

## 3. Strict presentation defaults

Use 16:9 (13.333 × 7.5 in; HTML 1280 × 720 px), white/light background, restrained accent, exactly one real screenshot per content slide. No footer, number, logo, agenda/divider/marketing/thank-you slides unless requested. Header: left title `Page . Tab . Dialog` (omit absent parts; accent separator dot), right all confirmed access roles, smaller color-coded text separated by neutral spaced dots. Second line short factual description. Screenshot fills remaining area without crop/distortion (object-fit contain, subtle border/radius/shadow). Compact header: ~27–32px title, 14–17px description, 12–15px roles, 10/18/12px padding. Measure fit; abbreviate roles only with full mapping, wrap if necessary, never omit roles.

One stable readable color per role (example #7c3aed, #2563eb, #0e7490, #15803d, #b45309, #be123c, #4338ca, #475569); public/unknown neutral, color supplemental. Use Calibri for all authored text; set HTML font-family 'Calibri' and explicit PPTX runs/theme. If missing report substitution and verify declared font; script-compatible fallback only where necessary. Never distribute fonts.

Cover only: app title, exact subtitle "App Screens Walkthrough", two stats (distinct verified content screenshots and confirmed represented roles, excluding duplicates/public/unknown), fanned collage up to three actual screenshots with subtle shapes/dots; no invented images.

## 4. Build and verify

Generate editable HTML slide source and PPTX with actual assets embedded, correct order and aspect ratio. Keep reusable assets/manifest and generator if authored. Verify each slide maps to a verified capture, all intended screens accounted for, title/roles/description consistent, no secrets or sensitive data. Programmatically check dimensions, slide count, image assets, fonts, bounds/header gaps; render and visually inspect every slide plus HTML, longest headers/glyph spacing and screenshot legibility. Use local tools; hosted CI only approved. Report actual screenshots/roles/slides, incomplete coverage and deviations. If no real capture possible, provide discovery report/blockers, not fake deck. Provide source and report with final PPTX. For shorter client narrative pass scenario links and verified captures to client-demo-pptx instead.
