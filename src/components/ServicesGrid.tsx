import Link from 'next/link';
import React from 'react';

const services = [
  {
    description: "Analyse experte de vos processus logistiques, identification des leviers d'optimisation et accompagnement stratégique pour maximiser votre efficacité.",
    link: '/consulting',
    title: 'Experts & Conseil',
  },
  {
    description: "Intégration d'outils digitaux innovants pour une visibilité de bout en bout et un pilotage en temps réel de votre Supply Chain.",
    link: '/solutions',
    title: 'Solutions Digitales',
  },
  {
    description: 'Externalisation complète ou partielle (3PL) de votre logistique : stockage, préparation de commandes, expédition et gestion des retours.',
    link: '/3pl',
    title: 'Externalisation',
  }
];

export const ServicesGrid = () => {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              className="bg-white p-10 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-neutral-100 group flex flex-col h-full hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
              key={index}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <h3 className="text-2xl font-bold mb-4 text-[var(--color-stone-900)] group-hover:text-[var(--color-primary)] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#666666] mb-8 flex-grow leading-relaxed">
                {service.description}
              </p>
              
              <Link 
                className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold uppercase tracking-wide text-sm group/link"
                href={service.link}
              >
                En savoir plus
                <svg className="w-5 h-5 transform transition-transform duration-300 group-hover/link:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
