## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
## 2026-05-30 - Interactive Elements Focus Ring Styling
Learning: The standard `<Button>` components in this UI did not possess any keyboard-accessible focus states (e.g. `focus-visible`), which makes the interface difficult to navigate and use for users employing assistive technologies. While inputs had some focus styles, buttons used in Heros and across the app lacked it entirely.
Action: Ensured `Button` components implement the `:focus-visible` pseudo-class (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]`) globally in `src/components/Button.tsx`.
