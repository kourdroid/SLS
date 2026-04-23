import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface ServiceItem {
  title: string;
  description: string;
  link: string;
  icon?: number | { url?: string | null } | null;
  id?: string | null;
}

interface ServicesGridProps {
  heading?: string;
  services?: ServiceItem[] | null;
}

export const ServicesGrid = ({ heading, services = [] }: ServicesGridProps) => {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        {heading && (
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] text-center mb-16">
            {heading}
          </h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services?.map((service, index) => (
            <div 
              key={service.id || index} 
              className="bg-white p-10 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-neutral-100 group flex flex-col h-full hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all duration-300"
            >
              {typeof service.icon === 'object' && service.icon?.url && (
                <div className="mb-6 w-12 h-12 relative opacity-80 group-hover:opacity-100 transition-opacity">
                  <Image src={service.icon.url} alt={service.title} fill className="object-contain" />
                </div>
              )}
              <h3 className="text-2xl font-bold mb-4 text-[#1A1A1A] group-hover:text-[var(--color-primary)] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#666666] mb-8 flex-grow leading-relaxed whitespace-pre-wrap">
                {service.description}
              </p>
              
              <Link 
                href={service.link || '#'}
                className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold uppercase tracking-wide text-sm hover:gap-3 transition-all"
              >
                En savoir plus
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
