import type { Block } from 'payload'

export const FAQBlock: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Questions fréquentes',
    },
    {
      name: 'subheading',
      type: 'text',
      defaultValue: 'Trouvez rapidement les réponses à vos questions',
    },
    {
      name: 'items',
      type: 'array',
      minRows: 3,
      maxRows: 12,
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
}
