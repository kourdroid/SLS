## 2024-05-19 - Ensure accessibility contrast on primary brand color
**Learning:** The primary brand color `var(--color-primary)` (yellow `#FFCD0E`) fails accessibility contrast standards when combined with white text. This issue was found and fixed on CTA banners.
**Action:** Always use a dark color like `var(--color-stone-900)` or black when placing text or outlined buttons over a background of `var(--color-primary)`. Never use white text on yellow components.
