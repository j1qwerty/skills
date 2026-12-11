# Page-agent integration: temporary review draft

Baseline: 295a5e063c02a17c3e410c3a7da0426a6fe6f295

Related: code-skill.md, skills-draft/design.md, react-pnpm-skill.md

## Existing assessment / scope

Version-pinned CDN and evaluation endpoint are explicit. External transfer and credential handling need stronger safeguards.

## Avoid / rejected candidate

Do not treat vendor API, terms, or exact pinned version as evergreen facts.

## Candidate additions

### bot-1: External data approval

Priority: High

Reason: Page-agent may send page content to an external model.

Proposed text: Before integration, verify current official documentation, terms and package version. Obtain approval for external model/service use and define which page content and user data may leave the app; never expose confidential records or secrets to an evaluation endpoint.

### bot-2: Safe credentials and lifecycle

Priority: High

Reason: Browser keys and uncontrolled automation are risky.

Proposed text: Do not embed private model keys in browser code. Use approved scoped proxy/credentials where needed; require clear start/stop, dispose on unmount, and restrict sensitive actions to explicit user approval. Validate CSP and graceful failure.

### bot-3: Keep optional

Priority: Normal

Reason: This is a specialist integration, not a default UI component.

Proposed text: Use only when explicitly requested; preserve existing launcher behavior when compatible and test language, accessibility and external service failure.
