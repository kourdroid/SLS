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

  // SEO optimization: Filter out CMS slugs that match already statically defined routes
  // (e.g. 'home', 'a-propos') to prevent duplicate sitemap entries, which can confuse crawlers
  const staticUrls = new Set(staticRoutes.map((route) => String(route.url)))

  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      where: { _status: { equals: 'published' } },
      depth: 0,
      limit: 500,
      select: { slug: true, updatedAt: true },
    })

    cmsRoutes = docs
      .filter((doc) => doc.slug && doc.slug !== '/' && doc.slug !== 'home')
      .map((doc) => ({
        url: `${baseUrl}/${doc.slug}`,
        lastModified: doc.updatedAt ? new Date(doc.updatedAt as string) : new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }))
      .filter((route) => !staticUrls.has(String(route.url)))
  } catch {
    // CMS not ready — only static routes
  }

  return [...staticRoutes, ...cmsRoutes]
}
