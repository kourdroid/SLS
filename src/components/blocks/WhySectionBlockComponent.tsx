import React from 'react'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string }
type WhyItem = { title: string; description?: string | null; icon?: MediaObject | null }

interface WhySectionBlockProps {
  heading: string
  subheading?: string | null
  image?: MediaObject | null
  items?: WhyItem[] | null
}

export function WhySectionBlockComponent({ heading, subheading, image, items }: WhySectionBlockProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            {subheading && (
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-3">{subheading}</p>
            )}
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;] mb-10">{heading}</h2>
            {items && items.length > 0 && (
              <div className="flex flex-col gap-6">
                {items.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                      {item.icon?.url ? (
                        <Image src={item.icon.url} alt={item.title} width={20} height={20} className="object-contain" />
                      ) : (
                        <span className="text-[var(--color-primary)] font-bold text-sm">{i + 1}</span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1A1A1A] mb-1">{item.title}</h3>
                      {item.description && <p className="text-neutral-500 text-sm leading-relaxed">{item.description}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {image?.url && (
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src={image.url} alt={heading} fill className="object-cover" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
