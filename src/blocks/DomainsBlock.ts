import type { Block } from 'payload'

export const DomainsBlock: Block = {
  slug: 'domainsBlock',
  labels: { singular: 'Domaines d\'intervention', plural: 'Domaines d\'intervention' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de section' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    {
      name: 'domains',
      type: 'array',
      label: 'Domaines',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true, label: 'Nom du domaine' },
        { name: 'description', type: 'textarea', label: 'Description' },
        { name: 'icon', type: 'upload', relationTo: 'media', label: 'Icône' },
        { name: 'color', type: 'text', label: 'Couleur accent (hex, optionnel)' },
      ],
    },
  ],
}
