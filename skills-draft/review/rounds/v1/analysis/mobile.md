# Mobile app development: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: react-pnpm-skill.md, new-project-scope-skill.md, frontend-via-backend-skill.md

## Existing assessment / scope

Mobile specialist with Android-first and offline behavior.

## Avoid / rejected candidate

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.

## Candidate additions

### mobile-1: Platform and parity

Priority: High

Reason: Mobile scope should not blindly copy desktop UI.

Proposed text: Confirm Android/iOS priorities and existing web/backend contract. Use React Native when appropriate; adapt navigation, permissions, responsive native interactions and accessibility. Track parity and deliberate exclusions.

### mobile-2: Offline persistence

Priority: High

Reason: Mobile offline state differs from browser IndexedDB.

Proposed text: Use platform-appropriate persistent storage such as SQLite for domain data, secure credential storage, bounded cache and explicit sync/conflict behavior if needed. Test offline/reconnect and process restart.

### mobile-3: Build and delivery

Priority: Normal

Reason: Cloud builds should not run each commit.

Proposed text: Use approved cloud/local build path, opt-in CI, protected signing credentials, versioned artifacts and device smoke tests; distinguish tested Android from unverified iOS.
