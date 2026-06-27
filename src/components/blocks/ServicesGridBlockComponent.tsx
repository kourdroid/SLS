'use client'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

type MediaObject = { alt?: string; height?: number; url?: null | string; width?: number }

type ServiceItem = {
  description?: null | string
  highlights?: { id?: null | string; text: string }[] | null
  id?: null | string
  image?: MediaObject | null
  link?: null | string
  subtitle?: null | string
  tabLabel: string
  title: string
}

interface ServicesGridBlockProps {
  heading: string
  services?: null | ServiceItem[]
  subheading?: null | string
}

export function ServicesGridBlockComponent({ heading, services, subheading }: ServicesGridBlockProps) {
  const [activeTabIndex, setActiveTabIndex] = useState(0)

  if (!services || services.length === 0) {return null}

  const activeService = services[activeTabIndex]

  return (
    <section className="flex flex-col" id="services">
      {/* Top White Section */}
      <div className="bg-white pt-20 pb-12 w-full">
        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-[32px] font-bold text-[#1A1A1A] mb-3">
            {heading}
          </h2>
          {subheading && (
            <p className="text-[#9CA3AF] text-[15px] mb-10 font-light">
              {subheading}
            </p>
          )}
          
          <div className="flex flex-wrap justify-center gap-4">
            {services.map((service, idx) => (
              <button
                className={`px-10 py-3 rounded-lg font-semibold text-sm transition-all duration-300 min-w-[140px] ${
                  activeTabIndex === idx
                    ? 'bg-[var(--color-primary)] text-[#1A1A1A] shadow-md'
                    : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                }`}
                key={service.id || idx}
                onClick={() => setActiveTabIndex(idx)}
              >
                {service.tabLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Dark Section */}
      <div className="bg-[#1A1A1A] w-full">
        {/* We use a grid that matches the container width for content, but the dark bg is full width */}
        <div className="container max-w-[var(--container-max-width)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Image (No padding, touches the edges of its grid cell) */}
            <div className="relative w-full h-full min-h-[400px] lg:min-h-[500px]">
              {/* SEO: Using alt="" or exact user-provided alt instead of fallback title text for decorative/placeholder images to prevent screen reader noise and incorrect indexing. */}
              {activeService.image?.url ? (
                <Image 
                  alt={activeService.image.alt || ""}
                  className="absolute inset-0 w-full h-full object-cover"
                  fill
                  src={activeService.image.url}
                />
              ) : (
                <img 
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                />
              )}
            </div>

            {/* Right Content */}
            <div className="px-8 py-16 lg:px-16 lg:py-24 flex flex-col justify-center text-white">
              
              <h3 className="text-[28px] lg:text-[32px] font-black tracking-wide mb-4 uppercase">
                {activeService.title}
              </h3>
              
              {/* Italic yellow subheading */}
              {activeService.subtitle && (
                <p className="text-[var(--color-primary)] italic text-lg mb-8 font-serif">
                  {activeService.subtitle}
                </p>
              )}
              
              {activeService.description && (
                <p className="text-neutral-300 text-[15px] leading-relaxed mb-10 max-w-[480px]">
                  {activeService.description}
                </p>
              )}

              {activeService.highlights && activeService.highlights.length > 0 && (
                <ul className="space-y-4 mb-12">
                  {activeService.highlights.map((item, idx) => (
                    <li className="flex items-center gap-3" key={item.id || idx}>
                      <svg className="w-5 h-5 text-[var(--color-primary)] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd" />
                      </svg>
                      <span className="text-neutral-300 text-[15px]">{item.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeService.link && (
                <div>
                  <Link 
                    className="inline-flex items-center gap-3 text-[var(--color-primary)] font-medium text-[15px] hover:text-[#FFCD0E]/80 transition-colors group"
                    href={activeService.link}
                  >
                    Voir le détails
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </Link>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
