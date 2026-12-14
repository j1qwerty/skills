<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJmaXJlYmFzZS12Mi0xIiwiZmlyZWJhc2UtdjItMiJdLCJub3RlcyI6eyJmaXJlYmFzZS12Mi0xIjoiIiwiZmlyZWJhc2UtdjItMiI6IiJ9LCJjdXN0b20iOiIifQ== -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Consolidate target-specific commands

At final consolidation replace unconditional rules/index deploy steps with target checks, emulator or authorized staging verification and a separately approved production deployment command. Document project alias/ID, affected resources, denial tests and rollback/recovery; never log credentials.

### Local setup documentation

Record actual Firebase emulator/start scripts and required environment variable names in README or the existing environment guide. Use project-init for common pnpm/Git setup and app-deployment-setup for approved target preflight.

<!-- skills-review:v2:end -->

<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJmaXJlYmFzZS0xIiwiZmlyZWJhc2UtMiIsImZpcmViYXNlLTMiXSwibm90ZXMiOnsiZmlyZWJhc2UtMSI6IiIsImZpcmViYXNlLTIiOiIiLCJmaXJlYmFzZS0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Explicit service exception

Use Firebase only for an existing project or explicitly approved service integration. Confirm project ID and environment; use emulators or a dedicated staging project by default.

### Rules deployment gate

Override automatic deployment instructions: test allow/deny cases in emulator, including cross-tenant and unauthorized reads/writes; deploy rules/indexes to production only after explicit approval of the exact target and change. Never expose service-account secrets.

### Safe probes and cleanup

Use isolated synthetic test IDs and least-privilege accounts, record created documents and remove only those fixtures. Do not probe or mutate production without authorization.

<!-- skills-review:v1:end -->

# Firebase Skill

CLI-first workflow for Firebase projects using Firestore, Auth, and web apps.

## Rules

* First check whether Firebase CLI is installed and available on PATH/known install paths.
* If missing or the path is invalid, ask the user to provide/confirm the path or install the CLI.
* If not logged in, ask the user to run `firebase login`.
* CLI capabilities change over time, so first attempt **all steps**, including console/manual-equivalent work, using the current CLI where possible.
* Only report something as manual when the CLI cannot perform it.
* Never expose secrets; production environment values must not be committed to git.

## Agent Workflow

1. Verify login/projects:
   `firebase projects:list`
2. Inspect web apps:
   `firebase apps:list`
3. Fetch web SDK configuration when required:
   `firebase apps:sdkconfig web <APP_ID>`
4. Review Firebase configuration and security rules.
5. After editing `firestore.rules`, deploy:
   `firebase deploy --only firestore:rules,firestore:indexes`
6. Verify deployment reports released rules and successful compilation.
7. Use:
   `firebase emulators:start`
   for configured local Auth/Firestore/Storage testing.
8. Probe important writes with a temporary Node script when needed; delete the script and test documents afterward.

## Rules Patterns

* Put `isAdmin()` first in reads such as:
  `isAdmin() || isPublished()`
  so rule short-circuiting avoids invalid `resource.data` access.
* Parent `match` blocks do not cover subcollections. Define every required nested path explicitly.
* Guest-friendly creates may use:
  `allow create: if true`
  where intentionally permitted.
* Protect updates with admin/owner/ownerless checks as appropriate.
* Keep deletes admin-only unless requirements explicitly allow otherwise.
* Single-field `where` / `orderBy` queries generally need no custom index; composite queries do.

## Manual / Remaining Work

Only after attempting CLI completion, report remaining tasks such as:

* First-time Firebase project/web-app creation.
* Enabling Auth providers.
* Firestore database creation.
* Google Analytics linking.
* Storage setup requiring Blaze billing.
* Granting admins through `admins/{uid}` when an interactive/account-specific step is required.
* Environment setup:
  `.env.example` → `.env.local`
* Production values must be configured in the hosting environment.
* Allow roughly one minute for Firestore rules to propagate after deployment.
