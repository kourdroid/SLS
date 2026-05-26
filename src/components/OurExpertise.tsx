import React from 'react';
import { Button } from './Button';

const expertiseItems = [
  {
    title: 'Consulting & Audit',
    description: "Analyse experte de vos processus logistiques, identification des leviers d'optimisation et accompagnement stratégique pour maximiser votre efficacité.",
    icon: (
      <svg className="w-8 h-8 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    link: '/consulting'
  },
  {
    title: 'Solutions 3PL',
    description: 'Externalisation complète ou partielle de votre logistique : stockage, préparation de commandes, expédition et gestion des retours sous haute sécurité.',
    icon: (
      <svg className="w-8 h-8 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    link: '/3pl'
  },
  {
    title: 'Formation',
    description: "Programmes de formation sur-mesure pour faire monter en compétence vos équipes sur les meilleures pratiques supply chain et l'utilisation des nouveaux outils.",
    icon: (
      <svg className="w-8 h-8 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    link: '/formation'
  }
];

export const OurExpertise = () => {
  return (
    <section className="py-24 bg-neutral-50" id="expertise">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-stone-900 border-l-4 border-[var(--color-primary)] pl-6">
            Notre Expertise
          </h2>
          <p className="text-xl text-stone-600 pl-6">
            Des solutions sur-mesure pour chaque maillon de votre chaîne logistique
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertiseItems.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100 group flex flex-col h-full"
            >
              <div className="w-16 h-16 bg-neutral-50 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-stone-900 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-stone-600 mb-8 flex-grow leading-relaxed">
                {item.description}
              </p>
              <Button href={item.link} variant="outline" className="w-full text-stone-900 border-stone-200 hover:border-stone-900">
                En savoir plus
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
