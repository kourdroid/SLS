import React from 'react';
import Image from 'next/image';

interface EcosystemCard {
  title: string;
  description: string;
  image?: number | { url?: string | null } | null;
}

interface EcosystemProps {
  heading: string;
  cards?: EcosystemCard[] | null;
}

export const Ecosystem = ({ heading, cards }: EcosystemProps) => {
  // If no cards are provided, we'll fall back to empty array to avoid crashes.
  const safeCards = cards || [];

  // These classes define the exact CSS Grid placement for the 7 bento-box cards
  const layoutClasses = [
    "lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[400px]", // Card 0: Experts
    "lg:col-span-5 lg:col-start-4 lg:row-span-1 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]", // Card 1: Solutions Digitales
    "lg:col-span-4 lg:col-start-9 lg:row-span-1 lg:row-start-1 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]", // Card 2: AI
    "lg:col-span-5 lg:col-start-4 lg:row-span-1 lg:row-start-2 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]", // Card 3: Modulaires
    "lg:col-span-4 relative lg:col-start-9 lg:row-span-2 lg:row-start-2 bg-white rounded-xl p-8 flex flex-col shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden min-h-[400px]", // Card 4: Partenaires  
    "lg:col-span-5 lg:col-start-1 lg:row-span-1 lg:row-start-3 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden min-h-[200px]", // Card 5: KPI
    "lg:col-span-3 lg:col-start-6 lg:row-span-1 lg:row-start-3 bg-white rounded-xl p-8 flex flex-col justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 relative min-h-[200px]", // Card 6: Innovation
  ];

  return (
    <section className="bg-[#F9F9F9] py-24" id="ecosysteme">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] text-center mb-16">
          {heading}
        </h2>

        {/* 12-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(200px,auto)_minmax(200px,auto)_minmax(200px,auto)] gap-4 md:gap-6">
          
          {layoutClasses.map((className, index) => {
            const card = safeCards[index];
            if (!card) return null; // Wait for content
            const image = typeof card.image === 'object' && card.image ? card.image : null
            
            // Render rules specific to card index based on original design
            return (
              <div key={index} className={className}>
                {/* Specific Card Layout Logic for Images */}
                
                {index === 1 && image?.url && (
                   <div className="absolute top-1/2 -translate-y-1/2 right-[-20px] w-80 h-80 flex items-center justify-center transform rotate-[-5deg]">
                      <Image src={image.url} alt={card.title} width={2000} height={2000} />
                   </div>
                )}
                {index === 2 && image?.url && (
                   <div className="absolute -top-24 -right-24 w-96 h-96 flex items-center justify-center">
                      <Image src={image.url} alt={card.title} width={500} height={500} className='w-60 h-60 object-cover'/>
                   </div>
                )}
                {index === 3 && image?.url && (
                   <div className="absolute top-0 -left-6 w-80 z-0">
                      <Image src={image.url} alt={card.title} width={1000} height={1000} className='w-80' />
                   </div>
                )}
                {index === 4 && image?.url && (
                   <div className="absolute top-1/2 -translate-y-1/2 z-0">
                      <Image src={image.url} alt={card.title} width={1000} height={1000} className='w-full h-full object-cover' />
                   </div>
                )}
                {index === 5 && image?.url && (
                   <div className="absolute -top-6 -left-6 w-96 transform rotate-[-5deg]">
                      <Image src={image.url} alt={card.title} width={3000} height={3000} className='w-full h-full object-cover' />
                   </div>
                )}

                {/* Content Logic based on alignment in original design */}
                <div className={`relative z-10 ${index === 0 || index === 4 ? 'mt-auto text-center' : index === 3 || index === 5 ? 'w-[55%] ml-auto text-right' : index === 1 ? 'w-[60%]' : index === 2 ? 'w-[65%]' : ''}`}>
                  <h3 className="text-[#1A1A1A] font-bold text-[17px] mb-2 font-['Rubik']">{card.title}</h3>
                  <p className="text-[#9CA3AF] text-[13px] leading-relaxed font-['Rubik'] whitespace-pre-wrap">{card.description}</p>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};
