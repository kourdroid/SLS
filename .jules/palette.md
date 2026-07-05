2023-11-20 - Button Polish and Interaction State Consistency
Learning: The application relies on rounded-md (used in Navbar and Hero components) rather than fully rounded pills, making inconsistent component implementations visually jarring. Components also lack tactile active states for interaction feedback.
Action: Standardized the base Button component to use rounded-md, and implemented active:scale-[0.98] along with subtle translate-y hover animations to provide cohesive interaction feedback across the site.
