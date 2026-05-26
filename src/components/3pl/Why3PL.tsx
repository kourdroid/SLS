import React from 'react';

const interventions = [
  {
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
      </svg>
    ),
    title: 'Réduction des coûts fixes',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Gain de temps opérationnel',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-gray-700 relative" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
      </svg>
    ),
    title: 'Scalabilité selon votre activité',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: 'Amélioration du taux de service',
  }
];

export const Why3PL = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 max-w-4xl mx-auto flex flex-col gap-6">
          <h2 className="text-3xl md:text-[36px] font-bold text-[#1D1D1B] font-['Rubik'] tracking-wide">
            Pourquoi externaliser avec SLS ?
          </h2>
          <p className="text-[#6B7280] text-[15px] leading-relaxed font-['Rubik'] max-w-[700px] mx-auto">
            L'externalisation logistique est un levier de croissance lorsqu'elle est bien maîtrisée.
            SLS vous accompagne avec une solution globale, sécurisée et adaptée à votre activité.
          </p>
          <h3 className="text-[#9CA3AF] text-md font-medium font-['Rubik'] mt-8 uppercase tracking-widest text-sm">
            Nos atouts
          </h3>
        </div>

        {/* Icons Diagram */}
        <div className="relative max-w-6xl mx-auto mt-16 lg:px-12">
          
          {/* Connecting Line (drawn across the center of circles) */}
          <div className="hidden md:block absolute top-[60px] left-[10%] right-[10%] h-px bg-gray-200 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {interventions.map((item, index) => (
              <div key={index} className="flex flex-col items-center group">
                {/* Circle Icon */}
                <div className="w-[120px] h-[120px] rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-6 transition-all duration-300 group-hover:shadow-md group-hover:border-[#FFCD0E]/50 ring-4 ring-white">
                  <div className="relative text-gray-300 group-hover:text-gray-600 transition-colors duration-300">
                    {/* SVG Image Placeholder looking visual in the original image */}
                    <div className="w-12 h-12">
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <circle cx="8.5" cy="8.5" r="1.5"></circle>
                        <polyline points="21 15 16 10 5 21"></polyline>
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Text */}
                <h4 className="text-[#1D1D1B] font-bold font-['Rubik'] text-[15px] mb-1 text-center max-w-[180px] leading-snug">
                  {item.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
