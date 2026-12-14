---
name: bot-page-content
description: Integrate an explicitly approved optional Page-agent in-page AI assistant with safe launcher, credentials and data boundaries.
---

# Page-agent bot

Use only when requested. Verify current official package docs, terms, supported version/API/languages and actual installed bundle. Confirm external model/provider, permitted data leaving the page and evaluation vs production use before integration. Never send confidential records, secrets or private API keys to an evaluation endpoint; use approved scoped proxy/credentials and restrict sensitive actions to explicit user approval. Check CSP and graceful disabled/error behavior.

## Launcher pattern

Floating upper-right dark pill, violet glow/pulse and restrained float, bot SVG and bold AI label. Click opens a concise EN/HI description and Start/Stop; close outside, keep button stable (flex column align-items:flex-end). Start explicitly initializes in supported site language; Stop/unmount disposes resources. Support keyboard/touch, reduced motion and theme. Mount in public/admin shells when approved. In admin routes only, Hide persists a browser-local flag and Admin Settings can unhide via shared state/event; public visibility follows approved behavior. Avoid covering primary controls.

## Historical integration example (v1.12.4, verify before reuse)

Package `page-agent` (not @alibaba/page-agent in that version). Example async pinned CDN: `https://cdn.jsdelivr.net/npm/page-agent@1.12.4/dist/iife/page-agent.demo.js?autoInit=false`. Historical parameters lang/showPanel/model/baseURL/apiKey; manual PageAgent initialization, panel.show() and dispose(). Earlier bundle supported en-US/zh-CN; other locales mapped to en-US. Earlier demo endpoint used qwen3.5-plus and a placeholder key, evaluation only; do not use without approved terms/data scope. Never embed private model keys in frontend. Verify current capabilities rather than relying on historical facts.

Test start/stop, language, hide/unhide, cleanup, permission boundaries, denied sensitive actions, provider/content-blocker failure and safe disabled state. Document approved integration, limitations and manual configuration.
