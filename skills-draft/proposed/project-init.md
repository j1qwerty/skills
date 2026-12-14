---
name: project-init
description: Initialize or normalize an approved software project with Git, GitHub CLI, branch conventions, local development commands, README, AGENTS.md and optional setup scripts.
---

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
