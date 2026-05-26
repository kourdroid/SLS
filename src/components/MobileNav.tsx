'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'

type NavChild = { label: string; type?: string; url?: string | null; page?: { slug?: string } | null }
type NavLink = { label: string; type?: string; url?: string | null; page?: { slug?: string } | null; children?: NavChild[] | null }
type CtaConfig = { label?: string; link?: string }

interface MobileNavProps {
  navLinks: NavLink[]
  cta?: CtaConfig | null
}

function resolveLink(item: { type?: string; url?: string | null; page?: { slug?: string } | null }): string {
  if (item.type === 'internal' && item.page?.slug) return `/${item.page.slug}`
  return item.url ?? '#'
}

export function MobileNav({ navLinks, cta }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<number | null>(null)

  // Close on route change
  useEffect(() => {
    if (!isOpen) setOpenDropdown(null)
  }, [isOpen])

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {/* Hamburger button */}
      <button
        className="lg:hidden p-2 text-white z-50 relative"
        aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Slide-out panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[90vw] bg-[#1A1A1A] z-50 lg:hidden shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Menu de navigation mobile"
      >
        <div className="flex flex-col h-full pt-24 pb-8 px-6">
          <nav className="flex flex-col gap-1 flex-grow">
            {navLinks.map((link, i) =>
              link.type === 'dropdown' && link.children ? (
                <div key={i}>
                  <button
                    className="w-full text-left py-3 px-2 text-white font-medium text-base flex justify-between items-center hover:text-[var(--color-primary)] transition-colors duration-300"
                    onClick={() => setOpenDropdown(openDropdown === i ? null : i)}
                  >
                    {link.label}
                    <svg className={`w-4 h-4 transition-transform ${openDropdown === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openDropdown === i && (
                    <div className="pl-4 flex flex-col gap-1 border-l border-white/10 ml-2 mb-2">
                      {link.children.map((child, j) => (
                        <Link
                          key={j}
                          href={resolveLink(child)}
                          className="py-2 px-2 text-sm text-neutral-300 hover:text-[var(--color-primary)] transition-colors duration-300"
                          onClick={() => setIsOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={i}
                  href={resolveLink(link)}
                  className="py-3 px-2 text-white font-medium text-base hover:text-[var(--color-primary)] transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          {cta?.label && cta?.link && (
            <Link
              href={cta.link}
              className="w-full bg-[var(--color-primary)] text-[#1A1A1A] font-bold px-6 py-3 rounded-md text-center text-sm hover:bg-[var(--color-primary)]/90 transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              {cta.label}
            </Link>
          )}
        </div>
      </div>
    </>
  )
}
