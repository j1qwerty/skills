---
name: new-project-scope-skill
description: Clarify a project idea, confirm functional requirements and prepare approved scope and technical planning documents before implementation.
---

# New project scope

## Operating rules

Understand the project before designing or coding. Preserve the user's terms, product name and domain language. Separate confirmed requirements, recommendations, assumptions, exclusions, conflicts, open questions and future features. Never silently decide material business or security rules. Ask only unanswered, relevant questions together; recommend a practical option and explain its trade-off. Respect instructions to wait or only remember information. Do not create files or implement anything merely because it was discussed.

## 1. Discover and clarify

Identify the problem, target users, stakeholders, product type, existing system, constraints and initial version goals. Summarize the current understanding before asking for missing decisions. Maintain a concise working register of requirements, decisions and unresolved questions, not a transcript.

Use successive clarification rounds as needed. Cover applicable areas:

- Roles, authentication, permissions, ownership, organizational hierarchy and visibility.
- Core entities, relationships, fields, identifiers, lifecycle, statuses, transitions, approval/rejection/return/reopen, delegation, history and edge cases.
- Record creation, updates, deletion/archive, imports/exports, files, search, filtering, reports, dashboards and notifications.
- Public/admin/mobile/desktop surfaces, offline requirements, financial flows, AI, external services and integration boundaries only when relevant.
- Functional validations, failure handling, audit, security, accessibility, scale, operational and legal constraints.

For each ambiguity state the issue, options, recommended choice and impact. Apply confirmed decisions to the affected workflows; do not reopen them unless conflicting information appears. Resolve critical business rules, permissions, ownership, statuses and approvals before asking permission to create the detailed scope. Do not generate any file without explicit authorization.

## 2. Detailed scope

Use the agreed location and default project-prefixed filename `<project-name>-scope.md`. This is the authoritative functional reference for a new stakeholder or developer without prior chat context. Include purpose, scope and exclusions, users and role matrix, modules, entities, field and business rules, step-by-step workflows and statuses, permissions, reports, integrations, edge cases, nonfunctional requirements, dependencies, assumptions, pending decisions and acceptance criteria as applicable. Integrate accepted clarifications into the actual sections; do not paste the raw Q&A.

Assign stable IDs to requirements and acceptance criteria, including role permissions and transitions. Link related scenarios and tests; preserve IDs when revising and mark superseded/removed requirements with reasons. Keep optional future features separate. Offer an optional `<project-name>-scope-summary.md` after delivering the detailed scope; it must agree with the source scope.

## 3. Technical discovery

After the functional scope is confirmed, establish applicable platforms, current stack, persistence, services, deployment targets, environments, resources, integration constraints, security needs and expected load. Recommend options with concrete trade-offs. Do not assume an architecture or backend is approved.

Offer relevant documents for approval rather than generating a mandatory bundle. Use project-prefixed numbered filenames and a technical document index when several documents are requested (e.g. `<prefix>-01-technical-architecture.md`).

- Architecture: boundaries, modules, interactions, dependencies, data flow, technology choices and environment differences.
- Data model and database schema/bootstrap: entities, relationships, keys, constraints, indexes, lifecycle, migrations, seed/initial setup and backup/recovery where applicable.
- Backend/API: contracts, authentication/authorization, validation, transactions, pagination, error model, background jobs and integrations if in scope.
- Frontend/client: pages, role navigation, forms, states, permissions, data adapters, accessibility and UI conventions.
- Deployment/operations: environments, secrets handling, resources, build, monitoring, restore and rollback.
- Optional `<project-name>-flows-and-diagrams.md` with Mermaid workflow/entity/architecture diagrams consistent with confirmed terminology.
- Team tasks: dependency order, scope, acceptance IDs, ownership and verification.

Use the approved technical documents as implementation references. Avoid creating irrelevant deliverables. Confirm unresolved material decisions, then check that functional, technical, security and acceptance requirements agree.

## 4. Handoff

Offer proposal DOCX/PPTX only on request; use the proposal skills, approved scope, verified facts and clearly labeled assumptions/mockups. Do not invent prices or dates.

When repository setup is authorized, pass the confirmed stack, phase, repository/branch, environment and acceptance constraints to project-init. Planning does not authorize branch creation, code, deployments or services. Link subsequent implementation tasks and tests to the approved scope. Report documents created, open decisions and next approved step.
