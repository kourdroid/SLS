import { getPayload } from 'payload'
import config from '@payload-config'
import type { Page } from '@/payload-types'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { generateSeoMetadata } from '@/lib/seo/metadata'

import { Hero } from '@/components/Hero';
import { Partners } from '@/components/Partners';
import { CompanyShowcase } from '@/components/CompanyShowcase';
import { ServicesSection } from '@/components/ServicesSection';
import { Ecosystem } from '@/components/Ecosystem';
import { UseCasesTestimonials } from '@/components/UseCasesTestimonials';
import { FAQ } from '@/components/FAQ';
import { CtaBanner } from '@/components/CtaBanner';

async function getHomePage(): Promise<Page | null> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      where: {
        or: [
          { slug: { equals: '/' } },
          { slug: { equals: 'index' } }
        ]
      },
      depth: 2,
      limit: 1,
    })
    return (docs[0] as Page) ?? null
  } catch {
    return null
  }
}

export async function generateMetadata() {
  const page = await getHomePage()

  if (page) {
    const meta = page.meta as { title?: string; description?: string; noIndex?: boolean; image?: { url: string } } | undefined
    return generateSeoMetadata({
      title: meta?.title ?? page.title,
      description: meta?.description ?? undefined,
      image: meta?.image?.url ?? undefined,
      noIndex: meta?.noIndex ?? false,
      canonicalUrl: 'https://slspartner.ma/',
    })
  }

  return generateSeoMetadata({
    title: 'Expert en Optimisation Logistique & Supply Chain',
    description: 'Cabinet de conseil spécialisé dans l\'optimisation de la supply chain, logistique, solutions 3PL, et digitalisation des processus.',
    canonicalUrl: 'https://slspartner.ma/',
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
