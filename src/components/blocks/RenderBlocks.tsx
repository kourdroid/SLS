'use client'

import dynamic from 'next/dynamic'
import React from 'react'

// Block components
const HeroBlockComponent = dynamic(() => import('./HeroBlockComponent').then(mod => mod.HeroBlockComponent))
const PartnersBlockComponent = dynamic(() => import('./PartnersBlockComponent').then(mod => mod.PartnersBlockComponent))
const CompanyShowcaseBlockComponent = dynamic(() => import('./CompanyShowcaseBlockComponent').then(mod => mod.CompanyShowcaseBlockComponent))
const ServicesGridBlockComponent = dynamic(() => import('./ServicesGridBlockComponent').then(mod => mod.ServicesGridBlockComponent))
const EcosystemBlockComponent = dynamic(() => import('./EcosystemBlockComponent').then(mod => mod.EcosystemBlockComponent))
const TestimonialsBlockComponent = dynamic(() => import('./TestimonialsBlockComponent').then(mod => mod.TestimonialsBlockComponent))
const FAQBlockComponent = dynamic(() => import('./FAQBlockComponent').then(mod => mod.FAQBlockComponent))
const CtaBannerBlockComponent = dynamic(() => import('./CtaBannerBlockComponent').then(mod => mod.CtaBannerBlockComponent))
const ContentBlockComponent = dynamic(() => import('./ContentBlockComponent').then(mod => mod.ContentBlockComponent))
const WhySectionBlockComponent = dynamic(() => import('./WhySectionBlockComponent').then(mod => mod.WhySectionBlockComponent))
const DomainsBlockComponent = dynamic(() => import('./DomainsBlockComponent').then(mod => mod.DomainsBlockComponent))
const MethodologyBlockComponent = dynamic(() => import('./MethodologyBlockComponent').then(mod => mod.MethodologyBlockComponent))
const TimelineBlockComponent = dynamic(() => import('./TimelineBlockComponent').then(mod => mod.TimelineBlockComponent))
const StatsBlockComponent = dynamic(() => import('./StatsBlockComponent').then(mod => mod.StatsBlockComponent))
const ContactBlockComponent = dynamic(() => import('./ContactBlockComponent').then(mod => mod.ContactBlockComponent))
const AboutDetailsBlockComponent = dynamic(() => import('./AboutDetailsBlockComponent').then(mod => mod.AboutDetailsBlockComponent))
const OurAdnBlockComponent = dynamic(() => import('./OurAdnBlockComponent').then(mod => mod.OurAdnBlockComponent))
const UseCaseGridBlockComponent = dynamic(() => import('./UseCaseGridBlockComponent').then(mod => mod.UseCaseGridBlockComponent))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const blockComponents: Record<string, React.ComponentType<any>> = {
  aboutDetailsBlock: AboutDetailsBlockComponent,
  companyShowcaseBlock: CompanyShowcaseBlockComponent,
  contactBlock: ContactBlockComponent,
  contentBlock: ContentBlockComponent,
  ctaBannerBlock: CtaBannerBlockComponent,
  domainsBlock: DomainsBlockComponent,
  ecosystemBlock: EcosystemBlockComponent,
  faqBlock: FAQBlockComponent,
  heroBlock: HeroBlockComponent,
  methodologyBlock: MethodologyBlockComponent,
  ourAdnBlock: OurAdnBlockComponent,
  partnersBlock: PartnersBlockComponent,
  servicesGridBlock: ServicesGridBlockComponent,
  statsBlock: StatsBlockComponent,
  testimonialsBlock: TestimonialsBlockComponent,
  timelineBlock: TimelineBlockComponent,
  useCaseGridBlock: UseCaseGridBlockComponent,
  whySectionBlock: WhySectionBlockComponent,
}

type Block = {
  [key: string]: unknown
  blockType: string
  id?: null | string
}

interface RenderBlocksProps {
  blocks: Block[] | null | undefined
}

export function RenderBlocks({ blocks }: RenderBlocksProps) {
  if (!blocks || blocks.length === 0) {return null}

  return (
    <>
      {/* ⚡ Bolt: Using next/dynamic for block components lazy-loads them on demand, reducing the initial client JS bundle size by only including components used on the current page */}
      {blocks.map((block, i) => {
        const Component = blockComponents[block.blockType]
        if (!Component) {
          if (process.env.NODE_ENV === 'development') {
            console.warn(`[RenderBlocks] Unknown block type: "${block.blockType}"`)
          }
          return null
        }
        return <Component key={block.id ?? `block-${i}`} {...block} />
      })}
    </>
  )
}
