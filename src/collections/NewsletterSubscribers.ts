import type { CollectionConfig } from 'payload'

export const NewsletterSubscribers: CollectionConfig = {
  slug: 'newsletter-subscribers',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'subscribedAt', 'active'],
    description: 'Abonnés à la newsletter du site.',
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: () => true, // Public can subscribe
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
      label: 'Adresse email',
      index: true,
    },
    {
      name: 'subscribedAt',
      type: 'date',
      label: 'Date d\'abonnement',
      defaultValue: () => new Date().toISOString(),
      admin: { readOnly: true },
    },
    {
      name: 'active',
      type: 'checkbox',
      label: 'Actif',
      defaultValue: true,
    },
    {
      name: 'source',
      type: 'select',
      label: 'Source',
      defaultValue: 'footer',
      options: [
        { label: 'Pied de page', value: 'footer' },
        { label: 'Pop-up', value: 'popup' },
        { label: 'Page contact', value: 'contact' },
      ],
    },
  ],
}
