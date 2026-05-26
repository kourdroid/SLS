import type { Footer as FooterType } from '@/payload-types'

import config from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { SLSLogo } from './icons/SLSLogo'
import { NewsletterForm } from './NewsletterForm'

type NavLink = NonNullable<FooterType['navigationLinks']>[number]

function resolveLink(item: { page?: any; type?: null | string; url?: null | string }): string {
  if (item.type === 'internal' && item.page && typeof item.page === 'object' && 'slug' in item.page && item.page.slug) {
    return `/${item.page.slug}`
  }
  return item.url ?? '#'
}

const fallbackFooter = {
  contactInfo: {
    email: "contact@slspartner.ma",
    officeAddress: "BD Al bina Q.Benoussi Casablanca",
    phone: "05 20 00 18 78 /79",
    warehouseAddress: "Appart N°8, 59 Rue Al Khansa. Casablanca 20250",
  },
  copyright: "SLS Partner © 2026 — Tous droits réservés.",
  description: "Expert en solutions logistiques et supply chain pour les grands comptes. Nous optimisons vos flux, réduisons vos coûts et améliorons votre performance opérationnelle.",
  legalLinks: [
    { label: "Politique de confidentialité", url: "/politique-de-confidentialite" },
    { label: "Mentions légales", url: "/mentions-legales" },
  ],
  navigationLinks: [
    { type: "external" as const, label: "Accueil", url: "/" },
    { type: "external" as const, label: "À propos", url: "/a-propos" },
    { type: "external" as const, label: "Services", url: "/services" },
    { type: "external" as const, label: "Contact", url: "/contact" },
  ],
  socialLinks: [
    { platform: "linkedin" as const, url: "#" },
    { platform: "twitter" as const, url: "#" },
  ]
}

// Wrap the global database fetch in React's cache() to prevent redundant queries
// during a single server-side rendering cycle, as getPayload bypasses native Next.js fetch memoization.
const getFooterData = cache(async (): Promise<typeof fallbackFooter> => {
  try {
    const payload = await getPayload({ config })
    const footer = await payload.findGlobal({ slug: 'footer', depth: 1 })
    
    // Need to cast to match our fallback structure since the types from payload might have optional properties
    return {
      contactInfo: {
        email: footer.contactInfo?.email ?? fallbackFooter.contactInfo.email,
        officeAddress: footer.contactInfo?.officeAddress ?? fallbackFooter.contactInfo.officeAddress,
        phone: footer.contactInfo?.phone ?? fallbackFooter.contactInfo.phone,
        warehouseAddress: footer.contactInfo?.warehouseAddress ?? fallbackFooter.contactInfo.warehouseAddress,
      },
      copyright: footer.copyright ?? fallbackFooter.copyright,
      description: footer.description ?? fallbackFooter.description,
      legalLinks: (footer.legalLinks as any) ?? fallbackFooter.legalLinks,
      navigationLinks: (footer.navigationLinks as any) ?? fallbackFooter.navigationLinks,
      socialLinks: (footer.socialLinks as any) ?? fallbackFooter.socialLinks,
    }
  } catch {
    return fallbackFooter
  }
})

export async function Footer() {
  const data = await getFooterData()

  return (
    <footer className="bg-[#1A1A1A] text-white pt-24 pb-12">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link aria-label="Accueil" href="/">
              <SLSLogo className="text-white" height={45} width={160} />
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              {data.description}
            </p>
            <NewsletterForm />
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-white font-bold font-[&#39;Rubik&#39;] uppercase tracking-wider mb-6 text-sm">Navigation</h3>
            <ul className="flex flex-col gap-4">
              {data.navigationLinks.map((link, i) => (
                <li key={i}>
                  <Link className="text-neutral-400 hover:text-[var(--color-primary)] transition-colors duration-300 text-sm" href={resolveLink(link)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold font-[&#39;Rubik&#39;] uppercase tracking-wider mb-6 text-sm">Contact</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3">
                <svg className="w-5 h-5 text-[var(--color-primary)] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-neutral-400 text-sm">{data.contactInfo.phone}</span>
              </li>
              <li className="flex gap-3">
                <svg className="w-5 h-5 text-[var(--color-primary)] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-neutral-400 text-sm">{data.contactInfo.email}</span>
              </li>
              <li className="flex gap-3">
                <svg className="w-5 h-5 text-[var(--color-primary)] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex flex-col text-neutral-400 text-sm gap-2">
                  <span>{data.contactInfo.officeAddress}</span>
                  <span className="text-xs">{data.contactInfo.warehouseAddress}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-neutral-500 text-xs">
            {data.copyright}
          </p>
          <div className="flex items-center gap-6">
            {data.legalLinks.map((link, i) => (
              <Link className="text-neutral-500 text-xs hover:text-[var(--color-primary)] transition-colors duration-300" href={link.url} key={i}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
