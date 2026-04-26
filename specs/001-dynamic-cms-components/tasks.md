# Tasks: PayloadCMS Dynamic Components Integration

**Input**: Design documents from `/specs/001-dynamic-cms-components/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic payload structure

- [x] T001 Install Payload v3 dependencies (`payload`, `@payloadcms/next`, `@payloadcms/db-postgres`, `@payloadcms/richtext-lexical`, `@payloadcms/plugin-form-builder`, `graphql`) in `package.json`
- [x] T002 Generate base Payload configuration structure in `src/payload.config.ts`
- [x] T003 Ensure `.env` is updated with local database URL and Next.js / Payload secrets

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core configuration and Next.js boundary setup that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Setup Next.js App Router boundaries: Move current public files into `src/app/(frontend)/` and setup layout wrapper.
- [x] T005 Construct Payload Admin interface routes inside `src/app/(payload)/admin/[[...segments]]/page.tsx` utilizing Payload v3 natively.
- [x] T006 Implement `Users` collection in `src/payload/collections/Users.ts` configuring Owner, Admin, and Editor roles. Add to Payload config.
- [x] T007 Implement `Media` collection in `src/payload/collections/Media.ts` for static resource uploading. Add to Payload config.
- [x] T008 Integrate Form Builder plugin initialization into `src/payload.config.ts` providing standard schema access.

**Checkpoint**: Foundation ready - Admin system is locally accessible, user DB runs securely.

---

## Phase 3: User Story 1 - Page Content Management via PayloadCMS (Priority: P1) 🎯 MVP

**Goal**: Admins/Editors can manage a page using block features safely via UI.

**Independent Test**: Can be tested by logging into the admin panel, creating a Page, saving block layouts, and observing structured DB JSON mapping without Next.js rendering required.

### Implementation for User Story 1

- [x] T009 [P] [US1] Create structural field definitions for `HeroBlock` inside `src/payload/blocks/HeroBlock.ts`.
- [x] T010 [P] [US1] Create structural field definitions for `EcosystemBlock` inside `src/payload/blocks/EcosystemBlock.ts`.
- [x] T011 [P] [US1] Create structural field definitions for `ServicesGridBlock` inside `src/payload/blocks/ServicesGridBlock.ts`.
- [x] T012 [P] [US1] Create structural field definitions for `TestimonialsBlock` inside `src/payload/blocks/TestimonialsBlock.ts`.
- [x] T013 [P] [US1] Build the `Pages` collection in `src/payload/collections/Pages.ts` and attach the layout blocks.
- [x] T014 [US1] Implement RBAC Access Control natively onto the `Pages` collection and its block manipulations.
- [x] T015 [US1] Run `payload generate:types` to lock in the GraphQL/TS schema natively.

**Checkpoint**: At this point, User Story 1 is functional. The client's Data structure is perfectly mapped and visually manipulatable within Payload UI.

---

## Phase 4: User Story 2 - Next.js Frontend Rendering (Priority: P1)

**Goal**: Payload UI structural data rendered flawlessly on Next.js RSC boundary with extreme typing.

**Independent Test**: Navigate to `/services/consulting` and ensure visually the code matches previous static iterations but derived purely from local DB payload.

### Implementation for User Story 2

- [x] T016 [US2] Implement dynamic app router route `src/app/(frontend)/[...slug]/page.tsx` retrieving current Page locally via `getPayload({ config })`.
- [x] T017 [US2] Create React structural block dispatcher `src/components/RenderBlocks.tsx` that iterates over Payload layout arrays mapping components.
- [x] T018 [P] [US2] Adapt `src/components/Hero.tsx` to directly accept the schema generated for `HeroBlock` Props.
- [x] T019 [P] [US2] Adapt `src/components/Ecosystem.tsx` to directly accept the schema generated for `EcosystemBlock` Props.
- [x] T020 [US2] Update `src/app/(frontend)/layout.tsx` Metadata rendering to dynamically fetch SEO variables from the Payload query.

**Checkpoint**: At this point, User Stories 1 AND 2 successfully close the feedback loop between editing in CMS and rendering in Frontend.

---

## Phase 5: User Story 3 - Global Navigation & Form Submissions (Priority: P2)

**Goal**: Site Globals are editable via CMS and Forms securely capture and email notification hooks.

**Independent Test**: Alter the Header links in Payload, visually inspect the frontend changes instantly. Submit a Form request, observe Email/DB logic independently.

### Implementation for User Story 3

- [x] T021 [P] [US3] Create Global `Header` in `src/globals/Header.ts`.
- [x] T022 [P] [US3] Create Global `Footer` in `src/globals/Footer.ts`.
- [x] T023 [US3] Implement RSC API boundary fetching module in `src/lib/fetchGlobals.ts`.
- [x] T024 [US3] Refactor existing `<Navbar />` to accept dynamic props retrieved from Server Layout using `fetchGlobals`.
- [x] T025 [US3] Develop custom `afterChange` hook natively inside the Form Submission Plugin overrides (`src/payload.config.ts`) to immediately dispatch external Emails securely using `req`.

**Checkpoint**: All user stories successfully run functionally native to the Payload + Next architecture.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T026 [P] Code cleanup and redundant static file deletion removing hardcoded pages.
- [x] T027 Run full DB schema migrations verifying safety.
- [x] T028 Performance optimization across Image fetching formats mapping Payload Media outputs natively to Next.js `next/image` optimizing caching rules.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all
- **User Story 1 (Phase 3)**: Depends on Setup Phase 2.
- **User Story 2 (Phase 4)**: Strictly depends on User Story 1 (The DB schema must be fully instantiated for RSC UI mapping).
- **User Story 3 (Phase 5)**: Interdependent, but should follow User Story 2 to utilize fully functional Next.js layouts.
- **Polish (Final Phase)**: Depends on all stories.

### Parallel Opportunities

- All Payload blocks definitions (`HeroBlock`, `EcosystemBlock`, etc.) in User Story 1 (T009-T012) can be typed and constructed in parallel.
- All mapped frontend block integrations (Hero, Ecosystem modifications) in User Story 2 (T018-T019) can be manipulated independently.
- Global declarations (T021, T022) can run independent of form notification hooks (T025).

---

## Implementation Strategy

### Incremental Delivery

1. Setup System + Foundational → Admin runs successfully!
2. Add User Story 1 → Page Builder functionally running inside Admin!
3. Add User Story 2 → App router connects back, frontend successfully deployed! (MVP!)
4. Add User Story 3 → Custom Hooks logic and Globals integrated natively.
