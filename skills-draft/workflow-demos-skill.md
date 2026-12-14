---
name: workflow-demos
description: Create or improve an application's in-app workflow guide and interactive automatic demonstrations using its real UI. Use when asked to add workflow walkthroughs, guided tours, automatic demos, product training, role-based demonstrations, or a play-all workflow experience. Confirm repository, branch, and local or remote execution before modifying the project. Include bottom-mounted playback controls, adjustable speed, safe demo data, and end-to-end verification.
---

<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJkZW1vcy12Mi0xIiwiZGVtb3MtdjItMiJdLCJub3RlcyI6eyJkZW1vcy12Mi0xIjoiIiwiZGVtb3MtdjItMiI6IiJ9LCJjdXN0b20iOiIifQ== -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Demo reset and interruption contract

Define what happens to a running async operation when paused/stopped. Cancel where safe or wait for the current operation to settle, prevent new steps, release listeners/timers, and reset only the demo namespace. Verify repeat playback and failure recovery without touching normal records.

### One scenario inventory

Use the canonical scenario IDs and documented role/branch prerequisites when available; record unsupported playback branches and link to the manual scenario instead of pretending automation covers them.

<!-- skills-review:v2:end -->


<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJkZW1vcy0xIiwiZGVtb3MtMiIsImRlbW9zLTMiXSwibm90ZXMiOnsiZGVtb3MtMSI6IiIsImRlbW9zLTIiOiIiLCJkZW1vcy0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Local demo namespace

For local-first apps use a separate demo database/namespace or isolated repository instance. Seed deterministic synthetic records, reset only that namespace, guard against duplicate runners and verify normal database contents remain unchanged after completion, stop and replay.

### Scenario identity and handoff

Reuse stable scenario IDs and expected persisted outcomes from demo-scenarios-docs when available. Mark unsupported branches and role changes explicitly; keep the combined demo ordered by dependencies.

### Hosted testing policy

Use local browser checks when available. Hosted CI or remote test services require explicit authorization; if unavailable, record unverified behavior and provide reproducible commands rather than implying success.

<!-- skills-review:v1:end -->


# Workflow demos skill

## 1. Purpose

Create an in-app guide that teaches users how to complete the application's actual workflows. Add an automatic demonstration for each eligible workflow and a combined demonstration that plays every eligible workflow in sequence.

The demonstrations must operate the real application UI. They should navigate pages, open menus and dialogs, enter sample values, select options, click buttons, submit forms, and show the resulting states where appropriate. The user watches the application perform the workflow with clear explanations and visual highlights.

This skill is project-independent. Adapt it to the existing technology stack, architecture, routes, design system, business rules, roles, and permissions. Do not assume a specific framework, database, repository, application domain, or authentication system.

## 2. Confirm the project and execution mode first

Before inspecting private local files, editing code, creating branches, or making commits, establish the working context. Reuse details the user has already provided. Ask only for missing decisions, preferably in one message.

Confirm:

- Repository URL or project name.
- Whether the work is on a local checkout or a remote repository.
- Source/base branch containing the code to be used.
- Target branch for the implementation, whether existing or new.
- Delivery method: direct commits, a single pull request, separate pull requests, or local changes only.

For local work:

- Explicitly confirm with the user that the work should be performed locally before accessing or modifying the local checkout.
- Confirm the local project directory if not already supplied.
- Check the current branch, Git status, uncommitted changes, and repository configuration after confirmation.
- Preserve existing user changes. Never reset, discard, stash, or overwrite them without authorization.
- If the execution environment supports subagents and the task is large, ask whether the user wants them and whether they have model or reasoning-level preferences. Do not require subagents for small tasks.

For remote work:

- Confirm that the repository and requested branches are accessible.
- Use the available repository integration or authenticated development environment.
- Do not assume local terminal, browser, or clone access exists. Use supported CI or browser-testing tools when local execution is unavailable.
- Do not create a pull request, push changes, or commit to an unintended branch.

If the user delegates branch and delivery decisions, prefer a dedicated feature branch and one pull request against the confirmed base branch. Do not merge or release unless the user requests it.

Do not repeat questions whose answers are already clear. Do not claim access to a repository or execution environment until verified.

## 3. Understand the application before implementing

Read the relevant project instructions, README, contribution rules, package manifests, configuration, routes, navigation, layouts, authentication, authorization, state management, data layer, existing tests, and any existing user guide or onboarding system.

Run or inspect the application using the available development environment. Use its existing package manager and commands.

Identify:

- Major user roles and what each role is permitted to do.
- Core business workflows, including their start and end states.
- Pages, forms, dialogs, menus, actions, and dependencies used by each workflow.
- Required inputs, validation, prerequisites, and realistic sample values.
- Workflows that continue across different roles or require approvals.
- Existing guides, help pages, tours, onboarding, seeded data, or demo modes.
- Operations that write data, send messages, upload files, trigger integrations, or cause other side effects.
- Existing UI components and patterns that can be reused for the guide and demo controls.

Map workflows to actual implementation and permissions. Do not describe or demonstrate an action that the application does not support. Do not implement unrelated features merely to make a demonstration possible. Report missing functionality, or request approval if a genuine product change is needed.

Create a working inventory with workflow ID, title, description, role(s), prerequisites, UI steps, expected result, demo eligibility, and safety constraints. Use the inventory to track implementation and test coverage. Keep it in project documentation when appropriate.

## 4. Build or improve the in-app workflow guide

If the application already has a guide, extend it instead of creating a duplicate. Otherwise, add an accessible guide page or section in an appropriate part of the existing navigation.

The guide should contain:

- A concise introduction explaining the guide and the safe demo environment.
- A clear list or card layout of workflows, grouped by role, feature, or business process where useful.
- A title, short description, relevant roles, and prerequisites for each workflow.
- A written walkthrough with ordered steps explaining where to go, what to do, and the expected result.
- A visible **Demo** button with a play icon for every demo-eligible workflow.
- A prominent **Demo all workflows** or **Play all demos** button that starts the combined sequence.

If workflow detail pages or expanded guide views exist, make the Demo action available there too. Reuse the application's existing icons, typography, colors, buttons, spacing, and theme support. Keep the guide simple, responsive, and consistent with the application.

The written guide must remain usable without running a demo.

### Workflow coverage

Cover all existing major workflows, including role-specific workflows and multi-role handoffs. Prefer realistic end-to-end business processes rather than isolated demonstrations of every individual button.

By default, include first sign-in, basic orientation, or introductory navigation as written guide content if useful, but exclude them from automatic demos and the play-all sequence. Internal sign-in or role switching required to demonstrate a business workflow is still allowed in the isolated demo environment.

Do not silently omit workflows. Record any exclusions, explain why, and identify whether they require missing features, unavailable environments, or user approval.

## 5. Implement the automatic demonstration system

### 5.1 Shared architecture

Build one reusable demo system for the entire application rather than separate, duplicated implementations for each workflow.

Separate:

- Workflow definitions and ordered step data.
- Demo runner and playback state.
- UI target discovery and highlighting.
- Playback controls and narration.
- Demo workspace creation, isolation, reset, and cleanup.
- Guide integration.

Use the application's existing language, framework, routing, components, and conventions. Choose an implementation that fits the project. A same-origin isolated iframe, dedicated demo route, or separate sandbox application instance may be suitable for web applications. Other application types may need a different isolation strategy.

Do not introduce a new framework or a heavy runtime dependency when existing browser or application APIs are sufficient.

### 5.2 Workflow and step definitions

Use declarative, readable definitions. Each workflow should have a stable ID, title, description, required roles, setup or prerequisites, ordered steps, and expected completion conditions.

Each step should support the applicable fields:

- Stable step ID and human-readable title.
- Short narration explaining the action and why it matters.
- Target selector or platform-specific UI identifier.
- Action type and action arguments.
- Optional sample data, pre-action delay, post-action delay, timeout, or readiness condition.
- Expected result or completion assertion.
- Optional role and route requirements.

Support common actions as needed: navigate, wait for UI, highlight, click, open menu, type, select, toggle, scroll, upload a safe sample file, close dialog, switch demo role, and verify the outcome.

Prefer stable accessible roles, labels, and dedicated data attributes for automation. Avoid brittle positional selectors, generated CSS class names, arbitrary coordinates, and hardcoded production record IDs. Resolve generated records and dynamic targets using predictable demo identifiers or runtime values.

### 5.3 Real UI interaction

Demonstrate the same interface a normal user would use.

- Navigate through actual application pages and controls. Internal route navigation is acceptable when it does not hide a meaningful workflow action.
- Open real menus, dropdowns, dialogs, drawers, and forms.
- Enter sample values visibly, preferably with readable character-by-character typing for text fields.
- Select options and trigger the normal input, change, blur, and submission behavior expected by the framework.
- Scroll targets into view before highlighting or interacting with them.
- Demonstrate file selection using harmless synthetic fixtures if the workflow requires uploads.
- Use the application's validation, permissions, and business logic.
- Show resulting records, status transitions, notifications, or other visible outcomes.
- For role changes, use authorized demo accounts or the application's approved sandbox role-switching mechanism. Never grant production permissions or bypass production authorization.

Do not replace the real UI with screenshots, pre-recorded video, fake replicas, or static slides. Do not directly mutate application state to pretend a UI action succeeded. Data setup may use a safe fixture mechanism, but the demonstrated business actions must go through their actual UI paths.

### 5.4 Playback pacing and highlighting

The default playback speed should be slow enough for a first-time user to understand each action.

For a normal step:

1. Wait for the correct route, visible target, and enabled or otherwise appropriate UI state.
2. Scroll the target into view if needed.
3. Update the bottom narration with the step title and explanation.
4. Highlight the target before performing the action.
5. Perform the action through the real UI.
6. Wait for and verify the expected result.
7. Allow the user time to observe the result before advancing.

As an initial default at 1x speed, use roughly 1,000–1,500 ms of pre-action reading/highlight time, 500–1,000 ms of post-action observation time, and a readable typing interval. Tune these values to the actual UI and narration length. Longer transitions should wait for conditions instead of relying only on fixed delays.

Use a clear outline, ring, or similar emphasis that remains visible in light and dark themes. Avoid flashing effects. Do not obscure the control being demonstrated. Highlighting must follow the target when scrolling, resizing, or changing layouts. Remove old highlights when the target changes or playback ends.

Support reduced-motion preferences while preserving explanations and visual focus.

## 6. Bottom-mounted demo playback controls

This is a mandatory UI requirement. All demo narration, playback information, and primary playback controls must appear in a bottom-mounted control panel, not in a top header or banner.

A typical layout:

```text
+---------------------------------------------------------------+
|                                                               |
|                     Actual application UI                     |
|                                                               |
|                   Highlighted current action                  |
|                                                               |
+---------------------------------------------------------------+
| Workflow title                        Workflow 2 of 8          |
| Step 3 of 10 · Select the required option                     |
| Short explanation of the current action and its purpose.      |
| Progress --------------------------------------------------   |
| [Pause / Resume] [Speed: 1x] [Stop / Exit]                       |
+---------------------------------------------------------------+
```

Adapt this layout to the application's design system. It is an example of the required placement, not a rigid visual specification.

### Required information and controls

- Current workflow title.
- Current step number and total steps in the workflow.
- Current step title and explanation.
- Overall workflow number and count when running multiple workflows.
- Progress indicator based on actual completed steps.
- Pause and Resume (one context-sensitive button is preferred).
- Playback speed selector.
- Stop or Exit control that safely terminates the demo.
- Clear completion and error states in the bottom panel.

### Placement and responsive behavior

- Anchor the panel to the bottom of the demo viewport or dedicated demo layout.
- Reserve space for it where possible so it does not hide bottom navigation, form submission buttons, table actions, or other application content.
- Ensure the runner can scroll any target into the visible application area above the panel.
- Keep it visible throughout route changes, dialogs, role changes, and workflow transitions.
- Keep it compact on desktop and allow text and controls to wrap on small screens.
- Respect mobile safe areas, browser resizing, keyboard navigation, visible focus, and light/dark themes.
- Keep playback controls interactive even while the underlying application is in automatic playback mode.
- Avoid placing competing demo narration or playback bars at the top of the page. Existing application headers should remain unchanged.

### Playback speed

Provide at least these speed options:

| Speed | Behavior |
| --- | --- |
| 0.5x | Slow, suitable for reading and learning |
| 0.75x | Slightly slower than normal |
| 1x | Default, normal demonstration pace |
| 1.5x | Faster playback |
| 2x | Fast playback |

Use a single shared speed setting for the runner and controls. Apply speed changes during playback without restarting or losing progress. Preserve the selected speed across workflows within the same play-all session.

Scale intentional narration delays, highlight dwell time, typing intervals, and post-action observation delays using the selected multiplier. For example, a 1,200 ms teaching delay becomes 2,400 ms at 0.5x and 600 ms at 2x.

Do not shorten real network, rendering, readiness, validation, or operation timeouts just because playback is faster. Always wait for the application to reach the required state before advancing. Do not make speed changes cause duplicate, missing, or reordered actions.

### Pause, resume, stop, and exit behavior

- Pause prevents new automated actions, typing, navigation, and progress advancement. If an already dispatched application operation cannot be paused, allow it to settle without triggering the next automated step.
- Resume continues from the same playback position and must not restart or duplicate the current workflow or an already completed action.
- Stop cancels pending timers, waits, and future automated actions. Use cancellation signals or the equivalent platform mechanism.
- Closing the demo, navigating away from its host, or unmounting the runner must release its resources and prevent stale callbacks from interacting with the application.
- Exit restores the original application session, route, and relevant UI state without altering normal user records.
- After completion, allow the user to read the final result and close the demo or replay it from a clean demo workspace.

Prevent accidental interference with automated actions. A clearly labeled demo mode can block direct interaction with the underlying application while leaving playback controls fully available. Provide keyboard-accessible controls and manage focus appropriately.

## 7. Individual demos and combined playback

### Individual demo

Clicking a workflow's Demo button should:

1. Start an isolated demo session.
2. Prepare the correct sample data and authorized demo role for the selected workflow.
3. Begin at the workflow's logical start state.
4. Play only that workflow's ordered steps.
5. Verify and display its completion result.
6. Allow the user to exit or replay without affecting normal data.

Each workflow must run independently, even if it normally follows another workflow. Provide its necessary prerequisite fixtures without requiring the user to run earlier demos first.

### Demo all workflows

Clicking the combined Demo button should run all eligible workflows in a logical order matching the guide, unless a dependency requires a documented different order.

- Start a clean isolated demo session.
- Run one workflow at a time, in order, without requiring manual clicks between workflows.
- Update the current workflow title, workflow count, step narration, and progress as playback advances.
- Preserve pause, resume, stop, and speed behavior across workflow boundaries.
- Prepare the next workflow's prerequisites safely. Reuse previous workflow results when the business process naturally continues, or reset relevant fixtures when workflows are independent.
- Switch demo roles as necessary while respecting the application's role permissions.
- Verify each workflow's expected outcome before moving to the next.
- Do not silently skip a failed workflow or report successful completion when a step fails.
- Show a clear final completion state after all eligible workflows succeed.

Prevent simultaneous runners or overlapping demos. Starting or replaying a demo must never leave an older runner executing in the background.

## 8. Demo data and isolation

Automatic demonstrations can perform writes, approvals, uploads, notifications, and other sensitive operations. Protect normal application data and external systems by design.

Before enabling any write-capable demo, establish a safe isolation strategy appropriate to the project:

- For local-first applications, use separate namespaced databases, storage keys, caches, session state, synchronization channels, and other persistence mechanisms as needed.
- For backend applications, use a dedicated demo tenant, sandbox environment, test database, or approved isolated server-side workspace with restricted demo credentials.
- For external services, use test endpoints, approved sandbox integrations, or simulated delivery. Never send real emails, SMS, payments, approvals, or external requests as part of a demo.
- Use synthetic people, organizations, records, credentials, and files. Do not copy private user data or production records into demo fixtures.
- Do not store production credentials or secrets in workflow definitions, fixtures, client bundles, documentation, or test logs.
- Keep ordinary users' authentication, permissions, session state, route, and records unchanged.
- Prevent cross-tab synchronization, service workers, background jobs, or shared caches from leaking demo writes into normal application state.
- Reset or clean up only demo-owned data on exit or replay. Never delete unrelated storage or clear the entire user's browser storage.
- Ensure a dedicated demo route or query parameter cannot grant elevated permissions against production systems.

Use realistic sample records so workflow results make sense. Prefer reusing the project's existing safe seed data when available.

If safe isolation is not possible, do not perform destructive or externally visible actions against live data. Implement and test the safe portions, identify the blocked workflows, and explain what sandbox support is required. Do not quietly substitute a fake success state.

Do not introduce a new backend or substantially change the application's architecture solely for demos without user approval.

## 9. Error handling and maintainability

Every step must have a bounded wait and a clear failure path. Handle missing targets, disabled buttons, unexpected routes, inaccessible roles, validation failures, asynchronous loading, and unexpected dialogs.

If a step fails:

- Stop advancing the workflow.
- Remove stale highlights and cancel pending actions.
- Show the workflow name, step number, and a readable reason in the bottom panel.
- Allow the user to safely exit or restart from clean demo data.
- Log useful diagnostics without exposing secrets or private records.
- Do not repeatedly click controls or resubmit state-changing operations as an automatic retry.

Keep workflow definitions easy to update as the application changes. Prefer shared helpers, stable selectors, consistent naming, and narrowly scoped UI changes. Avoid changing existing business rules, navigation behavior, or the design of unrelated pages.

## 10. Implementation order

Follow this sequence unless project constraints require an explicitly documented change:

1. Confirm project, execution mode, branches, and delivery method.
2. Inspect the code, run the existing application where possible, and establish the workflow inventory.
3. Design demo isolation and prepare safe sample fixtures.
4. Build or improve the written workflow guide.
5. Implement the shared runner, target highlighting, and cancellation behavior.
6. Implement the bottom playback panel, narration, progress, pause/resume, stop, and speed control.
7. Implement one representative end-to-end workflow and verify it in the real UI.
8. Add the remaining workflow definitions one at a time. Test each before proceeding to the next.
9. Implement and verify combined playback and multi-role transitions.
10. Run full regression, accessibility, isolation, and end-to-end checks.
11. Update project documentation and deliver through the agreed Git workflow.

When using Git, prefer small meaningful commits after verified groups of work. If the user requests a single pull request, keep all relevant commits in that one pull request. Do not merge, tag, deploy, or create a release unless requested.

Continue until all feasible agreed work is complete. Do not stop after creating only a guide, a playback scaffold, or a single example demo when the request covers the entire application.

## 11. Testing and verification

Use the project's existing test tools where possible. Add browser or UI automation tests using a suitable framework such as Playwright, Cypress, or the platform's native UI-testing tools when necessary.

Run the actual application. A production build or static inspection alone is not enough to prove that automatic workflows work.

### Required test coverage

| Area | Verification |
| --- | --- |
| Guide | All eligible workflows have working Demo buttons; written walkthroughs remain usable; play-all action is present. |
| Individual playback | Start each eligible demo independently with clean sample data and verify its actual business outcome. |
| Combined playback | Run all eligible demos in order and verify each workflow outcome and the final completion state. |
| UI actions | Verify real navigation, highlighting, typing, selection, modal interaction, form submission, and applicable uploads. |
| Role permissions | Demonstrate authorized actions only, including role changes and multi-role workflow handoffs where applicable. |
| Bottom controls | Confirm narration and controls remain at the bottom and do not obscure required targets. |
| Pause and resume | Pause during a delay or typing action; verify progress stops and resumes without duplicate actions. |
| Speed control | Verify default 1x, slower and faster options, live speed changes, and preservation across workflow transitions. |
| Stop and exit | Stop during active playback, verify no later automated actions, and return to the original application state. |
| Replay | Replay a completed or stopped demo from a clean sandbox without stale data or duplicate runners. |
| Isolation | Compare original session and data before and after individual and combined demos, including writes and cancellations. |
| Failure handling | Simulate a missing target, invalid state, or failed action; verify clear error feedback and no false completion. |
| Responsive layout | Check desktop and mobile-sized viewports, including scrolling and visibility above the bottom panel. |
| Accessibility | Verify keyboard access, focus, accessible labels, readable narration, and reduced-motion support where available. |
| Regression | Run relevant existing tests, lint, type checks, and production build using project-standard commands. |

Assert meaningful outcomes, not just that a click occurred or that a progress bar reached 100%. Examples include saved records, valid status transitions, completed forms, and correct visible results in the sandbox.

Use a faster test-only playback configuration if necessary for automated tests, but do not change normal user-facing pacing. Separately verify normal pacing and the actual user-facing speed selector. Tests must still wait for real UI readiness and check real outcomes.

If local execution is unavailable, use an available CI environment or supported remote browser-testing service. Inspect test results and logs. Fix failures and rerun relevant checks. Clearly distinguish tests actually executed from tests merely written, and do not claim unverified coverage.

## 12. Documentation and final delivery

Update the project's README or relevant developer documentation with:

- Where to find the workflow guide and how to start an individual demo or play all demos.
- The bottom playback panel and available speed settings.
- How demo data is isolated, prepared, reset, and cleaned up.
- Where workflow definitions and shared runner code live.
- How to add or update a workflow, UI target, sample fixture, or role transition.
- How to run the demo tests and any relevant setup commands.
- Known limitations or intentionally excluded workflows.

Before delivery, review the complete diff, confirm the requested branch, check for unrelated changes, and verify that no secrets or production data were introduced.

Report:

- Repository, base branch, implementation branch, and delivery method.
- What was created or changed in the guide and demo system.
- Number and names of workflows implemented, excluded, or blocked.
- Bottom playback controls, speed options, and combined playback behavior.
- The isolation method and any limitations.
- Tests run and their actual results, including failures or unverified areas.
- Commit, pull request, and CI links when applicable.
- Any material decisions made without explicit user guidance and any remaining issues.

Never claim that code was committed, pushed, tested, or released unless the action actually succeeded.

## 13. Definition of done

The implementation is complete only when:

- The application contains a usable written workflow guide.
- All eligible existing workflows have independent automatic demos using the real application UI.
- The combined demo runs all eligible workflows sequentially and verifies their results.
- Current actions are clearly highlighted and explained at a readable pace.
- All narration, progress information, and playback controls are mounted at the bottom of the demo layout.
- Pause, resume, adjustable playback speed, stop, exit, and replay work reliably.
- Normal user data, authentication, permissions, and external systems remain protected.
- Each individual demo and the combined demo have been tested against the real application UI, with any exceptions explicitly reported rather than marked complete.
- Relevant existing checks and production build pass, or existing failures and environmental blockers are documented.
- Documentation is updated and the changes are delivered using the agreed repository and branch workflow.

If any item is blocked, complete the safe and feasible portions and report the exact remaining item, reason, and required next action. Do not mark blocked work as complete.
