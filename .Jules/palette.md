## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
2026-06-10 - [Hover Interactions]
Learning: Using layout-shifting properties (e.g., `gap`, `margin`) for hover animations can cause clunky reflows. Additionally, using bolder hover states for cards provides clearer visual feedback.
Action: Prefer using CSS `transform` (e.g., `translate-x`, `translate-y`) and stronger shadows/accent elements for interactive elements to ensure smooth animations and solid visual feedback.
