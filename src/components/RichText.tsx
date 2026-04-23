import React from 'react'
import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

export function RichText({
  data,
  className,
}: {
  data: SerializedEditorState
  className?: string
}) {
  return <PayloadRichText data={data} className={className} />
}

export default RichText
