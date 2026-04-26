import type { Block } from 'payload'

export const TimelineBlock: Block = {
  slug: 'timelineBlock',
  labels: { singular: 'Chronologie', plural: 'Chronologies' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de section' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    {
      name: 'events',
      type: 'array',
      label: 'Événements',
      minRows: 1,
      fields: [
        { name: 'year', type: 'text', required: true, label: 'Année / Date' },
        { name: 'title', type: 'text', required: true, label: 'Titre de l\'événement' },
        { name: 'description', type: 'textarea', label: 'Description' },
      ],
    },
  ],
}
