import React from 'react';
import { Button } from '@/components/Button';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata = {
  title: 'Consulting Logistique & Supply Chain | SLS Partner',
  description: 'Optimisez vos opérations, réduisez vos coûts et gagnez en visibilité grâce à une approche logistique structurée et orientée résultats.',
};

export default function ConsultingPage() {
  return (
    <main className="w-full flex-1 flex flex-col min-h-screen bg-neutral-50">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] flex items-center overflow-hidden bg-stone-900 text-white">
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/90 to-transparent z-10" />
        <img 
          src="https://placehold.co/1920x1080/292524/FFCD0E?text=Consulting+Background" 
          alt="Consulting Hero Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 z-0"
        />

        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-20">
          <div className="max-w-4xl space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-tight drop-shadow-lg">
              Consulting Logistique <br />
              <span className="text-[var(--color-primary)]">&amp; Supply Chain</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-200 max-w-2xl font-light leading-relaxed">
              Optimisez vos opérations, réduisez vos coûts et gagnez en visibilité grâce à une approche logistique structurée et orientée résultats.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/audit" variant="primary" className="text-lg px-8 py-4">
                Demander un diagnostic
              </Button>
              <Button href="/contact" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-stone-900">
                Parler à un expert
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pourquoi le consulting SLS ? */}
      <section className="py-24 bg-white" id="pourquoi-consulting">
        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900">
              Pourquoi le consulting SLS ?
            </h2>
            <p className="text-xl text-stone-600 font-medium">
              Nos interventions sont :
            </p>
            <p className="text-lg text-stone-500 font-light max-w-2xl mx-auto">
              La logistique est un levier stratégique de compétitivité. SLS vous accompagne pour analyser, structurer et améliorer votre chaîne logistique de bout en bout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 mb-8 bg-neutral-100 rounded-full flex items-center justify-center border border-stone-200 group-hover:bg-[var(--color-primary)]/10 group-hover:border-[var(--color-primary)] transition-all duration-300">
                 {/* Placeholder for Icon 'Terrain' */}
                 <svg className="w-10 h-10 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
                 </svg>
              </div>
              <h3 className="text-2xl font-medium text-stone-900 mb-2">Pragmatique</h3>
              <p className="text-stone-500">(terrain avant tout)</p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 mb-8 bg-neutral-100 rounded-full flex items-center justify-center border border-stone-200 group-hover:bg-[var(--color-primary)]/10 group-hover:border-[var(--color-primary)] transition-all duration-300">
                 {/* Placeholder for Icon 'Mesurable' */}
                 <svg className="w-10 h-10 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                 </svg>
              </div>
              <h3 className="text-2xl font-medium text-stone-900 mb-2">Mesurable</h3>
              <p className="text-stone-500">(KPI &amp; résultats)</p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 mb-8 bg-neutral-100 rounded-full flex items-center justify-center border border-stone-200 group-hover:bg-[var(--color-primary)]/10 group-hover:border-[var(--color-primary)] transition-all duration-300">
                 {/* Placeholder for Icon 'Adaptée' */}
                 <svg className="w-10 h-10 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                 </svg>
              </div>
              <h3 className="text-2xl font-medium text-stone-900 mb-2">Adaptée</h3>
              <p className="text-stone-500">à votre activité</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Notre méthodologie (Static stub) */}
      <section className="py-24 bg-neutral-50 border-t border-neutral-200">
        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
             <h2 className="text-4xl md:text-5xl font-bold text-stone-900">
              Notre méthodologie
            </h2>
            <div className="w-24 h-1 bg-[var(--color-primary)] mx-auto mt-6 rounded-full" />
          </div>
          {/* Method steps will be blockified later, static placehold grid for now */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-stone-900 text-[var(--color-primary)] rounded-xl font-bold text-2xl flex items-center justify-center shadow-lg">
                  {step}
                </div>
                <h4 className="text-xl font-bold mt-4 mb-4 text-stone-900">Étape {step}</h4>
                <p className="text-stone-600 leading-relaxed text-sm">
                  Description détaillée de l'étape de la méthodologie qui sera intégrée via Payload CMS.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <CtaBanner />
    </main>
  );
}
