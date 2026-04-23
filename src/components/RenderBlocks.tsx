import React from 'react'
import { Hero } from './Hero'
import { Partners } from './Partners'
import { CompanyShowcase } from './CompanyShowcase'
import { ServicesSection } from './ServicesSection'
import { Ecosystem } from './Ecosystem'
import { ServicesGrid } from './ServicesGrid'
import { UseCasesTestimonials } from './UseCasesTestimonials'
import { FAQ } from './FAQ'
import { CtaBanner } from './CtaBanner'
import { TextBlock as TextBlockComponent } from './blocks/TextBlock'
import { ImageBlock as ImageBlockComponent } from './blocks/ImageBlock'
import { VideoBlock as VideoBlockComponent } from './blocks/VideoBlock'
import { GalleryBlock as GalleryBlockComponent } from './blocks/GalleryBlock'
import { AccordionBlock as AccordionBlockComponent } from './blocks/AccordionBlock'
import type {
  CompanyShowcaseBlock,
  CtaBannerBlock,
  EcosystemBlock,
  FAQBlock,
  HeroBlock,
  ImageBlock,
  Page,
  PartnersBlock,
  TextBlock,
  VideoBlock,
  GalleryBlock,
  AccordionBlock,
  ServicesGridBlock,
  ServicesTabsBlock,
  TestimonialsBlock,
} from '@/payload-types'

type PageBlock = NonNullable<Page['hero']>[number] | NonNullable<Page['layout']>[number]

export const RenderBlocks = ({ blocks }: { blocks: PageBlock[] | null | undefined }) => {
  if (!blocks || !blocks.length) return null

  return (
    <>
      {blocks.map((block, i) => {
        const blockType = block.blockType as string

        switch (blockType) {
          case 'hero':
            return <Hero key={block.id || i} {...(block as HeroBlock)} />
          case 'text':
            return <TextBlockComponent key={block.id || i} {...(block as TextBlock)} />
          case 'image':
            return <ImageBlockComponent key={block.id || i} {...(block as ImageBlock)} />
          case 'video':
            return <VideoBlockComponent key={block.id || i} {...(block as VideoBlock)} />
          case 'gallery':
            return <GalleryBlockComponent key={block.id || i} {...(block as GalleryBlock)} />
          case 'accordion':
            return <AccordionBlockComponent key={block.id || i} {...(block as AccordionBlock)} />
          case 'partners':
            return <Partners key={block.id || i} {...(block as PartnersBlock)} />
          case 'companyShowcase':
            return <CompanyShowcase key={block.id || i} {...(block as CompanyShowcaseBlock)} />
          case 'servicesTabs':
            return <ServicesSection key={block.id || i} {...(block as ServicesTabsBlock)} />
          case 'ecosystem':
            return <Ecosystem key={block.id || i} {...(block as EcosystemBlock)} />
          case 'servicesGrid':
            return <ServicesGrid key={block.id || i} {...(block as ServicesGridBlock)} />
          case 'testimonials':
            return <UseCasesTestimonials key={block.id || i} {...(block as TestimonialsBlock)} />
          case 'faq':
            return <FAQ key={block.id || i} {...(block as FAQBlock)} />
          case 'ctaBanner':
            return <CtaBanner key={block.id || i} {...(block as CtaBannerBlock)} />
          case 'formBlock':
            return (
              <div key={block.id || i} className="py-24 text-center">
                FormBlock Placeholder
              </div>
            )
          // Add other mappings as they are refactored
          default:
            return (
              <div key={block.id || i} className="p-4 bg-red-100 text-red-800 border m-4 rounded">
                Unhandled block type: {blockType}
              </div>
            )
        }
      })}
    </>
  )
}
