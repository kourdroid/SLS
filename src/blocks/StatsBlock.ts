import type { Block } from 'payload'

export const StatsBlock: Block = {
  slug: 'statsBlock',
  labels: { singular: 'Statistiques', plural: 'Statistiques' },
  fields: [
    { name: 'heading', type: 'text', label: 'Titre de section (optionnel)' },
    {
      name: 'stats',
      type: 'array',
      label: 'Chiffres',
      minRows: 1,
      maxRows: 8,
      fields: [
        { name: 'value', type: 'text', required: true, label: 'Valeur (ex: 200+)' },
        { name: 'label', type: 'text', required: true, label: 'Libellé' },
        { name: 'description', type: 'text', label: 'Description courte (optionnel)' },
      ],
    },
    {
      name: 'layout',
      type: 'select',
      label: 'Disposition',
      defaultValue: 'grid',
      options: [
        { label: 'Grille', value: 'grid' },
        { label: 'Ligne horizontale', value: 'row' },
      ],
    },
  ],
}
