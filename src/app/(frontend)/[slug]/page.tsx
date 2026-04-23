import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { notFound } from 'next/navigation'
import React from 'react'
import { RenderBlocks } from '@/components/RenderBlocks'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function DynamicCMSPage({ params }: PageProps) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: slug || 'index',
      },
    },
    depth: 2,
    limit: 1,
    overrideAccess: false,
  })

  const page = result.docs[0]

  if (!page) {
    return notFound()
  }

  return (
    <article className="min-h-screen bg-[#1A1A1A]">
      <RenderBlocks blocks={[...(page.hero ?? []), ...(page.layout ?? [])]} />
    </article>
  )
}
