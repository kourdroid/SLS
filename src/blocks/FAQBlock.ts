import type { Block } from 'payload'

export const FAQBlock: Block = {
  slug: 'faqBlock',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de section' },
    { name: 'subheading', type: 'text', label: 'Sous-titre' },
    {
      name: 'items',
      type: 'array',
      label: 'Questions / Réponses',
      minRows: 1,
      fields: [
        { name: 'question', type: 'text', required: true, label: 'Question' },
        { name: 'answer', type: 'textarea', required: true, label: 'Réponse' },
      ],
    },
  ],
}
