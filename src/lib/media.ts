interface Media {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
  mimeType?: string | null
}

interface MediaProps {
  media: Media | null | undefined
  width?: number
  height?: number
  quality?: number
}

export function getMediaUrl(media: Media | null | undefined): string | null {
  if (!media?.url) return null
  return media.url
}

export function getMediaAlt(media: Media | null | undefined, fallback?: string): string {
  return media?.alt || fallback || ''
}

export function getMediaDimensions(
  media: Media | null | undefined,
): { width: number; height: number } | null {
  if (!media?.width || !media?.height) return null
  return { width: media.width, height: media.height }
}

export function isImage(media: Media | null | undefined): boolean {
  return media?.mimeType?.startsWith('image/') ?? false
}

export function getOptimizedImageProps({
  media,
  width = 1200,
  height = 630,
  quality = 85,
}: MediaProps): {
  src: string | null
  alt: string
  width: number
  height: number
  quality: number
} {
  return {
    src: getMediaUrl(media),
    alt: getMediaAlt(media),
    width: media?.width || width,
    height: media?.height || height,
    quality,
  }
}

export function buildSrcSet(media: Media | null | undefined): string | null {
  if (!media?.url) return null

  const baseUrl = media.url
  const widths = [640, 750, 828, 1080, 1200, 1920, 2048]

  return widths.map((w) => `${baseUrl}?w=${w} ${w}w`).join(', ')
}
