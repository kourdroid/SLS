import React from 'react'
import Image from 'next/image'
import { getMediaAlt, getMediaUrl } from '@/lib/media'

type MediaLike = {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
}

export function ImageBlock({
  image,
  caption,
  alignment,
}: {
  image: number | MediaLike | null
  caption?: string | null
  alignment?: 'left' | 'center' | 'right' | null
}) {
  const media = typeof image === 'object' && image ? image : null
  const url = getMediaUrl(media)

  if (!url) return null

  const justify =
    alignment === 'left' ? 'justify-start' : alignment === 'right' ? 'justify-end' : 'justify-center'

  return (
    <section className="py-16 bg-white">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className={`flex ${justify}`}>
          <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-neutral-100 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
            <Image src={url} alt={getMediaAlt(media, caption || 'Image')} fill className="object-cover" />
          </div>
        </div>
        {caption ? (
          <div className="mt-4 text-center text-sm text-[#6B7280]">{caption}</div>
        ) : null}
      </div>
    </section>
  )
}

export default ImageBlock
