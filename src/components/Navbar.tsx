import React, { cache } from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { SLSLogo } from './icons/SLSLogo'
import { MobileNav } from './MobileNav'
import type { Header as HeaderType } from '@/payload-types'

type NavLink = NonNullable<HeaderType['navLinks']>[number]

function resolveLink(item: { type?: string | null; url?: string | null; page?: any }): string {
  if (item.type === 'internal' && item.page && typeof item.page === 'object' && 'slug' in item.page && item.page.slug) {
    return `/${item.page.slug}`
  }
  return item.url ?? '#'
}

/** Fallback nav links used when no Header global exists in the DB yet */
const fallbackLinks = [
  { label: 'Accueil', type: 'external' as const, url: '/', children: null },
  { label: 'À propos', type: 'external' as const, url: '/a-propos', children: null },
  {
    label: 'Services',
    type: 'dropdown' as const,
    url: null,
    children: [
      { label: 'Consulting', type: 'external' as const, url: '/services/consulting', children: null },
      { label: '3PL', type: 'external' as const, url: '/services/3pl', children: null },
      { label: 'Formation', type: 'external' as const, url: '/services/formation', children: null },
    ],
  },
  { label: 'Use cases', type: 'external' as const, url: '/cas-d-usage', children: null },
]
const fallbackCta = { label: 'Contact', link: '/contact' }

// ⚡ Bolt: Cache the header fetch to deduplicate Payload database queries
// across a single request cycle (e.g. if multiple components need header data)
const getHeader = cache(async function getHeader(): Promise<{ navLinks: typeof fallbackLinks; cta: typeof fallbackCta }> {
  try {
    const payload = await getPayload({ config })
    const header = await payload.findGlobal({ slug: 'header', depth: 1 }) as HeaderType
    return {
      navLinks: (header.navLinks as typeof fallbackLinks) ?? fallbackLinks,
      cta: (header.cta as typeof fallbackCta) ?? fallbackCta,
    }
  } catch {
    return { navLinks: fallbackLinks, cta: fallbackCta }
  }
})

export async function Navbar() {
  const { navLinks, cta } = await getHeader()

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent border-b border-white/10">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" aria-label="Accueil SLS Partner" className="flex items-center gap-2 block">
          <SLSLogo width={180} height={50} className="text-white" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium relative h-full" aria-label="Navigation principale">
          {navLinks.map((link: NavLink & { children?: typeof fallbackLinks[0][] | null }, index: number) => (
            link.type === 'dropdown' && link.children ? (
              <div key={index} className="group relative flex items-center h-full cursor-pointer">
                <span className="text-white text-sm hover:text-white/80 transition-colors duration-200 flex items-center gap-1.5 py-2">
                  {link.label}
                  <svg className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:-rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
                <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-48 bg-white/95 backdrop-blur-md rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 border border-gray-100 overflow-hidden">
                  <div className="flex flex-col py-2">
                    {link.children.map((subLink, j: number) => (
                      <Link
                        key={j}
                        href={resolveLink(subLink)}
                        className="px-5 py-2.5 text-[14px] text-gray-700 hover:bg-[#FFCD0E]/10 hover:text-[#1A1A1A] font-medium transition-colors"
                      >
                        {subLink.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={index}
                href={resolveLink(link)}
                className="transition-colors duration-200 text-sm flex items-center h-full text-white hover:text-white/80"
              >
                {link.label}
              </Link>
            )
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href={cta?.link ?? '/contact'}
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white font-bold px-8 py-2.5 rounded-md text-sm transition-all"
          >
            {cta?.label ?? 'Contact'}
          </Link>
        </div>

        {/* Mobile Nav (client component — handles hamburger + slide-out) */}
        <MobileNav navLinks={navLinks as Parameters<typeof MobileNav>[0]['navLinks']} cta={cta ?? undefined} />
      </div>
    </header>
  )
}
