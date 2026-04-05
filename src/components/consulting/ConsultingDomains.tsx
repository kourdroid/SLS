"use client";
import React, { useState } from 'react';

const domains = [
  {
    id: 'diagnostic',
    label: 'Diagnostic logistique',
    points: [
      'Diagnostic Logistique',
      'Audit de la base fournisseurs',
      'Évaluation des coûts actuels',
      'Analyse des flux de la chaîne de valeur'
    ]
  },
  {
    id: 'schemas',
    label: 'Schémas directeurs',
    points: [
      'Analyse du réseau de distribution',
      'Modélisation des scénarios logistiques',
      'Choix des barycentres optimaux',
      'Stratégie de centralisation / décentralisation'
    ]
  },
  {
    id: 'externalisation',
    label: 'Externalisation logistique',
    points: [
      'Aide au choix de prestataires 3PL',
      'Rédaction de cahiers des charges',
      'Dépouillement et analyse des offres',
      'Accompagnement au démarrage (Ramp-up)'
    ]
  },
  {
    id: 'pilotage',
    label: 'Pilotage 4PL',
    points: [
      'Tour de contrôle intégrée',
      'Pilotage des flux transport et entreposage',
      'Reporting et Business Intelligence',
      'Amélioration continue collaborative'
    ]
  },
  {
    id: 'optimisation',
    label: 'Optimisation logistique',
    points: [
      'Réingénierie des processus (BPR)',
      'Optimisation des capacités de stockage',
      'Automatisation et mécanisation',
      'Lean Management appliqué'
    ]
  }
];

export const ConsultingDomains = () => {
  const [activeTab, setActiveTab] = useState(domains[0].id);

  const activeDomain = domains.find(d => d.id === activeTab) || domains[0];

  return (
    <section className="py-24 bg-[#F9F9F9]">
      <div className="container max-w-5xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-[36px] font-bold text-center text-[#1D1D1B] font-['Rubik'] tracking-wide mb-16">
          Nos domaines d'intervention
        </h2>

        <div className="flex flex-col md:flex-row bg-white rounded-md shadow-[0px_10px_30px_rgba(0,0,0,0.05)] overflow-hidden">
          
          {/* Vertical Tabs */}
          <div className="w-full md:w-[35%] flex flex-col border-r border-gray-100">
            {domains.map((domain) => {
              const isActive = activeTab === domain.id;
              
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveTab(domain.id)}
                  className={`relative text-left px-8 py-5 transition-all duration-200 border-b border-gray-100 font-['Rubik'] text-[15px] ${
                    isActive 
                      ? 'bg-[#F2F2F2] text-[#1D1D1B] font-bold' 
                      : 'bg-white text-gray-500 hover:bg-gray-50 font-medium'
                  }`}
                >
                  {/* Active Indicator Line */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#FFCD0E]"></div>
                  )}
                  {domain.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content Panel */}
          <div className="w-full md:w-[65%] bg-[#242424] flex items-center">
            <div className="p-10 lg:p-14 w-full">
              <ul className="space-y-6">
                {activeDomain.points.map((point, index) => (
                  <li key={index} className="flex items-center text-white text-[16px] font-['Rubik'] font-light">
                    {/* Tiny yellow square bullet like in the design */}
                    <div className="w-[6px] h-[6px] bg-[#FFCD0E] mr-4 shrink-0 rounded-sm"></div>
                    <span className="leading-snug text-white/90">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};
