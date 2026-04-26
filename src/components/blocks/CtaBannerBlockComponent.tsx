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
  secondaryButtonLabel,
  secondaryButtonLink,
}: CtaBannerBlockProps) {
  return (
    <section className="py-24 bg-[#1A1A1A] text-white">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold font-[&#39;Rubik&#39;] uppercase max-w-3xl mx-auto leading-tight">
          {heading}
        </h2>
        {description && (
          <p className="mt-6 text-white/60 max-w-2xl mx-auto text-lg">{description}</p>
        )}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {primaryButtonLabel && primaryButtonLink && (
            <Link
              href={primaryButtonLink}
              className="px-8 py-4 bg-[var(--color-primary)] text-[#1A1A1A] font-bold rounded-md hover:bg-[var(--color-primary)]/90 transition-all text-sm"
            >
              {primaryButtonLabel}
            </Link>
          )}
          {secondaryButtonLabel && secondaryButtonLink && (
            <Link
              href={secondaryButtonLink}
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-md hover:bg-white hover:text-[#1A1A1A] transition-all text-sm"
            >
              {secondaryButtonLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
