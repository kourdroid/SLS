import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type MediaObject = { alt?: string; height?: number; url?: null | string; width?: number }
type StatItem = { label: string; value: string }

interface CompanyShowcaseBlockProps {
  ctaLabel?: null | string
  ctaLink?: null | string
  description?: null | string
  heading: string
  image?: MediaObject | null
  stats?: null | StatItem[]
  subheading?: null | string
}

export function CompanyShowcaseBlockComponent({
  ctaLabel,
  ctaLink,
  description,
  heading,
  image,
  stats, // Keeping stats rendering if provided, although not in static
  subheading, // Unused in static, keeping for flexibility
}: CompanyShowcaseBlockProps) {

  // Process description to split by double newlines if it's plain text, 
  // or simple fallback. If it comes from rich text, we'd need a rich text renderer, 
  // but assuming it's a string based on the current interface.
  const paragraphs = description?.split('\n').filter(p => p.trim() !== '') || []

  return (
    <section className="bg-white pb-24" id="qui-sommes-nous">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Video/Image Thumbnail */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-lg aspect-video group cursor-pointer">
            <Image
              alt={image?.url ? (image?.alt ?? heading) : ""}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              fill
              src={image?.url || "https://images.unsplash.com/photo-1587293852726-0e1d163351ec?q=80&w=2070&auto=format&fit=crop"}
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors duration-300">
              <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center bg-white/20 backdrop-blur-sm text-[var(--color-primary)] group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-xl">
                <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">
              {heading}
            </h2>
            
            <div className="space-y-4 text-[15px] md:text-base text-[#1A1A1A]/80 leading-relaxed text-justify">
              {paragraphs.length > 0 ? (
                paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))
              ) : (
                <>
                  <p>
                    Forts de plus de 20 ans d'expérience dans la supply chain, nous accompagnons nos clients dans l'optimisation de leurs flux logistiques grâce à des solutions sur mesure, adaptées à leurs enjeux spécifiques.
                  </p>
                  <p>
                    Notre approche repose sur la précision, la rapidité et l'efficacité. En étroite collaboration avec nos partenaires, nous fluidifions les processus, réduisons les coûts opérationnels et améliorons la performance globale de la chaîne d'approvisionnement.
                  </p>
                  <p>
                    Grâce à notre expertise, nous aidons les entreprises à anticiper les évolutions du marché et à renforcer leur compétitivité, en garantissant une logistique fiable, agile et transparente.
                  </p>
                </>
              )}
            </div>

            {/* Optional Stats */}
            {stats && stats.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4">
                {stats.map((stat, i) => (
                  <div className="text-center p-4 bg-neutral-50 rounded-lg" key={i}>
                    <div className="text-2xl font-bold text-[#1A1A1A] font-['Rubik']">{stat.value}</div>
                    <div className="text-xs text-neutral-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            {(ctaLabel && ctaLink) && (
              <div className="pt-2">
                <Link 
                  className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold text-lg group"
                  href={ctaLink}
                >
                  {ctaLabel}
                  <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
