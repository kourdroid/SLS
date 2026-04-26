# Research & Technical Decisions (Phase 0)

This document captures the architectural decisions and context gathered during Phase 0 for integrating Payload CMS 3.0 within the Next.js App Router architecture.

## 1. Testing Framework

**Decision**: Use Vitest + Playwright.
**Rationale**: The current repository already contains `.specify` configuration and setup files for Vitest (`vitest.config.mts`) and Playwright (`playwright.config.ts`), establishing these as the standard testing tools for the project.
**Alternatives considered**: Jest, Cypress (rejected as they conflict with existing configuration).

## 2. Scale / Scope

**Decision**: Targeting medium scale enterprise website with CMS-driven, highly optimized frontend pages. 
**Rationale**: The site serves as a landing page for an international enterprise services company (Consulting, 3PL, Formation). It requires maximum uptime, fast initial loads, and non-technical scalability for creating robust layout blocks (Hero, Services Grid, Timelines). Traffic is moderately static but high-value. Payload's local API querying in RSC will yield 0 layout shifts and extremely fast TTFB.

## 3. Payload CMS Integration Architecture

**Decision**: Native Next.js App Router Integration (Payload v3.0). Use Server Components to query Payload locally via `getPayload({ config })`.
**Rationale**: Payload v3 natively supports the Next.js App Router (`app/(payload)` directory architecture). Utilizing the Local API completely eliminates HTTP overhead when Next.js components fetch CMS data. This approach maximizes performance (ideal for the 200ms TTFB requirement) and shares a unified codebase, eliminating cross-origin API complexity.
**Alternatives considered**: Standalone Payload server running alongside Next.js (rejected due to deployment complexity and HTTP latency overhead per request).

## 4. Form Submissions & Email Trigger

**Decision**: Use Payload's official `@payloadcms/plugin-form-builder` with custom hooks.
**Rationale**: The Form Builder plugin seamlessly integrates into Payload to create dynamic forms that can be dropped into the frontend blocks. It inherently supports capturing submissions directly into the CMS database and offers `defaultToEmail` to automatically dispatch submission alerts. Crucially, when overriding or handling complex logic in hooks, the `req` flag will be forwarded to ensure Supabase PostgreSQL transaction safety.
**Alternatives considered**: Building a custom Form endpoint + external sending logic (rejected because the plugin does this reliably out of the box).

## 5. Role-Based Access Control (RBAC) Architecture

**Decision**: Collection and Row-Level Access Controls (Payload Local API with constraint queries).
**Rationale**: 
1. **Owner**: Undeletable super-admin.
2. **Admin**: Default Payload administrative role, bypasses standard reads/writes, except for deleting the Owner.
3. **Editor**: Has localized collection access restrictions allowing changes to text and layouts on permitted pages only, no access to Global Configurations or User management. 
When executing queries natively inside Next.js or UI functions, `overrideAccess: false` will be explicitly utilized if acting on behalf of the editor, adhering strictly to Payload's security principles.
**Alternatives considered**: Global middleware routing blocks (rejected as granular data field manipulation requires Payload's native row-level schemas).
