## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.

2024-06-13 - Connected Interactive States in Forms
Learning: Users benefit from clearer visual feedback when interacting with forms. Highlighting the label text slightly when the associated input is focused makes the form feel more cohesive and easier to track.
Action: Implemented tailwind's `group-focus-within` on form field wrappers to trigger text color changes on the label when the input is focused, removing the need for complex React state management for simple visual cues. Used semantic CSS variables (`var(--color-primary)`, `var(--color-neutral-100)`) instead of hardcoded hex colors for consistency.
