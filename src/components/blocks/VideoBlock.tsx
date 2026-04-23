import React from 'react'

const getPaddingTop = (ratio: string | null | undefined) => {
  if (ratio === '4:3') return '75%'
  if (ratio === '1:1') return '100%'
  return '56.25%'
}

export function VideoBlock({
  url,
  title,
  aspectRatio,
}: {
  url: string
  title?: string | null
  aspectRatio?: '16:9' | '4:3' | '1:1' | null
}) {
  const paddingTop = getPaddingTop(aspectRatio)

  return (
    <section className="py-16 bg-white">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        {title ? (
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6 text-center">{title}</h2>
        ) : null}
        <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden border border-neutral-100 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
          <div style={{ paddingTop }} />
          <iframe
            title={title || 'Video'}
            src={url}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </div>
    </section>
  )
}

export default VideoBlock
