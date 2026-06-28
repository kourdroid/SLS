import Link from 'next/link'
import React from 'react'

type MediaObject = { alt?: string; url?: null | string }
type Testimonial = { 
  author: string; 
  avatar?: MediaObject | null; 
  company?: null | string;
  quote: string;
  rating?: null | number
  role?: null | string;
}

interface TestimonialsBlockProps {
  heading: string
  subheading?: null | string
  testimonials?: null | Testimonial[]
}

export function TestimonialsBlockComponent({ heading, subheading, testimonials }: TestimonialsBlockProps) {
  if (!testimonials || testimonials.length === 0) {return null}

  return (
    <section className="relative w-full pb-24" id="use-cases">
      {/* Background Split */}
      <div className="absolute top-0 left-0 w-full h-[60%] lg:h-[70%] bg-[#1A1A1A] z-0" />
      <div className="absolute bottom-0 left-0 w-full h-[40%] lg:h-[30%] bg-[#F9F9F9] z-0" />
      
      <div className="relative z-10 w-full pt-20">
        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-[32px] font-bold text-white mb-4">
              {heading}
            </h2>
            {subheading && (
              <p className="text-[#9CA3AF] text-[15px] font-light max-w-2xl mx-auto leading-relaxed">
                {subheading}
              </p>
            )}
          </div>

          {/* Link Container */}
          <div className="mt-8 text-center md:text-left">
            <Link 
              className="inline-flex items-center text-[#FFCD0E] font-medium hover:text-white transition-colors group"
              href="/cas-d-usage"
            >
              En savoir plus
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="1.5"/>
                <path d="M11 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Horizontal Scrollable Container */}
        <div className="w-full overflow-hidden">
          <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative">
             <div className="flex overflow-x-auto gap-6 sm:gap-8 snap-x snap-mandatory pb-8 pt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
               {testimonials.map((t, i) => (
                 <div 
                   className="shrink-0 w-[300px] md:w-[340px] xl:w-[360px] h-[480px] relative rounded-2xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.15)] snap-start group border border-white/5 cursor-pointer isolate"
                   key={i}
                 >
                   {/* Background Image Cover */}
                   <img 
                     alt={t.avatar?.url ? (t.avatar.alt || t.author) : ""}
                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 z-0"
                     src={t.avatar?.url || 'https://images.unsplash.com/photo-1586528116311-ad8ed7c80a30?q=80&w=2070&auto=format&fit=crop'}
                   />
                   
                   {/* Heavy Dark Gradient Overlay */}
                   <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/90 to-[#1A1A1A]/30 z-10 transition-opacity duration-300 pointer-events-none" />

                   {/* Content Anchored to Bottom */}
                   <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col justify-end h-full pointer-events-none">
                     <h3 className="text-white font-bold text-xl mb-1 tracking-tight">
                       {t.author}
                     </h3>
                     {(t.role || t.company) && (
                       <p className="text-[var(--color-primary)] italic text-[15px] mb-4 font-serif">
                         {[t.role, t.company].filter(Boolean).join(' · ')}
                       </p>
                     )}
                     <p className="text-[#9CA3AF] text-[13px] leading-relaxed text-justify">
                       &ldquo;{t.quote}&rdquo;
                     </p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
