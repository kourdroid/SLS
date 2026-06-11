## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.
2024-06-12 - [ContactForm Interaction States]
Learning: Using `group-focus-within` on form field wrappers enables connected interactive states (like highlighting labels when an input is focused) without needing React state. This reduces component complexity while improving user feedback.
Action: Prefer CSS-based state connections over React state for simple form interactions where possible.
