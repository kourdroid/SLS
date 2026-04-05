# Execution Tasks: SLS Website Static Pages Conversion

## Overview
This document outlines the actionable, dependency-ordered tasks required to implement the static conversion of the SLS Partner corporate website. Tasks are broken down by User Story to ensure independent implementation and verification increments.

## Dependencies & Completion Order
1. **Phase 1 & 2 (Setup & Foundation)** must be completed first to establish the Tailwind CSS tokens and layout structure.
2. **Phase 3 (US1: Shared Layout)** blocks all subsequent page development as it provides the site wrappers.
3. **Phase 4 (US2: Homepage)** establishes the visual baseline for all feature blocks.
4. **Phases 5 & 6 (US3 & US4)** contain highly parallelizable tasks [P] since pages are independent routes using shared components.

## Phase 1: Project Setup
*Goal: Initialize the required CSS framework to support the Figma Tailwind exports.*

- [x] T001 Install `tailwindcss@4` and `@tailwindcss/postcss` in `package.json`
- [x] T002 Configure `postcss.config.mjs` with the Tailwind PostCSS plugin
- [x] T003 Create `src/app/(frontend)/globals.css` with Tailwind imports and `@theme` design tokens (Rubik font, colors)

## Phase 2: Foundational Elements
*Goal: Establish global app wrappers, typography, and reusable static assets.*

- [x] T004 Update `src/app/(frontend)/layout.tsx` to load Google Font `Rubik` and import `globals.css`
- [x] T005 [P] Extract SLS Logo SVG into `src/components/icons/SLSLogo.tsx`
- [x] T006 [P] Extract Social/Contact SVGs into `src/components/icons/SocialIcons.tsx`
- [x] T007 [P] Create shared `<Button />` component in `src/components/Button.tsx` (Primary and Outlined variants)

## Phase 3: [US1] Shared Navigation & Global Footer
*Goal: Ensure seamless cross-page navigation consistent across all routes.*
*Test Criteria: A visitor can navigate the site menu globally, and the footer is visible on every layout.*

- [x] T008 [US1] Implement `<Navbar />` component with sticky behavior in `src/components/Navbar.tsx`
- [x] T009 [US1] Implement `<Footer />` component with multi-column layout in `src/components/Footer.tsx`
- [x] T010 [US1] Wrap `src/app/(frontend)/layout.tsx` children with Navbar and Footer components

## Phase 4: [US2] Homepage Implementation
*Goal: First-time visitors land on a pixel-perfect homepage displaying the value proposition.*
*Test Criteria: The `/` route matches the `hompage.html` Figma export precisely at 1920px width.*

- [x] T011 [US2] Implement reusable `<Hero />` block component in `src/components/Hero.tsx`
- [x] T012 [US2] Convert `figma/hompage.html` content into Next.js React layout in `src/app/(frontend)/page.tsx`

## Phase 5: [US3] Core Service Pages Discovery
*Goal: Logistics managers can discover deep-dive information about 3PL and Consulting.*
*Test Criteria: `/3pl` and `/consulting` routes render perfectly without absolute positioning wrappers.*

- [x] T013 [P] [US3] Implement 3PL page layout in `src/app/(frontend)/3pl/page.tsx`
- [x] T014 [P] [US3] Implement Consulting page layout in `src/app/(frontend)/consulting/page.tsx`

## Phase 6: [US4] Supporting Pages & Contact Flow
*Goal: HR, prospective clients, and partners can view training, about, use cases, and contact forms.*
*Test Criteria: All auxiliary routes load seamlessly and match their raw HTML configurations.*

- [x] T015 [P] [US4] Implement A Propos page layout in `src/app/(frontend)/a-propos/page.tsx`
- [ ] T016 [P] [US4] Implement Use Cases page layout in `src/app/(frontend)/use-cases/page.tsx`
- [x] T017 [P] [US4] Implement Formation page layout in `src/app/(frontend)/formation/page.tsx`
- [ ] T018 [P] [US4] Implement Contact page layout with visual form in `src/app/(frontend)/contact/page.tsx`

## Phase 7: Polish & Verification
*Goal: Ensure the static conversion is production-ready and type-safe.*

- [ ] T019 Run strict TypeScript compilation check (`pnpm tsc --noEmit`)
- [ ] T020 Perform visual QA against Figma html files
- [ ] T021 Run `pnpm build` to verify Next.js production output succeeds
