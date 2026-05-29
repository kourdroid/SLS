import Link from 'next/link'
import React from 'react'

const services = [
  {
    description:
      "Analyse experte de vos processus logistiques, identification des leviers d'optimisation et accompagnement stratégique pour maximiser votre efficacité.",
    link: '/consulting',
    title: 'Experts & Conseil',
  },
  {
    description:
      "Intégration d'outils digitaux innovants pour une visibilité de bout en bout et un pilotage en temps réel de votre Supply Chain.",
    link: '/solutions',
    title: 'Solutions Digitales',
  },
  {
    description:
      'Externalisation complète ou partielle (3PL) de votre logistique : stockage, préparation de commandes, expédition et gestion des retours.',
    link: '/3pl',
    title: 'Externalisation',
  },
]

export const ServicesGrid = () => {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              className="bg-white p-10 rounded-2xl shadow-sm border border-[var(--color-neutral-100)] group flex flex-col h-full hover:shadow-xl hover:border-transparent transition-all duration-500 relative overflow-hidden isolate"
              key={index}
            >
              <div className="absolute top-0 left-0 w-0 h-1 bg-[var(--color-primary)] transition-all duration-500 group-hover:w-full z-10" />
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              <h3 className="text-2xl font-bold mb-4 text-[var(--color-stone-900)]">
                {service.title}
              </h3>
              <p className="text-neutral-500 mb-8 flex-grow leading-relaxed group-hover:text-[var(--color-stone-900)] transition-colors duration-300">
                {service.description}
              </p>

              <Link
                className="inline-flex items-center gap-3 text-[var(--color-stone-900)] font-bold uppercase tracking-wide text-sm group/link mt-auto"
                href={service.link}
              >
                <span className="relative">
                  En savoir plus
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-primary)] transition-all duration-300 group-hover/link:w-full" />
                </span>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-neutral-100)] text-[var(--color-stone-900)] group-hover/link:bg-[var(--color-primary)] transition-all duration-300 group-hover/link:translate-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M9 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
