import type { Block } from 'payload'

export const OurAdnBlock: Block = {
  slug: 'ourAdnBlock',
  labels: { singular: 'Notre ADN', plural: 'Notre ADN' },
  fields: [
    { name: 'heading', type: 'text', required: true, label: 'Titre de la section', defaultValue: 'Notre ADN' },
    {
      type: 'group',
      name: 'mission',
      label: 'Mission',
      fields: [
        { name: 'text', type: 'textarea', label: 'Texte de la mission' }
      ]
    },
    {
      type: 'group',
      name: 'vision',
      label: 'Vision',
      fields: [
        { name: 'text', type: 'textarea', label: 'Texte de la vision' }
      ]
    },
    {
      name: 'valuesTitle',
      type: 'text',
      label: 'Titre section valeurs',
      defaultValue: 'VALEURS'
    },
    {
      name: 'values',
      type: 'array',
      label: 'Valeurs',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true, label: 'Titre de la valeur' },
        { 
          name: 'iconType', 
          type: 'select', 
          label: 'Icône prédéfinie', 
          defaultValue: 'performance',
          options: [
            { label: 'Performance', value: 'performance' },
            { label: 'Innovation', value: 'innovation' },
            { label: 'Fiabilité', value: 'fiabilite' },
            { label: 'Proximité client', value: 'proximite' },
          ]
        },
        { name: 'customIcon', type: 'upload', relationTo: 'media', label: 'Ou Icône personnalisée (remplace l\'icône prédéfinie)' },
      ]
    }
  ],
}
