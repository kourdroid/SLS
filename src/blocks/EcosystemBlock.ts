import type { Block, GroupField } from 'payload'

/**
 * Reusable card group factory.
 * Each card maps 1:1 to a fixed bento-grid slot — no adding/removing.
 * Only text (label + description) is CMS-editable. Layout & images are hardcoded.
 */
function ecosystemCard(
  name: string,
  adminLabel: string,
  defaultLabel: string,
  defaultDescription: string,
): GroupField {
  return {
    name,
    type: 'group',
    label: adminLabel,
    admin: {
      description: `Contenu textuel de la carte "${adminLabel}" dans la grille bento.`,
    },
    fields: [
      {
        name: 'label',
        type: 'text',
        required: true,
        label: 'Titre',
        defaultValue: defaultLabel,
      },
      {
        name: 'description',
        type: 'textarea',
        label: 'Description',
        defaultValue: defaultDescription,
      },
    ],
  }
}

export const EcosystemBlock: Block = {
  slug: 'ecosystemBlock',
  labels: { singular: 'Écosystème', plural: 'Écosystèmes' },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      label: 'Titre de la section',
      defaultValue: 'Écosystème',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description (optionnel)',
    },

    // ── Row 1 ──────────────────────────────────────────
    ecosystemCard(
      'card1',
      'Card 1 — Experts & Conseil (Col 1-3, Row 1-2)',
      'Experts & Conseil',
      'Consultants logistique & supply chain, experts IA et data pour optimiser vos flux',
    ),
    ecosystemCard(
      'card2',
      'Card 2 — Solutions Digitales (Col 4-8, Row 1)',
      'Solutions Digitales',
      'Digitalisation des entrepôts et processus, outils IoT, plateformes IA pour décision rapide',
    ),
    ecosystemCard(
      'card3',
      'Card 3 — Intelligence Artificielle (Col 9-12, Row 1)',
      'Intelligence Artificielle',
      'Prévision de la demande, optimisation des routes et stocks, automatisation intelligente',
    ),

    // ── Row 2 ──────────────────────────────────────────
    ecosystemCard(
      'card4',
      'Card 4 — Solutions Modulaires (Col 4-8, Row 2)',
      'Solutions Modulaires',
      'Modules adaptables selon vos besoins consulting, 3PL ou formation',
    ),
    ecosystemCard(
      'card5',
      'Card 5 — Partenaires Technologiques (Col 9-12, Row 2-3)',
      'Partenaires Technologiques',
      'Fournisseurs WMS/TMS/ERP, partenaires IoT et capteurs pour visibilité et performance',
    ),

    // ── Row 3 ──────────────────────────────────────────
    ecosystemCard(
      'card6',
      'Card 6 — Pilotage & KPI (Col 1-5, Row 3)',
      'Pilotage & KPI',
      'Tableaux de bord, suivi temps réel et reporting pour une gestion optimale',
    ),
    ecosystemCard(
      'card7',
      'Card 7 — Innovation Continue (Col 6-8, Row 3)',
      'Innovation Continue',
      'Adoption de nouvelles technologies pour améliorer performance et compétitivité',
    ),
  ],
}
