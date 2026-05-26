'use client'
import React, { useState } from 'react';
import Image from 'next/image';

type MediaObject = { url?: string | null; alt?: string };

interface UseCaseGridBlockProps {
  heading: string;
  useCases?: {
    title: string;
    quote: string;
    image?: MediaObject | null;
  }[] | null;
}

export function UseCaseGridBlockComponent({ heading, useCases }: UseCaseGridBlockProps) {
  // Add a simple pagination logic to match the UI if needed
  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const cases = useCases || [];
  const totalPages = Math.ceil(cases.length / itemsPerPage);
  
  const currentCases = cases.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <section className="bg-[#F7F7F7] relative z-20 py-16 lg:py-24">
      <div className="w-full max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        {/* Title */}
        <div className="flex justify-center items-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-[40px] font-bold text-[#1D1D1B] font-['Rubik']">
            {heading}
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {currentCases.map((useCase, idx) => (
            <div 
              key={idx} 
              className="group relative flex flex-col w-full h-[580px] lg:h-[600px] rounded-[10px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-[#1D1D1B] border border-gray-200"
            >
              {/* Background Image */}
              <div className="absolute top-0 left-0 w-full h-[65%]">
                {useCase.image?.url ? (
                  <Image 
                    src={useCase.image.url} 
                    alt={useCase.title} 
                    fill
                    className="object-cover rounded-t-[10px] transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-neutral-800" />
                )}
              </div>

              {/* Overlay Gradient (smooth fade into dark bottom) */}
              <div 
                className="absolute inset-0 rounded-[10px]"
                style={{
                  background: 'linear-gradient(180deg, rgba(29, 29, 27, 0) 40%, #1D1D1B 65%)'
                }}
              />

              {/* Content box - pinned to bottom with flex layout for better spacing */}
              <div className="absolute inset-x-0 bottom-0 p-8 lg:p-10 flex flex-col items-start justify-end h-[50%]">
                <h3 className="text-white text-[28px] lg:text-[30px] font-bold font-['Rubik'] leading-tight mb-2">
                  Use case {(currentPage - 1) * itemsPerPage + idx + 1}
                </h3>
                <h4 className="text-[#FFCD0E] text-[22px] lg:text-[24px] font-['Rubik'] italic font-normal mb-4 leading-snug">
                  {useCase.title}
                </h4>
                <p className="text-white/70 text-[16px] xl:text-[17px] font-['Rubik'] font-normal leading-relaxed text-justify line-clamp-4">
                  {useCase.quote}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-5 mt-16 lg:mt-24">
            {Array.from({ length: totalPages }).map((_, i) => {
              const page = i + 1;
              const isActive = currentPage === page;
              return (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-full flex items-center justify-center shadow-[0px_2px_8px_rgba(0,0,0,0.11)] transition-all duration-300 group ${
                    isActive 
                      ? 'w-[55px] h-[55px] bg-white' 
                      : 'w-[48px] h-[48px] bg-[#C8C3C4]/50 hover:bg-white hover:w-[55px] hover:h-[55px]'
                  }`}
                >
                  <span className={`text-[#1D1D1B] font-['Rubik'] font-normal ${isActive ? 'text-[24px]' : 'text-[20px] group-hover:text-[24px]'}`}>
                    {page}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </section>
  );
}
