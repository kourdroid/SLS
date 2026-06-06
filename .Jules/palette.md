## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
2024-06-07 - Refine Link Icon Hover Animations
Learning: Layout-based hover animations (like `hover:gap-3`) cause layout shifts that feel clunky compared to transform-based animations.
Action: Always use `group` on the parent link and `transition-transform group-hover:translate-x-1` (or `-translate-y-1` for diagonal) on the nested `<svg>` icon for smooth, performant hover states across the design system.
