import React from 'react'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string; width?: number; height?: number }
type EcosystemNode = { label: string; description?: string | null; icon?: MediaObject | null }

interface EcosystemBlockProps {
  heading: string
  description?: string | null
  diagramImage?: MediaObject | null
  nodes?: EcosystemNode[] | null
}

export function EcosystemBlockComponent({ heading, nodes }: EcosystemBlockProps) {
  // We expect up to 7 nodes for the bento layout. 
  // We safely pad the array if fewer are provided so it doesn't crash.
  const safeNodes = [
    nodes?.[0] || { label: 'Experts & Conseil', description: 'Consultants logistique & supply chain' },
    nodes?.[1] || { label: 'Solutions Digitales', description: 'Digitalisation des entrepôts' },
    nodes?.[2] || { label: 'Intelligence Artificielle', description: 'Prévision de la demande' },
    nodes?.[3] || { label: 'Solutions Modulaires', description: 'Modules adaptables' },
    nodes?.[4] || { label: 'Partenaires Technologiques', description: 'Fournisseurs WMS/TMS/ERP' },
    nodes?.[5] || { label: 'Pilotage & KPI', description: 'Tableaux de bord' },
    nodes?.[6] || { label: 'Innovation Continue', description: 'Adoption de nouvelles technologies' },
  ]

  return (
    <section className="bg-[#F9F9F9] py-24" id="ecosysteme">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] text-center mb-16">
          {heading}
        </h2>

        {/* 12-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(200px,auto)_minmax(200px,auto)_minmax(200px,auto)] gap-4 md:gap-6">
          
          {/* Card 1: (Col 1-3, Row 1-2) */}
          <div className="lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[400px]">
            <div className="mt-auto relative z-10 pt-4 bg-white">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik'] text-center">{safeNodes[0].label}</h3>
              {safeNodes[0].description && (
                <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik'] text-center px-2">
                  {safeNodes[0].description}
                </p>
              )}
            </div>
          </div>

          {/* Card 2: (Col 4-8, Row 1) */}
          <div className="lg:col-span-5 lg:col-start-4 lg:row-span-1 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="relative z-10 w-[60%]">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{safeNodes[1].label}</h3>
              {safeNodes[1].description && (
                <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                  {safeNodes[1].description}
                </p>
              )}
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-[-20px] w-80 h-80 flex items-center justify-center transform rotate-[-5deg]">
              {safeNodes[1].icon?.url ? (
                <Image src={safeNodes[1].icon.url} alt={safeNodes[1].label} width={400} height={400} className="object-contain" />
              ) : (
                <Image src="/ecosystem/solution-digital.png" alt="Solutions Digitales" width={2000} height={2000} />
              )}
            </div>
          </div>

          {/* Card 3: (Col 9-12, Row 1) */}
          <div className="lg:col-span-4 lg:col-start-9 lg:row-span-1 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="relative z-10 w-[65%]">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{safeNodes[2].label}</h3>
              {safeNodes[2].description && (
                <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                  {safeNodes[2].description}
                </p>
              )}
            </div>
            <div className="absolute -top-24 -right-24 w-96 h-96 flex items-center justify-center">
              {safeNodes[2].icon?.url ? (
                <Image src={safeNodes[2].icon.url} alt={safeNodes[2].label} width={400} height={400} className="w-60 h-60 object-contain" />
              ) : (
                <Image src="/ecosystem/sls-logo.png" alt="Intelligence" width={500} height={500} className="w-60 h-60 object-cover" />
              )}
            </div>
          </div>

          {/* Card 4: (Col 4-8, Row 2) */}
          <div className="lg:col-span-5 lg:col-start-4 lg:row-span-1 lg:row-start-2 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="absolute top-0 -left-6 w-80 z-0">
              {safeNodes[3].icon?.url ? (
                <Image src={safeNodes[3].icon.url} alt={safeNodes[3].label} width={400} height={400} className="w-80 object-contain" />
              ) : (
                <Image src="/ecosystem/solution modulaire.png" alt="Modulaire" width={1000} height={1000} className="w-80" />
              )}
            </div>
            
            <div className="relative z-10 w-[55%] ml-auto text-right">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{safeNodes[3].label}</h3>
              {safeNodes[3].description && (
                <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                  {safeNodes[3].description}
                </p>
              )}
            </div>
          </div>

          {/* Card 5: (Col 9-12, Row 2-3) */}
          <div className="lg:col-span-4 relative lg:col-start-9 lg:row-span-2 lg:row-start-2 bg-white rounded-xl p-8 flex flex-col shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden min-h-[400px]">
            <div className="absolute top-1/2 -translate-y-1/2 z-0">
              {safeNodes[4].icon?.url ? (
                <Image src={safeNodes[4].icon.url} alt={safeNodes[4].label} width={400} height={400} className="w-full h-full object-cover" />
              ) : (
                <Image src="/ecosystem/partenaires.png" alt="Partenaires" width={1000} height={1000} className="w-full h-full object-cover" />
              )}
            </div>
            
            <div className="mt-auto relative z-10 text-center">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{safeNodes[4].label}</h3>
              {safeNodes[4].description && (
                <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                  {safeNodes[4].description}
                </p>
              )}
            </div>
          </div>

          {/* Card 6: (Col 1-5, Row 3) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-span-1 lg:row-start-3 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
             <div className="absolute -top-6 -left-6 w-96 transform rotate-[-5deg]">
              {safeNodes[5].icon?.url ? (
                <Image src={safeNodes[5].icon.url} alt={safeNodes[5].label} width={400} height={400} className="w-full h-full object-cover" />
              ) : (
                <Image src="/ecosystem/kpi.png" alt="KPI" width={3000} height={3000} className="w-full h-full object-cover" />
              )}
            </div>
            
            <div className="relative z-10 w-[55%] ml-auto">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{safeNodes[5].label}</h3>
              {safeNodes[5].description && (
                <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                  {safeNodes[5].description}
                </p>
              )}
            </div>
          </div>

          {/* Card 7: (Col 6-8, Row 3) */}
          <div className="lg:col-span-3 lg:col-start-6 lg:row-span-1 lg:row-start-3 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative min-h-[200px]">
            <div>
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{safeNodes[6].label}</h3>
              {safeNodes[6].description && (
                <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                  {safeNodes[6].description}
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
