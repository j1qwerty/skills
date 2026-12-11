# Project lifecycle manager: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: new-project-scope-skill.md, react-pnpm-skill.md, gap-implementation-skill.md

## Existing assessment / scope

Route lifecycle work rather than duplicate implementation instructions.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### lifecycle-1: Phase register

Priority: High

Reason: A shared record avoids conflicting assumptions.

Proposed text: Maintain one concise project status/decision register with active phase, scope, requirements, exclusions, approvals, version and next gate. Reuse existing repository documents rather than duplicating them.

### lifecycle-2: Skill routing and approvals

Priority: High

Reason: Scope, implementation and release have distinct permissions.

Proposed text: Select only relevant skills for the current task. Default new web projects to frontend-first local persistence; real backend, production deployment and hosted CI require an explicit approved gate.

### lifecycle-3: Handoff evidence

Priority: Normal

Reason: Subsequent agents need reproducible context.

Proposed text: Record repository/branch, acceptance IDs, verified commands, blockers and next steps. Do not restart completed work without evidence.
