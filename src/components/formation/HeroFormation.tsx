import React from 'react';
import Link from 'next/link';

export const HeroFormation = () => {
  return (
    <section className="relative w-full h-[600px] lg:h-[750px] flex items-center bg-[#1D1D1B] overflow-hidden">
      {/* Background Image / Abstract Grey Blur */}
      <div className="absolute inset-0">
        <div className="w-full h-full bg-gradient-to-br from-[#6b6b6b] to-[#1a1a1a] opacity-80 mix-blend-overlay"></div>
      </div>

      {/* Gradients for depth and readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white to-transparent"></div>

      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-[900px] flex flex-col gap-6 lg:gap-8 pt-20">
          <h1 className="text-white text-4xl md:text-5xl lg:text-[64px] font-bold font-['Rubik'] uppercase leading-[1.1] tracking-tight drop-shadow-lg">
            FORMATIONS LOGISTIQUES<br />& SUPPLY CHAIN
          </h1>
          
          <p className="text-white/90 text-[17px] md:text-lg lg:text-[22px] font-['Rubik'] font-light max-w-[700px] leading-relaxed drop-shadow-md">
            Développez les compétences de vos équipes grâce à des formations pratiques, orientées terrain et performance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link 
              href="/contact?subject=formation" 
              className="bg-[#FFCD0E] hover:bg-[#e0b50c] text-[#1D1D1B] px-8 py-3.5 rounded-md font-bold font-['Rubik'] text-[15px] transition-colors duration-300 inline-flex justify-center items-center shadow-md active:scale-95"
            >
              Découvrir nos formations
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
