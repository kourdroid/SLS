import React from 'react';

const interventions = [
  {
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Pragmatique',
    desc: '(Orientée terrain et ROI)',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-gray-700 relative" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 8h2v2" className="text-[#FFCD0E]" strokeWidth="2.5" />
      </svg>
    ),
    title: 'Mesurable',
    desc: '(KPI & indicateurs)',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6h4m-10 8h4m6 4h4" className="text-[#FFCD0E]" strokeWidth="2.5" />
      </svg>
    ),
    title: 'Adaptée à votre activité',
    desc: '',
  }
];

export const WhyConsulting = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 max-w-4xl mx-auto flex flex-col gap-6">
          <h2 className="text-3xl md:text-[36px] font-bold text-[#1D1D1B] font-['Rubik'] tracking-wide">
            Pourquoi le consulting SLS ?
          </h2>
          <p className="text-[#6B7280] text-[15px] leading-relaxed font-['Rubik']">
            La logistique est un levier de compétitivité redoutable.<br className="hidden md:block"/>
            SLS vous accompagne pour analyser, structurer et améliorer votre chaîne logistique de bout en bout.
          </p>
          <h3 className="text-[#1D1D1B] text-lg font-bold font-['Rubik'] mt-8">
            Nos interventions sont :
          </h3>
        </div>

        {/* Icons Diagram */}
        <div className="relative max-w-5xl mx-auto mt-16 px-4">
          
          {/* Connecting Line (drawn across the center of circles) */}
          <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-px bg-gray-300 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative z-10">
            {interventions.map((item, index) => (
              <div key={index} className="flex flex-col items-center group">
                {/* Circle Icon */}
                <div className="w-[120px] h-[120px] rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center mb-6 transition-all duration-300 group-hover:shadow-md group-hover:border-[#FFCD0E]/50">
                  <div className="relative">
                    {item.icon}
                    {/* Add a tiny yellow dot/check inside some icons just for stylistic touch matching the design */}
                    {index === 0 && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#FFCD0E] flex items-center justify-center border border-white">
                         <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                           <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                         </svg>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Text */}
                <h4 className="text-[#1D1D1B] font-bold font-['Rubik'] text-lg mb-1">{item.title}</h4>
                {item.desc && (
                  <p className="text-[#9CA3AF] text-[14px] font-['Rubik']">{item.desc}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
