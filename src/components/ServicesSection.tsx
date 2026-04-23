'use client'
import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { getMediaAlt, getMediaUrl } from '@/lib/media'

type MediaLike = {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
}

type ServicesTab = {
  key: 'consulting' | '3pl' | 'formations'
  tabLabel: string
  image: number | MediaLike | null
  title: string
  subtitle: string
  description: string
  bullets?: { text: string; id?: string | null }[] | null
  link: { label: string; url: string }
  id?: string | null
}

type ServicesSectionProps = {
  heading: string
  subheading: string
  tabs?: ServicesTab[] | null
}

export const ServicesSection = ({ heading, subheading, tabs }: ServicesSectionProps) => {
  const safeTabs = useMemo(() => tabs ?? [], [tabs])
  const firstKey = safeTabs[0]?.key ?? 'consulting'
  const [activeTab, setActiveTab] = useState<string>(firstKey)

  const active = safeTabs.find((t) => t.key === activeTab) ?? safeTabs[0]
  const imageMedia = typeof active?.image === 'object' && active?.image ? active.image : null
  const imageUrl =
    getMediaUrl(imageMedia) ||
    'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'

  return (
    <section id="services" className="flex flex-col">
      {/* Top White Section */}
      <div className="bg-white pt-20 pb-12 w-full">
        <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-[32px] font-bold text-[#1A1A1A] mb-3">{heading}</h2>
          <p className="text-[#9CA3AF] text-[15px] mb-10 font-light">{subheading}</p>

          <div className="flex flex-wrap justify-center gap-4">
            {safeTabs.map((tab) => (
              <button
                key={tab.id || tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-10 py-3 rounded-lg font-semibold text-sm transition-all duration-300 min-w-[140px] ${
                  activeTab === tab.key
                    ? 'bg-[var(--color-primary)] text-white shadow-md'
                    : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                }`}
              >
                {tab.tabLabel}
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
              <img
                src={imageUrl}
                alt={getMediaAlt(imageMedia, active?.tabLabel || heading)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Right Content */}
            <div className="px-8 py-16 lg:px-16 lg:py-24 flex flex-col justify-center text-white">
              <h3 className="text-[28px] lg:text-[32px] font-black tracking-wide mb-4">
                {active?.title}
              </h3>

              {/* Italic yellow subheading */}
              <p className="text-[var(--color-primary)] italic text-lg mb-8 font-serif">
                {active?.subtitle}
              </p>

              <p className="text-neutral-300 text-[15px] leading-relaxed mb-10 max-w-[480px]">
                {active?.description}
              </p>

              <ul className="space-y-4 mb-12">
                {(active?.bullets ?? []).map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-[var(--color-primary)] shrink-0"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-neutral-300 text-[15px]">{item.text}</span>
                  </li>
                ))}
              </ul>

              <div>
                <Link
                  href={active?.link.url || '/services'}
                  className="inline-flex items-center gap-3 text-[var(--color-primary)] font-medium text-[15px] hover:text-[#FFCD0E]/80 transition-colors group"
                >
                  {active?.link.label || 'Voir le détails'}
                  <svg
                    className="w-5 h-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
