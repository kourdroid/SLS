import React from 'react'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string; width?: number; height?: number }
type LogoItem = { logo?: MediaObject | null; name: string; url?: string | null }

interface PartnersBlockProps {
  heading?: string | null
  logos?: LogoItem[] | null
}

export function PartnersBlockComponent({ heading, logos }: PartnersBlockProps) {
  if (!logos || logos.length === 0) return null

  return (
    <section className="py-12 bg-white border-y border-neutral-100">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        {heading && (
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-8">
            {heading}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {logos.map((item, i) =>
            item.logo?.url ? (
              <div key={i} className="opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                <Image
                  src={item.logo.url}
                  alt={item.name}
                  width={item.logo.width ?? 140}
                  height={item.logo.height ?? 50}
                  className="object-contain max-h-[50px] w-auto"
                />
              </div>
            ) : (
              <span key={i} className="text-sm font-semibold text-neutral-400">{item.name}</span>
            ),
          )}
        </div>
      </div>
    </section>
  )
}
