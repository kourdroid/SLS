"use client";
import React, { useState } from 'react';

const domains = [
  {
    id: 'operationnelles',
    label: 'Opérationnelles et orientées terrain',
    points: [
      'Gestion et optimisation des stocks',
      'Pilotage des flux logistiques',
      'Maîtrise des opérations d\'entrepôt',
      'Optimisation des tournées de livraison'
    ]
  },
  {
    id: 'management',
    label: 'Management et leadership stratégique',
    points: [
      'Gestion des équipes logistiques',
      'Leadership en environnement industriel',
      'Conduite du changement Supply Chain',
      'Formation des formateurs internes'
    ]
  },
  {
    id: 'digitalisation',
    label: 'Digitalisation et IT logistique',
    points: [
      'Maîtrise des systèmes WMS et TMS',
      'Intégration de l\'IoT en entrepôt',
      'Analyse des données logistiques',
      'Transition numérique de la Supply Chain'
    ]
  },
  {
    id: 'processus',
    label: 'Optimisation des processus',
    points: [
      'Déploiement du Lean Management',
      'Méthodes 5S et amélioration continue',
      'Cartographie des processus (VSM)',
      'Réduction des gaspillages'
    ]
  },
  {
    id: 'securite',
    label: 'Sécurité et conformité',
    points: [
      'Règles de sécurité en entrepôt',
      'Ergonomie et prévention des risques',
      'Conformité réglementaire des transports',
      'Gestion des matières dangereuses'
    ]
  }
];

export const DomainsFormation = () => {
  const [activeTab, setActiveTab] = useState(domains[0].id);

  const activeDomain = domains.find(d => d.id === activeTab) || domains[0];

  return (
    <section className="py-24 bg-[#F9F9F9]">
      <div className="container max-w-5xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-[36px] font-bold text-center text-[#1D1D1B] font-['Rubik'] tracking-wide mb-16">
          Nos formations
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
            <div className="p-10 lg:p-14 w-full h-[400px] flex items-center relative overflow-hidden group">
               {/* Background Image Placeholder inside the dark panel */}
               <div className="absolute inset-0 z-0">
                  <div className="w-full h-full object-cover opacity-20 bg-[url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
                  <div className="absolute inset-0 bg-black/50"></div>
               </div>

               <div className="relative z-10">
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
      </div>
    </section>
  );
};
