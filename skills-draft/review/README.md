> **Version 3 is consolidated.** Use [the Version 3 library](../v3/README.md) for current skills. This V1/V2 review workspace is retained as historical input; no further suggestion round is required.

# Interactive skills review

## Run locally

From the repository root, use Node.js 18 or newer. No package installation, React build, external CDN or GitHub token is needed.

```powershell
git pull
node skills-draft/review/server.mjs
```

Open http://127.0.0.1:4173 in your browser. Stop with Ctrl+C. If the port is busy, set `PORT` before starting.

## Review process

1. Choose the active version (currently Version 2), then Existing skills or Suggested skills. Use search or pending-only to move one skill at a time.
2. Read the short analysis and expand the exact proposed text. Check the additions you want. Add a refinement to each selected item and/or independent custom instructions.
3. Preview Markdown if desired. Update skill writes the chosen instructions to the actual file under skills-draft/ (proposed/ for new skills). No Git action runs automatically. If no selections or custom text are saved, the file receives only reviewed metadata.
4. Changes are inserted immediately after YAML front matter (if present), before the original body. Saving again replaces that round's block, not the original content. Browser-only unsaved inputs survive navigation/reload when storage is available. Disk edits are detected with a revision check.
5. Review `git diff -- skills-draft`, then commit and push the draft files you have reviewed. Unselected suggestions are not added. Proposed skills are working drafts, not finalized installable skills.
6. After pushing, ask the agent to review the actual changed drafts against original skills, related skills, accepted instructions and user refinements. Resolve conflicts and duplication, propose only meaningful next-round changes, and record findings in the next rounds/vN/analysis/ drafts before finalizing rounds/vN/suggestions.json. Keep stable skill IDs/file paths. Add the next version number to rounds/index.json versions and set active to that version; restart the server. Older rounds are read-only in the UI. Repeat up to 3–5 rounds; stop early if ready. Final consolidation should fold accepted rules into the relevant body sections, preserve front matter and remove review metadata only after approval.

## Scope and safety

Version 1 uses the previous library audit plus a targeted reinspection of the 15 selected root skills; authorship is inferred from their location and prior audit. The existing design draft is retained. Third-party taste/Vercel references, ignore/ prompts and ZIP files are excluded. Fifteen possible new skills are included (12 previously recommended and 3 optional). Temporary assessments are in rounds/v1/analysis/; final checklists are in rounds/v1/suggestions.json.

Version 2 uses the saved review decisions at commit 765d0bbc8bb8ddd4ecd7aa66e45e20fee189876e. It contains 15 existing skills and only eight previously selected proposed skills, plus the newly requested project-init skill. The seven unselected proposals are excluded from the active catalog; their original V1 files remain for historical read-only access. See rounds/v2/DECISIONS.md for the exact scope. The project-init skill covers repository initialization and ongoing local development setup; AGENTS.md stores project-specific conventions. The deployment skill covers environment checklists and automated preflight scripts.

The local server is bound to loopback and updates only catalogued draft Markdown paths. It does not expose a public service, accept arbitrary file paths, execute input, or push to GitHub. Do not expose it on a network. Review additions supersede contradictory older defaults until final consolidation; user refinements take precedence. Actual original root skills stay untouched.

## Tests

```sh
node --test skills-draft/review/review-engine.test.mjs
node --check skills-draft/review/server.mjs
node --check skills-draft/review/app.js
```

The engine tests check front matter, round replacement, prior-round preservation, custom input and reserved markers. For a browser smoke test, select a skill, enter a note and custom text, preview, save, reload, verify the Git diff and save again; test a stale file edit and confirm it is rejected. Use a disposable copy if you do not want to alter your real draft.
