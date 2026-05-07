import React from 'react'
import Image from 'next/image'

// ── Types ──────────────────────────────────────────────────────────
type EcosystemCard = {
  label: string
  description?: string | null
}

interface EcosystemBlockProps {
  heading: string
  description?: string | null
  card1?: EcosystemCard | null
  card2?: EcosystemCard | null
  card3?: EcosystemCard | null
  card4?: EcosystemCard | null
  card5?: EcosystemCard | null
  card6?: EcosystemCard | null
  card7?: EcosystemCard | null
}

// ── Defaults (matches the static Figma reference) ──────────────────
const DEFAULTS: Record<string, EcosystemCard> = {
  card1: { label: 'Experts & Conseil', description: 'Consultants logistique & supply chain, experts IA et data pour optimiser vos flux' },
  card2: { label: 'Solutions Digitales', description: 'Digitalisation des entrepôts et processus, outils IoT, plateformes IA pour décision rapide' },
  card3: { label: 'Intelligence Artificielle', description: 'Prévision de la demande, optimisation des routes et stocks, automatisation intelligente' },
  card4: { label: 'Solutions Modulaires', description: 'Modules adaptables selon vos besoins consulting, 3PL ou formation' },
  card5: { label: 'Partenaires Technologiques', description: 'Fournisseurs WMS/TMS/ERP, partenaires IoT et capteurs pour visibilité et performance' },
  card6: { label: 'Pilotage & KPI', description: 'Tableaux de bord, suivi temps réel et reporting pour une gestion optimale' },
  card7: { label: 'Innovation Continue', description: 'Adoption de nouvelles technologies pour améliorer performance et compétitivité' },
}

/** Resolve card text from CMS, falling back to Figma defaults */
function text(card: EcosystemCard | null | undefined, key: string): EcosystemCard {
  return {
    label: card?.label || DEFAULTS[key].label,
    description: card?.description ?? DEFAULTS[key].description,
  }
}

export function EcosystemBlockComponent(props: EcosystemBlockProps) {
  const { heading } = props

  const c1 = text(props.card1, 'card1')
  const c2 = text(props.card2, 'card2')
  const c3 = text(props.card3, 'card3')
  const c4 = text(props.card4, 'card4')
  const c5 = text(props.card5, 'card5')
  const c6 = text(props.card6, 'card6')
  const c7 = text(props.card7, 'card7')

  return (
    <section className="bg-[#F9F9F9] py-24" id="ecosysteme">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] text-center mb-16">
          {heading}
        </h2>

        {/* ── Rigid 12-Column Bento Grid ────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(200px,auto)_minmax(200px,auto)_minmax(200px,auto)] gap-4 md:gap-6">

          {/* Card 1: Experts & Conseil (Col 1-3, Row 1-2) */}
          <div className="lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[400px]">
            <div className="mt-auto relative z-10 pt-4 bg-white">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik'] text-center">{c1.label}</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik'] text-center px-2">
                {c1.description}
              </p>
            </div>
          </div>

          {/* Card 2: Solutions Digitales (Col 4-8, Row 1) */}
          <div className="lg:col-span-5 lg:col-start-4 lg:row-span-1 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="relative z-10 w-[60%]">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{c2.label}</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                {c2.description}
              </p>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-[-20px] w-80 h-80 flex items-center justify-center transform rotate-[-5deg]">
              <Image src="/ecosystem/solution-digital.png" alt="Solutions Digitales" width={2000} height={2000} />
            </div>
          </div>

          {/* Card 3: Intelligence Artificielle (Col 9-12, Row 1) */}
          <div className="lg:col-span-4 lg:col-start-9 lg:row-span-1 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="relative z-10 w-[65%]">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{c3.label}</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                {c3.description}
              </p>
            </div>
            <div className="absolute -top-24 -right-24 w-96 h-96 flex items-center justify-center">
              <Image src="/ecosystem/sls-logo.png" alt="Intelligence Artificielle" width={500} height={500} className="w-60 h-60 object-cover" />
            </div>
          </div>

          {/* Card 4: Solutions Modulaires (Col 4-8, Row 2) */}
          <div className="lg:col-span-5 lg:col-start-4 lg:row-span-1 lg:row-start-2 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="absolute top-0 -left-6 w-80 z-0">
              <Image src="/ecosystem/solution modulaire.png" alt="Solutions Modulaires" width={1000} height={1000} className="w-80" />
            </div>
            <div className="relative z-10 w-[55%] ml-auto text-right">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{c4.label}</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                {c4.description}
              </p>
            </div>
          </div>

          {/* Card 5: Partenaires Technologiques (Col 9-12, Row 2-3) */}
          <div className="lg:col-span-4 relative lg:col-start-9 lg:row-span-2 lg:row-start-2 bg-white rounded-xl p-8 flex flex-col shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden min-h-[400px]">
            <div className="absolute top-1/2 -translate-y-1/2 z-0">
              <Image src="/ecosystem/partenaires.png" alt="Partenaires Technologiques" width={1000} height={1000} className="w-full h-full object-cover" />
            </div>
            <div className="mt-auto relative z-10 text-center">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{c5.label}</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                {c5.description}
              </p>
            </div>
          </div>

          {/* Card 6: Pilotage & KPI (Col 1-5, Row 3) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-span-1 lg:row-start-3 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="absolute -top-6 -left-6 w-96 transform rotate-[-5deg]">
              <Image src="/ecosystem/kpi.png" alt="Pilotage & KPI" width={3000} height={3000} className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 w-[55%] ml-auto">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{c6.label}</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                {c6.description}
              </p>
            </div>
          </div>

          {/* Card 7: Innovation Continue (Col 6-8, Row 3) */}
          <div className="lg:col-span-3 lg:col-start-6 lg:row-span-1 lg:row-start-3 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative min-h-[200px]">
            <div>
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{c7.label}</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                {c7.description}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
