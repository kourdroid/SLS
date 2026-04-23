import React from 'react'
import Link from 'next/link'
import { getMediaAlt, getMediaUrl } from '@/lib/media'

type MediaLike = {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
}

type CompanyShowcaseProps = {
  heading: string
  videoThumbnail: number | MediaLike | null
  videoUrl?: string | null
  paragraphs?: { text: string; id?: string | null }[] | null
  cta: { label: string; url: string }
}

export const CompanyShowcase = ({
  heading,
  videoThumbnail,
  videoUrl,
  paragraphs,
  cta,
}: CompanyShowcaseProps) => {
  const media = typeof videoThumbnail === 'object' && videoThumbnail ? videoThumbnail : null
  const thumbUrl =
    getMediaUrl(media) ||
    'https://images.unsplash.com/photo-1587293852726-0e1d163351ec?q=80&w=2070&auto=format&fit=crop'
  const safeParagraphs = paragraphs ?? []

  const thumb = (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-lg aspect-video group cursor-pointer">
      <img
        src={thumbUrl}
        alt={getMediaAlt(media, 'SLS Partner Video')}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors duration-300">
        <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center bg-white/20 backdrop-blur-sm text-[var(--color-primary)] group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-xl">
          <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </div>
  )

  return (
    <section className="bg-white pb-24" id="qui-sommes-nous">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {videoUrl ? (
            <a href={videoUrl} target="_blank" rel="noreferrer" aria-label={heading}>
              {thumb}
            </a>
          ) : (
            thumb
          )}

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">{heading}</h2>

            <div className="space-y-4 text-[15px] md:text-base text-[#1A1A1A]/80 leading-relaxed text-justify">
              {safeParagraphs.map((p, idx) => (
                <p key={p.id || idx}>{p.text}</p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={cta.url}
                className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold text-lg group"
              >
                {cta.label}
                <svg
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
