import type { Block } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const ContentBlock: Block = {
  slug: 'contentBlock',
  labels: { singular: 'Contenu riche', plural: 'Contenus riches' },
  fields: [
    { name: 'heading', type: 'text', label: 'Titre (optionnel)' },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor(),
      required: true,
      label: 'Contenu',
    },
    {
      name: 'layout',
      type: 'select',
      label: 'Largeur de la colonne',
      defaultValue: 'full',
      options: [
        { label: 'Pleine largeur', value: 'full' },
        { label: 'Centré (prose)', value: 'centered' },
      ],
    },
  ],
}
