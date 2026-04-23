import React from 'react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText } from '../RichText'

export function TextBlock({ content }: { content: SerializedEditorState }) {
  return (
    <section className="py-16 bg-white">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-[#1A1A1A]">
          <RichText data={content} />
        </div>
      </div>
    </section>
  )
}

export default TextBlock
