import React from 'react';
import { Button } from '@/components/Button';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata = {
  title: 'Formation Logistique & Supply Chain | SLS Partner',
  description: 'Programmes de formation sur-mesure pour faire monter en compétence vos équipes sur les meilleures pratiques supply chain.',
};

export default function FormationPage() {
  return (
    <main className="w-full flex-1 flex flex-col min-h-screen bg-neutral-50">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] flex items-center overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/90 to-transparent z-10" />
        <img 
          src="https://placehold.co/1920x1080/292524/FFCD0E?text=Formation+Background" 
          alt="Formation Hero Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay z-0"
        />

        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-20">
          <div className="max-w-4xl space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-tight drop-shadow-lg">
              Formation <br />
              <span className="text-[var(--color-primary)]">Continue</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-200 max-w-2xl font-light leading-relaxed">
              Programmes de formation sur-mesure pour faire monter en compétence vos équipes sur les meilleures pratiques supply chain et l'utilisation des nouveaux outils.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="primary" className="text-lg px-8 py-4">
                Découvrir le catalogue
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nos Programmes */}
      <section className="py-24 bg-white" id="programmes">
        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900">
              Nos Domaines d'Expertise
            </h2>
            <div className="w-24 h-1 bg-[var(--color-primary)] mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[ 
               { title: 'Gestion des stocks & Magasinage', desc: 'Techniques d\'optimisation, adressage, inventaires tournants et gestion physique de l\'entrepôt.' },
               { title: 'Optimisation des transports', desc: 'Planification des tournées, maîtrise des coûts et réduction de l\'empreinte carbone.' },
               { title: 'Systèmes d\'information', desc: 'Maîtrise des WMS et ERP logistiques pour une digitalisation réussie.' },
               { title: 'Management Supply Chain', desc: 'Pilotage global, tableaux de bord et gestion de la performance.' }
            ].map((prog, idx) => (
              <div key={idx} className="flex gap-6 p-8 bg-neutral-50 rounded-2xl border border-neutral-100 hover:border-[var(--color-primary)] transition-colors group">
                <div className="shrink-0 w-16 h-16 bg-white rounded-xl shadow-sm text-[var(--color-primary)] font-bold text-2xl flex items-center justify-center border border-stone-100 group-hover:bg-[var(--color-primary)] group-hover:text-stone-900 transition-colors">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-3">{prog.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{prog.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
