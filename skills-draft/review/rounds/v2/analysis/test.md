# App test verification: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: GAP-REPORT-SKILL.MD, gap-implementation-skill.md, demo-scenarios-docs.md

## Decision review

All V1 suggestions accepted. This retained specialist should describe how to actually run and report tests, without turning into a gap audit or CI setup skill.

## Avoid

Do not require a specific testing library or run production/destructive checks.

## Focused candidate additions

### test-v2-1: Test plan and executable evidence

Priority: High

Reason: Need a repeatable workflow beyond high-level test categories.

Proposed text: Inspect project stack, existing test tooling, README/AGENTS.md and approved acceptance/scenario IDs. Create or update a concise test matrix with ID, role, prerequisites, steps, expected result, actual result, evidence and status. Use existing unit/integration/browser tooling; add focused tests only within approved scope.

### test-v2-2: Risk-based regression and environment

Priority: High

Reason: Test real outcomes and safely handle unavailable tools.

Proposed text: Use synthetic isolated fixtures, test denial paths, transitions, duplicate submissions, reload/storage, recovery and API contracts where applicable. Run relevant checks locally; distinguish pass/fail/skipped/blocked and record commands, commit and environment. Do not trigger hosted CI or destructive production operations without approval.

### test-v2-3: Delivery format

Priority: Normal

Reason: The verification output should be actionable.

Proposed text: Default to a Markdown test report in the agreed docs location, with machine-readable test output or screenshots when available. Link failing cases to exact files/reproduction and separate unexecuted checks from observed results.
