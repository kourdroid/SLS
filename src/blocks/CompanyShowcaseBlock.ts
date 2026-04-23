import type { Block } from 'payload'

export const CompanyShowcaseBlock: Block = {
  slug: 'companyShowcase',
  interfaceName: 'CompanyShowcaseBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Qui sommes-nous ?',
    },
    {
      name: 'videoThumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'videoUrl',
      type: 'text',
    },
    {
      name: 'paragraphs',
      type: 'array',
      minRows: 2,
      maxRows: 3,
      fields: [
        {
          name: 'text',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          defaultValue: 'En savoir plus',
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          defaultValue: '/a-propos',
        },
      ],
    },
  ],
}
