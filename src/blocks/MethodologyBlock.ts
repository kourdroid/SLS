import type { Block } from 'payload'

export const MethodologyBlock: Block = {
  slug: 'methodologyBlock',
  labels: { singular: 'Méthodologie', plural: 'Méthodologies' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre (ex: Notre Méthodologie)' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    {
      name: 'steps',
      type: 'array',
      label: 'Étapes',
      minRows: 1,
      fields: [
        { name: 'stepNumber', type: 'text', label: 'Numéro (ex: 01)' },
        { name: 'title', type: 'text', required: true, label: 'Titre de l\'étape' },
        { name: 'description', type: 'textarea', label: 'Description' },
        { name: 'icon', type: 'upload', relationTo: 'media', label: 'Icône (optionnel)' },
      ],
    },
  ],
}
