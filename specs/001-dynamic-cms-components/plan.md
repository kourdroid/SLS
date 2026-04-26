# Implementation Plan: PayloadCMS Dynamic Components Integration

**Branch**: `001-dynamic-cms-components` | **Date**: 2026-04-16 | **Spec**: [spec.md](../spec.md)
**Input**: Feature specification from `/specs/001-dynamic-cms-components/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Integrate Payload CMS v3.0 heavily typed backend and App Router extensions directly into the Next.js frontend to turn existing heavily-coded dynamic sections (Hero, Ecosystem, Testimonials, Form grids) into block-based customizable zones for editors and admins.

## Technical Context

**Language/Version**: TypeScript / Node.js
**Primary Dependencies**: Next.js, Payload CMS 3.0, @payloadcms/plugin-form-builder, Framer Motion, Phosphor Icons
**Storage**: PostgreSQL (via Supabase) utilizing Payload's Native DB Postgres package.
**Testing**: Vitest, Playwright (from existing configuration)
**Target Platform**: Web
**Project Type**: CMS Website
**Performance Goals**: Fast page loads (under 200ms TTFB), smooth animations (60 fps)
**Constraints**: Strict typing, Context7-first discovery
**Scale/Scope**: ~10 Landing pages. Highly critical enterprise marketing surface.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Context7-First Discovery**: Has the Context7 MCP been used to retrieve context before generating plans or code? (Yes, Payload CMS App router documentation was queried and saved into research).
- [x] **Next.js & PayloadCMS Synergy**: Are the responsibilities between frontend (Next.js) and CMS (PayloadCMS) clearly delineated? (Yes, Payload manages the schema + form plugins, RSC handles the native Fetch/render using `getPayload`).
- [x] **Supabase Postgres Foundation**: Does the data model adhere to Supabase PostgreSQL best practices? (Yes, transaction blocks wrapped using `req`).
- [x] **Purposeful Animation & Styling**: Are animations using Framer Motion (or GSAP only for heavy tasks)? Are icons from Phosphor Icons? (Yes).

## Project Structure

### Documentation (this feature)

```text
specs/001-dynamic-cms-components/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
# Web application layout
src/
├── app/                  
│   ├── (frontend)/       # Next.js Public App Router (UI routes like `/services/...`)
│   └── (payload)/        # Payload Admin Panel UI Routes
├── components/           # React Components (Framer Motion, Phosphor Icons)
├── payload/              
│   ├── collections/      # Payload Database Models (Pages, Users, Media)
│   ├── blocks/           # Reusable Page Layout Blocks
│   ├── globals/          # Global configs (Header, Footer)
│   └── payload.config.ts # Core Configuration File
├── lib/                  # Utilities (e.g., fetchGlobals.ts mapped from contracts)
└── tests/                # Testing framework
```

**Structure Decision**: The Payload v3 architectural structure encapsulates both `(frontend)` and `(payload)` under `app` to maximize Local API sharing and Next.js typing efficiencies.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | N/A | N/A |
