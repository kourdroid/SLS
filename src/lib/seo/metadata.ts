import type { Metadata } from 'next'

interface SEOProps {
  canonicalUrl?: string
  description?: string
  image?: string
  noIndex?: boolean
  title?: string
}

// SEO optimization: generateSeoMetadata separates the raw `title` from OpenGraph/Twitter titles.
// The main title only returns the specific string (e.g. "Consulting") because src/app/(frontend)/layout.tsx
// applies a Next.js `title.template` ("%s | SLS Partner"). Returning the raw string prevents
// duplicate brand names in the final <title> tag. OpenGraph and Twitter ignore layout templates,
// so we explicitly append the brand name to `finalSocialTitle` for those.
export function generateSeoMetadata({
  canonicalUrl,
  description,
  image,
  noIndex = false,
  title,
}: SEOProps = {}): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://slspartner.ma'
  const finalSocialTitle = title ? `${title} | SLS Partner` : 'SLS Partner | Consulting & Supply Chain Casablanca'
  const finalDescription = description ?? 'Cabinet de conseil spécialisé en optimisation de la supply chain, logistique 3PL, et formation professionnelle au Maroc.'

  return {
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    description: finalDescription,
    openGraph: {
      type: 'website',
      description: finalDescription,
      images: image ? [{ url: image }] : [],
      title: finalSocialTitle,
      url: canonicalUrl ?? baseUrl,
    },
    robots: noIndex ? { follow: false, index: false } : { follow: true, index: true },
    title: title ? title : 'SLS Partner | Consulting & Supply Chain Casablanca',
    twitter: {
      card: 'summary_large_image',
      description: finalDescription,
      images: image ? [image] : [],
      title: finalSocialTitle,
    },
  }
}
