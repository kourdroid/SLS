'use client'

import React, { useState } from 'react'

type FAQItem = { question: string; answer: string }

interface FAQBlockProps {
  heading: string
  subheading?: string | null
  items?: FAQItem[] | null
}

export function FAQBlockComponent({ heading, subheading, items }: FAQBlockProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (!items || items.length === 0) return null

  return (
    <section className="py-24 bg-[#F7F7F7]">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          {subheading && (
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-3">{subheading}</p>
          )}
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;]">{heading}</h2>
        </div>
        <div className="flex flex-col gap-3">
          {items.map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
              <button
                id={`faq-${i}`}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-semibold text-[#1A1A1A] hover:text-[var(--color-primary)] transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span className="text-sm">{item.question}</span>
                <span className={`shrink-0 transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
              {openIndex === i && (
                <div id={`faq-answer-${i}`} className="px-6 pb-5 text-neutral-500 text-sm leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
