---
name: project-init
description: Initialize or normalize an approved software project with Git, GitHub CLI, branch conventions, local development commands, README, AGENTS.md and optional setup scripts.
---

<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJwcm9qZWN0LWluaXQtdjItMSIsInByb2plY3QtaW5pdC12Mi0yIiwicHJvamVjdC1pbml0LXYyLTMiLCJwcm9qZWN0LWluaXQtdjItNCIsInByb2plY3QtaW5pdC12Mi01IiwicHJvamVjdC1pbml0LXYyLTYiXSwibm90ZXMiOnsicHJvamVjdC1pbml0LXYyLTEiOiIiLCJwcm9qZWN0LWluaXQtdjItMiI6IiIsInByb2plY3QtaW5pdC12Mi0zIjoiIiwicHJvamVjdC1pbml0LXYyLTQiOiIiLCJwcm9qZWN0LWluaXQtdjItNSI6IiIsInByb2plY3QtaW5pdC12Mi02IjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Git and GitHub CLI setup

Inspect git --version, gh --version, gh auth status, git status and remotes where tools exist. Guide the user through installing Git/gh if missing, gh auth login or approved authentication, and remote configuration; never reveal tokens. For existing repositories preserve history, remotes and dirty changes; do not init or clone over work. For new repositories agree local/remote location and visibility before creation. Create or push only with authorization.

### Branch plan and normal development

Inspect existing default/working branches and current state. Agree a simple branch strategy appropriate to the project (default main/master and optional development/feature/release branches only as needed); retain existing branches. Record branch purpose, base, commit/push and PR conventions in README or AGENTS.md. Never force push, delete branches or overwrite dirty work without explicit approval.

### pnpm and README commands

For new JS/TS projects prefer pnpm; respect existing package manager and lockfile unless migration approved. Pin supported Node and pnpm versions (packageManager and engines or version file as appropriate), commit pnpm-lock.yaml, use frozen lockfile for reproducible installs where applicable. README must contain actual prerequisites, install, development, build, lint/typecheck/test, preview/start and relevant environment setup commands (e.g. pnpm install, pnpm dev, pnpm build only when actual scripts exist). Document fresh-clone steps and ports, env names and troubleshooting; no secret values.

### AGENTS.md for ongoing project conventions

Create or update a concise root AGENTS.md when authorized, preserving existing instructions and nested scope rules. Record actual stack, package manager, scripts, directory layout, branch/commit conventions, active phase, relevant design/code skill references, test policy, data safety and boundaries. Link README for detailed setup instead of duplicating it. User instructions and approved scope override defaults; do not put credentials or transient progress here.

### Optional scripts and controlled delivery

Add only useful project-specific setup/check/start or deployment scripts when requested or clearly needed. Prefer PowerShell for Windows and shell where appropriate; show progress, actionable errors and nonzero failure status. Deployment preflight and production rollout belong to app-deployment-setup. No hosted CI on every commit; if explicitly requested use manual dispatch or agreed tags, optional [CI] job gate with skipped-run caveat. Do not enable automatic production deployment.

### Fresh clone verification

Verify actual prerequisites, package scripts, README commands and AGENTS.md consistency; run safe local install/check/build/start where authorized and available. Confirm clean .gitignore, env example, no secrets/node_modules tracked, and branch status. Report what was tested, missing tools and manual steps; do not claim a project runs based only on file creation.

<!-- skills-review:v2:end -->


# Project initialization

## Purpose

Prepare a new or existing project for repeatable local development and clean handoff. Adapt to the actual language, stack, operating system, tools and approved project phase. This is a setup skill, not a separate CI, release-management or deployment skill.

## 1. Inspect before changing

- Read existing repository instructions, README, manifests, lockfiles, scripts and environment examples.
- Check the working directory, Git status, existing branches, default branch, remotes and available local tools. Preserve history, uncommitted changes and existing branches.
- Confirm the intended project/repository, stack and branch plan when not already supplied. Do not initialize or clone over an existing working tree.

## 2. Git and GitHub CLI

- Check `git --version`, `gh --version`, `gh auth status`, `git status` and `git remote -v` where available. Avoid exposing credentials in output.
- Guide installation or authentication only if needed. Use approved credentials or interactive `gh auth login`; never request secrets in chat or write tokens into project files.
- For a new repository, confirm local path, owner, visibility and remote creation before acting. For an existing repository, retain the remote and history unless a change is approved.
- Use a simple branch plan suited to the project. Preserve existing branch names and conventions. Record each relevant branch purpose, base and delivery convention. Do not create unnecessary permanent branches or force push.

## 3. Local development

- Prefer pnpm for new JavaScript/TypeScript projects. Respect existing package managers and lockfiles unless migration is approved. Other stacks use their own appropriate tooling.
- Record compatible Node and pnpm versions, retain the lockfile, and define actual project scripts. Use reproducible installs when applicable.
- Keep the README runnable from a fresh clone: prerequisites, repository setup, environment variable names, install, development server, build, checks, test, preview/start, ports and relevant troubleshooting. Only list commands that actually exist, such as `pnpm install`, `pnpm dev`, `pnpm build`, `pnpm lint` or `pnpm test` when supported.
- Provide an environment example without secret values and a suitable .gitignore. Do not track node_modules, local credentials or generated caches unnecessarily.

## 4. Project-specific AGENTS.md

Create or update concise repository guidance when authorized. Preserve existing instructions and any nested AGENTS.md scope. Include the actual stack, package manager, useful commands, directory layout, branch/commit conventions, approved phase, relevant design/code skills, safety boundaries and test policy. Link README for detailed setup. Do not use AGENTS.md for temporary progress logs or secrets.

## 5. Optional scripts and delivery

Add useful setup, environment-check, start or deployment scripts only where they solve a real project need. Prefer PowerShell for Windows where suitable and shell scripts for Linux. Use readable progress, actionable errors and meaningful exit codes. Delegate detailed environment preflight and rollout to app-deployment-setup.

GitHub Actions are optional, not an automatic part of initialization. Do not configure CI to run on every ordinary commit or push. If explicitly requested, prefer manual dispatch or agreed version tags; an agreed [CI] job gate can still create skipped workflow runs. Do not enable automatic production deployment.

## 6. Verify and hand off

Verify commands against the actual project, README, AGENTS.md and repository state. Run safe local checks when authorized and available. Report any missing tools, blocked checks, manual steps and actual results. Do not claim successful execution when only files were created.

## Boundaries

Use react-pnpm-skill for React architecture and implementation, code-skill for implementation safeguards, and app-deployment-setup for environment validation and rollout. Respect existing approved scope. Remote creation, push, branch changes and deployment need the applicable user authorization. Do not duplicate those specialist skills.

## Review status

Working draft for Version 2. Review the detailed checkpoints and consolidate accepted refinements in a later round.
