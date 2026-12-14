# Project initialization: version 2 working assessment

Reviewed baseline: 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e

Related: react-pnpm-skill.md, code-skill.md, new-project-scope-skill.md, gap-implementation-skill.md, netlify-skill.md, app-deployment-setup (retained)

## Decision review

New explicit user request. A small setup skill replaces the rejected github-ci-setup proposal. It owns Git/GitHub CLI, branch setup, local development commands, README, concise AGENTS.md and optional scripts. React skill remains responsible for app architecture; deployment skill owns environment validation and rollout.

## Avoid

Do not make a standalone CI, release manager or lifecycle skill; do not force branches, CI, deployment scripts or pnpm into non-JavaScript projects. Do not store credentials or automatically create remote repos, push or deploy.

## Focused candidate additions

### project-init-v2-1: Git and GitHub CLI setup

Priority: High

Reason: Requested common setup without unnecessary CI.

Proposed text: Inspect git --version, gh --version, gh auth status, git status and remotes where tools exist. Guide the user through installing Git/gh if missing, gh auth login or approved authentication, and remote configuration; never reveal tokens. For existing repositories preserve history, remotes and dirty changes; do not init or clone over work. For new repositories agree local/remote location and visibility before creation. Create or push only with authorization.

### project-init-v2-2: Branch plan and normal development

Priority: High

Reason: Branch conventions should be recorded rather than hardcoded.

Proposed text: Inspect existing default/working branches and current state. Agree a simple branch strategy appropriate to the project (default main/master and optional development/feature/release branches only as needed); retain existing branches. Record branch purpose, base, commit/push and PR conventions in README or AGENTS.md. Never force push, delete branches or overwrite dirty work without explicit approval.

### project-init-v2-3: pnpm and README commands

Priority: High

Reason: A fresh clone should be runnable from documented commands.

Proposed text: For new JS/TS projects prefer pnpm; respect existing package manager and lockfile unless migration approved. Pin supported Node and pnpm versions (packageManager and engines or version file as appropriate), commit pnpm-lock.yaml, use frozen lockfile for reproducible installs where applicable. README must contain actual prerequisites, install, development, build, lint/typecheck/test, preview/start and relevant environment setup commands (e.g. pnpm install, pnpm dev, pnpm build only when actual scripts exist). Document fresh-clone steps and ports, env names and troubleshooting; no secret values.

### project-init-v2-4: AGENTS.md for ongoing project conventions

Priority: High

Reason: Avoid repeating the setup prompt in every coding session.

Proposed text: Create or update a concise root AGENTS.md when authorized, preserving existing instructions and nested scope rules. Record actual stack, package manager, scripts, directory layout, branch/commit conventions, active phase, relevant design/code skill references, test policy, data safety and boundaries. Link README for detailed setup instead of duplicating it. User instructions and approved scope override defaults; do not put credentials or transient progress here.

### project-init-v2-5: Optional scripts and controlled delivery

Priority: Normal

Reason: Setup and deploy scripts can save time but should not be mandatory.

Proposed text: Add only useful project-specific setup/check/start or deployment scripts when requested or clearly needed. Prefer PowerShell for Windows and shell where appropriate; show progress, actionable errors and nonzero failure status. Deployment preflight and production rollout belong to app-deployment-setup. No hosted CI on every commit; if explicitly requested use manual dispatch or agreed tags, optional [CI] job gate with skipped-run caveat. Do not enable automatic production deployment.

### project-init-v2-6: Fresh clone verification

Priority: High

Reason: Setup documentation should match real behavior.

Proposed text: Verify actual prerequisites, package scripts, README commands and AGENTS.md consistency; run safe local install/check/build/start where authorized and available. Confirm clean .gitignore, env example, no secrets/node_modules tracked, and branch status. Report what was tested, missing tools and manual steps; do not claim a project runs based only on file creation.
