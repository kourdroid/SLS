import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import type { Page } from '@/payload-types'
import { generateSeoMetadata } from '@/lib/seo/metadata'

type Props = {
  params: Promise<{ slug: string }>
}

async function getPage(slug: string): Promise<Page | null> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      depth: 2,
      limit: 1,
    })
    return (docs[0] as Page) ?? null
  } catch {
    return null
  }
}

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      where: { _status: { equals: 'published' } },
      depth: 0,
      limit: 200,
      select: { slug: true },
    })
    return docs
      .filter((doc) => doc.slug && doc.slug !== '/' && doc.slug !== 'home')
      .map((doc) => ({ slug: doc.slug as string }))
  } catch {
    return []
  }
}

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) return { title: 'Page introuvable | SLS Partner' }

  const meta = page.meta as { title?: string; description?: string; noIndex?: boolean; image?: { url: string } } | undefined
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://slspartner.ma'
  const canonical = `${baseUrl}/${slug}`

  return generateSeoMetadata({
    title: meta?.title ?? page.title,
    description: meta?.description ?? undefined,
    image: meta?.image?.url ?? undefined,
    noIndex: meta?.noIndex ?? false,
    canonicalUrl: canonical,
  })
}

import { RefreshRouteOnSave } from '@/components/RefreshRouteOnSave';

export default async function DynamicPage({ params }: Props) {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) notFound()

  return (
    <main className="flex flex-col min-h-screen">
      <RefreshRouteOnSave />
      <RenderBlocks blocks={(page.layout ?? []) as Parameters<typeof RenderBlocks>[0]['blocks']} />
    </main>
  )
}

/** Revalidate CMS pages every 60 seconds (ISR) */
export const revalidate = 60
