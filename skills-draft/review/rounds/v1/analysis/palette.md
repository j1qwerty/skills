# Command palette: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: skills-draft/design.md, react-pnpm-skill.md, code-skill.md

## Existing assessment / scope

Current file is a specific AppShell, school-domain routes and cmdk implementation example. Generalization is the key change.

## Avoid / rejected candidate

Do not copy school entities, Zustand or cmdk dependency into every app.

## Candidate additions

### palette-1: Generalize project-specific paths

Priority: High

Reason: Existing examples are not universal requirements.

Proposed text: Treat AppShell/store/nav paths, school roles and command IDs as examples. Inspect the actual routing, state, permissions and component conventions; reuse installed palette primitives where practical.

### palette-2: Accessible keyboard and permissions

Priority: High

Reason: Search can leak restricted entity names and routes.

Proposed text: Support Ctrl/Cmd+K, Escape, arrow keys, focus trap/restoration and touch entry. Use the same permission source as navigation and backend entity search, including direct URL authorization. Never show restricted records in suggestions.

### palette-3: Bounded entity search

Priority: Normal

Reason: Search should not fetch all data on startup.

Proposed text: Fetch permitted entities only when open and relevant, debounce remote searches, cancel stale responses, cap results, show loading/empty/error states and avoid duplicate queries. Use IndexedDB indexes in local mode when appropriate.
