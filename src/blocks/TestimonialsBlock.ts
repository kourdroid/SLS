import type { Block } from 'payload'

export const TestimonialsBlock: Block = {
  slug: 'testimonialsBlock',
  labels: { singular: 'Témoignages', plural: 'Témoignages' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de section' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    {
      name: 'testimonials',
      type: 'array',
      label: 'Témoignages',
      minRows: 1,
      fields: [
        { name: 'quote', type: 'textarea', required: true, label: 'Citation' },
        { name: 'author', type: 'text', required: true, label: 'Auteur' },
        { name: 'role', type: 'text', label: 'Poste / Fonction' },
        { name: 'company', type: 'text', label: 'Entreprise' },
        { name: 'avatar', type: 'upload', relationTo: 'media', label: 'Photo' },
        {
          name: 'rating',
          type: 'number',
          label: 'Note (1-5)',
          min: 1,
          max: 5,
          defaultValue: 5,
        },
      ],
    },
  ],
}
