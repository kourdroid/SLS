import React from 'react';
import Image from 'next/image';

type MediaObject = { url?: string | null; alt?: string };

interface AboutDetailsBlockProps {
  heading: string;
  ceoSection?: {
    image?: MediaObject | null;
    name?: string | null;
    title?: string | null;
    quote?: string | null;
  } | null;
  companySection?: {
    videoThumbnail?: MediaObject | null;
    title?: string | null;
    description?: string | null;
  } | null;
}

export function AboutDetailsBlockComponent({ heading, ceoSection, companySection }: AboutDetailsBlockProps) {
  // Split description by newlines to render paragraphs
  const paragraphs = companySection?.description 
    ? companySection.description.split('\n').filter(p => p.trim() !== '')
    : [];

  return (
    <section className="bg-white py-24 pb-16 relative z-20">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-[32px] font-bold text-center text-[#1A1A1A] mb-16">
          {heading}
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: CEO Section (Approx 4/12 or 5/12 width) */}
          <div className="lg:col-span-4 xl:col-span-4 bg-[#1A1A1A] rounded-md p-8 sm:p-10 flex flex-col justify-center text-left shadow-lg h-full border border-[#1A1A1A]">
            <div className="w-full aspect-square mx-auto mb-6 rounded-md overflow-hidden bg-neutral-800 shrink-0 border border-neutral-700/50 relative">
               {ceoSection?.image?.url ? (
                 <Image 
                   src={ceoSection.image.url} 
                   alt={ceoSection.name || "CEO"} 
                   fill
                   className="object-cover grayscale opacity-90 contrast-125" 
                 />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-neutral-500">Image missing</div>
               )}
            </div>
            
            <h3 className="text-2xl lg:text-[28px] font-bold text-white mb-1 uppercase tracking-wider">
              {ceoSection?.name}
            </h3>
            <p className="text-[13px] text-neutral-400 mb-6 font-medium">
              {ceoSection?.title}
            </p>
            
            <div className="w-full h-px bg-neutral-600 mb-6" />
            
            <p className="text-[13.5px] text-neutral-300 leading-snug text-justify font-light flex-grow mb-8 whitespace-pre-line">
              {ceoSection?.quote}
            </p>
            
            <div className="flex justify-center items-center gap-2 mt-auto text-neutral-400">
               <span className="text-[12px] font-semibold tracking-wide">{ceoSection?.name}</span>
               {/* Microphone/Pin SVG Icon */}
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
               </svg>
            </div>
          </div>

          {/* Right Column: Company Section (Approx 8/12 width) */}
          <div className="lg:col-span-8 xl:col-span-8 flex flex-col h-full bg-white">
            <div className="relative w-full rounded-md md:rounded-xl overflow-hidden shadow-sm aspect-[16/9] mb-8 group cursor-pointer shrink-0">
              {companySection?.videoThumbnail?.url ? (
                <Image 
                  src={companySection.videoThumbnail.url} 
                  alt={companySection.title || "Video thumbnail"}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-neutral-200" />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/5 group-hover:bg-black/10 transition-colors duration-300">
                <div className="w-20 h-20 rounded-full border-[3px] border-white/80 flex items-center justify-center bg-transparent backdrop-blur-sm group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <svg className="w-10 h-10 ml-1.5 text-white/90" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>

            <h3 className="text-3xl md:text-[32px] font-bold text-[#1A1A1A] mb-6">
              {companySection?.title}
            </h3>
            
            <div className="space-y-6 text-[14px] md:text-[15px] font-medium text-neutral-800 leading-relaxed text-justify flex-grow">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
