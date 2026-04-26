import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

type MediaObject = { url?: string | null; alt?: string; width?: number; height?: number }
type CtaButton = { label: string; link: string; variant?: 'primary' | 'outline' }

interface HeroBlockProps {
  heading: string
  subtitle?: string | null
  backgroundImage?: MediaObject | null
  ctaButtons?: CtaButton[] | null
}

export function HeroBlockComponent({ heading, subtitle, backgroundImage, ctaButtons }: HeroBlockProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#1A1A1A]">
      {backgroundImage?.url && (
        <Image
          src={backgroundImage.url}
          alt={backgroundImage.alt ?? ''}
          fill
          className="object-cover opacity-30"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A]/80 via-[#1A1A1A]/60 to-transparent" />

      <div className="relative z-10 max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 py-32">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-[&#39;Rubik&#39;] uppercase leading-tight max-w-4xl">
          {heading}
        </h1>
        {subtitle && (
          <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">{subtitle}</p>
        )}
        {ctaButtons && ctaButtons.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-4">
            {ctaButtons.map((btn, i) =>
              btn.variant === 'outline' ? (
                <Link
                  key={i}
                  href={btn.link}
                  className="px-8 py-3 rounded-md border-2 border-white text-white font-bold text-sm hover:bg-white hover:text-[#1A1A1A] transition-all"
                >
                  {btn.label}
                </Link>
              ) : (
                <Link
                  key={i}
                  href={btn.link}
                  className="px-8 py-3 rounded-md bg-[var(--color-primary)] text-[#1A1A1A] font-bold text-sm hover:bg-[var(--color-primary)]/90 transition-all"
                >
                  {btn.label}
                </Link>
              ),
            )}
          </div>
        )}
      </div>
    </section>
  )
}
