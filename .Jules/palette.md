## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
2024-05-20 - Link Hover Animation Polish
Learning: Avoid layout-shifting CSS properties (e.g., gap or margin) for interactive hover states as they cause janky redraws.
Action: Replaced layout-shifting hover state with hardware-accelerated transform transition (e.g., translate-x) leveraging Tailwind group nesting (group/link) to prevent state conflicts.
