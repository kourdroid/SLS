<!--
Sync Impact Report:
- Version change: Initial Draft → 1.0.0
- Modified principles: Added Core Principles based on user inputs.
- Added sections: Technology Stack, Development Workflow.
- Removed sections: N/A
- Templates requiring updates:
  - .specify/templates/plan-template.md (✅ updated)
  - .specify/templates/spec-template.md (✅ updated)
  - .specify/templates/tasks-template.md (✅ updated)
- Follow-up TODOs: None.
-->

# SLS Website Constitution

## Core Principles

### I. Context7-First Discovery
All codebase context retrieval, file analysis, and dependency mapping MUST be performed using the Context7 MCP before generating any plans or code. Guessing APIs or relying on outdated training data is strictly prohibited.

### II. Next.js & PayloadCMS Synergy
The project relies on Next.js for the frontend/framework and PayloadCMS for managing page content and blogs. The boundary between the frontend presentation and CMS data fetching must be clearly defined and tightly typed.

### III. Supabase Postgres Foundation
PostgreSQL via Supabase is the primary database. Database schemas, migrations, and access patterns must align with Supabase best practices.

### IV. Purposeful Animation & Styling
Animations should enhance UX without degrading performance. Use Framer Motion for standard UI transitions and GSAP only for heavy, complex animations. Phosphor Icons MUST be used for all system icons.

## Technology Stack

- **Framework**: Next.js
- **CMS**: PayloadCMS
- **Database**: PostgreSQL (via Supabase)
- **Animation**: Framer Motion, GSAP (for heavy animations)
- **Icons**: Phosphor Icons

## Development Workflow

1. Context Retrieval: Query Context7 API for docs before implementing Next.js/PayloadCMS/Supabase features.
2. Verification: Everything must be typed strictly.
3. UI Development: Use Phosphor Icons and adhere to animation guidelines.

## Governance

- The Constitution supersedes all other practices.
- Amendments require documentation, approval, and a migration plan.
- All PRs/reviews must verify compliance with the Context7 discovery rule.

**Version**: 1.0.0 | **Ratified**: 2026-03-23 | **Last Amended**: 2026-03-23
