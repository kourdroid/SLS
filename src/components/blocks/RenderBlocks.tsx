'use client'

import dynamic from 'next/dynamic'
import React from 'react'

// Block components
const HeroBlockComponent = dynamic(() => import('./HeroBlockComponent').then(m => m.HeroBlockComponent))
const PartnersBlockComponent = dynamic(() => import('./PartnersBlockComponent').then(m => m.PartnersBlockComponent))
const CompanyShowcaseBlockComponent = dynamic(() => import('./CompanyShowcaseBlockComponent').then(m => m.CompanyShowcaseBlockComponent))
const ServicesGridBlockComponent = dynamic(() => import('./ServicesGridBlockComponent').then(m => m.ServicesGridBlockComponent))
const EcosystemBlockComponent = dynamic(() => import('./EcosystemBlockComponent').then(m => m.EcosystemBlockComponent))
const TestimonialsBlockComponent = dynamic(() => import('./TestimonialsBlockComponent').then(m => m.TestimonialsBlockComponent))
const FAQBlockComponent = dynamic(() => import('./FAQBlockComponent').then(m => m.FAQBlockComponent))
const CtaBannerBlockComponent = dynamic(() => import('./CtaBannerBlockComponent').then(m => m.CtaBannerBlockComponent))
const ContentBlockComponent = dynamic(() => import('./ContentBlockComponent').then(m => m.ContentBlockComponent))
const WhySectionBlockComponent = dynamic(() => import('./WhySectionBlockComponent').then(m => m.WhySectionBlockComponent))
const DomainsBlockComponent = dynamic(() => import('./DomainsBlockComponent').then(m => m.DomainsBlockComponent))
const MethodologyBlockComponent = dynamic(() => import('./MethodologyBlockComponent').then(m => m.MethodologyBlockComponent))
const TimelineBlockComponent = dynamic(() => import('./TimelineBlockComponent').then(m => m.TimelineBlockComponent))
const StatsBlockComponent = dynamic(() => import('./StatsBlockComponent').then(m => m.StatsBlockComponent))
const ContactBlockComponent = dynamic(() => import('./ContactBlockComponent').then(m => m.ContactBlockComponent))
const AboutDetailsBlockComponent = dynamic(() => import('./AboutDetailsBlockComponent').then(m => m.AboutDetailsBlockComponent))
const OurAdnBlockComponent = dynamic(() => import('./OurAdnBlockComponent').then(m => m.OurAdnBlockComponent))
const UseCaseGridBlockComponent = dynamic(() => import('./UseCaseGridBlockComponent').then(m => m.UseCaseGridBlockComponent))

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

  // ⚡ Bolt Performance Optimization:
  // By using next/dynamic to lazy-load the block components above, Next.js will automatically
  // code-split these components. This means the client only downloads the JavaScript for the
  // specific blocks that are actually present in the `blocks` array for the current page,
  // rather than downloading the entire component library on every page load.
  return (
    <>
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
