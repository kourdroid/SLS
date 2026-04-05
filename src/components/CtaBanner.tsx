import React from 'react';
import Link from 'next/link';

export const CtaBanner = () => {
  return (
    <section className="bg-[var(--color-primary)] py-20 lg:py-24" id="cta">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-white mb-6">
          Prêt à optimiser votre logistique ?
        </h2>
        
        <p className="text-white/90 text-[15px] md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
          Contactez nos équipes pour un premier échange et découvrez comment nous pouvons transformer votre supply chain
        </p>
        
        <Link 
          href="/contact" 
          className="inline-block px-10 py-3.5 border-2 border-white text-white font-medium text-base rounded-md hover:bg-white hover:text-[var(--color-primary)] transition-colors duration-300"
        >
          Contactez-nous
        </Link>
      </div>
    </section>
  );
};
