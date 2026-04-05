import React from 'react';

export const Methodology3PL = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        
        {/* First Methodology Block - Cards (Same as consulting) */}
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
                <div className="w-full h-3 bg-gray-200 rounded mb-4"></div>
                <div className="w-[90%] h-0.5 bg-gray-400 mt-2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
        
      {/* Second Methodology Block - Huge Blank Space (as per wireframe) */}
      <div className="w-full bg-[#F9F9F9] py-32 mt-16 border-t border-gray-100 min-h-[500px] flex flex-col items-center">
        <h2 className="text-2xl md:text-[32px] font-bold text-center text-[#1D1D1B] font-['Rubik'] tracking-wide">
          Notre méthodologie
        </h2>
        {/* Area intentionally left blank to match the incomplete wireframe snapshot */}
      </div>

    </section>
  );
};
