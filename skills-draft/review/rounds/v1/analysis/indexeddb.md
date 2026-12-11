# IndexedDB data layer: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, code-skill.md, workflow-demos-skill.md

## Existing assessment / scope

Persistence deserves a specialist instead of bloating React setup.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### indexeddb-1: Repository contract and schema

Priority: High

Reason: A future API adapter needs stable boundaries.

Proposed text: Define typed async repositories, stable IDs, indexes, versioned migrations and atomic writes across related records. Use Dexie only if appropriate; do not hardwire UI to a storage library.

### indexeddb-2: Isolation and recovery

Priority: High

Reason: Local data must survive refresh and safe reset.

Proposed text: Use deterministic synthetic seeds and scoped demo namespaces; handle quota, upgrade failures, export/import validation and recovery. Never clear unrelated databases or claim local data is secure authorization.

### indexeddb-3: Contract tests

Priority: High

Reason: Persistence bugs often appear after reload.

Proposed text: Test fresh install, upgrade, reload, concurrent tabs, transaction rollback, duplicate prevention, filtering and backup/restore with isolated fixtures.
