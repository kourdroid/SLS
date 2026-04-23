import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { notFound } from 'next/navigation'
import React from 'react'
import { RenderBlocks } from '@/components/RenderBlocks'
import { RefreshRouteOnSave } from '@/components/live-preview/RefreshRouteOnSave'

interface PageProps {
  params: Promise<{
    id: string
  }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function PreviewPageByID({ params, searchParams }: PageProps) {
  const { id } = await params
  const sp = await searchParams

  const secret = typeof sp.secret === 'string' ? sp.secret : ''
  if (!process.env.PAYLOAD_LIVE_PREVIEW_SECRET || secret !== process.env.PAYLOAD_LIVE_PREVIEW_SECRET) {
    return notFound()
  }

  const payload = await getPayload({ config: configPromise })

  const page = await payload.findByID({
    collection: 'pages',
    id,
    depth: 2,
    draft: true,
    overrideAccess: false,
  })

  if (!page) return notFound()

  return (
    <article className="min-h-screen bg-[#1A1A1A]">
      <RefreshRouteOnSave />
      <RenderBlocks blocks={[...(page.hero ?? []), ...(page.layout ?? [])]} />
    </article>
  )
}

