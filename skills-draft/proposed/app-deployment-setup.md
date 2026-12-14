---
name: app-deployment-setup
description: App deployment setup for approved project work.
---

<!-- skills-review:v1:start -->
<!-- skills-review:state eyJzZWxlY3RlZCI6WyJkZXBsb3ltZW50LTEiLCJkZXBsb3ltZW50LTIiLCJkZXBsb3ltZW50LTMiXSwibm90ZXMiOnsiZGVwbG95bWVudC0xIjoiIiwiZGVwbG95bWVudC0yIjoiIiwiZGVwbG95bWVudC0zIjoiIn0sImN1c3RvbSI6ImNoZWNrbGlzdCBpbiBtZCBmaWxlIGFuZCBzY3JpcHRzIHRoYXQgY2hlY2sgYXV0b21hdGljIHJlbGV2YW50IHN0dWZmIGZvciBkZXBsb3ltZW50IGZvciBkZXZlbG9wbWVudCBhbmQgcHJvZHVjdGlvbnMgZW52aXJvbm1lbnRzIn0= -->

## Approved review additions (version 1)

Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.

### Environment plan

Confirm target, resources, networking, domain/TLS, environment variables, data persistence, backups and operational ownership. Use approved environment; do not expose secrets.

### Safe rollout

Verify build and staging, plan migrations and rollback, require explicit production approval, monitor health and smoke tests; do not enable automatic deploy by default.

### Operations handoff

Document reproducible setup, backup/restore test, logs, health checks, update procedure and known limits.

### Additional user instructions

checklist in md file and scripts that check automatic relevant stuff for deployment for development and productions environments

<!-- skills-review:v1:end -->


# App deployment setup

## Purpose

General hosting specialist beyond Netlify/Firebase.

## Draft status

Proposed skill skeleton for review, not a finalized or installed skill. Apply only reviewed additions and consolidate after approval.

## Boundaries

Avoid duplicating related skills; keep this specialist optional unless its scope is approved.
