# Workflow playback: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: demo-scenarios-docs.md, react-pnpm-skill.md, skills-draft/design.md

## Existing assessment / scope

Playback controls, role switching, sandbox isolation and meaningful assertions already exist. Clarify IndexedDB isolation and opt-in CI.

## Avoid / rejected candidate

Do not add a fake success state or separate demo-only product features.

## Candidate additions

### demos-1: Local demo namespace

Priority: High

Reason: Real UI playback must not touch normal local records.

Proposed text: For local-first apps use a separate demo database/namespace or isolated repository instance. Seed deterministic synthetic records, reset only that namespace, guard against duplicate runners and verify normal database contents remain unchanged after completion, stop and replay.

### demos-2: Scenario identity and handoff

Priority: Normal

Reason: Docs and demo playback should not drift.

Proposed text: Reuse stable scenario IDs and expected persisted outcomes from demo-scenarios-docs when available. Mark unsupported branches and role changes explicitly; keep the combined demo ordered by dependencies.

### demos-3: Hosted testing policy

Priority: High

Reason: The existing CI fallback must be opt-in.

Proposed text: Use local browser checks when available. Hosted CI or remote test services require explicit authorization; if unavailable, record unverified behavior and provide reproducible commands rather than implying success.
