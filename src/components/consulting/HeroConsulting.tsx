import React from 'react';
import Link from 'next/link';

export const HeroConsulting = () => {
  return (
    <section className="relative w-full h-[600px] lg:h-[750px] flex items-center bg-[#1D1D1B] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8ed7c86a76?q=80&w=2346&auto=format&fit=crop" 
          alt="Consulting Logistique" 
          className="w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
      </div>

      {/* Gradients for depth and readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white to-transparent"></div>

      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-[800px] flex flex-col gap-6 lg:gap-8 pt-20">
          <h1 className="text-white text-4xl md:text-5xl lg:text-[64px] font-bold font-['Rubik'] uppercase leading-[1.1] tracking-tight drop-shadow-lg">
            CONSULTING LOGISTIQUE<br />& SUPPLY CHAIN
          </h1>
          
          <p className="text-white/90 text-[17px] md:text-lg lg:text-[22px] font-['Rubik'] font-light max-w-[650px] leading-relaxed drop-shadow-md">
            Optimisez vos opérations, réduisez vos coûts et gagnez en performance grâce à une approche logistique structurée et dimensionnée.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link 
              href="/contact?subject=diagnostic" 
              className="bg-[#FFCD0E] hover:bg-[#e0b50c] text-[#1D1D1B] px-8 py-3.5 rounded-md font-bold font-['Rubik'] text-[15px] transition-colors duration-300 inline-flex justify-center items-center shadow-md active:scale-95"
            >
              Demander un diagnostic
            </Link>
            <Link 
              href="/contact?subject=expert" 
              className="bg-transparent hover:bg-white/10 text-white border-2 border-white px-8 py-3.5 rounded-md font-bold font-['Rubik'] text-[15px] transition-colors duration-300 inline-flex justify-center items-center shadow-md active:scale-95 backdrop-blur-sm"
            >
              Parler à un expert
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
