2024-05-18 - [Add tactile feedback to primary CTAs]

Learning: [The primary call-to-action buttons had a very subtle hover state relying mostly on slight opacity changes. For large, central actions, flat visuals fail to provide adequate interactive feedback for the user.]
Action: [When creating primary buttons, especially over hero sections, add subtle motion and depth changes, like hover:-translate-y-0.5, hover:shadow-xl, active:translate-y-0 to make the component feel more tactile and premium.]

2024-05-18 - [Fix contrast ratio on primary buttons]

Learning: [The primary brand color `#FFCD0E` (`var(--color-primary)`) when paired with white text (`text-white`) fails to provide adequate visual contrast, making buttons hard to read and inaccessible.]
Action: [Always use dark text (`text-[var(--color-stone-900)]` or `text-[#1A1A1A]`) when applying the primary yellow color to components like buttons, badges, or accents.]
