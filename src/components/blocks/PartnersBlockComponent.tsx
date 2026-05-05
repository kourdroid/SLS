import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

type MediaObject = { url?: string | null; alt?: string; width?: number; height?: number }
type LogoItem = { logo?: MediaObject | null; name: string; url?: string | null }

interface PartnersBlockProps {
  heading?: string | null
  logos?: LogoItem[] | null
}

export function PartnersBlockComponent({ heading, logos }: PartnersBlockProps) {
  if (!logos || logos.length === 0) return null

  return (
    <section className="py-20 bg-white" id="partenaires">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        {heading && (
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">
              {heading}
            </h2>
          </div>
        )}

        {/* Logo Grid */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {logos.map((item, i) => {
            const innerContent = item.logo?.url ? (
              <img
                src={item.logo.url}
                alt={item.name}
                className="h-12 md:h-16 w-auto object-contain mix-blend-multiply"
              />
            ) : (
              <span className="text-xl font-bold text-neutral-800">{item.name}</span>
            )

            return item.url ? (
              <a 
                key={i} 
                href={item.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-transform duration-300 transform hover:scale-105 block"
              >
                {innerContent}
              </a>
            ) : (
              <div key={i} className="transition-transform duration-300 transform hover:scale-105">
                {innerContent}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
