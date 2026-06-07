## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
2025-05-05 - Services Grid Card Interaction Polish
Learning: Hovering with layout-shifting properties like gap creates a clunky visual experience and can trigger unnecessary repaints. A subtle translate-y on the card coupled with a deep shadow creates a more premium, tangible feel.
Action: Prefer CSS transform-based animations (group-hover/link:translate-x-1.5) over margin/gap adjustments for nested elements, and standardize dark hex colors to var(--color-stone-900) for contrast consistency.
