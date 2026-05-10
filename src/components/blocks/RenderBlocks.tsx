'use client'

import React from 'react'

// Block components
import { HeroBlockComponent } from './HeroBlockComponent'
import { PartnersBlockComponent } from './PartnersBlockComponent'
import { CompanyShowcaseBlockComponent } from './CompanyShowcaseBlockComponent'
import { ServicesGridBlockComponent } from './ServicesGridBlockComponent'
import { EcosystemBlockComponent } from './EcosystemBlockComponent'
import { TestimonialsBlockComponent } from './TestimonialsBlockComponent'
import { FAQBlockComponent } from './FAQBlockComponent'
import { CtaBannerBlockComponent } from './CtaBannerBlockComponent'
import { ContentBlockComponent } from './ContentBlockComponent'
import { WhySectionBlockComponent } from './WhySectionBlockComponent'
import { DomainsBlockComponent } from './DomainsBlockComponent'
import { MethodologyBlockComponent } from './MethodologyBlockComponent'
import { TimelineBlockComponent } from './TimelineBlockComponent'
import { StatsBlockComponent } from './StatsBlockComponent'
import { ContactBlockComponent } from './ContactBlockComponent'
import { AboutDetailsBlockComponent } from './AboutDetailsBlockComponent'
import { OurAdnBlockComponent } from './OurAdnBlockComponent'
import { UseCaseGridBlockComponent } from './UseCaseGridBlockComponent'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const blockComponents: Record<string, React.ComponentType<any>> = {
  heroBlock: HeroBlockComponent,
  partnersBlock: PartnersBlockComponent,
  companyShowcaseBlock: CompanyShowcaseBlockComponent,
  servicesGridBlock: ServicesGridBlockComponent,
  ecosystemBlock: EcosystemBlockComponent,
  testimonialsBlock: TestimonialsBlockComponent,
  faqBlock: FAQBlockComponent,
  ctaBannerBlock: CtaBannerBlockComponent,
  contentBlock: ContentBlockComponent,
  whySectionBlock: WhySectionBlockComponent,
  domainsBlock: DomainsBlockComponent,
  methodologyBlock: MethodologyBlockComponent,
  timelineBlock: TimelineBlockComponent,
  statsBlock: StatsBlockComponent,
  contactBlock: ContactBlockComponent,
  aboutDetailsBlock: AboutDetailsBlockComponent,
  ourAdnBlock: OurAdnBlockComponent,
  useCaseGridBlock: UseCaseGridBlockComponent,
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
