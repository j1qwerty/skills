---
name: command-palette
description: Create an accessible global command palette and permission-aware entity search using existing routing, state and search infrastructure.
---

# Command palette / global search

Use when approved for an application. Follow design.md for visual and overlay behavior. Inspect routing, navigation metadata, permissions, state and query/cache adapter before implementation; reuse installed components such as cmdk when suitable, without requiring a new state library.

## Reusable contract

Mount a single palette at app shell/root. Provide topbar search button with keyboard hint and accessible mobile entry; Ctrl/Cmd+K opens, Escape closes, typing filters, arrow keys navigate and Enter selects. Prevent default shortcut only where appropriate; clean up listeners, manage focus trap/restoration and responsive scrollable dialog. Use clear input, grouped results, loading/empty/error and keyboard hints.

Reuse navigation metadata (label, destination, keywords, capability) for pages, relevant actions, entities and recent items where useful. Close then navigate/execute. Filter by actual permissions, record/tenant scope and server authorization, including direct URL access. Never leak restricted names, actions, metadata or client cache beyond scope. Frontend-only checks are simulation.

Search relevant permitted entities only while open and needed; use existing query/cache adapter, bounded results, debounce remote input, cancel stale requests and avoid duplicate fetches. Use IndexedDB indexes in local mode where appropriate. Search matching labels/keywords/IDs as permitted; provide meaningful result labels and context. Do not download entire datasets on startup.

## Example from a school app (not required paths or dependencies)

A React implementation used AppShell.tsx Topbar and a single CommandPalette at shell root, store.ts paletteOpen/setPaletteOpen, nav.ts ALL_NAV_ITEMS, cmdk dialog/input/list/item, useNavigate and can(role, capability). Examples: Dashboard /dashboard (home stats), Attendance /attendance (register), Students /people?tab=students (admission roll no), Exams /exams (results). Student/staff search was gated by people.read and enabled only while open; bounded 30/20 results, name plus permitted admission/designation context, direct detail routes. Adapt to actual app; do not copy school roles, paths, Zustand or Firestore assumptions.

Verify keyboard/touch, focus, viewport/clipping, navigation, denied actions and entity results, loading/error, stale request cancellation and no eager query. Use actual permission and data sources.
