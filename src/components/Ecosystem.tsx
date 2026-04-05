import React from 'react';
import Image from 'next/image';

export const Ecosystem = () => {
  return (
    <section className="bg-[#F9F9F9] py-24" id="ecosysteme">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] text-center mb-16">
          Écosystème
        </h2>

        {/* 12-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(200px,auto)_minmax(200px,auto)_minmax(200px,auto)] gap-4 md:gap-6">
          
          {/* Card 1: Experts (Col 1-3, Row 1-2) */}
          <div className="lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[400px]">
            {/* Image Placeholder (Top/Background) */}
            <div className="absolute inset-x-0 top-0 h-2/3 bg-gray-100 rounded-t-xl overflow-hidden">
               <div className="w-full h-full object-cover opacity-20 bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?w=500&auto=format&fit=crop')] bg-cover bg-center"></div>
            </div>
            
            <div className="mt-auto relative z-10 pt-4 bg-white">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik'] text-center">Experts & Conseil</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik'] text-center px-2">
                Consultants logistique & supply chain, experts IA et data pour optimiser vos flux
              </p>
            </div>
          </div>

          {/* Card 2: Solutions Digitales (Col 4-8, Row 1) */}
          <div className="lg:col-span-5 lg:col-start-4 lg:row-span-1 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="relative z-10 w-[60%]">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">Solutions Digitales</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                Digitalisation des entrepôts et processus, outils IoT, plateformes IA pour décision rapide
              </p>
            </div>
            {/* Absolute Image Mask */}
            <div className="absolute top-1/2 -translate-y-1/2 right-[-20px] w-48 h-40 flex items-center justify-center transform rotate-[-5deg] ">
                {/* <span className="text-gray-400 text-xs text-center px-4">Image<br/>(Chip/Processor)</span> */}
                <Image src="/assets/images/ecosystem/solutions-digitales.png" alt="Solutions Digitales" width={100} height={100} />
            </div>
          </div>

          {/* Card 3: Intelligence Artificielle (Col 9-12, Row 1) */}
          <div className="lg:col-span-4 lg:col-start-9 lg:row-span-1 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            <div className="relative z-10 w-[65%]">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">Intelligence Artificielle</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                Prévision de la demande, optimisation des routes et stocks, automatisation intelligente
              </p>
            </div>
            {/* Absolute Image Mask */}
            <div className="absolute -top-24 -right-24 w-96 h-96  flex items-center justify-center ">
                {/* <span className="text-gray-400 text-xs">Image<br/>(AI/Eye)</span> */}
                <Image src="/ecosystem/sls-logo.png" alt="Solutions Digitales" width={500} height={500} className='w-60 h-60 object-cover'/>
            </div>
          </div>

          {/* Card 4: Solutions Modulaires (Col 4-8, Row 2) */}
          <div className="lg:col-span-5 lg:col-start-4 lg:row-span-1 lg:row-start-2 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
            {/* Absolute Image Mask (Left side) */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-6 w-48 h-32  z-0">
                {/* <span className="text-gray-400 text-xs">Image<br/>(Binoculars)</span> */}
                <Image src="/ecosystem/solutions-digital.png" alt="Solutions Digitales" width={500} height={500} className='w-60 h-60 object-cover' />
            </div>
            
            <div className="relative z-10 w-[55%] ml-auto text-right">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">Solutions Modulaires</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                Modules adaptables selon vos besoins consulting, 3PL ou formation
              </p>
            </div>
          </div>

          {/* Card 5: Partenaires Technologiques (Col 9-12, Row 2-3) */}
          <div className="lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-2 bg-white rounded-xl p-8 flex flex-col shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden min-h-[400px]">
            {/* Absolute Image Mask (Top) */}
            <div className="absolute top-1/2 -translate-y-1/2   z-0">
                {/* <span className="text-gray-400 text-xs">Image<br/>(Binoculars)</span> */}
                <Image src="/ecosystem/partenaires.png" alt="Solutions Digitales" width={1000} height={1000} className='w-full h-full object-cover' />
            </div>
            
            <div className="mt-auto relative z-10 text-center">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">Partenaires Technologiques</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                Fournisseurs WMS/TMS/ERP, partenaires IoT et capteurs pour visibilité et performance
              </p>
            </div>
          </div>

          {/* Card 6: Pilotage & KPI (Col 1-5, Row 3) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-span-1 lg:row-start-3 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]">
             {/* Absolute Image Mask (Left/Bottom) */}
             <div className="absolute -bottom-4 -left-6 w-48 h-44 bg-gray-100 rounded-tr-[40px] flex items-center justify-center shadow-lg transform rotate-[-5deg]">
                <span className="text-gray-400 text-xs">Image<br/>(Laptop)</span>
            </div>
            
            <div className="relative z-10 w-[55%] ml-auto">
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">Pilotage & KPI</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                Tableaux de bord, suivi temps réel et reporting pour une gestion optimale
              </p>
            </div>
          </div>

          {/* Card 7: Innovation Continue (Col 6-8, Row 3) */}
          <div className="lg:col-span-3 lg:col-start-6 lg:row-span-1 lg:row-start-3 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative min-h-[200px]">
            <div>
              <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">Innovation Continue</h3>
              <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik']">
                Adoption de nouvelles technologies pour améliorer performance et compétitivité
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

