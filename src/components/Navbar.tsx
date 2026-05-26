import type { Header as HeaderType } from '@/payload-types'

import config from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { SLSLogo } from './icons/SLSLogo'
import { MobileNav } from './MobileNav'
import { NavbarFrame } from './NavbarFrame'

type NavLink = NonNullable<HeaderType['navLinks']>[number]

function resolveLink(item: { page?: any; type?: null | string; url?: null | string }): string {
  if (item.type === 'internal' && item.page && typeof item.page === 'object' && 'slug' in item.page && item.page.slug) {
    return `/${item.page.slug}`
  }
  return item.url ?? '#'
}

/** Fallback nav links used when no Header global exists in the DB yet */
const fallbackLinks = [
  { type: 'external' as const, children: null, label: 'Accueil', url: '/' },
  { type: 'external' as const, children: null, label: 'À propos', url: '/a-propos' },
  {
    type: 'dropdown' as const,
    children: [
      { type: 'external' as const, children: null, label: 'Consulting', url: '/services/consulting' },
      { type: 'external' as const, children: null, label: '3PL', url: '/services/3pl' },
      { type: 'external' as const, children: null, label: 'Formation', url: '/services/formation' },
    ],
    label: 'Services',
    url: null,
  },
  { type: 'external' as const, children: null, label: 'Use cases', url: '/cas-d-usage' },
]
const fallbackCta = { label: 'Contact', link: '/contact' }

// Wrap the global database fetch in React's cache() to prevent redundant queries
// during a single server-side rendering cycle, as getPayload bypasses native Next.js fetch memoization.
const getHeader = cache(async (): Promise<{ cta: typeof fallbackCta; navLinks: typeof fallbackLinks }> => {
  try {
    const payload = await getPayload({ config })
    const header = await payload.findGlobal({ slug: 'header', depth: 1 })
    return {
      cta: (header.cta as typeof fallbackCta) ?? fallbackCta,
      navLinks: (header.navLinks as typeof fallbackLinks) ?? fallbackLinks,
    }
  } catch {
    return { cta: fallbackCta, navLinks: fallbackLinks }
  }
})

export async function Navbar() {
  const { cta, navLinks } = await getHeader()

  return (
    <NavbarFrame>
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">

        {/* Logo */}
        <Link aria-label="Accueil SLS Partner" className="flex items-center gap-2 block" href="/">
          <SLSLogo className="text-white" height={50} width={180} />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium relative h-full">
          {navLinks.map((link: { children?: null | typeof fallbackLinks[0][] } & NavLink, index: number) => (
            link.type === 'dropdown' && link.children ? (
              <div className="group relative flex items-center h-full cursor-pointer" key={index}>
                <span className="text-white text-sm hover:text-white/80 transition-colors duration-200 flex items-center gap-1.5 py-2">
                  {link.label}
                  <svg className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:-rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} />
                  </svg>
                </span>
                <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-48 bg-white/95 backdrop-blur-md rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 border border-gray-100 overflow-hidden">
                  <div className="flex flex-col py-2">
                    {link.children.map((subLink, j: number) => (
                      <Link
                        className="px-5 py-2.5 text-[14px] text-gray-700 hover:bg-[#FFCD0E]/10 hover:text-[#1A1A1A] font-medium transition-colors duration-300"
                        href={resolveLink(subLink)}
                        key={j}
                      >
                        {subLink.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                className="transition-colors duration-200 text-sm flex items-center h-full text-white hover:text-white/80"
                href={resolveLink(link)}
                key={index}
              >
                {link.label}
              </Link>
            )
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-[#1A1A1A] font-bold px-8 py-2.5 rounded-md text-sm transition-all duration-300"
            href={cta?.link ?? '/contact'}
          >
            {cta?.label ?? 'Contact'}
          </Link>
        </div>

        {/* Mobile Nav (client component — handles hamburger + slide-out) */}
        <MobileNav cta={cta ?? undefined} navLinks={navLinks as Parameters<typeof MobileNav>[0]['navLinks']} />
      </div>
    </NavbarFrame>
  )
}
