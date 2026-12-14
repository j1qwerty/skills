<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJjb2RlLXYyLTEiLCJjb2RlLXYyLTIiXSwibm90ZXMiOnsiY29kZS12Mi0xIjoiIiwiY29kZS12Mi0yIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Consolidate conflicting test rule

At final consolidation replace Main Rule 7 itself with the accepted safe-local-check rule; remove the contradictory blanket prohibition instead of keeping two instructions. Distinguish read-only/non-destructive tests from migrations, seeders, installs, external services and production actions.

### Read repository instructions first

Before edits read applicable AGENTS.md files and README, identify available package scripts, branch and worktree state; preserve user changes. Use actual project commands rather than inventing a universal build/test command. Refer to app-test-verification for larger regression work.

<!-- skills-review:v2:end -->

<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJjb2RlLTEiLCJjb2RlLTIiLCJjb2RlLTMiXSwibm90ZXMiOnsiY29kZS0xIjoiIiwiY29kZS0yIjoiIiwiY29kZS0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Resolve test-policy conflict

Replace Main Rule 7's blanket prohibition with this higher-priority rule: run relevant safe, non-destructive local checks and isolated test servers by default when implementing changes, unless the user explicitly prohibits them. Obtain authorization for dependency installation where required, destructive tests, real-data migrations/seeders, production access, deployments and hosted CI. Record checks run and unavailable.

### Small verified changes

For each approved logical change, inspect relevant safeguards, implement the smallest coherent change, verify affected behavior, update docs/implementation.md only for durable rules or decisions, then commit only if authorized. Avoid unrelated refactors and preserve user changes.

### Active phase and boundaries

Record whether implementation is frontend-only, existing-backend integration or approved backend work. Keep domain invariants and authorization boundaries explicit; avoid introducing real services in a deferred phase.

<!-- skills-review:v1:end -->

# Code Skill

## Purpose

Use this skill when:

- creating a new project;
- implementing a new feature;
- changing backend or frontend behavior;
- adding or modifying APIs, permissions, workflows, integrations, uploads, jobs, or shared services.

The purpose is to implement changes safely while keeping important application-specific knowledge in one file:

```text
<app-root>/docs/implementation.md
```

---

## Main Rules

1. Before creating a new project, read the project scope and available requirements.
2. For an existing project, do not read the full scope or large parts of the codebase unless necessary.
3. Use `docs/implementation.md` as the main source for important project flows, safeguards, permissions, integrations, and implementation decisions.
4. Create `docs/implementation.md` automatically if it does not exist.
5. Before implementing a new feature:
   - read the relevant parts of `docs/implementation.md`;
   - inspect only the code directly related to the requested change;
   - ask concise clarification questions about unclear implementation behavior;
   - provide recommendations, risks, edge cases, and safer alternatives.
6. Do not repeatedly verify the whole project after every change.
7. Do not run the server, tests, builds, migrations, seeders, or checks unless the user asks.
8. After implementation, tell the user what they should manually test.
9. The backend is the final security boundary. Frontend forms, hidden buttons, disabled fields, and route visibility are not authorization.
10. Every backend change must consider API data leakage and unintended access.

---

## `docs/implementation.md`

This must remain one document with clear headings.
COONTAINS ONLY NON TRIVIAL INFO
Recommended structure:

```markdown
## Important Business Rules
## Authentication and Authorization
## Roles, Permissions, and Delegation
## Data Visibility Rules
## Important API Contracts
## Important Workflows
## Database Rules
## Shared Services and Middleware
## Uploads and File Processing
## Notifications and Background Jobs
## Integrations
## Important Functions and Safeguards
## Known Limitations and Pending Decisions
## Important Change History
```

Do not use this file as a complete code inventory.

Record only non-trivial, application-specific information that future agents or developers must know.

---

## When to Update `implementation.md`

Update it only when a change introduces or modifies important application-specific behavior involving:

- business logic;
- security;
- authentication;
- roles and permissions;
- API contracts;
- database schema or important constraints;
- data visibility;
- integrations;
- shared services;
- reusable middleware;
- guards, policies, or authorization helpers;
- workflows and approval flows;
- scheduled or background jobs;
- uploads and file processing;
- notification managers;
- application-specific logging;
- configuration;
- deployment;
- important operational behavior;
- important function, service, middleware, policy, or guard names.

Do not update it for:

- ordinary CRUD logic;
- basic endpoints;
- routine validation;
- minor UI changes;
- styling;
- simple refactoring;
- obvious implementation details;
- temporary debugging changes.

When updating the file, briefly explain:

- the rule or behavior;
- why it exists;
- where it is enforced;
- which features depend on it;
- the important function, service, middleware, policy, or guard name.

---

## Clarification Before Implementation

Before implementing a new feature, ask only relevant and concise questions about application-specific behavior.

Clarify when applicable:

- who can perform the action;
- which records they can access;
- whether access is restricted by tenant, organization, department, district, project, team, ownership, hierarchy, or another boundary;
- which fields are editable or protected;
- whether self-edit and administrative edit behave differently;
- whether approval, rejection, transfer, delegation, escalation, revision, or resubmission is required;
- what appears in lists, details, reports, exports, search, notifications, and logs;
- whether history must be retained;
- what happens to related records;
- whether the operation must be transactional or idempotent;
- whether existing API consumers must remain compatible.

When something important is unclear:

1. explain what is unclear;
2. state what can go wrong;
3. recommend a safe approach;
4. ask the user to confirm the intended behavior.

Do not invent security-sensitive rules silently.

---

## Minimal Code Review

Read only what is necessary for the requested change.

Usually inspect:

- the relevant controller or route;
- the related service;
- the related data-access code;
- the related entity or schema;
- existing authorization guards or policies;
- the related frontend API adapter or form, when applicable;
- the relevant section of `docs/implementation.md`.

Do not scan the entire repository unless the requested change requires it.

Reuse existing safeguards and shared services instead of duplicating them.

---

## Role and Permission Safety Example

When an application uses RBAC, protected roles, or delegated permissions:

- Admin, Super Admin, system accounts, and protected users must not be exposed to unauthorized users through APIs.
- Protected users must also be filtered from lists, search, autocomplete, reports, exports, counts, logs, notifications, and related records.
- A generic permission such as `user.edit` must not automatically allow changes to roles, permissions, protected status, account status, tenant ownership, hierarchy level, or other sensitive fields.
- Frontend forms are not a safeguard because users can send additional fields directly through API calls.
- Backend update handlers must use explicit editable-field allowlists.
- Role and permission changes must use separate authorization rules from normal profile editing.
- A user must not delegate permissions they do not possess.
- A user must not assign a role or authority level above what they are allowed to manage.
- Users must not change their own role, permissions, protected status, account status, or authority level through ordinary self-service APIs.
- Protected roles must not be assigned, modified, deactivated, or deleted without explicit protected-role management permission.
- Every role or permission change must validate:
  - the acting user;
  - the target user;
  - the requested role;
  - the requested permissions;
  - the organizational boundary;
  - the delegation ceiling.
- Important permission changes should be audit logged.
- Record the important policy, guard, middleware, service, or function enforcing these rules in `docs/implementation.md`.

---

## Important Safeguard Register

When an important reusable safeguard is added, document it briefly.

Example:

```markdown
## Important Functions and Safeguards

| Name | Location | Purpose | Used By |
|---|---|---|---|
| `assertCanDelegatePermissions` | `src/auth/permission.service.ts` | Prevents excessive permission delegation | User and role management |
| `filterProtectedUsers` | `src/users/user-visibility.policy.ts` | Hides protected users from unauthorized queries | Lists, search, reports, and exports |
```

Document only important application-specific safeguards, such as:

- authorization policies;
- permission guards;
- visibility filters;
- upload processors;
- notification managers;
- background-job coordinators;
- audit helpers;
- integration adapters;
- reusable middleware.

---

## Implementation Rules
- Follow existing architecture and reuse shared services and safeguards.
- Validate both action-level permission and record-level permission in the backend.
- Use explicit allowlists for editable fields.
- Use explicit response DTOs or serializers; do not expose every model field automatically.
- Prevent mass assignment and insecure direct object access.
- Preserve important history and immutable records.
- Use transactions when multiple dependent changes must succeed together.
- Use idempotency where repeated requests could create duplicate actions.
- Update related flows when an API contract changes.
- Update `docs/implementation.md` only when important application-specific knowledge is introduced or changed.

**Non-trivial backend changes**

When making a non-trivial backend change, consider the following areas:
- List and detail endpoints
- Create and update responses
- Search and autocomplete
- Reports, exports, counts, and dashboards
- Logs, audit history, and notifications
- File metadata and downloads
- Nested response objects
- Unrestricted filters
- Predictable identifiers
- Soft-deleted records
- Background jobs, events, integrations, or webhooks
- Records outside the actor's permitted organizational or ownership boundary


## After Implementation

Do not automatically run the project or tests.

tell the user:
``` 
What the user should manually test
Remaining risks or pending decisions
```

Manual testing guidance should focus on the changed feature, including relevant permission, visibility, error, and edge-case checks.

---

## Final Principle

Use `docs/implementation.md` to avoid repeatedly reading the complete project scope or large parts of the codebase.

Keep it concise, current, and focused on non-obvious application rules that future agents and developers must preserve.
