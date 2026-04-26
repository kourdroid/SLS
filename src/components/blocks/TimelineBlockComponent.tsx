import React from 'react'

type TimelineEvent = { year: string; title: string; description?: string | null }

interface TimelineBlockProps {
  heading: string
  subheading?: string | null
  events?: TimelineEvent[] | null
}

export function TimelineBlockComponent({ heading, subheading, events }: TimelineBlockProps) {
  return (
    <section className="py-24 bg-[#F7F7F7]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          {subheading && <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-3">{subheading}</p>}
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;]">{heading}</h2>
        </div>
        {events && events.length > 0 && (
          <div className="relative">
            <div className="absolute left-[88px] md:left-1/2 top-0 bottom-0 w-px bg-neutral-200" />
            <div className="flex flex-col gap-10">
              {events.map((event, i) => (
                <div key={i} className={`flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-20 md:w-1/2 shrink-0 ${i % 2 === 0 ? 'md:text-right md:pr-10' : 'md:pl-10'}`}>
                    <span className="text-2xl font-bold text-[var(--color-primary)] font-[&#39;Rubik&#39;]">{event.year}</span>
                  </div>
                  <div className="relative flex items-start">
                    <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-[#1A1A1A] border-2 border-[var(--color-primary)] mt-1.5 z-10" />
                  </div>
                  <div className={`flex-1 md:w-1/2 ${i % 2 === 0 ? 'md:pl-10' : 'md:pr-10'} pl-6 md:pl-10`}>
                    <h3 className="font-bold text-[#1A1A1A] mb-1">{event.title}</h3>
                    {event.description && <p className="text-neutral-500 text-sm leading-relaxed">{event.description}</p>}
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
