import React from 'react'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string }
type DomainItem = { title: string; description?: string | null; icon?: MediaObject | null; color?: string | null }

interface DomainsBlockProps {
  heading: string
  subheading?: string | null
  domains?: DomainItem[] | null
}

export function DomainsBlockComponent({ heading, subheading, domains }: DomainsBlockProps) {
  return (
    <section className="py-24 bg-[#F7F7F7]">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          {subheading && <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-3">{subheading}</p>}
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;]">{heading}</h2>
        </div>
        {domains && domains.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {domains.map((domain, i) => (
              <div key={i} className="bg-white rounded-xl p-8 border border-neutral-100 hover:shadow-md transition-shadow flex gap-5">
                {domain.icon?.url && (
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: domain.color ? `${domain.color}15` : 'transparent' }}>
                    <Image src={domain.icon.url} alt={domain.title} width={32} height={32} className="object-contain" />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-[#1A1A1A] mb-2">{domain.title}</h3>
                  {domain.description && <p className="text-neutral-500 text-sm leading-relaxed">{domain.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
