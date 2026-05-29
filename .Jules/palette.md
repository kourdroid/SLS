## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
2026-05-29 - [Bolder Link Interactions]
Learning: Replacing standard text links with animated call-to-actions (e.g., sliding underline with `w-0 group-hover:w-full` and a color-transitioning circular icon background) provides immediate, satisfying feedback that elevates the perceived quality of the interface, perfectly aligning with the user's preference for bolder visual enhancements without requiring new design tokens.
Action: Apply this pattern (animated underline + styled trailing icon) to secondary and tertiary "Read more" style links throughout the application to maintain a premium feel.
