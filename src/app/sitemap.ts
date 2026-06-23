import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://slspartner.ma'

const staticRoutes: MetadataRoute.Sitemap = [
  { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
  { url: `${baseUrl}/a-propos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  { url: `${baseUrl}/cas-d-usage`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: `${baseUrl}/services/consulting`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/services/3pl`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/services/formation`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let cmsRoutes: MetadataRoute.Sitemap = []

  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      where: { _status: { equals: 'published' } },
      depth: 0,
      limit: 500,
      select: { slug: true, updatedAt: true },
    })

    const staticUrls = staticRoutes.map(route => String(route.url));

    // SEO optimization: Filter out CMS pages that are already defined in staticRoutes
    // or match the 'home' slug to prevent duplicate sitemap entries.
    // This avoids confusing search engine crawlers with multiple identical URLs.
    cmsRoutes = docs
      .filter((doc) => {
        if (!doc.slug || doc.slug === '/' || doc.slug === 'home') return false;
        const docUrl = `${baseUrl}/${doc.slug}`;
        if (staticUrls.includes(docUrl)) return false;
        return true;
      })
      .map((doc) => ({
        url: `${baseUrl}/${doc.slug}`,
        lastModified: doc.updatedAt ? new Date(doc.updatedAt as string) : new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }))
  } catch {
    // CMS not ready — only static routes
  }

  return [...staticRoutes, ...cmsRoutes]
}
