import React from 'react'
import Image from 'next/image'
import { getMediaAlt, getMediaUrl } from '@/lib/media'

type MediaLike = {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
}

type GalleryItem = {
  image: number | MediaLike | null
  caption?: string | null
  id?: string | null
}

export function GalleryBlock({
  images,
  columns,
  gap,
}: {
  images?: GalleryItem[] | null
  columns?: '2' | '3' | '4' | null
  gap?: number | null
}) {
  const safeImages = images ?? []
  const cols = columns === '2' ? 2 : columns === '4' ? 4 : 3
  const spacing = typeof gap === 'number' ? gap : 16

  return (
    <section className="py-16 bg-white">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div
          className="grid"
          style={{
            gap: spacing,
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          }}
        >
          {safeImages.map((item, idx) => {
            const media = typeof item.image === 'object' && item.image ? item.image : null
            const url = getMediaUrl(media)
            if (!url) return null

            return (
              <figure key={item.id || idx} className="relative overflow-hidden rounded-xl border border-neutral-100">
                <div className="relative w-full aspect-square">
                  <Image src={url} alt={getMediaAlt(media, item.caption || 'Gallery image')} fill className="object-cover" />
                </div>
                {item.caption ? (
                  <figcaption className="px-3 py-2 text-xs text-[#6B7280]">{item.caption}</figcaption>
                ) : null}
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default GalleryBlock
