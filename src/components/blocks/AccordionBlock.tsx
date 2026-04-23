'use client'

import React, { useCallback, useState } from 'react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText } from '../RichText'

type AccordionItem = {
  question: string
  answer: SerializedEditorState
  id?: string | null
}

export function AccordionBlock({
  heading,
  items,
}: {
  heading?: string | null
  items?: AccordionItem[] | null
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const safeItems = items ?? []

  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }, [])

  return (
    <section className="py-24 bg-[#F9F9F9]">
      <div className="container max-w-5xl mx-auto px-6 lg:px-12">
        <div className="bg-white rounded-[2rem] p-8 md:p-16 lg:p-20 shadow-[0_4px_40px_rgba(0,0,0,0.03)] border border-neutral-100">
          {heading ? (
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-[32px] font-bold text-[#1A1A1A] mb-3">{heading}</h2>
            </div>
          ) : null}

          <div className="space-y-4">
            {safeItems.map((item, index) => (
              <div
                key={item.id || index}
                className="border border-neutral-100 rounded-xl overflow-hidden bg-white hover:border-neutral-200 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center bg-transparent focus:outline-none"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-[15px] text-[#1A1A1A] pr-8">{item.question}</span>
                  <span className="shrink-0 text-neutral-400">
                    <svg
                      className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-[800px] opacity-100 pb-5 px-6' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="text-[#6B7280] text-[14px] leading-relaxed">
                    <RichText data={item.answer} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AccordionBlock
