# Final skill library

This directory is the canonical library of 23 approved, consolidated skills. Each Markdown file is standalone. The corresponding installation ZIP contains one named skill folder with a single SKILL.md, identical to the Markdown source. Install individual ZIPs where skill upload is available, or extract the named folder into the skill directory used by your agent.

Use only relevant skills for a task. Companion skills are optional references: when available, consult them; otherwise apply the relevant rules in the selected skill and the project's instructions. Use design for shared UI/UX rules, project-init for repository setup, code-skill for implementation safeguards and app-test-verification for wider verification. Project-specific requirements and explicit user decisions take precedence over defaults.

## Skills

| Markdown source | Installable skill | ZIP |
| --- | --- | --- |
| [GAP-REPORT-SKILL.MD](GAP-REPORT-SKILL.MD) | `gap-report` | [ZIP](packages/gap-report.zip) |
| [app-deployment-setup.md](app-deployment-setup.md) | `app-deployment-setup` | [ZIP](packages/app-deployment-setup.zip) |
| [app-test-verification.md](app-test-verification.md) | `app-test-verification` | [ZIP](packages/app-test-verification.zip) |
| [app-user-guide.md](app-user-guide.md) | `app-user-guide` | [ZIP](packages/app-user-guide.zip) |
| [bot-page-content.md](bot-page-content.md) | `bot-page-content` | [ZIP](packages/bot-page-content.zip) |
| [client-demo-pptx.md](client-demo-pptx.md) | `client-demo-pptx` | [ZIP](packages/client-demo-pptx.zip) |
| [cms-skill.md](cms-skill.md) | `cms-skill` | [ZIP](packages/cms-skill.zip) |
| [code-skill.md](code-skill.md) | `code-skill` | [ZIP](packages/code-skill.zip) |
| [command-palette.md](command-palette.md) | `command-palette` | [ZIP](packages/command-palette.zip) |
| [demo-scenarios-docs.md](demo-scenarios-docs.md) | `demo-scenarios-docs` | [ZIP](packages/demo-scenarios-docs.zip) |
| [design.md](design.md) | `design` | [ZIP](packages/design.zip) |
| [domain-research.md](domain-research.md) | `domain-research` | [ZIP](packages/domain-research.zip) |
| [firebase-skill.md](firebase-skill.md) | `firebase-skill` | [ZIP](packages/firebase-skill.zip) |
| [gap-implementation-skill.md](gap-implementation-skill.md) | `gap-implementation` | [ZIP](packages/gap-implementation.zip) |
| [mobile-app-development.md](mobile-app-development.md) | `mobile-app-development` | [ZIP](packages/mobile-app-development.zip) |
| [netlify-skill.md](netlify-skill.md) | `netlify-skill` | [ZIP](packages/netlify-skill.zip) |
| [new-project-scope-skill.md](new-project-scope-skill.md) | `new-project-scope-skill` | [ZIP](packages/new-project-scope-skill.zip) |
| [project-init.md](project-init.md) | `project-init` | [ZIP](packages/project-init.zip) |
| [project-proposal-docx.md](project-proposal-docx.md) | `project-proposal-docx` | [ZIP](packages/project-proposal-docx.zip) |
| [project-proposal-pptx.md](project-proposal-pptx.md) | `project-proposal-pptx` | [ZIP](packages/project-proposal-pptx.zip) |
| [react-pnpm-skill.md](react-pnpm-skill.md) | `react-pnpm` | [ZIP](packages/react-pnpm.zip) |
| [workflow-app-Screenshot-skill.md](workflow-app-Screenshot-skill.md) | `app-screens-walkthrough` | [ZIP](packages/app-screens-walkthrough.zip) |
| [workflow-demos-skill.md](workflow-demos-skill.md) | `workflow-demos` | [ZIP](packages/workflow-demos.zip) |

## Maintenance

Edit the canonical Markdown file, then regenerate its matching package. Keep the front matter name and folder name identical. There is no review-round app, draft queue, or versioned directory in this library. The original files outside this directory are unchanged legacy copies; prior review material can be recovered from Git history.

No skill requires enabling hosted CI on ordinary commits. No hosted deployment is implied by installation.
