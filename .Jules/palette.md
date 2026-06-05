## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
2025-02-05 - Fix CtaBanner Contrast
Learning: The primary yellow color (var(--color-primary)) requires dark text (like var(--color-stone-900)) for accessible contrast, avoiding white text on yellow components.
Action: Updated text, border, and hover classes in CtaBanner and CtaBannerBlockComponent to use var(--color-stone-900) instead of white.
