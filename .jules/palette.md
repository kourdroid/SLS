2025-02-26 - Interactive UI Animations

Learning: Using layout-shifting properties like gap or margin for hover animations (e.g., hover:gap-3) can cause jank and poor performance.
Action: Always prefer CSS transform-based hover animations (e.g., group-hover:translate-x-1) and use Tailwind's arbitrary group names (group/link) if nested in existing groups.