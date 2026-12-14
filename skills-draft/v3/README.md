# Consolidated skills — Version 3

Version 3 is the consolidated library, not another suggestion round. It includes the 23 skills with approved selections or written instructions in V1 or V2. Use these files for the next installation/package step; earlier draft copies and the interactive review workspace are retained only as historical records.

The original skills outside this directory have not been changed. Skills without approved input are excluded from this directory. The manually maintained design document keeps its original structure and wording except for approved additions and removal of repetition.

## Skills

| Skill | Purpose |
| --- | --- |
| [new-project-scope-skill.md](new-project-scope-skill.md) | Requirements and approved project scope |
| [domain-research.md](domain-research.md) | Source-grounded domain research |
| [project-init.md](project-init.md) | Git, branches, tooling, README and AGENTS.md |
| [react-pnpm-skill.md](react-pnpm-skill.md) | React frontend architecture and implementation |
| [design.md](design.md) | Shared UI and UX design rules |
| [code-skill.md](code-skill.md) | General implementation safeguards and durable docs |
| [GAP-REPORT-SKILL.MD](GAP-REPORT-SKILL.MD) | Evidence-based audit and task reports |
| [gap-implementation-skill.md](gap-implementation-skill.md) | One-task verified implementation and commits |
| [app-test-verification.md](app-test-verification.md) | Test execution and evidence |
| [app-deployment-setup.md](app-deployment-setup.md) | Deployment checklists and environment preflight |
| [firebase-skill.md](firebase-skill.md) | Approved Firebase configuration and verification |
| [netlify-skill.md](netlify-skill.md) | Approved Netlify hosting |
| [cms-skill.md](cms-skill.md) | CMS drafting, publishing and history |
| [command-palette.md](command-palette.md) | Permission-aware global search |
| [bot-page-content.md](bot-page-content.md) | Optional Page-agent integration |
| [mobile-app-development.md](mobile-app-development.md) | Mobile application development |
| [demo-scenarios-docs.md](demo-scenarios-docs.md) | Canonical client/technical scenario guide |
| [workflow-demos-skill.md](workflow-demos-skill.md) | Interactive in-app workflow demos |
| [workflow-app-Screenshot-skill.md](workflow-app-Screenshot-skill.md) | Real screenshot walkthrough |
| [app-user-guide.md](app-user-guide.md) | Role-based user guide |
| [client-demo-pptx.md](client-demo-pptx.md) | Client demo presentation |
| [project-proposal-docx.md](project-proposal-docx.md) | Editable proposal document |
| [project-proposal-pptx.md](project-proposal-pptx.md) | Editable proposal presentation |

## Consolidation rules

- Use only relevant skills; project-specific requirements and user decisions take precedence over defaults.
- Setup and delivery conventions belong in project-init. Design and UI rules belong in design.md. The general code skill owns shared implementation safeguards. Specialized skills add their task-specific requirements rather than duplicating those references.
- Hosted CI and production deployment are opt-in; ordinary commits must not trigger CI by default.
- V1 and V2 remain available for traceability but no new suggestions are required. No installation ZIPs are generated in this round.

Source of approved decisions: `f6e210d1ddd5d247ad45c5174019742fe6f7286d`.
