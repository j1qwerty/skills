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
