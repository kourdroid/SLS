import type { Block } from 'payload'

export const EcosystemBlock: Block = {
  slug: 'ecosystem',
  interfaceName: 'EcosystemBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Écosystème',
    },
    {
      name: 'cards',
      type: 'array',
      minRows: 7,
      maxRows: 7,
      label: 'Ecosystem Cards (Must be exactly 7 for grid layout)',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: false,
        },
      ],
    },
  ],
}
