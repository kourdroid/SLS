import React from 'react'
import Link from 'next/link'

interface CtaBannerBlockProps {
  heading: string
  description?: string | null
  primaryButtonLabel?: string | null
  primaryButtonLink?: string | null
  secondaryButtonLabel?: string | null
  secondaryButtonLink?: string | null
}

export function CtaBannerBlockComponent({
  heading,
  description,
  primaryButtonLabel,
  primaryButtonLink,
  secondaryButtonLabel, // keeping secondary button just in case though static only has one
  secondaryButtonLink,
}: CtaBannerBlockProps) {
  return (
    <section className="bg-[var(--color-primary)] py-20 lg:py-24" id="cta">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-white mb-6">
          {heading}
        </h2>
        
        {description && (
          <p className="text-white/90 text-[15px] md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          {primaryButtonLabel && primaryButtonLink && (
            <Link 
              href={primaryButtonLink} 
              className="inline-block px-10 py-3.5 border-2 border-white text-white font-medium text-base rounded-md hover:bg-white hover:text-[var(--color-primary)] transition-colors duration-300"
            >
              {primaryButtonLabel}
            </Link>
          )}
          {secondaryButtonLabel && secondaryButtonLink && (
            <Link
              href={secondaryButtonLink}
              className="inline-block px-10 py-3.5 border-2 border-transparent bg-white text-[var(--color-primary)] font-medium text-base rounded-md hover:bg-neutral-100 transition-colors duration-300"
            >
              {secondaryButtonLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
