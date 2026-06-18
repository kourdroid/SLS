'use client'

import dynamic from 'next/dynamic'
import React from 'react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const blockComponents: Record<string, React.ComponentType<any>> = {
  aboutDetailsBlock: dynamic(() => import('./AboutDetailsBlockComponent').then((mod) => mod.AboutDetailsBlockComponent)),
  companyShowcaseBlock: dynamic(() => import('./CompanyShowcaseBlockComponent').then((mod) => mod.CompanyShowcaseBlockComponent)),
  contactBlock: dynamic(() => import('./ContactBlockComponent').then((mod) => mod.ContactBlockComponent)),
  contentBlock: dynamic(() => import('./ContentBlockComponent').then((mod) => mod.ContentBlockComponent)),
  ctaBannerBlock: dynamic(() => import('./CtaBannerBlockComponent').then((mod) => mod.CtaBannerBlockComponent)),
  domainsBlock: dynamic(() => import('./DomainsBlockComponent').then((mod) => mod.DomainsBlockComponent)),
  ecosystemBlock: dynamic(() => import('./EcosystemBlockComponent').then((mod) => mod.EcosystemBlockComponent)),
  faqBlock: dynamic(() => import('./FAQBlockComponent').then((mod) => mod.FAQBlockComponent)),
  heroBlock: dynamic(() => import('./HeroBlockComponent').then((mod) => mod.HeroBlockComponent)),
  methodologyBlock: dynamic(() => import('./MethodologyBlockComponent').then((mod) => mod.MethodologyBlockComponent)),
  ourAdnBlock: dynamic(() => import('./OurAdnBlockComponent').then((mod) => mod.OurAdnBlockComponent)),
  partnersBlock: dynamic(() => import('./PartnersBlockComponent').then((mod) => mod.PartnersBlockComponent)),
  servicesGridBlock: dynamic(() => import('./ServicesGridBlockComponent').then((mod) => mod.ServicesGridBlockComponent)),
  statsBlock: dynamic(() => import('./StatsBlockComponent').then((mod) => mod.StatsBlockComponent)),
  testimonialsBlock: dynamic(() => import('./TestimonialsBlockComponent').then((mod) => mod.TestimonialsBlockComponent)),
  timelineBlock: dynamic(() => import('./TimelineBlockComponent').then((mod) => mod.TimelineBlockComponent)),
  useCaseGridBlock: dynamic(() => import('./UseCaseGridBlockComponent').then((mod) => mod.UseCaseGridBlockComponent)),
  whySectionBlock: dynamic(() => import('./WhySectionBlockComponent').then((mod) => mod.WhySectionBlockComponent)),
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
