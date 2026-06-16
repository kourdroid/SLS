## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
2024-05-20 - Smooth Hover States
Learning: Using flexbox properties like `gap` or `margin` for hover interactions causes poor performance and layout shifts.
Action: Prefer GPU-accelerated CSS transforms (e.g., `translate-x-1` and `group-hover`) over layout-shifting properties for subtle UI hover animations.
