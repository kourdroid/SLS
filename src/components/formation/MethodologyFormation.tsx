import React from 'react';

export const MethodologyFormation = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-[36px] font-bold text-[#1D1D1B] font-['Rubik'] tracking-wide">
            Notre méthodologie
          </h2>
        </div>

        {/* 4 Cards Grid - Placeholder Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item, index) => (
            <div key={index} className="bg-[#F9F9F9] rounded-xl p-8 flex flex-col items-center justify-center min-h-[300px] border border-gray-100">
              {/* Image Icon Placeholder */}
              <div className="w-16 h-16 mb-6 text-gray-300">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-full h-full">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>

              {/* Text Placeholder Lines */}
              <div className="w-full flex flex-col gap-3 items-center">
                <div className="h-2 bg-gray-200 rounded-full w-3/4"></div>
                <div className="h-2 bg-gray-200 rounded-full w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
