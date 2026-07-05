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
  // SEO optimization: Return raw title so Next.js layout.tsx title.template can correctly append suffix without duplication
  const rawTitle = title ? title : undefined
  const formattedTitle = title ? `${title} | SLS Partner` : 'SLS Partner | Consulting & Supply Chain Casablanca'
  const finalDescription = description ?? 'Cabinet de conseil spécialisé en optimisation de la supply chain, logistique 3PL, et formation professionnelle au Maroc.'

  return {
    title: rawTitle,
    description: finalDescription,
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    // SEO optimization: Omit canonical URL when page is noIndex to avoid conflicting search engine directives
    alternates: (canonicalUrl && !noIndex) ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      type: 'website',
      title: formattedTitle, // OG and Twitter do not inherit Next.js layout title template automatically
      description: finalDescription,
      url: canonicalUrl ?? baseUrl,
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: formattedTitle,
      description: finalDescription,
      images: image ? [image] : [],
    },
  }
}
