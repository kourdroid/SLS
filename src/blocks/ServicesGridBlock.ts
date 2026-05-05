import type { Block } from 'payload'

export const ServicesGridBlock: Block = {
  slug: 'servicesGridBlock',
  labels: { singular: 'Bloc Services (Onglets)', plural: 'Blocs Services' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de section' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    {
      name: 'services',
      type: 'array',
      label: 'Services',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true, label: 'Nom du service (ex: CONSULTING)' },
        { name: 'tabLabel', type: 'text', required: true, label: 'Label de l\'onglet' },
        { name: 'subtitle', type: 'text', label: 'Sous-titre (jaune italique)' },
        { name: 'description', type: 'textarea', label: 'Description' },
        { 
          name: 'highlights', 
          type: 'array', 
          label: 'Points forts (Liste à puces)',
          fields: [
            { name: 'text', type: 'text', required: true, label: 'Texte' }
          ]
        },
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Image de couverture' },
        { name: 'link', type: 'text', label: 'Lien vers la page service' },
      ],
    },
  ],
}
