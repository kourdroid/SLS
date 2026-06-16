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

// SEO optimization: Prevent duplicate entries in sitemap by filtering out CMS slugs that match hardcoded static routes.
const staticPaths = new Set(
  staticRoutes.map((route) => {
    // Extract the path by removing the baseUrl
    const urlString = String(route.url)
    return urlString.replace(baseUrl, '').replace(/^\//, '')
  }).filter(Boolean)
)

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

    cmsRoutes = docs
      .filter((doc) => {
        if (!doc.slug || doc.slug === '/' || doc.slug === 'home') {return false}
        if (staticPaths.has(doc.slug)) {return false}
        return true
      })
      .map((doc) => ({
        changeFrequency: 'weekly' as const,
        lastModified: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
        priority: 0.7,
        url: `${baseUrl}/${doc.slug}`,
      }))
  } catch {
    // CMS not ready — only static routes
  }

  return [...staticRoutes, ...cmsRoutes]
}
