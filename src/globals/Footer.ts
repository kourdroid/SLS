import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
    update: ({ req: { user } }) => {
      if (!user) return false
      return user.roles?.includes('owner') || user.roles?.includes('admin')
    },
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      required: true,
      defaultValue:
        'Expert en solutions logistiques et supply chain pour les grands comptes. Nous optimisons vos flux, réduisons vos coûts et améliorons votre performance opérationnelle.',
    },
    {
      name: 'socialLinks',
      type: 'array',
      maxRows: 5,
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: ['twitter', 'linkedin', 'facebook', 'instagram'],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'contactInfo',
      type: 'group',
      fields: [
        {
          name: 'phone',
          type: 'text',
        },
        {
          name: 'email',
          type: 'text',
        },
        {
          name: 'address',
          type: 'text',
        },
        {
          name: 'secondaryAddress',
          type: 'text',
        },
      ],
    },
    {
      name: 'navGroups',
      type: 'array',
      maxRows: 3,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'links',
          type: 'array',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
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
    {
      name: 'newsletterHeading',
      type: 'text',
      defaultValue: 'Restez à jour',
    },
    {
      name: 'newsletterDescription',
      type: 'textarea',
      defaultValue:
        'Inscrivez-vous à notre newsletter pour recevoir nos actualités, analyses et bonnes pratiques en supply chain et logistique.',
    },
    {
      name: 'copyright',
      type: 'text',
      required: true,
      defaultValue: 'SLS Partner © 2026 — Tous droits réservés.',
    },
    {
      name: 'legalLinks',
      type: 'array',
      maxRows: 5,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
