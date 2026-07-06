import type { Metadata } from 'next'

interface SEOProps {
  canonicalUrl?: string
  description?: string
  image?: string
  noIndex?: boolean
  title?: string
}

export function generateSeoMetadata({
  canonicalUrl,
  description,
  image,
  noIndex = false,
  title,
}: SEOProps = {}): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://slspartner.ma'
  const finalTitle = title ? `${title} | SLS Partner` : 'SLS Partner | Consulting & Supply Chain Casablanca'
  const finalDescription = description ?? 'Cabinet de conseil spécialisé en optimisation de la supply chain, logistique 3PL, et formation professionnelle au Maroc.'

  // SEO Optimization: Omitting canonical URLs on noindex pages avoids conflicting directives for search engines.
  return {
    alternates: (canonicalUrl && !noIndex) ? { canonical: canonicalUrl } : undefined,
    description: finalDescription,
    openGraph: {
      type: 'website',
      description: finalDescription,
      images: image ? [{ url: image }] : [],
      title: finalTitle,
      url: canonicalUrl ?? baseUrl,
    },
    robots: noIndex ? { follow: false, index: false } : { follow: true, index: true },
    title: finalTitle,
    twitter: {
      card: 'summary_large_image',
      description: finalDescription,
      images: image ? [image] : [],
      title: finalTitle,
    },
  }
}
