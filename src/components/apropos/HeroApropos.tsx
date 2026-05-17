import Link from 'next/link';
import React from 'react';

export const HeroApropos = () => {
  return (
    <section className="relative w-full h-[60vh] min-h-[500px] flex justify-center overflow-hidden">
      {/* Background layer */}
      <div className="absolute inset-0 z-0 bg-white">
        {/* We use a dark gradient from top to bottom that smoothly fades out to white to match the screenshot */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A] via-[#1A1A1A]/90 to-white z-10" />
        <img 
          alt="Warehouse background" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 z-0"
          src="https://images.unsplash.com/photo-1586528116311-ad8ed7c80a30?q=80&w=2070&auto=format&fit=crop"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-20 w-full container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 flex flex-col justify-center pt-24 pb-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-[44px] lg:text-[52px] font-bold text-white mb-6 uppercase tracking-tight leading-tight">
            À PROPOS
          </h1>
          <p className="text-white/90 mb-10 text-[15px] md:text-[16px] leading-relaxed">
            Nous accompagnons les entreprises dans la gestion, l'optimisation et le pilotage de l'ensemble logistique de bout en bout. Performance, fiabilité et innovation au service de votre compétitivité.
          </p>
          <Link 
            className="inline-block bg-[var(--color-primary)] text-[var(--color-stone-900)] px-8 py-3.5 rounded-md font-semibold text-[15px] hover:bg-[#FFCD0E]/90 transition-colors shadow-sm"
            href="/contact"
          >
            Contactez-nous
          </Link>
        </div>
      </div>
    </section>
  );
};
