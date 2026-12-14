---
name: code-skill
description: Implement approved software changes safely using concise durable implementation documentation and relevant verified checks.
---

# Code skill

## 1. Before implementation

Read applicable AGENTS.md, README, actual scripts, Git status/branch and approved scope. For a new project read requirements; for existing changes inspect the relevant parts of docs/implementation.md and code (route/controller, service, schema/data access, authorization and client adapter/form). Avoid scanning unrelated code. Preserve user changes.

Confirm only material missing decisions: actor and record scope (organization/tenant/ownership/hierarchy), editable/protected fields, approval/state transitions, related data, visibility, history, transaction/idempotency, API compatibility and failure handling. Explain the risk and recommend a safe option. Respect active phase: frontend-only simulation, existing backend integration or approved backend work. Do not introduce deferred real services.

## 2. Durable project knowledge

Create `docs/implementation.md` if absent. Keep one concise source of non-trivial application-specific behavior, not a code inventory or progress log. Record the rule, reason, enforcement path/symbol, dependent features and meaningful decisions or limitations. Update only when durable information changes, not for ordinary CRUD, minor UI/styling or debugging.

Use applicable headings: business rules; authentication; roles/delegation; data visibility; API contracts; workflows; database; shared services/middleware; uploads; notifications/jobs; integrations; safeguards; limitations/decisions; important change history.

Example safeguard register:

| Name | Location | Purpose | Used by |
|---|---|---|---|
| assertCanDelegatePermissions | actual service path | Prevent excessive delegation | Role management |

Use real paths and names, not placeholders in a completed project document.

## 3. Implementation safeguards

Make the smallest coherent approved change; reuse shared components, services, policies and adapters. Validate input, preserve history and compatible contracts, use transactions for dependent writes and idempotency for retryable operations. Do not refactor unrelated areas.

Backend is the security boundary. Enforce action and record permission, organization/tenant/ownership scope and protected-field allowlists. Use explicit response DTOs/serializers; prevent mass assignment, insecure direct access and sensitive data leakage. UI hiding and frontend-only simulation do not replace server enforcement.

For RBAC/delegation, ordinary profile edit must not alter protected roles, authority, permissions, account status or tenant ownership. Validate actor, target, requested role/permissions, scope and delegation ceiling; prevent self-escalation or delegation beyond the actor's rights. Protect management of privileged/system accounts and audit important changes. Apply visibility rules to lists, search/autocomplete, details, create/update responses, counts/reports/exports, logs/history/notifications, downloads/file metadata, nested records, filters, soft-deleted data, jobs and integrations. Reuse actual authorization policies.

## 4. Check and hand off

Run relevant safe, non-destructive local checks and isolated test servers by default unless prohibited. Use existing commands; obtain authorization for installs where required, destructive tests, real-data migrations/seeders, external services, production, deployments and hosted CI. Do not repeat full regression after every small edit; use focused checks and app-test-verification for wider regression.

Verify affected behavior, permissions, persisted outcomes, errors and edge cases. Update durable docs when needed, commit only if authorized and report actual test results, unrun checks, manual test steps and remaining risks. Never invent execution evidence.
