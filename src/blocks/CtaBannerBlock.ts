import type { Block } from 'payload'

export const CtaBannerBlock: Block = {
  slug: 'ctaBannerBlock',
  labels: { singular: 'Bannière CTA', plural: 'Bannières CTA' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre' },
    { name: 'description', type: 'textarea', label: 'Description' },
    { name: 'primaryButtonLabel', type: 'text', label: 'Bouton principal — texte' },
    { name: 'primaryButtonLink', type: 'text', label: 'Bouton principal — lien' },
    { name: 'secondaryButtonLabel', type: 'text', label: 'Bouton secondaire — texte' },
    { name: 'secondaryButtonLink', type: 'text', label: 'Bouton secondaire — lien' },
    { name: 'backgroundImage', type: 'upload', relationTo: 'media', label: 'Image de fond (optionnel)' },
  ],
}
