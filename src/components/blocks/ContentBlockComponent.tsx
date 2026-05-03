import React from 'react'
import type { Page } from '@/payload-types'

type BlockType = Extract<NonNullable<Page['layout']>[number], { blockType: 'contentBlock' }>

export function ContentBlockComponent(props: BlockType) {
  const { heading, content, layout } = props

  return (
    <section className="py-20 bg-white">
      <div
        className={[
          'container mx-auto px-4 lg:px-12',
          layout === 'centered' ? 'max-w-4xl' : 'max-w-[var(--container-max-width)]',
        ].join(' ')}
      >
        {heading && (
          <h2 className="text-3xl font-bold font-['Rubik'] text-[#1A1A1A] mb-8">
            {heading}
          </h2>
        )}
        <div className="prose prose-lg prose-neutral max-w-none">
          {/* Note: In a real implementation, you'd use a Lexical or RichText renderer here.
              For now, we'll render the raw content or a placeholder since we haven't
              configured the lexical renderer package yet. */}
          {content ? (
            <div dangerouslySetInnerHTML={{ __html: JSON.stringify(content) }} />
          ) : null}
        </div>
      </div>
    </section>
  )
}
