---
name: cms-skill
description: Build an approved reusable CMS and admin interface with draft, publish, versions, shared content, permissions and safe public fallback.
---

# CMS skill

## Content and admin structure

Use existing styling/design.md. Keep admin-specific UI, layout, hooks and logic under `src/admin/` for React projects. Provide page/section content, inquiries/contact, FAQs, gallery/media, shared content, footer/social links and settings as applicable. Model structured editable sections/items with stable IDs, not arbitrary HTML or separate forms for every page. Load current published values; support text/headings, images/video/URLs, links/CTA, visibility and repeated items. One shared source for content used across pages. List items can add/edit/reorder/hide/soft-delete; persist order. Support alt text, validated media URLs/types, optimized images and relevant SEO metadata.

## Storage and publishing

Use an async storage adapter. Local-only publishing is confined to that browser; shared public publishing needs approved backend/service and server authorization.

Save changes as Draft. Authorized Preview Draft is clearly separate from live content. Publish only selected page/section after validation and consequential-action confirmation; atomically update published content and immutable history/audit record where supported. Handle concurrent edit conflicts; preserve prior published content on failure. Public pages render defaults immediately, check published updates in background and cache/invalidate safely; malformed/unavailable CMS content must not break the site. Never expose drafts publicly.

Maintain last 10 changes per section/item (or approved retention), previous/new values, timestamp, actor and action. Restore creates a new version. Soft-delete all CMS deletions; allow restore; permanent cleanup only by controlled retention settings. Audit publish, restore, delete and settings. Keep settings persisted/versioned where relevant (retention, cache interval, shared content, inquiry/media configuration).

## Permissions and workflows

Separate view/create/edit/publish/restore/delete/settings/inquiry permissions. Enforce on backend for real multi-user use; do not rely on UI hiding. Central inquiry list shows submission date/source/status/data, read/unread and open/resolved; protect sensitive information. FAQ and gallery support ordering, visibility, publishing and restore. Follow design.md for responsive admin, search/filter/pagination, feedback and accessible controls.

## Verification

Test authorized editor/public views, draft isolation, successful/failed atomic publish, stale cache, version conflict, restore new history, soft-delete recovery, default fallback, shared content, media/SEO validation and denied access using actual storage mode. Report simulated vs server-enforced behavior. Preserve existing public functionality.
