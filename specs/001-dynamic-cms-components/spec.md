# Feature Specification: PayloadCMS Dynamic Components Integration

**Feature Branch**: `001-dynamic-cms-components`  
**Created**: 2026-04-16  
**Status**: Draft  
**Input**: User description: "made plan for making the website linked to cms and dynamic we shoud blockify every component in the website so in payloadcms we can change text images content easily"

## Clarifications

### Session 2026-04-16
- Q: Will Payload CMS be installed directly inside the existing Next.js application or deployed as a standalone service? → A: Option A - Integrated into Next.js (Payload v3 App Router)
- Q: Do we need distinct user roles for the CMS? → A: Custom - Yes, three distinct roles: "Owner" (full access, undeletable, uneditable by others), "Admin" (full access but cannot delete Owner), and "Editor" (content and page access only, cannot manage users/roles, cannot add/remove blocks from a page, only modify content within existing layout blocks).
- Q: Where should frontend forms (like the contact form) be saved? → A: Option C - Both stored locally in the CMS and an email alert is sent to staff.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Page Content Management via PayloadCMS (Priority: P1)

Administrators and Editors must be able to manage page content using a block-based layout system within PayloadCMS, with varying permissions.

**Why this priority**: Transforming static pages into a dynamic CMS is the primary objective of this feature. Without it, the client cannot update the website content.

**Independent Test**: Can be tested by logging into the Payload admin panel as an Admin or Editor, editing a page, and verifying the permissions (Editor cannot add/remove layout blocks, Admin can), then observing the structured data returned by the CMS API.

**Acceptance Scenarios**:

1. **Given** an authenticated Admin in PayloadCMS, **When** they edit a Page, **Then** they can freely add, remove, and reorder structural layout blocks (e.g., adding a "Hero" block).
2. **Given** an authenticated Editor in PayloadCMS, **When** they edit a Page, **Then** they are restricted to only modifying the text and images inside existing blocks, and cannot alter the page's block structure layout.
3. **Given** an authenticated Admin, **When** they attempt to delete or demote the "Owner" role, **Then** the system blocks the action and displays a permission error.

---

### User Story 2 - Next.js Frontend Rendering (Priority: P1)

The Next.js frontend must dynamically render the layout blocks fetched natively from the local Payload instance (v3 App Router integration) with the appropriate React components.

**Why this priority**: This connects the CMS interface to the live website natively, translating the admin's changes into the visible user layout.

**Independent Test**: Can be tested by pointing the Next.js frontend to the local Payload API for a specific page slug and verifying that the correct React components render on the page with the CMS data.

**Acceptance Scenarios**:

1. **Given** a user navigates to `/services/consulting`, **When** the Next.js server fetches the page data locally, **Then** it dynamically renders the structural components passing the data from the CMS blocks as props.
2. **Given** a page with no content, **When** the Next.js server fetches the data, **Then** it gracefully displays an empty state or a 404 page if the page doesn't exist.

---

### User Story 3 - Global Navigation & Form Submissions (Priority: P2)

Administrators need to manage global site configurations, and form submissions must be robustly tracked and alerted.

**Why this priority**: Navigations and footers are present on all pages but managed globally rather than per-page. Forms are critical for lead capture.

**Independent Test**: Can be tested by submitting the contact form on the frontend, verifying an email is dispatched, and verifying the exact submission appears in the CMS.

**Acceptance Scenarios**:

1. **Given** the Payload Globals interface, **When** an admin updates a top-level navigation link, **Then** the frontend Navbar reflects this change instantly upon the next page load or ISR revalidation.
2. **Given** a visitor submitting the frontend Contact form, **When** the form is submitted, **Then** the submission is saved to the PayloadCMS "Form Submissions" collection AND an email notification is immediately triggered.

### Edge Cases

- What happens when an admin forgets to add a required image in a block? (Validation rules should prevent saving).
- How does system handle rendering an unknown block type in the frontend? (Should fail gracefully and render nothing or an error placeholder).
- How does system handle missing pages or 404 routes requested by the frontend?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a `Pages` content management interface with a unique identifier (`slug`) and a dynamic structural layout editor (`blocks`).
- **FR-002**: System MUST define structural content blocks for all major UI components (Hero sections, Feature Grids, Ecosystem visualizations, Timelines, Forms, Testimonials).
- **FR-003**: System MUST permit administrators to upload, manage, and assign media assets within the layout blocks.
- **FR-004**: System MUST dynamically construct and render pages using the stored CMS data based on the requested URL.
- **FR-005**: System MUST run the CMS natively integrated into the Next.js application structure (Payload v3 architecture).
- **FR-006**: System MUST implement a global configuration interface for site-wide settings (Header, Footer, Navigation Links).
- **FR-007**: System MUST implement Role-Based Access Control enforcing Owner, Admin, and Editor permissions across collections and page structural features.
- **FR-008**: System MUST implement dual-action Form Submissions that persist the submission to the local database and trigger an asynchronous email notification hook.

### Non-Functional Requirements (from Constitution)

- **NFR-001**: All codebase context retrieval MUST be performed via Context7 MCP.
- **NFR-002**: Frontend and CMS separation MUST be strictly typed (Next.js / PayloadCMS). Specifically, Payload auto-generated types (`payload-types.ts`) MUST be used as props in Next.js components.
- **NFR-003**: Animations MUST use Framer Motion (or GSAP for heavy tasks).
- **NFR-004**: System icons MUST use Phosphor Icons.

### Key Entities

- **Page**: Represents a URL route. Contains SEO metadata, URL slug, and an array of layout Blocks.
- **Media**: Represents uploaded static assets (images, logos).
- **Header/Footer (Globals)**: Represents site-wide navigation and configuration data.
- **Block Layouts**: Represents specific UI sections (Hero block, Bento grid block, Text block) encapsulating relevant fields.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the currently hardcoded informational pages (Home, Consulting, 3PL, Formation, About, Contact) can be fully constructed using only the CMS content blocks.
- **SC-002**: Frontend system successfully fetches and renders page data in under 200ms Time-To-First-Byte (TTFB).
- **SC-003**: Non-technical administrators can successfully add a new landing page and populate it with content within 5 minutes, without writing any code.
- **SC-004**: Full end-to-end type safety is achieved; the application compiles successfully without type mismatches between the CMS schema and UI definitions.
