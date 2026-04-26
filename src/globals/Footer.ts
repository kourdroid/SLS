import type { GlobalConfig } from 'payload'
import { isOwnerOrAdmin } from '@/access/roles'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Pied de page',
  access: {
    read: () => true,
    update: isOwnerOrAdmin,
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      label: 'Description de l\'entreprise',
      defaultValue: 'Expert en solutions logistiques et supply chain pour les grands comptes. Nous optimisons vos flux, réduisons vos coûts et améliorons votre performance opérationnelle.',
    },
    {
      name: 'navigationLinks',
      type: 'array',
      label: 'Liens de navigation',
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
    {
      name: 'contactInfo',
      type: 'group',
      label: 'Informations de contact',
      fields: [
        { name: 'phone', type: 'text', label: 'Téléphone', defaultValue: '05 20 00 18 78 /79' },
        { name: 'email', type: 'email', label: 'Email', defaultValue: 'contact@slspartner.ma' },
        { name: 'officeAddress', type: 'text', label: 'Adresse du bureau', defaultValue: 'BD Al bina Q.Benoussi Casablanca' },
        { name: 'warehouseAddress', type: 'textarea', label: 'Adresse de l\'entrepôt', defaultValue: 'Appart N°8, 59 Rue Al Khansa. Casablanca 20250' },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Réseaux sociaux',
      maxRows: 6,
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          label: 'Plateforme',
          options: [
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Twitter / X', value: 'twitter' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'YouTube', value: 'youtube' },
          ],
        },
        { name: 'url', type: 'text', required: true, label: 'URL du profil' },
      ],
    },
    {
      name: 'legalLinks',
      type: 'array',
      label: 'Liens légaux (bas de page)',
      fields: [
        { name: 'label', type: 'text', required: true, label: 'Texte' },
        { name: 'url', type: 'text', required: true, label: 'URL' },
      ],
      defaultValue: [
        { label: 'Politique de confidentialité', url: '/politique-de-confidentialite' },
        { label: 'Mentions légales', url: '/mentions-legales' },
      ],
    },
    {
      name: 'copyright',
      type: 'text',
      label: 'Copyright',
      defaultValue: 'SLS Partner © 2026 — Tous droits réservés.',
    },
  ],
}
