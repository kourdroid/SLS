import React from 'react';
import { Button } from '@/components/Button';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata = {
  title: 'Solutions 3PL & Externalisation Logistique | SLS Partner',
  description: 'Externalisation logistique. Stockage, préparation de commandes et distribution : confiez nous votre chaîne d\'approvisionnement.',
};

export default function Solutions3PLPage() {
  return (
    <main className="w-full flex-1 flex flex-col min-h-screen bg-neutral-50">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] flex items-center overflow-hidden bg-stone-900 text-white">
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/90 to-transparent z-10" />
        <img 
          src="https://placehold.co/1920x1080/292524/FFCD0E?text=3PL+Background" 
          alt="3PL Hero Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 z-0"
        />

        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-20">
          <div className="max-w-4xl space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-tight drop-shadow-lg">
              Solutions <br />
              <span className="text-[var(--color-primary)]">3PL</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-200 max-w-2xl font-light leading-relaxed">
              Externalisation logistique complète. Stockage, préparation de commandes et distribution : confiez nous votre chaîne d'approvisionnement pour vous concentrer sur votre cœur de métier.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/audit" variant="primary" className="text-lg px-8 py-4">
                Demander un devis
              </Button>
              <Button href="/contact" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-stone-900">
                Parler à un conseiller
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pourquoi choisir nos solutions 3PL ? */}
      <section className="py-24 bg-white" id="pourquoi-3pl">
        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900">
              Pourquoi choisir nos solutions 3PL ?
            </h2>
            <p className="text-lg text-stone-500 font-light max-w-2xl mx-auto">
              Des infrastructures modernes et une technologie de pointe pour garantir la performance, la sécurité et la traçabilité de vos flux logistiques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center group bg-neutral-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border border-neutral-100 hover:border-[var(--color-primary)]/50">
              <div className="w-20 h-20 mb-6 bg-white rounded-full flex items-center justify-center border border-stone-200 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                 <svg className="w-10 h-10 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                 </svg>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">Centres modernes</h3>
              <p className="text-stone-500 text-sm">Entrepôts sécurisés dernière génération.</p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center group bg-neutral-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border border-neutral-100 hover:border-[var(--color-primary)]/50">
              <div className="w-20 h-20 mb-6 bg-white rounded-full flex items-center justify-center border border-stone-200 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                 <svg className="w-10 h-10 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                 </svg>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">WMS Avancé</h3>
              <p className="text-stone-500 text-sm">Système de gestion d'entrepôt performant.</p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center group bg-neutral-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border border-neutral-100 hover:border-[var(--color-primary)]/50">
              <div className="w-20 h-20 mb-6 bg-white rounded-full flex items-center justify-center border border-stone-200 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                 <svg className="w-10 h-10 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                 </svg>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">Traçabilité &amp; Sécurité</h3>
              <p className="text-stone-500 text-sm">Contrôle qualité et suivi en temps réel.</p>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col items-center text-center group bg-neutral-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border border-neutral-100 hover:border-[var(--color-primary)]/50">
              <div className="w-20 h-20 mb-6 bg-white rounded-full flex items-center justify-center border border-stone-200 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                 <svg className="w-10 h-10 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                 </svg>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">Scalabilité</h3>
              <p className="text-stone-500 text-sm">Capacité d'adaptation à vos variations d'activité.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <CtaBanner />
    </main>
  );
}
