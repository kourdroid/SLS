import React from 'react'
import Link from 'next/link'
import { getMediaAlt, getMediaUrl } from '@/lib/media'

type MediaLike = {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
}

type PartnerItem = {
  name: string
  logo: number | MediaLike | null
  url?: string | null
  id?: string | null
}

export const Partners = ({
  title,
  partners,
}: {
  title: string
  partners?: PartnerItem[] | null
}) => {
  const safePartners = partners ?? []

  return (
    <section className="py-20 bg-white" id="partenaires">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">{title}</h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {safePartners.map((partner, index) => {
            const media = typeof partner.logo === 'object' && partner.logo ? partner.logo : null
            const logoUrl = getMediaUrl(media)

            const content = (
              <div className="transition-transform duration-300 transform hover:scale-105">
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={getMediaAlt(media, `${partner.name} logo`)}
                    className="h-12 md:h-16 w-auto object-contain mix-blend-multiply"
                  />
                ) : null}
              </div>
            )

            if (partner.url) {
              return (
                <Link
                  key={partner.id || index}
                  href={partner.url}
                  className="inline-flex"
                  aria-label={partner.name}
                >
                  {content}
                </Link>
              )
            }

            return <div key={partner.id || index}>{content}</div>
          })}
        </div>
      </div>
    </section>
  )
}
