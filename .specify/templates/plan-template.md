# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript / Node.js
**Primary Dependencies**: Next.js, PayloadCMS, Framer Motion, GSAP, Phosphor Icons
**Storage**: PostgreSQL (via Supabase)
**Testing**: [e.g., Jest, Cypress, Playwright or NEEDS CLARIFICATION]  
**Target Platform**: Web
**Project Type**: CMS Website
**Performance Goals**: Fast page loads, smooth animations (60 fps)
**Constraints**: Strict typing, Context7-first discovery
**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [ ] **Context7-First Discovery**: Has the Context7 MCP been used to retrieve context before generating plans or code?
- [ ] **Next.js & PayloadCMS Synergy**: Are the responsibilities between frontend (Next.js) and CMS (PayloadCMS) clearly delineated?
- [ ] **Supabase Postgres Foundation**: Does the data model adhere to Supabase PostgreSQL best practices?
- [ ] **Purposeful Animation & Styling**: Are animations using Framer Motion (or GSAP only for heavy tasks)? Are icons from Phosphor Icons?

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
# Web application layout
src/
├── app/                  # Next.js App Router
├── components/           # React Components (Framer Motion, Phosphor Icons)
├── payload/              # PayloadCMS configurations and collections
├── lib/                  # Utilities and Supabase clients
└── tests/                # Testing framework
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
