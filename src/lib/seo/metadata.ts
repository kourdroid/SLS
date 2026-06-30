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

  // SEO Optimization: For the top-level title, we strictly return the raw `title` (or let it be undefined).
  // Next.js will automatically apply the `title.template` from layout.tsx (e.g., "%s | SLS Partner").
  // If we returned a fallback string here, Next.js would incorrectly append the template to the fallback as well.
  // We keep `finalTitle` manually suffixed for OpenGraph and Twitter, as they do not inherit the Next.js template.
  return {
    title: title,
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
