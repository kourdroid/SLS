import type { Metadata } from 'next'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  noIndex?: boolean
  canonicalUrl?: string
}

export function generateSeoMetadata({
  title,
  description,
  image,
  noIndex = false,
  canonicalUrl,
}: SEOProps = {}): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://slspartner.ma'
  const finalTitle = title ? `${title} | SLS Partner` : 'SLS Partner | Consulting & Supply Chain Casablanca'
  const finalDescription = description ?? 'Cabinet de conseil spécialisé en optimisation de la supply chain, logistique 3PL, et formation professionnelle au Maroc.'

  return {
    // SEO optimization: Let Next.js use layout.tsx title.template to avoid duplicate suffixes (e.g. "Title | Brand | Brand")
    title: title ?? undefined,
    description: finalDescription,
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      type: 'website',
      title: finalTitle,
      description: finalDescription,
      url: canonicalUrl ?? baseUrl,
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: finalDescription,
      images: image ? [image] : [],
    },
  }
}
