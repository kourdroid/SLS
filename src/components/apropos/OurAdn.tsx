import React from 'react';

export const OurAdn = () => {
  return (
    <section className="bg-[#F9F9F9] py-24 pb-16">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-[32px] font-bold text-center text-[#1A1A1A] mb-16">
          Notre ADN
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Column: Mission & Vision */}
          <div className="flex flex-col gap-6 lg:gap-8 justify-center">
            
            {/* Mission Card */}
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.02)] border border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10 min-h-[160px]">
              <div className="shrink-0 sm:ml-4">
                 <svg className="w-16 h-16 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.45c.019-.104.039-.208.06-.311m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.438 4.438 0 002.946-2.946 4.493 4.493 0 004.306-1.758q.18-.363.315-.742" />
                 </svg>
              </div>
              <div className="border-l-2 border-neutral-300 pl-6 md:pl-8 py-2">
                <h4 className="font-bold text-neutral-400 mb-2 tracking-widest uppercase text-sm">MISSION</h4>
                <p className="text-neutral-600 text-[14px] md:text-[15px] leading-relaxed max-w-sm">
                  Améliorer la performance logistique de nos clients de manière durable.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.02)] border border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10 min-h-[160px]">
              {/* Lightbulb Icon (SVG match) */}
              <div className="shrink-0 sm:ml-4">
                 <svg className="w-16 h-16 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                 </svg>
              </div>
              <div className="border-l-2 border-neutral-300 pl-6 md:pl-8 py-2">
                <h4 className="font-bold text-neutral-400 mb-2 tracking-widest uppercase text-sm">VISION</h4>
                <p className="text-neutral-600 text-[14px] md:text-[15px] leading-relaxed max-w-[280px]">
                  Devenir un acteur de référence en solutions logistiques intelligentes en Afrique et à l'international.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Valeurs */}
          <div className="bg-[#1A1A1A] rounded-[2rem] p-12 lg:p-16 flex flex-col justify-center text-center text-white shadow-lg h-full min-h-[380px]">
            <h4 className="font-bold text-[22px] mb-16 uppercase tracking-wider">
              VALEURS
            </h4>
            
            <div className="grid grid-cols-2 gap-y-16 gap-x-8 max-w-sm mx-auto w-full">
              {/* Value 1: Performance */}
              <div className="flex flex-col items-center gap-4 group">
                <svg className="w-10 h-10 text-white group-hover:text-[var(--color-primary)] transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-[13px] font-medium tracking-wide">Performance</span>
              </div>
              
              {/* Value 2: Innovation */}
              <div className="flex flex-col items-center gap-4 group">
                <svg className="w-10 h-10 text-white group-hover:text-[var(--color-primary)] transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <span className="text-[13px] font-medium tracking-wide">Innovation</span>
              </div>
              
              {/* Value 3: Fiabilité */}
              <div className="flex flex-col items-center gap-4 group">
                <svg className="w-10 h-10 text-white group-hover:text-[var(--color-primary)] transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-[13px] font-medium tracking-wide">Fiabilité</span>
              </div>
              
              {/* Value 4: Proximité client */}
              <div className="flex flex-col items-center gap-4 group">
                <svg className="w-10 h-10 text-white group-hover:text-[var(--color-primary)] transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="text-[13px] font-medium tracking-wide">Proximité client</span>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
};
