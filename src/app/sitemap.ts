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

    // Extract static route paths to filter them out of CMS routes to prevent duplicates
    const staticPaths = staticRoutes.map(route => {
      // route.url is either the baseUrl (for '/') or `${baseUrl}/path`
      return route.url === baseUrl ? '/' : route.url.replace(`${baseUrl}/`, '')
    })
    // Add 'home' to the static paths since it's the slug used for the root '/'
    staticPaths.push('home')

    cmsRoutes = docs
      .filter((doc) => doc.slug && !staticPaths.includes(doc.slug))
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
