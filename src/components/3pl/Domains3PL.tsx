import React from 'react';

export const Domains3PL = () => {
  return (
    <section className="py-24 bg-[#F9F9F9]">
      <div className="container max-w-6xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-[36px] font-bold text-center text-[#1D1D1B] font-['Rubik'] tracking-wide mb-16">
          Nos domaines d'intervention
        </h2>

        <div className="flex flex-col md:flex-row bg-white rounded-md shadow-[0px_5px_15px_rgba(0,0,0,0.03)] h-[400px]">
          
          {/* Left Side: Blank White Space as per wireframe */}
          <div className="w-full md:w-[35%] flex flex-col border-r border-gray-100 bg-white">
          </div>

          {/* Right Side: Big Grey Placeholder */}
          <div className="w-full md:w-[65%] bg-[#F3F4F6] flex items-center justify-center">
            <svg className="w-24 h-24 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
               <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
            </svg>
          </div>
          
        </div>
      </div>
    </section>
  );
};
