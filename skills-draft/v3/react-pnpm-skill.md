---
name: react-pnpm
description: Build and verify React TypeScript applications with pnpm, shared design components and local-first persistence unless the project specifies otherwise.
---

# React + pnpm

## 1. Establish scope and environment

Read requirements, existing code/docs, AGENTS.md and applicable skills. Detect actual local, restricted/container or GitHub-connected capabilities (shell, network, dependency install, browser, repository permissions). A connector alone does not prove runtime access. Create a short TODO covering setup, workflows, storage, design, approved integrations, tests and delivery before installing or implementing.

Use project-init for Git/GitHub CLI, branch plan, toolchain pinning, README and setup scripts. Preserve existing work and follow the agreed delivery strategy. New React projects use React + TypeScript, suitable modern tooling and pnpm; respect an existing package manager/lockfile unless migration is approved. A restricted environment may require a documented, approved fallback, never silently change the lockfile.

## 2. Application architecture

Default to a complete frontend with IndexedDB for persistent domain data when no backend is required. Use typed asynchronous repository/service interfaces, stable IDs, versioned schema migrations, atomic multi-record operations, deterministic synthetic seed/reset and quota/failure recovery. Dexie is optional. Use localStorage for small preferences unless specified otherwise.

Keep components independent of storage implementation; enforce workflow invariants and simulated role/record rules in services as well as UI. Browser-only data is profile/device-local, not shared production storage or secure authorization. Do not use real confidential records in a demo. Integrate a real backend or external service only if approved; server-side permissions, validation, tenant isolation and concurrency remain necessary.

Group pages/components by feature; reuse shared utilities and controls. Use environment configuration without hardcoded secrets. Keep scope/PRD and durable implementation decisions in existing docs.

## 3. UI and optional services

Always follow design.md for themes (light/dark), layout, responsiveness, components, InfoTip, navigation, onboarding, accessibility, animation and shared design checks. Plan user-facing workflows before implementation: familiar labels, meaningful states, next action, preserved context. For an approved admin panel keep admin UI under `src/admin/` with separate layout, permission-aware pages and appropriate states. UI hiding is not security.

For contact/inquiry/submission data, if undecided ask whether the user wants Firebase only, Firebase with admin management, neither, or another approved storage option. Do not introduce these automatically. Follow firebase-skill for approved Firebase and netlify-skill for approved Netlify; when local CLI is unavailable provide actual config and steps rather than pretending deployment succeeded. Do not deploy production by default. Validate external image URLs and loading/preview/failure; store URLs where appropriate, not Firebase Storage unless requested.

## 4. Commands and formatting

Use project-init to document the actual commands. For a new Vite-style React project provide dev, build, preview and format, plus lint/typecheck/test when configured. Use Prettier with configuration and ignore files; exclude dependencies, caches, generated/build output and ignored files. `pnpm format` formats relevant source; a supplied file/path must restrict formatting to that target (implement the script accordingly, rather than passing a filename to an unconditional format-all command).

## 5. Verify and deliver

Run relevant safe local formatting, lint, types, tests and build. Test meaningful workflows and actual persisted results, role restrictions, reload/new session, schema upgrade with existing synthetic data, duplicate prevention and isolated reset. Check actual responsive views, keyboard/touch, viewport-edge overlays, filter/sort/reset, empty/loading/error/success states and view context per design.md. Review bundle/network behavior, safe rendering, inputs, URL handling and exposed secrets.

Use app-test-verification for comprehensive tests. Hosted CI is opt-in per project-init; never configure CI for each ordinary commit. Do not claim unrun checks succeeded. Record limitations and exact commands to run.

Commit meaningful verified changes if authorized; open PR or deliver ZIP only according to agreed delivery. If delivery is not specified, recommend local commits for local work, a clean ZIP for restricted/container work, and an agreed branch/PR for GitHub-connected work (ZIP if requested). A restricted environment should still provide usable available deliverables and a clear blocker list. If packaging, exclude node_modules, secrets, caches, unnecessary generated files and build output unless requested; include lockfile, README and required configuration. Do not silently switch branches, merge or deploy.
