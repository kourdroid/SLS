# Research: Static Pages Conversion

## Methodology
The Figma HTML exports were analyzed to extract the design system and identify the technical requirements for the conversion to Next.js static pages.

## Findings & Decisions

### 1. CSS Strategy
**Decision:** Use Tailwind CSS v4.
**Rationale:** The Figma HTML exports already heavily utilize Tailwind CSS utility classes (e.g., `font-['Rubik']`, `bg-yellow-400`, `text-stone-900`, `w-[1920px]`). Refactoring these into vanilla CSS modules or a secondary framework would introduce enormous, unnecessary translation overhead. Tailwind CSS allows us to map the existing utility footprint directly to the Next.js `globals.css` via the new PostCSS `@theme` syntax.
**Alternatives Considered:** Vanilla CSS (rejected due to excessive translation effort from existing Tailwind exports).

### 2. Layout Strategy
**Decision:** Semantic HTML5 with Flexbox and CSS Grid.
**Rationale:** The Figma exports use aggressive absolute positioning (`absolute`, `top-[...]`, `left-[...]`), which breaks responsiveness and semantic meaning. We must completely rewrite the container structures to use `flex`, `grid`, `items-center`, `justify-between`, etc., ensuring the content flows naturally and can be managed robustly by Payload CMS down the line.
**Alternatives Considered:** Retaining absolute positioning (rejected, unmaintainable and not responsive).

### 3. Image & Icon Handling
**Decision:** Inline SVGs for brand assets and `placehold.co` URLs for photography.
**Rationale:** The Figma files export standard sections using dummy `placehold.co` links. We will preserve these to construct the layout architecture. The SLS Partner logo and social media icons (LinkedIn, X) exported as Base64/SVG will be isolated into reusable React SVG components (`src/components/icons/`).
**Alternatives Considered:** Extracting all placeholders to local `/public/` assets (rejected, unnecessary bloat for structural conversion).
