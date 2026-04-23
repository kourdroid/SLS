import React from 'react'
import Image from 'next/image'
import { getMediaUrl, getMediaAlt } from '@/lib/media'
import { Button } from './Button'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText } from './RichText'

interface CTAButton {
  label: string
  url: string
  variant?: 'primary' | 'secondary' | null
  id?: string | null
}

type HeroOverlay = {
  type: 'none' | 'solid' | 'gradient'
  opacity: number
  color?: string | null
  gradientFrom?: string | null
  gradientTo?: string | null
  gradientDirection?: 'toBottom' | 'toTop' | 'toRight' | 'toLeft' | null
} | null

type HeroLayout = {
  height: 'vh90' | 'vh100' | 'custom'
  customHeightPx?: number | null
  horizontalAlign: 'left' | 'center' | 'right'
  verticalAlign: 'top' | 'center' | 'bottom'
} | null

interface HeroProps {
  title: string
  subtitle: string
  titleRich?: SerializedEditorState | null
  subtitleRich?: SerializedEditorState | null
  backgroundImage?: number | { url?: string | null; alt?: string | null; width?: number | null; height?: number | null } | null
  overlay?: HeroOverlay
  layout?: HeroLayout
  ctaButtons?: CTAButton[] | null
}

export const Hero = ({
  title,
  subtitle,
  titleRich,
  subtitleRich,
  backgroundImage,
  overlay,
  layout,
  ctaButtons,
}: HeroProps) => {
  const media = typeof backgroundImage === 'object' && backgroundImage ? backgroundImage : null
  const bgUrl = getMediaUrl(media) || '/hero.png'
  const bgAlt = getMediaAlt(media, 'Hero background')

  const minHeightStyle =
    layout?.height === 'custom' && layout.customHeightPx ? { minHeight: layout.customHeightPx } : undefined

  const verticalAlignClass =
    layout?.verticalAlign === 'top'
      ? 'items-start'
      : layout?.verticalAlign === 'bottom'
        ? 'items-end'
        : 'items-center'

  const horizontalAlignClass =
    layout?.horizontalAlign === 'center'
      ? 'mx-auto text-center items-center'
      : layout?.horizontalAlign === 'right'
        ? 'ml-auto text-right items-end'
        : 'text-left items-start'

  const overlayElement =
    overlay?.type === 'none'
      ? null
      : overlay?.type === 'gradient'
        ? {
            style: {
              backgroundImage: `linear-gradient(${
                overlay.gradientDirection === 'toTop'
                  ? 'to top'
                  : overlay.gradientDirection === 'toRight'
                    ? 'to right'
                    : overlay.gradientDirection === 'toLeft'
                      ? 'to left'
                      : 'to bottom'
              }, ${overlay.gradientFrom || '#000000'}, ${overlay.gradientTo || '#000000'})`,
              opacity: typeof overlay.opacity === 'number' ? overlay.opacity : 0.6,
            },
          }
        : {
            style: {
              backgroundColor: overlay?.color || '#000000',
              opacity: typeof overlay?.opacity === 'number' ? overlay.opacity : 0.6,
            },
          }

  return (
    <section
      className={`relative w-full overflow-hidden ${layout?.height === 'vh100' ? 'min-h-screen' : 'min-h-[90vh]'} flex ${verticalAlignClass} pt-24`}
      style={minHeightStyle}
    >
      <Image
        src={bgUrl}
        alt={bgAlt}
        fill
        priority
        className="object-cover object-center z-0"
        sizes="100vw"
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChYYChomGx8fHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYfHyYf/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBEQACEQA/ALUABoB/2Q=="
      />

      {overlayElement ? (
        <div className="absolute inset-0 z-0 mix-blend-multiply" style={overlayElement.style} />
      ) : null}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-white to-transparent z-0" />

      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-10 w-full pt-12 pb-32">
        <div
          className={`max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 flex flex-col ${horizontalAlignClass}`}
        >
          <div className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold leading-[1.1] tracking-tight text-white whitespace-pre-wrap">
            {titleRich ? <RichText data={titleRich} className="whitespace-pre-wrap" /> : title}
          </div>

          <div className="text-lg md:text-xl text-white/90 leading-relaxed font-medium pb-6 pt-2 whitespace-pre-wrap">
            {subtitleRich ? <RichText data={subtitleRich} className="whitespace-pre-wrap" /> : subtitle}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {ctaButtons?.map((btn, index) => (
              <Button
                key={btn.id || index}
                href={btn.url}
                className={
                  (btn.variant || 'primary') === 'primary'
                    ? 'bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white font-bold px-8 py-3.5 rounded-md transition-all text-sm md:text-base border-none shadow-lg'
                    : 'bg-transparent border border-white text-white hover:bg-white/10 font-bold px-8 py-3.5 rounded-md transition-all text-sm md:text-base'
                }
              >
                {btn.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
