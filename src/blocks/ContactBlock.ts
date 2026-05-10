import type { Block } from 'payload'

export const ContactBlock: Block = {
  slug: 'contactBlock',
  labels: { singular: 'Contact', plural: 'Contacts' },
  fields: [
    {
      name: 'heroText',
      type: 'text',
      label: 'Texte Héro',
      defaultValue: 'PARLONS DE VOTRE PROJET LOGISTIQUE'
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Image de fond du héro (optionnelle)',
    },
    {
      name: 'googleMapsUrl',
      type: 'text',
      label: 'URL d\'intégration Google Maps',
      admin: {
        description: 'Collez l\'URL src de l\'iframe Google Maps (ex: https://www.google.com/maps/embed?pb=...)',
      },
    },
    {
      name: 'contactInfo',
      type: 'group',
      label: 'Informations de contact',
      fields: [
        { name: 'heading', type: 'text', label: 'Titre', defaultValue: 'CONTACTEZ-NOUS' },
        { name: 'phone', type: 'text', label: 'Téléphone', defaultValue: '05 20 00 18 78 / 79' },
        { name: 'email', type: 'text', label: 'Email', defaultValue: 'contact@slspartner.ma' },
        { name: 'officeAddress', type: 'text', label: 'Adresse de bureau', defaultValue: 'BD Al bina Q.Benoussi Casablanca' },
        { name: 'warehouseAddress', type: 'text', label: 'Adresse de l\'entrepôt', defaultValue: 'Appart N°8, 59 Rue Al Khansa.\nCasablanca 20250' },
        { name: 'twitterLink', type: 'text', label: 'Lien Twitter/X (optionnel)' },
        { name: 'linkedinLink', type: 'text', label: 'Lien LinkedIn (optionnel)' },
      ],
    },
    {
      name: 'formSection',
      type: 'group',
      label: 'Section Formulaire',
      fields: [
        { name: 'heading', type: 'text', label: 'Titre du formulaire', defaultValue: 'Envoyez-nous un message' },
        { name: 'description', type: 'textarea', label: 'Description', defaultValue: 'Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais' },
      ],
    },
  ],
}
