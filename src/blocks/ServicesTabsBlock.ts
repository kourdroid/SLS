import type { Block } from 'payload'

export const ServicesTabsBlock: Block = {
  slug: 'servicesTabs',
  interfaceName: 'ServicesTabsBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Nos services',
    },
    {
      name: 'subheading',
      type: 'text',
      required: true,
      defaultValue:
        'Analyse, optimisation et digitalisation des processus logistiques et supply chain',
    },
    {
      name: 'tabs',
      type: 'array',
      minRows: 3,
      maxRows: 3,
      fields: [
        {
          name: 'key',
          type: 'select',
          required: true,
          options: [
            { label: 'Consulting', value: 'consulting' },
            { label: '3PL', value: '3pl' },
            { label: 'Formations', value: 'formations' },
          ],
        },
        {
          name: 'tabLabel',
          type: 'text',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'subtitle',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
        {
          name: 'bullets',
          type: 'array',
          minRows: 3,
          maxRows: 3,
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'link',
          type: 'group',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
              defaultValue: 'Voir le détails',
            },
            {
              name: 'url',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
  ],
}
