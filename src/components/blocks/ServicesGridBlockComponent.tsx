'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string; width?: number; height?: number }

type ServiceItem = {
  title: string
  tabLabel: string
  subtitle?: string | null
  description?: string | null
  highlights?: { text: string; id?: string | null }[] | null
  image?: MediaObject | null
  link?: string | null
  id?: string | null
}

interface ServicesGridBlockProps {
  heading: string
  subheading?: string | null
  services?: ServiceItem[] | null
}

export function ServicesGridBlockComponent({ heading, subheading, services }: ServicesGridBlockProps) {
  const [activeTabIndex, setActiveTabIndex] = useState(0)

  if (!services || services.length === 0) return null

  const activeService = services[activeTabIndex]

  return (
    <section id="services" className="flex flex-col">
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
                key={service.id || idx}
                onClick={() => setActiveTabIndex(idx)}
                className={`px-10 py-3 rounded-lg font-semibold text-sm transition-all duration-300 min-w-[140px] ${
                  activeTabIndex === idx
                    ? 'bg-[var(--color-primary)] text-[#1A1A1A] shadow-md'
                    : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                }`}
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
              {activeService.image?.url ? (
                <>
                  {/* SEO optimization: Fallback to an empty string for decorative/placeholder images to prevent screen reader noise and avoid indexing irrelevant images. */}
                  <Image
                    src={activeService.image.url}
                    alt={activeService.image.alt || ""}
                    fill
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </>
              ) : (
                <>
                  {/* SEO optimization: Empty string alt for generic fallback image. */}
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </>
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
                    <li key={item.id || idx} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[var(--color-primary)] shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-neutral-300 text-[15px]">{item.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeService.link && (
                <div>
                  <Link 
                    href={activeService.link} 
                    className="inline-flex items-center gap-3 text-[var(--color-primary)] font-medium text-[15px] hover:text-[#FFCD0E]/80 transition-colors group"
                  >
                    Voir le détails
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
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
