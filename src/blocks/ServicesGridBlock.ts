import type { Block } from 'payload'

export const ServicesGridBlock: Block = {
  slug: 'servicesGridBlock',
  labels: { singular: 'Grille de services', plural: 'Grilles de services' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de section' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    {
      name: 'services',
      type: 'array',
      label: 'Services',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true, label: 'Nom du service' },
        { name: 'description', type: 'textarea', label: 'Description' },
        { name: 'icon', type: 'upload', relationTo: 'media', label: 'Icône' },
        { name: 'link', type: 'text', label: 'Lien vers la page service' },
      ],
    },
  ],
}
