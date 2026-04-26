import React from 'react'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string }
type Testimonial = { quote: string; author: string; role?: string | null; company?: string | null; avatar?: MediaObject | null; rating?: number | null }

interface TestimonialsBlockProps {
  heading: string
  subheading?: string | null
  testimonials?: Testimonial[] | null
}

export function TestimonialsBlockComponent({ heading, subheading, testimonials }: TestimonialsBlockProps) {
  if (!testimonials || testimonials.length === 0) return null

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          {subheading && (
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-3">{subheading}</p>
          )}
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;]">{heading}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-[#F7F7F7] rounded-xl p-8 flex flex-col gap-5">
              {t.rating && (
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-[var(--color-primary)]">★</span>
                  ))}
                </div>
              )}
              <blockquote className="text-sm text-neutral-600 leading-relaxed italic flex-grow">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-200">
                {t.avatar?.url ? (
                  <Image src={t.avatar.url} alt={t.author} width={40} height={40} className="rounded-full object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {t.author.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-[#1A1A1A]">{t.author}</p>
                  {(t.role || t.company) && (
                    <p className="text-xs text-neutral-400">
                      {[t.role, t.company].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
