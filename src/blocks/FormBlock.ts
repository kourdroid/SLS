import type { Block } from 'payload'

export const FormBlock: Block = {
  slug: 'formBlock',
  labels: { singular: 'Formulaire', plural: 'Formulaires' },
  fields: [
    { name: 'heading', type: 'text', label: 'Titre (optionnel)' },
    { name: 'description', type: 'textarea', label: 'Description (optionnel)' },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
      label: 'Formulaire (depuis le plugin Form Builder)',
    },
  ],
}
