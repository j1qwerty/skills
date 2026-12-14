<!-- skills-review:v2:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJjbXMtdjItMSJdLCJub3RlcyI6eyJjbXMtdjItMSI6IiJ9LCJjdXN0b20iOiIifQ== -->

## Approved review additions (version 2)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Version conflicts and rollback tests

Test draft isolation, failed publish retaining previous published content, concurrent version conflict where relevant, restore creating a new history entry, and soft-delete recovery. Verify both editor and public consumer views using the actual storage mode.

<!-- skills-review:v2:end -->

<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJjbXMtMSIsImNtcy0yIiwiY21zLTMiXSwibm90ZXMiOnsiY21zLTEiOiIiLCJjbXMtMiI6IiIsImNtcy0zIjoiIn0sImN1c3RvbSI6IiJ9 -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Storage and publish mode

Use an async storage adapter. For frontend-only demos label publish as local to that browser; shared public publication requires an approved backend/service and server-side authorization.

### Atomic publish and version history

Publish selected content and its immutable version/audit record atomically where supported; validate references, handle concurrent edit conflicts, invalidate relevant cache and preserve the prior published version on failure.

### Preview isolation

Render drafts only in authorized preview context; ensure public consumers resolve published content or safe fallback, and test restore/soft-delete behavior with representative roles.

<!-- skills-review:v1:end -->

```md
# CMS Skill

## Purpose
Build a reusable CMS/admin system that allows administrators to manage the site's editable content without changing source code.

## Core Rules

- All admin UI, layouts, components, pages, hooks and admin-specific logic must live under `src/admin/`.
- Include an admin panel for:
  - Page/content management
  - Inquiries and contact submissions
  - FAQs
  - Gallery/media
  - Site-wide/shared content
  - Footer/social links
  - Settings
- Footer social-media icons/links must be CMS-managed.
- Use existing site styling/design system; the CMS must not introduce unrelated visual styles.

## Page Content Management

- Admin can select any page and load its **current published values**.
- Manage editable:
  - Text
  - Headings
  - Images
  - Videos
  - Links
  - Buttons/CTAs
  - Lists/repeated items
  - Section visibility where applicable
  - Gallery/media items
  - FAQ items
  - Footer content
- Repeated content used across multiple pages must have **one shared CMS section/source**, so editing it updates every location where it is used.
- Static sections support editing existing content.
- List/repeated sections support adding, editing, reordering, hiding and soft-deleting items.

## Draft & Publishing

- Changes are initially saved as **Draft**.
- Draft changes must not affect the public site.
- `Publish` makes the selected content live.
- Public pages must continue working with hardcoded/default content if no CMS content exists.
- Site should load defaults first and check for CMS updates in the background.
- Published CMS content replaces the corresponding default content after updates are available.
- Avoid blocking initial page rendering while checking CMS updates.

## Version History

- Maintain the last **10 changes per CMS section/item**.
- History should record:
  - Previous values
  - New values
  - Changed date/time
  - Admin/user responsible
  - Publish/draft action
- Admin can view history and restore a previous version.
- Restoring a version should create a new history entry rather than destroying history.

## Media & Gallery

- Gallery/media sections support:
  - Images
  - Videos
  - External video/media URLs
  - Captions/titles where required
  - Ordering
  - Visibility
- Allow adding unlimited new items through CMS.
- Published media changes must be reflected on the public site.
- Validate media URLs and file types.
- Prefer optimized images and lazy loading on public pages.

## FAQs

- Admin can create, edit, reorder, publish/hide and soft-delete FAQs.
- Support FAQs belonging to specific pages/sections as well as shared FAQs where required.

## Inquiries & Contacts

- Admin panel must provide a central area for:
  - Contact submissions
  - General inquiries
  - Other website forms
- Show submission date, source/form, status and relevant submitted data.
- Allow marking submissions as read/unread and resolved/open.
- Protect submitted data and restrict access to authorized admins.

## Soft Delete

- All CMS deletions must be **soft deletes**.
- Deleted content must not appear on the public site.
- Admin must be able to restore deleted content.
- Permanent deletion should only happen through a controlled cleanup process based on CMS settings.

## Settings

Provide a dedicated CMS Settings page for system-wide configuration, including:

- Automatic permanent-deletion retention period
- CMS cache/update interval
- Site-wide content settings
- Contact/inquiry settings
- Media-related settings
- Other configurable CMS behavior

Settings themselves should be persisted and versioned where appropriate.

## Important Additional Requirements

### Content Schema
- Use structured content models instead of arbitrary HTML wherever practical.
- Every editable section/item should have a stable identifier/key.
- Keep CMS data separate from presentation/layout code.

### Preview
- Provide a **Preview Draft** capability before publishing.
- Preview must clearly distinguish draft content from live content.

### Publishing Safety
- Publishing should be scoped to the selected page/section rather than unintentionally publishing unrelated drafts.
- Validate required fields before publishing.
- Show confirmation for destructive or site-wide changes.

### Ordering
- Repeated CMS items must support drag/drop or explicit ordering.
- Ordering must be persisted.

### Permissions
- CMS actions should support permission checks for:
  - View
  - Create
  - Edit
  - Publish
  - Restore
  - Delete
  - Settings
  - Inquiry management
- Do not rely only on hidden UI elements for authorization.

### Caching & Fallback
- CMS failures must never make the public site unusable.
- Always retain hardcoded/default content as the fallback.
- Cache published CMS content appropriately.
- Handle stale, unavailable or malformed CMS data gracefully.

### Auditability
- Record important CMS actions such as publish, restore, delete and settings changes.
- Never silently overwrite published content.

### Responsive Admin
- Admin panel must work on desktop and tablet.
- Tables/lists should support search, filtering and pagination where useful.

### SEO
- CMS should support editable page metadata where relevant:
  - Page title
  - Meta description
  - Open Graph image/title/description
  - Canonical URL
- Do not allow accidental invalid SEO configuration to break pages.

### Accessibility
- Editable images should support meaningful alt text.
- Admin and public CMS-rendered content must follow accessibility standards.

## Implementation Principle

The CMS should be **content-driven, fallback-safe, versioned, publish-controlled and reusable**. Do not hardcode individual CMS forms for every page when a reusable section/content model can handle the same requirement.
```
