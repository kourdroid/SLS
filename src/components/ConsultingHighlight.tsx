import React from 'react';

import { Button } from './Button';

export const ConsultingHighlight = () => {
  return (
    <section className="bg-[#F9F9F9] py-24" id="expertise-highlight">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Block: Image with Overlay Tag */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square md:aspect-[4/3] lg:aspect-square">
            <img 
              alt="Consulting Meeting"
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
            />
            {/* Yellow Tag Overlay */}
            <div className="absolute top-8 left-8 bg-[var(--color-primary)] text-[#1A1A1A] font-bold px-6 py-2 rounded-full uppercase text-sm tracking-wide shadow-md">
              Consulting
            </div>
          </div>

          {/* Right Block: Content */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A] leading-tight">
              Notre Expertise au service de votre Supply Chain
            </h2>
            <p className="text-lg text-[#666666] leading-relaxed">
              Nous vous accompagnons dans la transformation de votre logistique pour en faire un véritable levier de croissance. Grâce à une approche sur-mesure, nous identifions les opportunités d'optimisation et mettons en œuvre des stratégies performantes.
            </p>

            {/* Micro Stats/Value Props Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {['Expertise Sectorielle', 'Conseil Stratégique', 'Innovation Digitale', 'Accompagnement Sur-Mesure'].map((value, idx) => (
                <div className="group bg-white p-4 rounded-xl border border-neutral-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3" key={idx}>
                  <div className="w-2 h-2 rounded-full bg-[var(--color-primary)] shrink-0 transition-transform duration-300 group-hover:scale-125" />
                  <span className="font-medium text-[var(--color-stone-900)] text-sm group-hover:text-black transition-colors">{value}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
               <Button className="text-lg px-8 py-4" href="/consulting" variant="primary">
                 En savoir plus
               </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
