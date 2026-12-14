---
name: demo-scenarios-docs
description: Create or update project-independent demonstration scenario documentation in Markdown and a readable offline HTML guide. Use for client demos, feature walkthroughs, role-based workflows, branching business processes, API mapping, and scenario coverage reviews of any application or software project.
---

<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJzY2VuYXJpby12Mi0xIl0sIm5vdGVzIjp7InNjZW5hcmlvLXYyLTEiOiIifSwiY3VzdG9tIjoiIn0= -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Scenario reuse and readable output

Publish a compact scenario index with IDs, roles, stages and links to detailed branches. Use it as the handoff to playback, screenshots, user guide and client demo deck; keep detailed API information in this canonical scenario document. For large HTML split by module with shared CSS/navigation and print-friendly expanded content.

<!-- skills-review:v2:end -->


<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJzY2VuYXJpby0xIiwic2NlbmFyaW8tMiIsInNjZW5hcmlvLTMiXSwibm90ZXMiOnsic2NlbmFyaW8tMSI6IiIsInNjZW5hcmlvLTIiOiIiLCJzY2VuYXJpby0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Shared scenario identifiers

Assign stable scenario and phase IDs and reuse them in demo playback, capture matrix and user guides. Link cross-role transitions and alternate paths using those IDs; preserve IDs when updating.

### Phase and data provenance

Label each scenario's execution mode (local persistent, mock, real backend, planned) and distinguish actual repository/IndexedDB operations, actual network calls and planned API contracts. Include synthetic demo fixtures and a reset scope when needed; do not label simulated permission checks as server authorization.

### Compact documentation parity

Keep the Markdown canonical. Default to compact phase summaries and accessible expandable technical details in HTML; verify keyboard/touch, deep links, print expansion and all branch links. Split by module only when navigation or size warrants it.

<!-- skills-review:v1:end -->


# Demo scenarios documentation

## 1. Purpose and scope

Create a practical guide that explains what a software project does, who uses it, how to demonstrate its features, what happens at each step, and how different decisions change the outcome. The same guide must serve nontechnical clients, stakeholders, demonstrators, developers and reviewers.

This skill is general-purpose. Apply it to any domain, technology stack, architecture or project size: web, mobile, desktop, CLI, API-only, backend services, automation, libraries and offline/local-first applications. Adapt terminology, scenarios and output to the project; never assume a particular framework, industry, approval hierarchy, API style or user role. For a library or service, use consumers, callers, operators, commands or integrations instead of inventing screens or roles.

This is a documentation task, not a feature implementation or automated in-app demo task. Do not change application code, permissions, data models or business rules to make the documentation match an imagined workflow.

## 2. Resolve the project and working mode

- Identify the project location (local directory, repository URL, attached source, or accessible workspace), target branch/version and scope. Reuse details already supplied or unambiguously established in context. If essential details are missing, ask only for those details together. Never ask again for known information.
- Confirm the local directory or repository/branch before writing if the target is ambiguous. Default to the existing working branch when the user has clearly selected it. Do not silently switch branches or overwrite unrelated edits.
- Determine whether this is a new guide, an update to an existing guide, or a review of selected modules. Default to all implemented features for a new guide.
- Follow the project's existing conventions and instructions. If committing or opening a PR is requested or already authorized, use the specified branch and commit strategy; otherwise leave the documentation changes ready for review. Do not push or publish without authorization.
- Use available tools to inspect the source. If parallel agents are available and useful, divide research by module or architecture layer and reconcile findings; do not require them or pretend to have used them. If source, branch, runtime or credentials are unavailable, document the limitation, use what is available and mark unverified claims explicitly.

## 3. Required output

Create or update the following directory relative to the project root unless the user explicitly specifies another path:

```text
docs/
└── demo-scenarios/
    ├── DEMO_SCENARIOS.md
    ├── index.html
    └── styles.css
```

- `DEMO_SCENARIOS.md`: complete, canonical scenario guide, readable on its own.
- `index.html`: equivalent content in a polished, interactive, accessible presentation for demonstrations and technical review.
- `styles.css`: shared stylesheet for all HTML pages.

Prefer one HTML file and one CSS file. Use small inline vanilla JavaScript only where interaction needs it; do not introduce a framework, CDN, build step or runtime dependency. If size makes a single HTML file genuinely hard to use or maintain, split by module, keep `index.html` as the shared index, reuse `styles.css`, and maintain stable links and navigation. Keep one canonical Markdown file by default. Use relative links and local assets only. Never include credentials, personal data, tokens or production secrets. If the project cannot be written to, deliver the same files in a downloadable package or available workspace and explain the limitation.

## 4. Inspect before documenting

Read project instructions, README, existing docs, configuration, route definitions, UI screens/components, permission checks, business logic, services, persistence, contracts, API clients, tests and relevant integration code. Adapt this inventory to the architecture. Trace features end to end rather than inferring behavior from names or screenshots alone.

Build a working inventory of:

- Modules, features, entry points, user journeys and dependencies.
- Roles, capabilities, permission scopes, ownership restrictions and role handoffs.
- Business states, transitions, decision conditions, validations and exceptions.
- Actual APIs, commands, events, background jobs, local storage and other operations.
- Data changes, notifications, integrations, reports and observable side effects.
- Demo prerequisites, safe fixtures and testable workflows.

Verify which features are implemented, partial, planned, unavailable or not applicable. Distinguish code-confirmed behavior from runtime-verified behavior. Mark unknowns instead of making assumptions. Record useful relative source paths and symbols, and the reviewed branch/commit or version when available. Do not treat an endpoint declaration, UI control or test stub alone as proof of a working end-to-end flow.

## 5. Plan scenario coverage

Create a scenario index and coverage matrix before deep documentation. Group scenarios by module and business journey, not by arbitrary screen or endpoint. Assign stable IDs (`DS-001`, `DS-002`, etc.). Use meaningful titles and preserve existing IDs when updating. Branches can use suffixes such as `DS-003-A`; never renumber old scenarios unnecessarily.

Cover all implemented features and meaningful paths, including when applicable:

- Primary successful journeys and everyday operations.
- Alternative inputs, choices, states and outcomes.
- Multiple roles, handoffs, approvals, reviews, feedback, escalation, return for correction, resubmission, rejection, reopening and cancellation.
- Permissions, restricted actions, ownership, different access scopes and administrative configuration.
- Required data, validation errors, duplicate operations, failed requests, recovery and retry paths.
- Search, filtering, reporting, exports, imports, notifications and automated activities.
- Offline access, synchronization, conflicts, integrations, scheduled jobs and other project-specific behavior.

Group repeated or trivial interactions into a meaningful scenario; do not create a separate scenario for every button. Cover low-frequency features too, but distinguish core demo journeys from optional or exception paths. Avoid an exhaustive combinatorial explosion: document meaningful behavior differences and state explicitly which combinations are grouped. Do not present planned or missing features as functional demos.

For large projects, divide into manageable modules and prioritize core end-to-end workflows first, then supporting features, then alternatives and edge cases. Continue until the agreed scope is covered or a real blocker is recorded.

## 6. Canonical Markdown structure

Use the following sections, adapting them to the project:

1. Title, project/version, scope, verification status and last reviewed date.
2. How to use this guide: client demo path, technical review path and scenario reading conventions.
3. Demo preparation: safe demo environment, roles/accounts (aliases only), required fixtures, initial state, dependencies, setup and reset instructions. Identify destructive steps and use a disposable environment; never reset or mutate real production data for a demonstration.
4. Role and terminology overview in plain language.
5. Recommended demonstration order and scenario index (ID, module, scenario, roles, purpose, prerequisites/dependency, coverage status).
6. Detailed scenarios, grouped by module.
7. Coverage matrix and unresolved gaps.
8. Source references and change/review notes where useful.

Use the following scenario template. Omit truly irrelevant fields or label them N/A; do not fill them with invented details.

```markdown
### DS-001: [Meaningful scenario title]

**Module:** [Module]
**Scenario:** [What is happening, in one or two plain-language sentences]
**Why it matters:** [Business/user benefit]
**Roles involved:** [Role names and responsibilities, or actors/callers]
**Prerequisites:** [Permissions, data, starting state, setup, prior scenarios]
**Trigger:** [How the scenario starts]
**Expected outcome:** [What the audience should see at the end]
**Verification:** [Runtime verified / Code verified / Partial / Unverified / Not applicable]

#### Quick walkthrough

1. [First meaningful action, actor, and visible result]
2. [Next action or handoff]
3. [Outcome]

#### Detailed steps

| Step | Actor / role | Screen or entry point | Action / input | API or operation | Why it runs | Expected result / state / next actor |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | ... | ... | ... | ... | ... | ... |

#### Decision points and alternate paths

| At step | Condition / choice | What happens next | Next role / state | Continue at |
| --- | --- | --- | --- | --- |
| ... | ... | ... | ... | Step ... / DS-... / End |

#### Technical details and references (as needed)

- [Relevant endpoint details, validations, permissions, side effects and source pointers]

#### Demo checks and cleanup

- [What to verify, what data was changed, and how to safely restore the starting state]
```

Start each scenario with its purpose, roles, prerequisites and short walkthrough before the detailed table. Include what to click/select/type, where to navigate, and how to recognize success. Use actual labels and representative synthetic inputs. Include actor changes even within a single scenario, and show which actor acts next and whether routing is manual or automatic. For API-only or CLI projects, document the actual entry point and invocation rather than UI instructions.

## 7. Make complex scenarios easy to digest

Explain the business process first, then the technical implementation. Write for a reader who has never seen the project. Use short sentences, concrete verbs, familiar words and consistent terminology. Define acronyms and project-specific statuses once. Do not hide important conditions just to simplify a flow.

- Begin with a one-sentence explanation of what the scenario accomplishes and a short 3–7 step overview where practical.
- Break long scenarios into named phases (for example, prepare, submit, review, resolve); avoid a wall of text or a huge uninterrupted table. Keep real project terminology and choose phases based on actual behavior.
- Show the normal route first, then alternate routes as distinct compact branches. Use a small decision table, simple flow diagram, or role-labeled timeline only when it makes the flow clearer.
- Describe decision conditions as plain-language if/then statements; identify the originating step, condition, resulting state, next role and exact continuation or termination. Show loops, retries, joins and return-to-step paths explicitly. Link to another scenario by ID when a reusable process branches off. Do not duplicate the whole shared process.
- Separate manual actions from automated actions and make role transitions obvious. For complicated multi-role flows, include a compact handoff summary or swimlane-style diagram when useful.
- Keep the client-facing explanation short without dropping behavior from the detailed documentation. Technical details must remain discoverable on demand.

## 8. Document actual APIs and operations

For every meaningful scenario step, trace the real operation(s), their order and purpose. Include HTTP method and actual path/route template when applicable, or GraphQL operation, RPC, WebSocket event, CLI command, service invocation, local persistence operation or other architecture-specific equivalent. If a step triggers multiple operations, list each call with its own purpose and meaningful result; use nested details or numbered substeps when needed. Include important page-load, lookup, validation, save, workflow transition and refresh calls, including conditional calls and background actions that affect the scenario. Group repetitive polling or pagination and explain its trigger/frequency when relevant.

Explain what each call does and why the workflow needs it. Where material, record request inputs or fields (sanitized), response/status, validation, permissions, state/data changes, side effects, retry or failure behavior, and next routing. Distinguish UI-triggered requests from server-side operations and external calls. Do not confuse endpoint existence with invocation. If no operation occurs, write `No API call` or describe the local UI/state action. For frontend-only or offline apps, name the actual storage/state/mock operations instead of inventing APIs. Mark external or inaccessible implementations as unverified.

This is a scenario guide, not a duplicate OpenAPI reference. Link to existing API documentation for exhaustive schemas. Avoid raw credentials, auth headers, personal records, internal secrets and unnecessarily large payloads. Client mode may hide technical fields by default, but the full details must remain available in the Markdown and HTML technical mode.

## 9. HTML presentation and interactions

Build a clean, responsive, offline-capable guide with clear visual hierarchy and readable typography. Use a restrained project-appropriate palette, adequate whitespace, visible focus, clear contrast and consistent semantic colors. Match project branding if available, without copying application complexity. Use CSS custom properties for colors and spacing. Avoid decorative animations or overloaded dashboards.

### Layout

- Header with project title, version/scope and compact controls; searchable scenario navigation/sidebar (collapsible on small screens).
- A clear index grouped by module, with stable deep links to scenario headings; previous/next navigation where helpful.
- Scenario cards/sections with title, one-line purpose, roles, prerequisites, expected result, compact walkthrough and detailed steps.
- Distinct visual treatment for role handoffs, automated actions, API details, decisions, alternate outcomes and warnings. Use labeled tables, timelines or small diagrams as appropriate.
- Use readable tables with appropriate wrapping or horizontal scrolling. Do not force the reader to scroll an entire page horizontally. On small screens, keep all fields reachable.

### Progressive disclosure (required)

Default to a compact client-friendly presentation. Provide two modes using the same content, without duplicating the source data:

- **Client view:** show what to demonstrate, who does it, the main steps, important choices, and expected results. Keep the workflow understandable without API terminology.
- **Technical view:** expose all steps, endpoint/operation details, validations, source pointers, state changes and technical outcomes.

Use native `<details>` and `<summary>`, labeled expand/collapse controls, or compact expandable rows for detailed tables, API groups, long notes, alternate paths and complex explanations. Provide an expand/collapse-all control. Use short hover/focus tooltips for optional definitions, status explanations, role descriptions or brief API summaries where they genuinely help. Tooltips must be accessible by keyboard and touch (click/tap or focus alternative), and must not be the only way to obtain important information. Use expandable content instead of long tooltips. Never hide critical warnings, branch conditions or outcome information exclusively on hover. Keep summaries visible and make hidden details discoverable by labels such as `Show 4 API calls` or `View 3 alternate paths`.

Include search across scenario titles, roles, steps, API details and branches, and filters for module and role; add status/type filters when useful. Search should locate matches even inside collapsed sections and make them discoverable. Provide a clear reset and no-results message. Preserve direct anchor navigation regardless of filters (clear or adjust filters and reveal the target as needed). Keep controls functional and simple. Avoid requiring an internet connection, external fonts, or a local web server; open from `file://` whenever practical. Use safe DOM APIs and escape project-derived text; avoid inserting untrusted HTML.

### Suggested semantic color scheme

| Meaning | Default color family |
| --- | --- |
| User action / normal step | Blue |
| Role, permission or handoff | Purple |
| Success / approval / completion | Green |
| Pending / review / decision / correction | Amber |
| Error / rejection / restriction | Red |
| API / automatic operation | Teal or cyan |
| Prerequisite / reference / neutral note | Slate or gray |

Adapt to the project and maintain legibility. Pair colors with text labels, icons or shapes; never use color as the sole signal. Keep tables restrained; use color accents rather than filling every cell. Make print/PDF output readable, expand relevant hidden content for printing, avoid clipped tables, and omit navigation/interactive controls from print. Use semantic headings, tables with headers, keyboard-operable controls and clear focus states. Respect reduced-motion preferences.

## 10. Keep Markdown and HTML synchronized

Markdown is the canonical source of truth. Prefer deriving HTML from the same structured scenario content or a deterministic transformation when practical, but do not introduce a mandatory generator or extra project dependency. If editing separately, cross-check every scenario's ID, title, role, steps, operations, decision branch and outcome. Technical content hidden by the HTML presentation must still be present in the HTML and accessible.

Work incrementally:

1. Create the Markdown skeleton, coverage matrix, HTML shell and shared CSS.
2. Inspect one module or journey deeply and trace its actual behavior.
3. Add or update its scenarios in Markdown; include branches and references.
4. Immediately add/update the matching HTML content and navigation. Do not postpone HTML until the entire Markdown is finished.
5. Verify the module's documented behavior against code and runtime where possible; fix both formats together and update the coverage matrix.
6. Continue with the next module, revisiting shared dependencies and cross-scenario links as needed.
7. Perform a final project-wide coverage and presentation review.

If working with commits under user authorization, keep Markdown and HTML changes together in coherent documentation commits. Do not include unrelated source changes. If interrupted, leave the two formats in a consistent usable state and mark incomplete coverage clearly.

## 11. Coverage and verification

Maintain a matrix with module, feature or workflow, scenario IDs, roles/actors, important operations, branch coverage, implementation status, verification status and open gaps. A module is complete only when its implemented features and meaningful alternative paths are documented or explicitly accounted for. Separately track excluded, planned and inaccessible items with reasons. Include relevant APIs/operations that have no user-facing workflow as technical/automated scenarios where appropriate; do not force internal plumbing into client demos.

Verification levels:

- **Runtime verified:** actually exercised the described path and observed its outcome in a safe environment; record relevant evidence or test reference.
- **Code verified:** traced the implemented path through relevant source, but did not execute it.
- **Partial / unverified:** evidence is incomplete, inaccessible or contradictory; explain what remains uncertain.
- **Not applicable:** the operation, role or feature does not apply to this architecture or scope.

Do not claim runtime success, complete coverage, working permissions or successful API responses without evidence. Existing tests are supporting evidence, not proof of a new runtime check unless they were run and results observed. Report any real implementation inconsistency separately rather than silently fixing it or documenting it as expected success.

Before finishing, check:

- All in-scope modules, features, roles, meaningful paths and operations are mapped; scenario IDs are unique and stable.
- Step order, actual routes, permission rules, automated actions, state transitions, decision conditions and handoffs match the reviewed implementation.
- Cross-scenario links resolve, loops and termination points are clear, and setup/order/reset instructions are safe and coherent.
- Markdown and HTML contain equivalent scenario content, including technical details and alternate paths. Coverage counts agree.
- HTML opens offline; test navigation, search, filters, mode switching, expand/collapse, anchors, hover/focus/touch alternatives, responsive layouts and printing when suitable browser tools are available. Check for broken links, missing styles, script errors and inaccessible controls.
- No secrets, real personal data, fabricated behavior, stale placeholders or unrelated changes remain.

Use static checks if runtime/browser access is unavailable and explicitly report what was not tested. Never invent test results. Continue fixing documentation issues until the checks pass or remaining blockers are clearly listed.

## 12. Update mode

When a guide already exists, inspect its current structure, scenario IDs and last reviewed version. Compare the relevant changes (commits/diffs or current source) to existing coverage. Revisit affected workflows, permissions, API calls, shared dependencies, role handoffs and branches. Update affected scenarios in both files, add new IDs for new journeys, and mark removed scenarios as retired or remove them with a migration note if needed. Preserve unrelated verified content and stable links. Update the coverage matrix, index, review metadata and change notes, then verify the affected flows and overall consistency. Avoid rebuilding the entire guide unless necessary.

## 13. Final handoff

Return the paths or downloadable files, reviewed project/branch/version, scenario and module counts based on the actual matrix, coverage status, key gaps, verification performed and any checks not possible. Mention any scope decisions, assumptions or deviations from the requested structure. If authorized to commit or create a PR, provide the actual commit/PR reference and status. Do not claim completion for inaccessible or unverified work. Keep the final summary concise and point the user to the HTML entry page for the demonstration and Markdown for the full source guide.
