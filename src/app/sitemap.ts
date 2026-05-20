import type { MetadataRoute } from 'next'

import config from '@payload-config'
import { getPayload } from 'payload'

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://slspartner.ma'

const staticRoutes: MetadataRoute.Sitemap = [
  { changeFrequency: 'weekly', lastModified: new Date(), priority: 1.0, url: baseUrl },
  { changeFrequency: 'monthly', lastModified: new Date(), priority: 0.8, url: `${baseUrl}/a-propos` },
  { changeFrequency: 'monthly', lastModified: new Date(), priority: 0.9, url: `${baseUrl}/contact` },
  { changeFrequency: 'monthly', lastModified: new Date(), priority: 0.7, url: `${baseUrl}/cas-d-usage` },
  { changeFrequency: 'monthly', lastModified: new Date(), priority: 0.8, url: `${baseUrl}/services/consulting` },
  { changeFrequency: 'monthly', lastModified: new Date(), priority: 0.8, url: `${baseUrl}/services/3pl` },
  { changeFrequency: 'monthly', lastModified: new Date(), priority: 0.8, url: `${baseUrl}/services/formation` },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let cmsRoutes: MetadataRoute.Sitemap = []

  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      depth: 0,
      limit: 500,
      select: { slug: true, updatedAt: true },
      where: { _status: { equals: 'published' } },
    })

    // SEO Optimization: Active filtering of CMS-generated route slugs prevents
    // duplicate entries (e.g. 'home' or slugs matching static routes) which avoids URL competition in search indexes.
    const staticUrls = new Set(staticRoutes.map((route) => route.url))

    cmsRoutes = docs
      .filter((doc) => doc.slug && doc.slug !== '/' && doc.slug !== 'home')
      .map((doc) => ({
        changeFrequency: 'weekly' as const,
        lastModified: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
        priority: 0.7,
        url: `${baseUrl}/${doc.slug}`,
      }))
      .filter((route) => !staticUrls.has(route.url))
  } catch {
    // CMS not ready — only static routes
  }

  return [...staticRoutes, ...cmsRoutes]
}
