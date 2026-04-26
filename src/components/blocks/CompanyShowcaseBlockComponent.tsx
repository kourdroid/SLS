import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

type MediaObject = { url?: string | null; alt?: string; width?: number; height?: number }
type StatItem = { value: string; label: string }

interface CompanyShowcaseBlockProps {
  heading: string
  subheading?: string | null
  description?: string | null
  image?: MediaObject | null
  stats?: StatItem[] | null
  ctaLabel?: string | null
  ctaLink?: string | null
}

export function CompanyShowcaseBlockComponent({
  heading,
  subheading,
  description,
  image,
  stats,
  ctaLabel,
  ctaLink,
}: CompanyShowcaseBlockProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            {subheading && (
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-4">
                {subheading}
              </p>
            )}
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;] leading-tight mb-6">
              {heading}
            </h2>
            {description && (
              <p className="text-neutral-500 leading-relaxed mb-8">{description}</p>
            )}
            {stats && stats.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center p-4 bg-neutral-50 rounded-lg">
                    <div className="text-2xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;]">{stat.value}</div>
                    <div className="text-xs text-neutral-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
            {ctaLabel && ctaLink && (
              <Link
                href={ctaLink}
                className="inline-flex items-center gap-2 bg-[var(--color-primary)] text-[#1A1A1A] font-bold px-6 py-3 rounded-md text-sm hover:bg-[var(--color-primary)]/90 transition-colors"
              >
                {ctaLabel}
              </Link>
            )}
          </div>
          {image?.url && (
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src={image.url}
                alt={image.alt ?? heading}
                fill
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
