'use client'
import Link from 'next/link'
import React, { useState } from 'react'

const tabs = [
  { id: 'consulting', label: 'Consulting' },
  { id: '3pl', label: '3PL' },
  { id: 'formations', label: 'Formations' },
]

export const ServicesSection = () => {
  const [activeTab, setActiveTab] = useState('consulting')

  return (
    <section className="flex flex-col" id="services">
      {/* Top White Section */}
      <div className="bg-white pt-20 pb-12 w-full">
        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-[32px] font-bold text-[#1A1A1A] mb-3">Nos services</h2>
          <p className="text-[#9CA3AF] text-[15px] mb-10 font-light">
            Analyse, optimisation et digitalisation des processus logistiques et supply chain
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {tabs.map((tab) => (
              <button
                className={`px-10 py-3 rounded-lg font-semibold text-sm transition-all duration-300 min-w-[140px] ${
                  activeTab === tab.id
                    ? 'bg-[var(--color-primary)] text-[#1A1A1A] shadow-md'
                    : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                }`}
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Dark Section */}
      <div className="bg-[#1A1A1A] w-full">
        {/* We use a grid that matches the container width for content, but the dark bg is full width */}
        <div className="container max-w-[var(--container-max-width)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Image (No padding, touches the edges of its grid cell) */}
            <div className="relative w-full h-full min-h-[400px] lg:min-h-[500px]">
              {/* Note: the image is a placeholder that visually matches the style of the screenshot */}
              <img
                alt="Consulting Strategy"
                className="absolute inset-0 w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
              />
            </div>

            {/* Right Content */}
            <div className="px-8 py-16 lg:px-16 lg:py-24 flex flex-col justify-center text-white">
              <h3 className="text-[28px] lg:text-[32px] font-black tracking-wide mb-4">
                CONSULTING
              </h3>

              {/* Italic yellow subheading */}
              <p className="text-[var(--color-primary)] italic text-lg mb-8 font-serif">
                Stratégie et optimisation business
              </p>

              <p className="text-neutral-300 text-[15px] leading-relaxed mb-10 max-w-[480px]">
                Optimisez vos opérations, réduisez vos coûts et gagnez en visibilité grâce à une
                approche logistique structurée et orientée résultats.
              </p>

              <ul className="space-y-4 mb-12">
                {[
                  'Pragmatique (terrain avant tout)',
                  'Mesurable (KPI & résultats)',
                  'Adaptée à votre activité',
                ].map((item, idx) => (
                  <li className="flex items-center gap-3" key={idx}>
                    <svg
                      className="w-5 h-5 text-[var(--color-primary)] shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        clipRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        fillRule="evenodd"
                      />
                    </svg>
                    <span className="text-neutral-300 text-[15px]">{item}</span>
                  </li>
                ))}
              </ul>

              <div>
                <Link
                  className="inline-flex items-center gap-3 text-[var(--color-primary)] font-bold uppercase tracking-wide text-sm group/link mt-auto"
                  href="/consulting"
                >
                  <span className="relative">
                    Voir le détails
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-primary)] transition-all duration-300 group-hover/link:w-full" />
                  </span>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-[var(--color-primary)] group-hover/link:bg-[var(--color-primary)] group-hover/link:text-[var(--color-stone-900)] transition-all duration-300 group-hover/link:translate-x-1">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
