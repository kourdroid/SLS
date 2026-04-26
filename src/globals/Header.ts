import type { GlobalConfig } from 'payload'
import { isOwnerOrAdmin } from '@/access/roles'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Navigation principale',
  access: {
    read: () => true,
    update: isOwnerOrAdmin,
  },
  fields: [
    {
      name: 'navLinks',
      type: 'array',
      label: 'Liens de navigation',
      fields: [
        { name: 'label', type: 'text', required: true, label: 'Texte du lien' },
        {
          name: 'type',
          type: 'select',
          required: true,
          label: 'Type',
          defaultValue: 'internal',
          options: [
            { label: 'Lien interne (page CMS)', value: 'internal' },
            { label: 'Lien externe (URL)', value: 'external' },
            { label: 'Menu déroulant', value: 'dropdown' },
          ],
        },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          label: 'Page interne',
          admin: { condition: (_, siblingData) => siblingData?.type === 'internal' },
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL externe',
          admin: { condition: (_, siblingData) => siblingData?.type === 'external' },
        },
        {
          name: 'children',
          type: 'array',
          label: 'Sous-liens (menu déroulant)',
          admin: { condition: (_, siblingData) => siblingData?.type === 'dropdown' },
          fields: [
            { name: 'label', type: 'text', required: true, label: 'Texte' },
            {
              name: 'type',
              type: 'select',
              defaultValue: 'internal',
              options: [
                { label: 'Page interne', value: 'internal' },
                { label: 'URL externe', value: 'external' },
              ],
            },
            { name: 'page', type: 'relationship', relationTo: 'pages', label: 'Page interne' },
            { name: 'url', type: 'text', label: 'URL externe' },
          ],
        },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Bouton CTA',
      fields: [
        { name: 'label', type: 'text', defaultValue: 'Contact', label: 'Texte du bouton' },
        { name: 'link', type: 'text', defaultValue: '/contact', label: 'Lien' },
      ],
    },
  ],
}
