# CMS: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, code-skill.md, skills-draft/design.md

## Existing assessment / scope

Draft/publish, versions, soft delete, preview, validation and permissions already exist. Local versus shared publishing and transactional integrity need clarity.

## Avoid / rejected candidate

Do not implement enterprise multi-tenant CMS features unless required.

## Candidate additions

### cms-1: Storage and publish mode

Priority: High

Reason: Local storage cannot publish to other users.

Proposed text: Use an async storage adapter. For frontend-only demos label publish as local to that browser; shared public publication requires an approved backend/service and server-side authorization.

### cms-2: Atomic publish and version history

Priority: High

Reason: Content and history must not diverge.

Proposed text: Publish selected content and its immutable version/audit record atomically where supported; validate references, handle concurrent edit conflicts, invalidate relevant cache and preserve the prior published version on failure.

### cms-3: Preview isolation

Priority: Normal

Reason: Draft previews must not leak into public content.

Proposed text: Render drafts only in authorized preview context; ensure public consumers resolve published content or safe fallback, and test restore/soft-delete behavior with representative roles.
