import type { Block } from 'payload'

export const AboutDetailsBlock: Block = {
  slug: 'aboutDetailsBlock',
  labels: { singular: 'About Details', plural: 'About Details' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de la section', defaultValue: 'À propos de nous' },
    {
      type: 'group',
      name: 'ceoSection',
      label: 'Section CEO',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Photo du CEO' },
        { name: 'name', type: 'text', label: 'Nom', defaultValue: 'TARIK ZAGHLOUL' },
        { name: 'title', type: 'text', label: 'Titre/Poste', defaultValue: 'Direction Générale, SLS PARTNER | EPFL ALUMNI' },
        { name: 'quote', type: 'textarea', label: 'Citation' },
      ]
    },
    {
      type: 'group',
      name: 'companySection',
      label: 'Section Entreprise',
      fields: [
        { name: 'videoThumbnail', type: 'upload', relationTo: 'media', label: 'Miniature de la vidéo/Image' },
        { name: 'title', type: 'text', label: 'Titre', defaultValue: 'Qui sommes-nous ?' },
        { 
          name: 'description', 
          type: 'textarea', 
          label: 'Description', 
          admin: { description: 'Séparez les paragraphes par des sauts de ligne purs.' } 
        },
      ]
    }
  ],
}
