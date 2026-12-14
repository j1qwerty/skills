---
name: firebase-skill
description: Configure and verify approved Firebase Auth, Firestore, web apps, security rules and emulators using the CLI.
---

# Firebase skill

## Setup

Use Firebase only for an existing project or explicitly approved integration. Check CLI availability/PATH and authentication; guide installation or interactive `firebase login` if needed. Prefer current CLI capabilities for authorized operations; list manual steps only when CLI cannot perform them. Confirm exact project ID/alias and environment before any write.

Inspect `firebase projects:list`, `firebase apps:list`, and `firebase apps:sdkconfig web <APP_ID>` where relevant. Review config, rules, indexes, Auth providers, SDK configuration and environment variables. Document actual setup and emulator commands in README; project-init owns common toolchain and app-deployment-setup owns environment preflight. Never print secrets or commit service-account credentials/production env values.

## Rules and verification

Default to `firebase emulators:start` or authorized staging. Implement least privilege, action/record scope, validated creates/updates, owner/admin and tenant boundaries; deny deletes unless allowed. Define nested collection rules explicitly. In rules such as `isAdmin() || isPublished()`, ensure short-circuit guards avoid invalid resource access. Public/guest creates only if deliberately required, with appropriate field validation and abuse controls; do not use broad unconditional permissions by default. Verify required indexes against actual queries.

Test allow and deny cases for roles, cross-tenant access, protected fields, unauthorized reads/writes and relevant Storage/Auth behavior. Use isolated synthetic records and least-privilege accounts; delete only created fixtures and temporary probes. No production probing without authorization.

## Deployment

Do not automatically deploy after editing rules. Verify emulator/staging, confirm target and changed resources; only with explicit production approval use the applicable command, e.g. `firebase deploy --only firestore:rules,firestore:indexes --project <approved-project>`. Check release/compilation, allow propagation and verify safe authorized smoke tests. Record target, version, tests, recovery/rollback and manual steps. Keep .env.example → local configuration instructions and hosting env names. For first-time project/app, Auth, database, Analytics, billing/Storage or admin provisioning, use approved CLI options or report manual steps. Never change billing or deploy production as a side effect of setup.
