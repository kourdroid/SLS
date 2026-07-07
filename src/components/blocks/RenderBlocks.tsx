'use client'

import React from 'react'
import dynamic from 'next/dynamic'

// Block components lazy loaded for client-side performance
// Reduces the initial JS bundle size by loading block components only when they are needed
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const blockComponents: Record<string, React.ComponentType<any>> = {
  heroBlock: dynamic(() => import('./HeroBlockComponent').then(m => m.HeroBlockComponent)),
  partnersBlock: dynamic(() => import('./PartnersBlockComponent').then(m => m.PartnersBlockComponent)),
  companyShowcaseBlock: dynamic(() => import('./CompanyShowcaseBlockComponent').then(m => m.CompanyShowcaseBlockComponent)),
  servicesGridBlock: dynamic(() => import('./ServicesGridBlockComponent').then(m => m.ServicesGridBlockComponent)),
  ecosystemBlock: dynamic(() => import('./EcosystemBlockComponent').then(m => m.EcosystemBlockComponent)),
  testimonialsBlock: dynamic(() => import('./TestimonialsBlockComponent').then(m => m.TestimonialsBlockComponent)),
  faqBlock: dynamic(() => import('./FAQBlockComponent').then(m => m.FAQBlockComponent)),
  ctaBannerBlock: dynamic(() => import('./CtaBannerBlockComponent').then(m => m.CtaBannerBlockComponent)),
  contentBlock: dynamic(() => import('./ContentBlockComponent').then(m => m.ContentBlockComponent)),
  whySectionBlock: dynamic(() => import('./WhySectionBlockComponent').then(m => m.WhySectionBlockComponent)),
  domainsBlock: dynamic(() => import('./DomainsBlockComponent').then(m => m.DomainsBlockComponent)),
  methodologyBlock: dynamic(() => import('./MethodologyBlockComponent').then(m => m.MethodologyBlockComponent)),
  timelineBlock: dynamic(() => import('./TimelineBlockComponent').then(m => m.TimelineBlockComponent)),
  statsBlock: dynamic(() => import('./StatsBlockComponent').then(m => m.StatsBlockComponent)),
  contactBlock: dynamic(() => import('./ContactBlockComponent').then(m => m.ContactBlockComponent)),
  aboutDetailsBlock: dynamic(() => import('./AboutDetailsBlockComponent').then(m => m.AboutDetailsBlockComponent)),
  ourAdnBlock: dynamic(() => import('./OurAdnBlockComponent').then(m => m.OurAdnBlockComponent)),
  useCaseGridBlock: dynamic(() => import('./UseCaseGridBlockComponent').then(m => m.UseCaseGridBlockComponent)),
}

type Block = {
  blockType: string
  id?: string | null
  [key: string]: unknown
}

interface RenderBlocksProps {
  blocks: Block[] | null | undefined
}

export function RenderBlocks({ blocks }: RenderBlocksProps) {
  if (!blocks || blocks.length === 0) return null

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
