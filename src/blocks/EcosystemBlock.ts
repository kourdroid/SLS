import type { Block } from 'payload'

export const EcosystemBlock: Block = {
  slug: 'ecosystemBlock',
  labels: { singular: 'Écosystème', plural: 'Écosystèmes' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre' },
    { name: 'description', type: 'textarea', label: 'Description' },
    {
      name: 'diagramImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Image du diagramme',
    },
    {
      name: 'nodes',
      type: 'array',
      label: 'Éléments de l\'écosystème',
      fields: [
        { name: 'label', type: 'text', required: true, label: 'Étiquette' },
        { name: 'description', type: 'text', label: 'Description courte' },
        { name: 'icon', type: 'upload', relationTo: 'media', label: 'Icône' },
      ],
    },
  ],
}
