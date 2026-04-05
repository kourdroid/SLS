import React from 'react';

const methodologySteps = [
  {
    title: 'Analyse & compréhension',
    desc: 'La logistique est un levier stratégique de compétitivité...'
  },
  {
    title: 'Analyse & compréhension',
    desc: 'La logistique est un levier stratégique de compétitivité...'
  },
  {
    title: 'Analyse & compréhension',
    desc: 'La logistique est un levier stratégique de compétitivité...'
  },
  {
    title: 'Analyse & compréhension',
    desc: 'La logistique est un levier stratégique de compétitivité...'
  }
];

export const ConsultingMethodology = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        
        {/* First Methodology Block - Cards */}
        <div className="mb-24">
          <h2 className="text-2xl md:text-[32px] font-bold text-center text-[#1D1D1B] font-['Rubik'] tracking-wide mb-16">
            Notre méthodologie
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-[#F4F4F4] rounded-md p-6 flex flex-col items-center justify-center min-h-[300px]">
                {/* SVG Image Placeholder */}
                <div className="w-20 h-20 mb-10 text-gray-300">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                  </svg>
                </div>
                {/* Two text line placeholders */}
                <div className="w-[85%] h-3 bg-gray-200 rounded mb-4"></div>
                <div className="w-full h-3 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Second Methodology Block - Horizontal Timeline */}
        <div className="pt-10 border-t border-gray-100">
          <h2 className="text-2xl md:text-[32px] font-bold text-center text-[#1D1D1B] font-['Rubik'] tracking-wide mb-20 mt-10">
            Notre méthodologie
          </h2>
          
          <div className="relative max-w-5xl mx-auto hidden md:block mt-24">
            {/* The horizontal connection line behind the nodes */}
            <div className="absolute top-[28px] left-0 right-0 h-0.5 bg-gray-300 -z-10"></div>
            
            <div className="grid grid-cols-4 gap-4">
              {methodologySteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center text-center px-4">
                  {/* Step Node Circle (Big) */}
                  <div className="w-[56px] h-[56px] rounded-full bg-[#D1D1D1] mb-6 flex items-center justify-center border-4 border-white shadow-sm ring-1 ring-gray-200">
                  </div>
                  
                  {/* Step Text */}
                  <h4 className="text-[#1D1D1B] font-['Rubik'] font-medium text-[15px] mb-2 leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-[#9CA3AF] text-[13px] font-['Rubik'] max-w-[180px] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Mobile version of the timeline (Vertical) */}
          <div className="md:hidden flex flex-col items-center gap-12 mt-12 relative">
            <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-gray-300 -translate-x-1/2 -z-10"></div>
            {methodologySteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center bg-white p-4">
                <div className="w-[56px] h-[56px] rounded-full bg-[#D1D1D1] mb-4 flex items-center justify-center border-4 border-white shadow-sm ring-1 ring-gray-200">
                </div>
                <h4 className="text-[#1D1D1B] font-['Rubik'] font-medium text-[16px] mb-1">{step.title}</h4>
                <p className="text-[#9CA3AF] text-[14px] font-['Rubik']">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
        
      </div>
    </section>
  );
};
