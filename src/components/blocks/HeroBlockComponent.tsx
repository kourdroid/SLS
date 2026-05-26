import React from 'react'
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
  const bgImageUrl = backgroundImage?.url || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop'
  
  const formattedHeading = heading.split('\n').map((line, i) => (
    <React.Fragment key={i}>
      {line}
      {i < heading.split('\n').length - 1 && <br />}
    </React.Fragment>
  ))

  const formattedSubtitle = subtitle?.split('\n').map((line, i) => (
    <React.Fragment key={i}>
      {line}
      {i < (subtitle?.split('\n').length || 0) - 1 && <br />}
    </React.Fragment>
  ))

  return (
    <section className="relative w-full overflow-hidden min-h-[90vh] flex items-center pt-24">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('${bgImageUrl}')`,
        }}
      />
      
      {/* Dark gradient overlay covering the whole image for readability */}
      <div className="absolute inset-0 z-0 bg-black/60 mix-blend-multiply" />

      {/* Bottom white gradient fade into the next section */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-white to-transparent z-0" />
      
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-10 w-full pt-12 pb-32">
        <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold leading-[1.1] tracking-tight text-white uppercase">
            {formattedHeading}
          </h1>
          
          {subtitle && (
            <p className="text-lg md:text-xl text-white/90 leading-relaxed font-medium pb-6 pt-2">
              {formattedSubtitle}
            </p>
          )}
          
          {/* Action Buttons */}
          {ctaButtons && ctaButtons.length > 0 && (
            <div className="flex flex-wrap items-center gap-4">
              {ctaButtons.map((btn, i) =>
                btn.variant === 'outline' ? (
                  <Link
                    key={i}
                    href={btn.link}
                    className="bg-transparent border border-white text-white hover:bg-white/10 font-bold px-8 py-3.5 rounded-md transition-all duration-300 text-sm md:text-base inline-block"
                  >
                    {btn.label}
                  </Link>
                ) : (
                  <Link
                    key={i}
                    href={btn.link}
                    className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-[#1A1A1A] font-bold px-8 py-3.5 rounded-md transition-all duration-300 text-sm md:text-base border-none shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 inline-block"
                  >
                    {btn.label}
                  </Link>
                ),
              )}
            </div>
          )}
          
        </div>
      </div>
    </section>
  )
}
