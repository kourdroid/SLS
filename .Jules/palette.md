2024-06-08 - Use robust group-hover CSS transforms for interactive indicators
Learning: While adding subtle hover effects to links (like animating an arrow icon), layout-shifting CSS classes like `gap` (e.g. `hover:gap-3`) feel clunky and cause layout jank, especially in grid cards.
Action: Prefer using CSS transforms like `group-hover:translate-x-1` on an SVG arrow icon within a `group` container. This provides a smoother, more performant transition that aligns with modern UI standards.
