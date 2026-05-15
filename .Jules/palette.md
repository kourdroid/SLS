2024-05-18 - [Add tactile feedback to primary CTAs]

Learning: [The primary call-to-action buttons had a very subtle hover state relying mostly on slight opacity changes. For large, central actions, flat visuals fail to provide adequate interactive feedback for the user.]
Action: [When creating primary buttons, especially over hero sections, add subtle motion and depth changes, like hover:-translate-y-0.5, hover:shadow-xl, active:translate-y-0 to make the component feel more tactile and premium.]
2024-05-15 - [Card Interaction Polish]

Learning: [Service cards already utilize a soft shadow expansion on hover, but lacking physical lift limits the depth effect. Coupling shadow transitions with a slight Y-axis translation makes interactive cards feel substantially more responsive and premium.]
Action: [When enhancing cards or grid elements with hover states, pair shadow adjustments with `hover:-translate-y-1` and `transition-all duration-300` to reinforce tactile feedback.]
