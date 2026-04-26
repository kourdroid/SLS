import type { Block } from 'payload'

export const WhySectionBlock: Block = {
  slug: 'whySectionBlock',
  labels: { singular: 'Section Pourquoi', plural: 'Sections Pourquoi' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre (ex: Pourquoi choisir SLS ?)' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Image latérale (optionnel)' },
    {
      name: 'items',
      type: 'array',
      label: 'Arguments / avantages',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true, label: 'Titre de l\'argument' },
        { name: 'description', type: 'textarea', label: 'Description' },
        { name: 'icon', type: 'upload', relationTo: 'media', label: 'Icône (optionnel)' },
      ],
    },
  ],
}
