import React from 'react';
import { Button } from './Button';

export const DigitalPlatform = () => {
  return (
    <section className="bg-[#1A1A1A] py-24 text-white overflow-hidden" id="digital-platform">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Block: Content */}
          <div className="space-y-8 relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Une plateforme digitale unique pour une visibilité totale
            </h2>
            <p className="text-lg text-neutral-400 font-light leading-relaxed">
              Tableaux de bord, suivi temps réel et reporting pour une gestion optimale de vos opérations. Prenez des décisions éclairées grâce à nos outils analytiques avancés.
            </p>

            {/* Bullet Points */}
            <ul className="space-y-4 pt-4">
              {[
                'Pilotage en temps réel',
                'Intégration simplifiée avec vos SI',
                'Analyses avancées et prédictives'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-4 text-neutral-200">
                  <div className="w-6 h-6 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-8">
               <Button href="/solutions" variant="primary" className="text-lg px-8 py-4">
                 Découvrir nos solutions
               </Button>
            </div>
          </div>

          {/* Right Block: 3D Render / Mockup */}
          <div className="relative z-10 lg:translate-x-12">
            {/* Background glowing effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[var(--color-primary)]/10 blur-3xl rounded-full" />
            
            <img 
              src="https://placehold.co/800x600/222222/FFCD0E?text=Dashboard+3D+Render" 
              alt="Digital Platform Dashboard"
              className="relative w-full h-auto rounded-xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 border border-white/10"
            />
          </div>

        </div>
      </div>
    </section>
  );
};
