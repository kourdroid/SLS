import React from 'react';

const formationAtouts = [
  {
    title: 'Conçues par nos experts métiers',
  },
  {
    title: 'Activités ludiques, cas réels',
  },
  {
    title: "Adaptées aux besoins des entreprises",
  },
  {
    title: 'Certifications et validations des acquis',
  }
];

export const WhyFormation = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 max-w-4xl mx-auto flex flex-col gap-4">
          <h2 className="text-3xl md:text-[36px] font-bold text-[#1D1D1B] font-['Rubik'] tracking-wide">
            Pourquoi se former avec SLS Partner ?
          </h2>
          <p className="text-[#6B7280] text-[15px] leading-relaxed font-['Rubik'] max-w-[600px] mx-auto">
            Dans un environnement logistique en constante évolution, la montée en compétences est un levier clé de performance.
          </p>
          <h3 className="text-[#9CA3AF] text-md font-medium font-['Rubik'] mt-6 text-sm">
            Nos formations
          </h3>
        </div>

        {/* Icons Diagram */}
        <div className="relative max-w-6xl mx-auto mt-16 lg:px-12">
          
          {/* Connecting Line (drawn across the center of circles) */}
          <div className="hidden md:block absolute top-[60px] left-[10%] right-[10%] h-px bg-gray-200 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {formationAtouts.map((item, index) => (
              <div key={index} className="flex flex-col items-center group">
                {/* Circle Icon */}
                <div className="w-[120px] h-[120px] rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-6 transition-all duration-300 group-hover:shadow-md group-hover:border-[#FFCD0E]/50 ring-4 ring-white">
                  <div className="relative text-gray-300 group-hover:text-gray-600 transition-colors duration-300">
                    {/* SVG Image Placeholder */}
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
                <h4 className="text-[#1D1D1B] font-bold font-['Rubik'] text-[15px] mb-1 text-center max-w-[200px] leading-snug">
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
