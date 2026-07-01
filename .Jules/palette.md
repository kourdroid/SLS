## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.

2024-07-01 - CSS Transform over Layout Shift
Learning: Using layout-shifting properties like gap on hover causes expensive repaints and can negatively impact performance, whereas CSS transforms like translate provide smooth, performant animations.
Action: Prefer CSS transform-based hover animations (e.g., group-hover/link:translate-x-1) over layout-shifting properties (e.g., hover:gap) for interactive UI elements.
