# frontend-via-backend

## Purpose

Use this skill to create, complete, or modernize a frontend by studying the available backend, scope documents, business workflows, and existing frontend.

The default stack is:

- React
- TypeScript
- Vite
- Tailwind CSS v4

Use a different stack only when the user explicitly requests it or the existing project already requires it.

> **VERY IMPORTANT: INTUITIVE DESIGN IS A PRIMARY REQUIREMENT, NOT A FINAL POLISH STEP.**
>
> Every page, section, form, modal, workflow, action, status, dependency, and configuration screen must be understandable to a first-time user.

---

## When to Use

Use this skill when the user asks to:

- Build a frontend from an existing backend
- Complete an incomplete frontend
- Integrate frontend pages with backend APIs
- Improve frontend usability and workflows
- Add missing pages, sections, forms, modals, tabs, and states
- Make an application role-aware or permission-aware
- Rebuild a frontend while preserving useful existing work
- Create a frontend from scope documents when no backend exists

---

## First Questions

Before implementation, determine:

1. What frontend, backend, scope, API documentation, and design files are available?
2. Should dark mode be implemented now, or should the frontend only be dark-mode ready?
3. Are there any required or prohibited frontend libraries?
4. Should the existing visual design be preserved, improved, or replaced?
5. Are backend changes allowed?

If the user does not answer the dark-mode question, prepare full dark-mode compatibility but do not add a visible dark-mode switch unless requested.

Do not modify the backend unless the user explicitly asks. Report missing APIs separately.

---

## Source Priority

Use sources in this order:

1. Confirmed user instructions
2. Scope and requirements documents
3. Backend routes, controllers, schemas, permissions, validation, and workflows
4. Existing frontend behavior
5. Reasonable UX assumptions

When sources conflict, do not silently choose one. Document the conflict and use the safest interpretation.

---

## Required Workflow

### 1. Inspect the Backend

Review:

- Authentication and refresh flow
- Current-user endpoint
- Roles and permissions
- Route definitions
- Request and response models
- Validation rules
- Status values and transitions
- Pagination, filtering, and search
- File upload and download endpoints
- Approval and workflow endpoints
- Configuration and lookup endpoints
- Reports and dashboards
- Error response formats

Create an internal API coverage map:

```text
Requirement
-> Backend endpoint
-> Permission
-> Frontend page or component
-> Integration status
-> Missing work
```

### 2. Audit the Existing Frontend

Inspect:

- Folder structure
- Routing
- Authentication
- API layer
- State and server-state management
- Components and reusable primitives
- Forms and validation
- Existing themes
- Role and permission checks
- Loading, empty, error, and success states
- Responsive behavior
- Accessibility
- Incomplete, duplicated, or disconnected UI

Preserve good existing code. Restructure when the current architecture prevents maintainability, API integration, role handling, theming, accessibility, or intuitive workflows.

### 3. Identify Missing Frontend Coverage

Check for:

- Missing pages
- Missing tabs and sections
- Missing forms and fields
- Missing modals, drawers, confirmations, and detail views
- Missing API integrations
- Incorrect payloads or response assumptions
- Missing pagination, filters, search, sorting, and exports
- Missing permission checks
- Missing workflow actions
- Missing help content
- Dead buttons or placeholder links
- Missing responsive layouts
- Missing loading, empty, error, retry, and success states

### 4. Implement in Logical Feature Groups

Implement shared foundations first:

1. Theme and application shell
2. Authentication and current-user context
3. API client and adapter layer
4. Permission utilities and route guards
5. Shared UI primitives
6. Feature pages and workflows
7. Contextual help
8. Tests and final verification

---

## **Intuitive Design Requirements**

**Every implementation decision must prioritize clarity, discoverability, and safe completion of the user's task.**

The UI must:

- Use clear page titles, section headings, labels, and action names
- Show only relevant information and actions
- Keep primary actions visually distinct
- Group related fields and actions
- Use step-by-step flows for complex creation or configuration
- Clearly mark required and optional fields
- Explain consequences before destructive or irreversible actions
- Show current status, next action, responsible person, and blockers
- Provide useful empty states with a clear next action
- Prevent invalid actions instead of only showing errors afterward
- Preserve entered data when validation fails
- Warn before closing forms with unsaved changes
- Use compact summaries with expandable details for complex data
- Avoid oversized forms when a wizard, tabs, or grouped sections would be clearer
- Avoid unexplained icons, abbreviations, technical terms, and status codes

### Contextual Help

Add small help buttons or help icons wherever a first-time user may be confused.

Help content must explain, where relevant:

- What the page, section, field, option, or action does
- Whether it is required or optional
- When it should be used
- What happens after saving
- Who can view or act on it
- How it affects the workflow
- Why an action is disabled or unavailable
- Examples of valid values or configurations
- Important consequences, dependencies, or restrictions

Use:

- Tooltips for short explanations
- Popovers for field or option guidance
- Inline guidance for complex forms
- Help panels for multi-step workflows
- First-use walkthroughs only when they add real value

Store reusable help content in a centralized help registry instead of duplicating text across components.

---

## Theme and Tailwind Requirements

Use Tailwind CSS v4 with centralized design tokens.

Do not hardcode theme values inside components.

Theme all of the following through CSS variables or Tailwind theme tokens:

- Page background
- Gradient background
- Surfaces
- Elevated surfaces
- Borders
- Text
- Muted text
- Primary and secondary actions
- Focus states
- Success, warning, danger, and information states
- Shadows
- Radius
- Spacing where appropriate
- Charts and data visualization colors

Default visual direction unless the user specifies otherwise:

- Light interface
- Soft bluish palette
- Subtle gradient application background
- Clean surfaces
- Accessible contrast
- Restrained shadows
- Clear hierarchy

Use semantic tokens such as:

```text
background
background-gradient-from
background-gradient-to
surface
surface-muted
surface-elevated
border
text
text-muted
primary
primary-foreground
secondary
success
warning
danger
info
focus-ring
```

### Dark-Mode Readiness

Unless dark mode is requested now:

- Define dark-theme token structure
- Ensure components use semantic tokens only
- Avoid light-only image assumptions
- Ensure icons and illustrations can adapt
- Keep charts theme-aware
- Prepare theme switching architecture
- Do not add a visible toggle unless requested

The application must support future theme replacement without rewriting individual components.

---

## API Architecture

Use:

- One centralized API client
- Central endpoint definitions
- Typed request and response models
- Authentication and refresh handling
- Request cancellation
- Consistent error normalization
- Field-level validation errors
- Pagination, filtering, sorting, and search support
- File upload progress where required
- Cache invalidation after mutations
- Retry only where safe
- Consistent loading and mutation states

Do not scatter raw `fetch` or Axios calls across pages and components.

### Adapter Layer

Use an adapter layer when backend responses are inconsistent, deeply nested, poorly named, or unsuitable for direct UI use.

Adapters may:

- Normalize response shapes
- Convert backend enums to typed frontend models
- Map nullable or missing values safely
- Create view models
- Normalize dates and money
- Convert validation errors

Adapters must not silently change business meaning or invent backend capabilities.

---

## Roles and Permissions

When the application has roles or permissions:

- Use permissions returned for the authenticated user
- Do not rely only on hardcoded role names
- Protect routes
- Hide unauthorized navigation
- Hide unauthorized actions
- Restrict fields and workflow transitions
- Filter data according to backend rules
- Explain unavailable actions when useful
- Re-check permissions after login, refresh, or account changes

Use role names only as labels or fallback context when explicit permissions are unavailable.

---

## Complex Hierarchies and Workflows

For nested structures, use:

- Compact view
- Expandable hierarchy
- Expand all and collapse all
- Search and filters
- Status and progress indicators
- Assignee or responsible unit
- Due dates
- Blocker and dependency indicators
- Direct navigation to related records
- Lazy loading or virtualization for large datasets

For complex creation or configuration, use a guided multi-step flow with:

- Save as draft
- Previous and next navigation
- Step validation
- Review before submission
- Optional-step indicators
- Unsaved-change protection
- Completion summary
- Clear correction links

For approvals, documents, dependencies, and status transitions, always show:

- Current state
- Required next state
- Responsible user or team
- Blocking condition
- Available action
- Reason an action is unavailable
- Related record links
- History where supported

---

## When No Backend Exists

Create an intuitive frontend using:

- Scope documents
- User-provided workflows
- Structured dummy data
- Mock API services
- Realistic typed request and response models
- Centralized endpoint placeholders
- Replaceable repository or service interfaces
- Clear backend assumptions

Keep mock data outside UI components.

Document the backend endpoints, permissions, validations, and workflows that will eventually be required.

---

## Missing Backend APIs

When the scope or frontend requires a capability that the backend does not provide:

1. Confirm that no equivalent endpoint exists.
2. Do not call a nonexistent endpoint.
3. Do not silently fake persistence.
4. Add a safe UI state when necessary.
5. Report the missing API with:
   - Purpose
   - Suggested method and route
   - Request model
   - Response model
   - Permission requirement
   - Validation rules
   - Related frontend page or action

Only create or modify backend APIs when explicitly requested.

---

## Library Decisions

The skill may install, replace, or remove frontend libraries when needed for:

- Routing
- Server-state management
- Forms
- Validation
- Accessible UI primitives
- Tables
- Charts
- Date handling
- Testing
- File handling

Prefer actively maintained, secure, accessible, and well-documented libraries.

Avoid unnecessary dependencies and duplicate libraries solving the same problem.

---

## Required Tests

Always include authentication tests.

When the application includes role or permission behavior, also include permission visibility tests.

At minimum verify:

- Login success and failure
- Session restoration
- Token refresh where supported
- Logout
- Protected route behavior
- Unauthorized navigation and actions
- Permission-based visibility when applicable

Add focused workflow tests when the application has high-risk or complex flows.

---

## Final Verification

Before delivery, verify:

- Production build succeeds
- TypeScript checks pass
- Linting passes
- Authentication works
- Protected routes work
- Permission behavior is correct
- APIs are integrated through the central client
- Missing APIs are documented
- Forms validate correctly
- Loading, empty, error, retry, and success states exist
- Responsive layouts work
- Keyboard navigation works
- Labels and focus states are accessible
- Help buttons exist where confusion is likely
- No dead controls remain
- No obvious console errors remain
- No hardcoded theme colors remain
- Theme tokens are consistently used
- Future dark mode can be added without rewriting components

---

## Deliverables

Provide only the deliverables requested by the user. Common deliverables include:

- Updated frontend source
- Frontend ZIP
- Setup and run instructions
- API coverage report
- Missing API report
- Permission coverage report
- Implementation summary
- Test summary

Do not create extra documents unless requested.
