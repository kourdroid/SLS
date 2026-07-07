import Link from 'next/link'
import React from 'react'

interface CtaBannerBlockProps {
  description?: null | string
  heading: string
  primaryButtonLabel?: null | string
  primaryButtonLink?: null | string
  secondaryButtonLabel?: null | string
  secondaryButtonLink?: null | string
}

export function CtaBannerBlockComponent({
  description,
  heading,
  primaryButtonLabel,
  primaryButtonLink,
  secondaryButtonLabel, // keeping secondary button just in case though static only has one
  secondaryButtonLink,
}: CtaBannerBlockProps) {
  return (
    <section className="bg-[var(--color-primary)] py-20 lg:py-24" id="cta">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[var(--color-stone-900)] mb-6">
          {heading}
        </h2>
        
        {description && (
          <p className="text-[var(--color-stone-900)]/80 font-medium text-[15px] md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          {primaryButtonLabel && primaryButtonLink && (
            <Link 
              className="inline-block px-10 py-3.5 border-2 border-transparent bg-[var(--color-stone-900)] text-white font-medium text-base rounded-md hover:bg-[var(--color-stone-900)]/90 hover:-translate-y-0.5 active:translate-y-0 shadow-md transition-all duration-300"
              href={primaryButtonLink}
            >
              {primaryButtonLabel}
            </Link>
          )}
          {secondaryButtonLabel && secondaryButtonLink && (
            <Link
              className="inline-block px-10 py-3.5 border-2 border-[var(--color-stone-900)] bg-transparent text-[var(--color-stone-900)] font-medium text-base rounded-md hover:bg-[var(--color-stone-900)] hover:text-white transition-all duration-300"
              href={secondaryButtonLink}
            >
              {secondaryButtonLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
