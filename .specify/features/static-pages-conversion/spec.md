# Feature Specification: SLS Website Static Pages Conversion

**Feature**: Convert Figma HTML exports to Next.js static pages  
**Created**: 2026-03-26  
**Status**: Draft  
**Branch**: `feature/static-pages-conversion`

---

## Overview

SLS Partner is a Moroccan logistics and supply chain consulting firm launching a redesigned corporate website. The design team has delivered 7 page designs exported from Figma as HTML files. These pages must be converted into clean, semantic Next.js pages within the existing PayloadCMS project, maintaining pixel-perfect fidelity to the Figma designs while structuring the code for future CMS block integration.

## Problem Statement

The current SLS Partner website (slspartner.com) displays a "coming soon" placeholder. The company needs its full corporate web presence live. Figma designs exist as 7 exported HTML files using absolute-positioned divs and Tailwind CSS utility classes — these are not production-ready. They must be transformed into properly structured, responsive, maintainable Next.js pages.

## Target Users

| User Type | Need |
|---|---|
| **Prospective Clients** | Discover SLS services (consulting, 3PL, training), understand value propositions, and request contact |
| **Existing Clients** | Access information about additional services and training programs |
| **HR / Recruitment** | Learn about the company culture and team |
| **SLS Marketing Team** | Manage and update page content via PayloadCMS (future phase) |

## Functional Requirements

### FR-1: Page Delivery
All 7 pages must be accessible as static routes within the existing Next.js application:

| Page | Route | Source File |
|---|---|---|
| Homepage | `/` | `figma/hompage.html` |
| À Propos (About) | `/a-propos` | `figma/A propos.html` |
| Contact | `/contact` | `figma/contactPage.html` |
| Consulting | `/consulting` | `figma/Consulting.html` |
| Use Cases | `/use-cases` | `figma/useCases.html` |
| 3PL | `/3pl` | `figma/3pl.html` |
| Formation (Training) | `/formation` | `figma/Formation.html` |

### FR-2: Visual Fidelity
Each page must visually match its Figma HTML source when viewed at 1920px desktop width. Typography, spacing, colors, and layout proportions must be pixel-perfect reproductions.

### FR-3: Shared Navigation
All pages share a consistent navigation bar containing:
- SLS Partner logo (SVG)
- Navigation links: Accueil, À propos, Services (dropdown), Use cases
- Highlighted CTA button: "Contact"
- The active page link should be visually distinguished

### FR-4: Shared Footer
All pages share a consistent footer containing:
- SLS Partner logo and company description
- Social media links (X/Twitter, LinkedIn)
- Navigation column (Accueil, A propos, Use cases, Formation, Contact)
- Contact information column (phone: 05 20 00 18 78/79, email: contact@slspartner.ma, address: BD Al bina Q.Benoussi Casablanca, address: Appart N°8, 59 Rue Al Khansa, Casablanca 20250)
- Newsletter signup section (email input + "S'inscrire" button)
- Copyright bar: "SLS Partner © 2026 — Tous droits réservés"
- Legal links: "Politique de confidentialité", "Mentions légales"

### FR-5: Design System Adherence
All pages must use a consistent design system extracted from the Figma exports:
- **Font**: Rubik (Google Fonts)
- **Primary color**: #FFCD0E (yellow)
- **Grey**: #C8C3C4
- **Dark background**: stone-900 (#1c1917)
- **Light background**: neutral-100 (#f5f5f5)
- **Container**: 1680px max-width with 120px side padding
- **Button radius**: 10px
- **Button variants**: Primary (yellow background), Outlined (white border)

### FR-6: Block-Ready Structure
Page content must be organized into discrete, self-contained section components. Each section should have clear boundaries and props so it can later be replaced by a PayloadCMS block without restructuring the page layout.

### FR-7: Navigation Links
All navigation links between pages must function correctly. Clicking "À propos" in the navbar navigates to `/a-propos`, clicking "Contact" navigates to `/contact`, etc.

### FR-8: Image Handling
- The Figma exports contain `placehold.co` placeholder URLs and inline SVG icons
- Placeholder image URLs should be preserved as-is for now (real images will be added via CMS later)
- SVG icons (logo, social media, contact icons) must be extracted and used as React components or inline SVGs
- The SLS Partner logo SVG paths must be accurately reproduced

## User Scenarios

### Scenario 1: First-Time Visitor
A prospective client lands on the homepage. They see the hero section with SLS's value proposition, scroll down to see services overview, and click "Consulting" in the nav to learn more. They navigate to the Contact page and see the contact form and office information.

### Scenario 2: Service Discovery
A logistics manager visits the 3PL page from a Google search. They read about outsourcing benefits, review the methodology section, and click "Demander une étude" CTA to request a study.

### Scenario 3: Training Interest
An HR professional visits the Formation page to explore training options. They browse the training catalog and formats, then navigate to Contact to inquire.

### Scenario 4: Cross-Page Navigation
A visitor on any page uses the navbar to navigate to any other page. The navigation is instant (client-side), the active page is highlighted, and the footer remains consistent.

## Edge Cases

- **Missing images**: Pages must render correctly even when placeholder image URLs fail to load (no broken layout)
- **Long text**: Section layouts must not break if text content is slightly longer than the Figma mockup
- **SVG rendering**: All inline SVGs (logo, icons) must render correctly across Chrome, Firefox, Safari, and Edge

## Assumptions

1. **Desktop-first**: The Figma designs target 1920px width. Basic responsive behavior is expected (no layout breakage below 1920px) but mobile-specific layouts are a future phase
2. **Static content**: All text content is hardcoded in the initial version. CMS-driven content is a future phase
3. **No form functionality**: The contact form and newsletter signup are visual-only (no backend submission). Form submission will be wired via PayloadCMS later
4. **No animations**: The initial version is static. Animations and transitions are a future enhancement
5. **French language**: All content is in French. Localization/i18n is a future phase
6. **Tailwind CSS**: The Figma exports use Tailwind CSS utility classes. Tailwind CSS v4 will be installed and configured in the project to maintain consistency with the Figma output

## Success Criteria

| Criterion | Measure |
|---|---|
| **All 7 pages render** | Each route (`/`, `/a-propos`, `/contact`, `/consulting`, `/use-cases`, `/3pl`, `/formation`) loads without errors |
| **Visual match** | Side-by-side comparison of each page at 1920px width shows no visible differences from Figma source |
| **Navigation works** | Every nav link and CTA button navigates to the correct page |
| **Shared components** | Navbar and Footer are identical across all 7 pages |
| **Build success** | `next build` completes without errors |
| **Type safety** | `tsc --noEmit` passes with zero errors |
| **Block readiness** | Each page's content is composed of discrete section components with clear prop interfaces |

## Scope Boundaries

### In Scope
- 7 static pages with pixel-perfect desktop design
- Shared Navbar and Footer components
- Extracted design system (colors, typography, spacing)
- Properly structured section components
- Client-side navigation between pages
- SVG icon extraction and usage

### Out of Scope
- PayloadCMS block integration (future phase)
- Mobile/responsive layouts beyond basic non-breaking behavior
- Form submission functionality
- Animations and transitions
- Content management (CMS wiring)
- SEO optimization beyond basic meta tags
- Analytics integration
- Internationalization (i18n)
- Image upload and management
- Authentication or admin features

## Dependencies

- Existing Next.js 16 + PayloadCMS 3.80 project with PostgreSQL (already set up)
- 7 Figma HTML export files in `figma/` directory (already present)
- Google Fonts: Rubik (loaded at runtime)
- Tailwind CSS v4 (to be installed)

---

## Clarifications

### Session 2026-03-26
_(No clarifications needed yet — spec derived directly from provided Figma HTML analysis)_
