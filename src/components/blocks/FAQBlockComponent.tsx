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

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  if (!items || items.length === 0) return null

  return (
    <section className="bg-[#F9F9F9] py-24" id="faq">
      <div className="container max-w-5xl mx-auto px-6 lg:px-12">
        <div className="bg-white rounded-[2rem] p-8 md:p-16 lg:p-20 shadow-[0_4px_40px_rgba(0,0,0,0.03)] border border-neutral-100">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-[32px] font-bold text-[#1A1A1A] mb-3">
              {heading}
            </h2>
            {subheading && (
              <p className="text-[#9CA3AF] text-[15px]">
                {subheading}
              </p>
            )}
          </div>

          <div className="space-y-4">
            {items.map((item, index) => (
              <div 
                key={index} 
                className="border border-neutral-100 rounded-xl overflow-hidden bg-white hover:border-neutral-200 transition-colors duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center bg-transparent focus:outline-none"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-[15px] text-[#1A1A1A] pr-8">
                    {item.question}
                  </span>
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
                
                {/* Expandable Content */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-[500px] opacity-100 pb-5 px-6' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-[#6B7280] text-[14px] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
