import type { Block } from 'payload'

export const UseCaseGridBlock: Block = {
  slug: 'useCaseGridBlock',
  labels: { singular: 'Grille de Cas d\'Usage', plural: 'Grilles de Cas d\'Usage' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de la section', defaultValue: 'Use cases' },
    {
      name: 'useCases',
      type: 'array',
      label: 'Cas d\'usage',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true, label: 'Titre du cas d\'usage' },
        { name: 'quote', type: 'textarea', required: true, label: 'Citation / Résumé' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true, label: 'Image de fond' },
      ]
    }
  ],
}
