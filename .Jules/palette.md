## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.

2024-05-25 - [CtaBanner Contrast Fix]
Learning: The primary design system color `#FFCD0E` (`var(--color-primary)`) does not provide adequate contrast with white text. It requires dark text (e.g., `var(--color-stone-900)`) to maintain accessible visual contrast.
Action: Always use dark text variants (`text-[var(--color-stone-900)]` or similar) when placing text over components with a `bg-[var(--color-primary)]` background.
