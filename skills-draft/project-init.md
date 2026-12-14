---
name: project-init
description: Initialize or normalize an approved software project with Git, GitHub CLI, branches, local tooling, README, AGENTS.md and optional scripts.
---

# Project initialization

## 1. Inspect and agree

Read existing AGENTS.md, README, manifests, lockfiles, scripts and environment examples. Check directory, Git status, branches/default branch, remotes and actual tools. Confirm repo/path, stack, phase and intended delivery when missing. Preserve history, dirty changes and existing branches; never init/clone over work.

## 2. Git and GitHub CLI

Check `git --version`, `gh --version`, `gh auth status`, `git status`, `git remote -v` where available; mask credentials. Guide installation or interactive `gh auth login` if needed; never request/store tokens in chat/files. For new repo agree location, owner, visibility and remote creation; existing repo retains history/remotes unless approved change.

Choose a simple branch plan (main/master and development/feature/release only as useful), preserve current conventions and record branch purpose, base, commits, push/PR strategy. Create/push only authorized, no force push/delete/dirty overwrite without explicit approval.

## 3. Local tooling and README

For new JS/TS prefer pnpm; respect existing package manager/lockfile unless migration approved. Pin compatible Node/pnpm via packageManager, engines or version file; commit pnpm-lock.yaml and use frozen install when appropriate. Other stacks use actual tooling.

README must support fresh clone: prerequisites, setup, env variable names, ports, install, development, build, format/lint/typecheck/test, preview/start and troubleshooting as applicable. List real commands (e.g. pnpm install/dev/build only if supported). Include env example without secrets and .gitignore excluding dependencies, credentials, caches and unnecessary generated output.

## 4. AGENTS.md

Create/update concise root guidance when authorized; preserve existing and nested instructions. Record actual stack, package manager, commands, directory layout, branch/commit policy, approved phase, relevant design/code skill references, tests and data/safety boundaries. Link README for detailed setup; no duplicated instructions, secrets or transient progress.

## 5. Scripts and CI

Add useful setup/check/start/deployment scripts only when needed; prefer PowerShell on Windows, shell on Linux where appropriate. Show progress, actionable errors and nonzero failure status. app-deployment-setup owns preflight/production rollout. CI optional: do not configure per-commit runs; if explicitly requested prefer workflow_dispatch or agreed tags. Optional [CI] job gate may still create skipped runs. No automatic production deployment.

## 6. Verify

Check toolchain, actual commands, README/AGENTS.md consistency, lockfile, env example, ignored files, Git state. Run safe local install/check/build/start when authorized and available. Record actual results, missing tools and manual steps. Do not claim execution based on file creation. React architecture belongs to react-pnpm; implementation safeguards to code-skill; deployment validation to app-deployment-setup.
