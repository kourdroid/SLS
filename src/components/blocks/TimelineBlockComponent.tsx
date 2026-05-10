import React from 'react'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string }
type TimelineEvent = { year: string; title: string; description?: string | null }

interface TimelineBlockProps {
  heading: string
  subheading?: string | null
  backgroundImage?: MediaObject | null
  backgroundOpacity?: number | null
  events?: TimelineEvent[] | null
}

export function TimelineBlockComponent({ heading, subheading, backgroundImage, backgroundOpacity, events }: TimelineBlockProps) {
  const hasBgImage = !!backgroundImage?.url;
  const bgOpacity = backgroundOpacity !== undefined && backgroundOpacity !== null ? backgroundOpacity : 80;

  return (
    <section className="relative py-24 bg-[#1A1A1A] overflow-hidden">
      {hasBgImage && backgroundImage?.url && (
        <div className="absolute inset-0 z-0">
          <Image 
            src={backgroundImage.url} 
            alt={backgroundImage.alt || "Background"} 
            fill 
            className="object-cover"
          />
          <div 
            className="absolute inset-0 bg-[#1A1A1A]" 
            style={{ opacity: bgOpacity / 100 }} 
          />
        </div>
      )}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          {subheading && <p className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-3">{subheading}</p>}
          <h2 className="text-3xl lg:text-4xl font-bold text-white font-[&#39;Rubik&#39;]">{heading}</h2>
        </div>
        {events && events.length > 0 && (
          <div className="relative">
            {/* The vertical line */}
            <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-px bg-white/30 md:-translate-x-1/2" />
            
            <div className="flex flex-col gap-12">
              {events.map((event, i) => (
                <div key={i} className={`flex flex-col md:flex-row gap-6 md:gap-0 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                  
                  {/* Year Pill Side */}
                  <div className={`md:w-1/2 flex items-center shrink-0 pl-[88px] md:pl-0 ${i % 2 === 0 ? 'md:justify-end md:pr-12' : 'md:justify-start md:pl-12'}`}>
                    <span className="bg-[#D1D1D1] text-[#1A1A1A] font-bold text-sm px-8 py-2 rounded-sm tracking-wider">
                      {event.year}
                    </span>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="absolute left-[35px] md:left-1/2 md:-translate-x-1/2 mt-1 md:mt-0 md:relative md:flex md:items-center md:justify-center w-[9px] h-[9px]">
                    <div className="w-[9px] h-[9px] rounded-full bg-transparent border-[1.5px] border-white/50" />
                  </div>
                  
                  {/* Content Side */}
                  <div className={`md:w-1/2 flex flex-col justify-center pl-[88px] md:pl-0 ${i % 2 === 0 ? 'md:pl-12 text-left' : 'md:pr-12 md:text-right'}`}>
                    <h3 className="font-bold text-white text-lg md:text-xl mb-2">{event.title}</h3>
                    {event.description && <p className="text-[#A3A3A3] text-[15px] leading-relaxed">{event.description}</p>}
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
