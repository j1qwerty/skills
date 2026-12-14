# Mobile app development: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: react-pnpm-skill.md, new-project-scope-skill.md, frontend-via-backend-skill.md

## Decision review

All V1 suggestions accepted. Keep mobile specialist, with Android/iOS priorities selected per project and offline behavior when required.

## Avoid

Do not assume every app needs React Native, offline sync or both platforms on day one.

## Focused candidate additions

### mobile-v2-1: Branch and build handoff

Priority: Normal

Reason: Mobile work often lives beside a web project.

Proposed text: Confirm repository and mobile branch/subdirectory, upstream contract and platform scope. Track relevant web/API changes and parity deliberately; use project-init for Git and README. Choose supported local or approved cloud build paths, protect signing credentials and avoid auto-build on each push.

### mobile-v2-2: Device and offline verification

Priority: High

Reason: Working emulator UI is not proof of release readiness.

Proposed text: Verify supported device sizes, permissions, lifecycle, restart, offline/reconnect, local persistence and real backend behavior when applicable. Report tested platform/device and build artifact; mark unavailable iOS/device coverage explicitly.
