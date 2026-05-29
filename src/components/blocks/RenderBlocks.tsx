'use client'

import dynamic from 'next/dynamic'
import React from 'react'

// ⚡ Bolt Optimization: Dynamic imports for code splitting
// This prevents the entire block component library from being bundled into the main
// client JavaScript payload. By using next/dynamic, we only load the JavaScript
// for the blocks that are actually rendered on the current page, significantly
// reducing the initial load time and TBT (Total Blocking Time).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const blockComponents: Record<string, React.ComponentType<any>> = {
  aboutDetailsBlock: dynamic(() => import('./AboutDetailsBlockComponent').then((m) => m.AboutDetailsBlockComponent)),
  companyShowcaseBlock: dynamic(() => import('./CompanyShowcaseBlockComponent').then((m) => m.CompanyShowcaseBlockComponent)),
  contactBlock: dynamic(() => import('./ContactBlockComponent').then((m) => m.ContactBlockComponent)),
  contentBlock: dynamic(() => import('./ContentBlockComponent').then((m) => m.ContentBlockComponent)),
  ctaBannerBlock: dynamic(() => import('./CtaBannerBlockComponent').then((m) => m.CtaBannerBlockComponent)),
  domainsBlock: dynamic(() => import('./DomainsBlockComponent').then((m) => m.DomainsBlockComponent)),
  ecosystemBlock: dynamic(() => import('./EcosystemBlockComponent').then((m) => m.EcosystemBlockComponent)),
  faqBlock: dynamic(() => import('./FAQBlockComponent').then((m) => m.FAQBlockComponent)),
  heroBlock: dynamic(() => import('./HeroBlockComponent').then((m) => m.HeroBlockComponent)),
  methodologyBlock: dynamic(() => import('./MethodologyBlockComponent').then((m) => m.MethodologyBlockComponent)),
  ourAdnBlock: dynamic(() => import('./OurAdnBlockComponent').then((m) => m.OurAdnBlockComponent)),
  partnersBlock: dynamic(() => import('./PartnersBlockComponent').then((m) => m.PartnersBlockComponent)),
  servicesGridBlock: dynamic(() => import('./ServicesGridBlockComponent').then((m) => m.ServicesGridBlockComponent)),
  statsBlock: dynamic(() => import('./StatsBlockComponent').then((m) => m.StatsBlockComponent)),
  testimonialsBlock: dynamic(() => import('./TestimonialsBlockComponent').then((m) => m.TestimonialsBlockComponent)),
  timelineBlock: dynamic(() => import('./TimelineBlockComponent').then((m) => m.TimelineBlockComponent)),
  useCaseGridBlock: dynamic(() => import('./UseCaseGridBlockComponent').then((m) => m.UseCaseGridBlockComponent)),
  whySectionBlock: dynamic(() => import('./WhySectionBlockComponent').then((m) => m.WhySectionBlockComponent)),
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
