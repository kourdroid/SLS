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

  // The raw title string is used for the main metadata to avoid duplicate suffixes due to Next.js title.template.
  // We construct a full title for OpenGraph and Twitter, as they do not inherit the layout template automatically.
  const rawTitle = title ?? 'SLS Partner | Consulting & Supply Chain Casablanca'
  const ogTitle = title ? `${title} | SLS Partner` : 'SLS Partner | Consulting & Supply Chain Casablanca'
  const finalDescription = description ?? 'Cabinet de conseil spécialisé en optimisation de la supply chain, logistique 3PL, et formation professionnelle au Maroc.'

  return {
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    description: finalDescription,
    openGraph: {
      type: 'website',
      description: finalDescription,
      images: image ? [{ url: image }] : [],
      title: ogTitle,
      url: canonicalUrl ?? baseUrl,
    },
    robots: noIndex ? { follow: false, index: false } : { follow: true, index: true },
    title: rawTitle,
    twitter: {
      card: 'summary_large_image',
      description: finalDescription,
      images: image ? [image] : [],
      title: ogTitle,
    },
  }
}
