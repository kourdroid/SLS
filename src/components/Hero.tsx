import React from 'react';
import { Button } from './Button';

export const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden min-h-[90vh] flex items-center pt-24">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      
      {/* Dark gradient overlay covering the whole image for readability */}
      <div className="absolute inset-0 z-0 bg-black/60 mix-blend-multiply" />

      {/* Bottom white gradient fade into the next section */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-white to-transparent z-0" />
      
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-10 w-full pt-12 pb-32">
        <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold leading-[1.1] tracking-tight text-white">
            SLS – SMART LOGISTICS <br />
            SOLUTIONS
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 leading-relaxed font-medium pb-6 pt-2">
            Un acteur de référence pour une Supply chain intelligente. <br />
            Consulting, Digitalisation, Externalisation, Formation
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Button 
               href="/contact" 
               className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-[#1A1A1A] font-bold px-8 py-3.5 rounded-md transition-all duration-300 text-sm md:text-base border-none shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              Demander un accompagnement
            </Button>
            
            <Button 
               href="/services" 
               className="bg-transparent border border-white text-white hover:bg-white/10 font-bold px-8 py-3.5 rounded-md transition-all duration-300 text-sm md:text-base"
            >
              Découvrir nos services
            </Button>
          </div>
          
        </div>
      </div>
    </section>
  );
};
