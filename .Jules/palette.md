## 2024-05-20 - Primary Button Contrast
Learning: The primary design system color (#FFCD0E) has insufficient visual contrast with white text, causing accessibility and legibility issues.
Action: Updated buttons and active states using the primary background color to use dark text (#1A1A1A) instead of white text.

## 2026-06-04 - Tactile Button Feedback
Learning: A slight translate on hover and active states makes the buttons feel more interactive and polished. Hardcoded buttons across the UI lacked this consistency, whereas standardizing base styles ensures all buttons have the same feedback.
Action: Added `hover:-translate-y-0.5 active:translate-y-0 shadow-md hover:shadow-lg` to base tailwind classes in reusable Button component to enforce consistent, satisfying tactile feedback.
