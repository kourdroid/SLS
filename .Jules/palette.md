## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.

2025-02-27 - Hover Animation Polish
Learning: Using layout-shifting properties like gap or margin for hover animations causes visual jank.
Action: Replaced hover:gap with transform-based translate-x using named groups (group/link) for smooth, performant interactive states without layout shifts.