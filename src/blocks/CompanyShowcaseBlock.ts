import type { Block } from 'payload'

export const CompanyShowcaseBlock: Block = {
  slug: 'companyShowcaseBlock',
  labels: { singular: 'Présentation entreprise', plural: 'Présentations entreprise' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    { name: 'description', type: 'textarea', label: 'Description' },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Image principale' },
    {
      name: 'stats',
      type: 'array',
      label: 'Chiffres clés',
      maxRows: 6,
      fields: [
        { name: 'value', type: 'text', required: true, label: 'Valeur (ex: 200+)' },
        { name: 'label', type: 'text', required: true, label: 'Libellé' },
      ],
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'Texte du bouton CTA',
    },
    {
      name: 'ctaLink',
      type: 'text',
      label: 'Lien du bouton CTA',
    },
  ],
}
