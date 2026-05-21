import type { Page } from '@/payload-types'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { CompanyShowcase } from '@/components/CompanyShowcase';
import { CtaBanner } from '@/components/CtaBanner';
import { Ecosystem } from '@/components/Ecosystem';
import { FAQ } from '@/components/FAQ';
import { Hero } from '@/components/Hero';
import { Partners } from '@/components/Partners';
import { ServicesSection } from '@/components/ServicesSection';
import { UseCasesTestimonials } from '@/components/UseCasesTestimonials';
import { generateSeoMetadata } from '@/lib/seo/metadata'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

const getHomePage = cache(async (): Promise<null | Page> => {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      depth: 2,
      limit: 1,
      where: {
        slug: { equals: 'home' },
      },
    })
    return (docs[0]) ?? null
  } catch {
    return null
  }
})

export async function generateMetadata() {
  const page = await getHomePage()

  if (page) {
    const meta = page.meta as { description?: string; image?: { url: string }; noIndex?: boolean; title?: string } | undefined
    return generateSeoMetadata({
      canonicalUrl: 'https://slspartner.ma/',
      description: meta?.description ?? undefined,
      image: meta?.image?.url ?? undefined,
      noIndex: meta?.noIndex ?? false,
      title: meta?.title ?? page.title,
    })
  }

  return generateSeoMetadata({
    canonicalUrl: 'https://slspartner.ma/',
    description: 'Cabinet de conseil spécialisé dans l\'optimisation de la supply chain, logistique, solutions 3PL, et digitalisation des processus.',
    title: 'Expert en Optimisation Logistique & Supply Chain',
  })
}

import { RefreshRouteOnSave } from '@/components/RefreshRouteOnSave';

export default async function HomePage() {
  const page = await getHomePage()

  // If CMS page exists, render it
  if (page && page.layout && page.layout.length > 0) {
    return (
      <main className="min-h-screen font-sans">
        <RefreshRouteOnSave />
        <RenderBlocks blocks={(page.layout ?? []) as Parameters<typeof RenderBlocks>[0]['blocks']} />
      </main>
    )
  }

  // Fallback to static for initial setup before DB is seeded
  return (
    <main className="min-h-screen font-sans">
      <Hero />
      <Partners />
      <CompanyShowcase />
      <ServicesSection />
      <Ecosystem />
      <UseCasesTestimonials />
      <FAQ />
      <CtaBanner />
    </main>
  );
}

export const revalidate = 60
