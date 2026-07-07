import Image from 'next/image';
import React from 'react';

export const HeroUseCases = () => {
  return (
    <section className="relative w-full h-[948px] bg-[#1D1D1B] overflow-hidden flex items-start">
      {/* Background Image */}
      <div className="absolute inset-0">
        {/* SEO: Empty alt attribute used for decorative placeholder image to prevent screen reader noise */}
        <img 
          alt=""
          className="w-full h-full object-cover object-center"
          src="https://images.unsplash.com/photo-1586528116311-ad8ed7c86a76?q=80&w=2346&auto=format&fit=crop"
        />
      </div>
      
      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0" 
        style={{
           background: 'linear-gradient(154deg, rgba(29, 29, 27, 0.69) 8%, rgba(29, 29, 27, 0) 97%)'
        }}
      />
      
      {/* Content */}
      <div className="w-full max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-10 flex flex-col justify-center h-full pt-16 lg:pt-0">
        <div className="max-w-[800px] flex flex-col gap-6 lg:gap-8 lg:ml-8 xl:ml-[100px]">
          <h1 className="text-white text-5xl lg:text-[64px] xl:text-[70px] font-bold font-['Rubik'] uppercase leading-tight md:leading-tight lg:leading-[1.1] tracking-tight">
            USE CASES
          </h1>
          <p className="text-white/90 text-[17px] md:text-lg lg:text-[22px] font-['Rubik'] font-light max-w-[600px] leading-relaxed md:leading-[1.6] text-left">
            Nous accompagnons les entreprises dans la gestion, l'optimisation et le pilotage de leur chaîne logistique, de bout en bout. Performance, fiabilité et innovation au service de votre compétitivité.
          </p>
        </div>
      </div>

      {/* Background Gradient Fade at bottom */}
      <div 
        className="absolute bottom-0 w-full h-[315px]" 
        style={{
          background: 'linear-gradient(0deg, #F7F7F7 0%, rgba(247, 247, 247, 0.75) 27%, rgba(247, 247, 247, 0.50) 51%, rgba(247, 247, 247, 0) 100%)'
        }}
      />
    </section>
  );
};
