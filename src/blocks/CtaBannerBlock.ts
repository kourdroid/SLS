import type { Block } from 'payload'

export const CtaBannerBlock: Block = {
  slug: 'ctaBanner',
  interfaceName: 'CtaBannerBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Prêt à optimiser votre logistique ?',
    },
    {
      name: 'body',
      type: 'textarea',
      required: true,
      defaultValue:
        'Contactez nos équipes pour un premier échange et découvrez comment nous pouvons transformer votre supply chain',
    },
    {
      name: 'button',
      type: 'group',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          defaultValue: 'Contactez-nous',
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          defaultValue: '/contact',
        },
      ],
    },
  ],
}
