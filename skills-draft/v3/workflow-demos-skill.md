---
name: workflow-demos
description: Implement a real in-app workflow guide and safe automatic demos with bottom playback controls, adjustable speed and verified outcomes.
---

# Workflow demos

## 1. Establish source and coverage

Confirm local or remote repo, branch and execution environment if missing; inspect instructions, status, actual workflows, routes, roles, permissions, existing guide and scenario docs. Do not assume connector means runtime/browser access. Use demo-scenarios-docs IDs and prerequisites when available. Build/extend a written in-app guide, usable without automatic playback, with purpose, roles, prerequisites, ordered steps and expected results for all eligible workflows. Include meaningful tabs, dialogs, forms, multi-role handoffs, approvals and branches. First sign-in/orientation may be written but exclude it from automatic demo/play-all by default (isolated role switching within a business workflow is allowed). Record unsupported/excluded paths and link manual scenarios.

## 2. Real UI playback

For each eligible workflow add a **Demo** button with play icon; add **Demo all workflows** in dependency order. Every individual demo must run independently with its own prerequisite fixtures; do not require earlier demos. Use existing app framework, routing, components and conventions. Build a shared runner and declarative workflow/step definitions (ID, role, target, action/input, narration, readiness and expected outcome, failure/cleanup). Use stable semantic selectors/test IDs when needed. Trigger actual UI interactions: navigate, highlight, scroll into view, click/open dialogs, type/select/upload synthetic fixtures, submit and verify actual result. No fake UI, screenshots, direct state mutation to simulate success or unrelated product features.

Pace for first-time viewers: show current explanation, highlight target, allow reading (roughly 1–1.5s before action and 0.5–1s after at 1x), type visibly and wait for actual readiness/results. Use conditional waits with bounded timeouts; never rely only on fixed delays. Focus relevant controls without disrupting normal app. Prevent interference with automated actions while preserving accessible playback controls.

## 3. Bottom playback panel (required)

All narration and controls at bottom, not top banner. Show workflow/step, explanation, progress, current speed, pause/resume, stop/exit, completion/error and replay as appropriate. Reserve space so it does not obscure navigation, submit or row actions. Adapt to mobile and keyboard/focus; visually distinguish demo mode. Use design.md.

Speeds: 0.5x, 0.75x, 1x default, 1.5x, 2x. One shared setting; changes apply live and persist across play-all. Scale teaching delays/typing only, not actual readiness, network or validation timeouts.

Pause prevents new automated steps, waits for a running operation to settle if not safely cancellable; resume same position without repeating writes. Stop cancels future actions/timers/listeners and prevents stale callbacks; handle exit, unmount, navigation and failure. Restore original session/route/UI context without touching normal records. Completion allows observation/replay from clean demo state. Guard against duplicate runners. Play-all keeps controls and speed across workflows; stop on failure, show reason and safe retry/exit.

## 4. Demo data and safety

Use isolated synthetic fixtures and authorized demo roles. Local-first: separate IndexedDB namespace/database or isolated repository; backend: approved sandbox tenant/test DB and restricted accounts. Reset only the demo scope, not user records. Use mock/test external services; never send real emails/SMS/payments or production actions. Do not grant real privileges. Verify normal data unchanged after complete, stop and replay. If isolation unavailable, implement/test safe portions and document blockers; never pretend a fake operation succeeded.

## 5. Implement and verify

Inventory workflows, build guide and runner, bottom controls, individual demos, play-all and docs; update one workflow at a time. Test actual UI readiness and persisted outcomes with app-test-verification: every demo, role/branch, combined order, normal pacing and live speed changes, pause/resume mid-operation, stop/exit/replay, missing target, timeout/failure/recovery, narrow/wide viewport and normal-data isolation. Faster test-only delays allowed, but verify real pacing separately. Use local browser where available; hosted CI/remote testing only approved. Document missing capabilities and reproducible unrun checks.

Update guide/README and scenario IDs, report demo coverage, controls, actual checks and blockers; commit/push only as agreed.
