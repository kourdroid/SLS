import type { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'heroBlock',
  labels: { singular: 'Hero', plural: 'Heros' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre principal' },
    { name: 'subtitle', type: 'textarea', label: 'Sous-titre' },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: "Image d'arrière-plan",
    },
    {
      name: 'ctaButtons',
      type: 'array',
      label: 'Boutons CTA',
      maxRows: 3,
      fields: [
        { name: 'label', type: 'text', required: true, label: 'Texte du bouton' },
        { name: 'link', type: 'text', required: true, label: 'Lien' },
        {
          name: 'variant',
          type: 'select',
          label: 'Style',
          defaultValue: 'primary',
          options: [
            { label: 'Principal (jaune)', value: 'primary' },
            { label: 'Secondaire (contour)', value: 'outline' },
          ],
        },
      ],
    },
  ],
}
