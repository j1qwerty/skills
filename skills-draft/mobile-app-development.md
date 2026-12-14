---
name: mobile-app-development
description: Build approved mobile applications with platform-appropriate UI, offline persistence and controlled device/build verification.
---

# Mobile app development

Confirm target platforms and priorities (Android first when requested, iOS as agreed), repo/branch/subdirectory, existing web/backend contract, approved feature parity and deliberate exclusions. Inspect upstream changes before integrating; preserve existing branches and use project-init for Git/README. Choose React Native when suitable, not mandatory. Select supported local or approved cloud build path.

Implement core workflows with fast native navigation, accessible responsive interactions, platform permissions and lifecycle handling. Reuse domain/API contracts, adapt UI rather than copying desktop. For offline requirements use platform-appropriate persistent data (e.g. SQLite), secure credential storage, bounded caches and explicit sync/conflict behavior if needed. Label simulated vs real backend behavior; protect sensitive data.

Verify actual devices/emulators and supported sizes, role permissions, workflows, process restart, offline/reconnect, persistence, failure/recovery and real API behavior as applicable. Protect signing credentials; build versioned artifacts only through approved local/cloud path; hosted CI opt-in, never every push. Report tested platforms/devices, artifact/version, unverified iOS/device cases and setup commands. Commit/push/release only as agreed.
