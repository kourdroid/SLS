import type { Block } from 'payload'

export const PartnersBlock: Block = {
  slug: 'partnersBlock',
  labels: { singular: 'Partenaires', plural: 'Partenaires' },
  fields: [
    { name: 'heading', type: 'text', label: 'Titre de section (optionnel)' },
    {
      name: 'logos',
      type: 'array',
      label: 'Logos partenaires',
      minRows: 1,
      fields: [
        { name: 'logo', type: 'upload', relationTo: 'media', required: true, label: 'Logo' },
        { name: 'name', type: 'text', required: true, label: 'Nom du partenaire' },
        { name: 'url', type: 'text', label: 'Site web (optionnel)' },
      ],
    },
  ],
}
