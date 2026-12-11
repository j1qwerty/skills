# Demo scenarios documentation: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: workflow-demos-skill.md, workflow-app-Screenshot-skill.md, react-pnpm-skill.md

## Existing assessment / scope

Already has general-purpose scenarios, API/local-operation distinction, branches and progressive disclosure. Add cross-artifact identity and state provenance; no need to duplicate existing sections.

## Avoid / rejected candidate

Do not add another mandatory HTML framework or duplicate existing local-operation rules.

## Candidate additions

### scenario-1: Shared scenario identifiers

Priority: Normal

Reason: Playback and screenshots should reuse the same workflow identity.

Proposed text: Assign stable scenario and phase IDs and reuse them in demo playback, capture matrix and user guides. Link cross-role transitions and alternate paths using those IDs; preserve IDs when updating.

### scenario-2: Phase and data provenance

Priority: High

Reason: Local operations and future contracts must not be confused.

Proposed text: Label each scenario's execution mode (local persistent, mock, real backend, planned) and distinguish actual repository/IndexedDB operations, actual network calls and planned API contracts. Include synthetic demo fixtures and a reset scope when needed; do not label simulated permission checks as server authorization.

### scenario-3: Compact documentation parity

Priority: Normal

Reason: Complex scenarios can become hard to scan.

Proposed text: Keep the Markdown canonical. Default to compact phase summaries and accessible expandable technical details in HTML; verify keyboard/touch, deep links, print expansion and all branch links. Split by module only when navigation or size warrants it.
