import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

type MediaObject = { url?: string | null; alt?: string }
type ServiceItem = { title: string; description?: string | null; icon?: MediaObject | null; link?: string | null }

interface ServicesGridBlockProps {
  heading: string
  subheading?: string | null
  services?: ServiceItem[] | null
}

export function ServicesGridBlockComponent({ heading, subheading, services }: ServicesGridBlockProps) {
  return (
    <section className="py-24 bg-[#F7F7F7]">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          {subheading && (
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-3">
              {subheading}
            </p>
          )}
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;]">{heading}</h2>
        </div>
        {services && services.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 border border-neutral-100 hover:shadow-md transition-shadow group"
              >
                {service.icon?.url && (
                  <div className="w-12 h-12 mb-6">
                    <Image src={service.icon.url} alt={service.title} width={48} height={48} className="object-contain" />
                  </div>
                )}
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-3">{service.title}</h3>
                {service.description && (
                  <p className="text-neutral-500 text-sm leading-relaxed">{service.description}</p>
                )}
                {service.link && (
                  <Link
                    href={service.link}
                    className="inline-flex items-center gap-1 mt-4 text-xs font-semibold text-[var(--color-primary)] group-hover:gap-2 transition-all"
                  >
                    En savoir plus →
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
