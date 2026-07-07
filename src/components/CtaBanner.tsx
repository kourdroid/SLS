import Link from 'next/link';
import React from 'react';

export const CtaBanner = () => {
  return (
    <section className="bg-[var(--color-primary)] py-20 lg:py-24" id="cta">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[var(--color-stone-900)] mb-6">
          Prêt à optimiser votre logistique ?
        </h2>
        
        <p className="text-[var(--color-stone-900)]/80 font-medium text-[15px] md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
          Contactez nos équipes pour un premier échange et découvrez comment nous pouvons transformer votre supply chain
        </p>
        
        <Link 
          className="inline-block px-10 py-3.5 border-2 border-transparent bg-[var(--color-stone-900)] text-white font-medium text-base rounded-md hover:bg-[var(--color-stone-900)]/90 hover:-translate-y-0.5 active:translate-y-0 shadow-md transition-all duration-300"
          href="/contact"
        >
          Contactez-nous
        </Link>
      </div>
    </section>
  );
};
