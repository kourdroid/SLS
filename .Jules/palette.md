## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.

2025-06-12 - Layout-Shifting vs Transform Animations
Learning: The use of `hover:gap-3` on link elements within cards creates layout shifts that feel unpolished compared to transform-based animations.
Action: Switched to using `group/link` on the parent link and `group-hover/link:translate-x-1` on the icon to keep the animation smooth and performant without shifting the layout.
