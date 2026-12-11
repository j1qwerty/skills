# App screenshot walkthrough: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: demo-scenarios-docs.md, workflow-demos-skill.md, skills-draft/design.md

## Existing assessment / scope

Existing real screenshot matrix, source and PPTX verification are strong. Align capture identity and privacy.

## Avoid / rejected candidate

Do not manufacture screenshots or make every button a separate slide.

## Candidate additions

### screens-1: Shared capture matrix

Priority: Normal

Reason: Screenshots need consistent links to demo steps.

Proposed text: Map capture IDs to scenario IDs, roles, states and branch/revision when a scenario guide exists. Group complex workflows into phases and capture only distinct meaningful states; document omissions.

### screens-2: Privacy and mode labels

Priority: High

Reason: Client materials can expose real data or misrepresent the environment.

Proposed text: Capture with synthetic accounts and fixtures; redact sensitive values and verify the final exported deck. Label local demo, mock or live backend accurately and never present a planned or simulated screen as a verified live feature.

### screens-3: Verification and controlled CI

Priority: Normal

Reason: Captures and presentation must be reproducible.

Proposed text: Verify screenshots at actual viewports, open the rendered HTML and PPTX, check clipping/legibility and capture matrix coverage; use hosted CI only if approved.
