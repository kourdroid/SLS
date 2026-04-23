import React from 'react'
import Link from 'next/link'
import { SLSLogo } from './icons/SLSLogo'

interface FooterProps {
  description?: string | null
  socialLinks?:
    | {
        platform?: 'twitter' | 'linkedin' | 'facebook' | 'instagram' | null
        url?: string | null
      }[]
    | null
  contactInfo?: {
    phone?: string | null
    email?: string | null
    address?: string | null
    secondaryAddress?: string | null
  } | null
  navGroups?:
    | {
        title?: string | null
        links?: { label?: string | null; url?: string | null }[] | null
      }[]
    | null
  newsletterHeading?: string | null
  newsletterDescription?: string | null
  copyright?: string | null
  legalLinks?: { label?: string | null; url?: string | null }[] | null
}

const socialIcons: Record<string, React.ReactNode> = {
  twitter: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  facebook: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  instagram: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
}

export const Footer: React.FC<FooterProps> = ({
  description,
  socialLinks,
  contactInfo,
  navGroups,
  newsletterHeading,
  newsletterDescription,
  copyright,
  legalLinks,
}) => {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-20 pb-8 overflow-hidden">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="flex flex-col space-y-6">
            <div className="flex items-center">
              <SLSLogo width={160} height={45} className="text-white" />
            </div>

            <p className="text-[12px] text-neutral-400 leading-relaxed text-justify max-w-sm">
              {description ||
                'Expert en solutions logistiques et supply chain pour les grands comptes. Nous optimisons vos flux, réduisons vos coûts et améliorons votre performance opérationnelle.'}
            </p>

            {socialLinks && socialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-2">
                {socialLinks.map((social, index) =>
                  social.url && social.platform ? (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-neutral-200 transition-colors"
                    >
                      {socialIcons[social.platform]}
                    </a>
                  ) : null,
                )}
              </div>
            )}
          </div>

          {navGroups && navGroups.length > 0
            ? navGroups.map((group, groupIndex) => (
                <div key={groupIndex} className="flex flex-col space-y-5 lg:ml-8">
                  <h4 className="text-[15px] font-bold text-white tracking-wide">{group.title}</h4>
                  <nav className="flex flex-col space-y-3.5">
                    {group.links?.map((link, linkIndex) => (
                      <Link
                        key={linkIndex}
                        href={link.url || '#'}
                        className="text-[13px] text-neutral-300 hover:text-[var(--color-primary)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              ))
            : null}

          {contactInfo && (
            <div className="flex flex-col space-y-5">
              <h4 className="text-[15px] font-bold text-white tracking-wide">Contact</h4>
              <ul className="flex flex-col space-y-4">
                {contactInfo.phone && (
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-[#1A1A1A]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <span className="text-[13px] text-neutral-300 mt-0.5">{contactInfo.phone}</span>
                  </li>
                )}
                {contactInfo.email && (
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-[#1A1A1A]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <span className="text-[13px] text-neutral-300 mt-0.5">{contactInfo.email}</span>
                  </li>
                )}
                {contactInfo.address && (
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-[#1A1A1A]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <span className="text-[13px] text-neutral-300 mt-0.5">
                      {contactInfo.address}
                    </span>
                  </li>
                )}
                {contactInfo.secondaryAddress && (
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-[#1A1A1A]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <span className="text-[13px] text-neutral-300 mt-0.5 max-w-[180px]">
                      {contactInfo.secondaryAddress}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          )}

          {(newsletterHeading || newsletterDescription) && (
            <div className="flex flex-col space-y-5">
              <h4 className="text-[15px] font-bold text-white tracking-wide">
                {newsletterHeading || 'Restez à jour'}
              </h4>
              <p className="text-[12px] text-neutral-400 leading-relaxed text-left max-w-[280px]">
                {newsletterDescription ||
                  'Inscrivez-vous à notre newsletter pour recevoir nos actualités, analyses et bonnes pratiques en supply chain et logistique.'}
              </p>
              <form className="flex flex-col space-y-3 pt-2 w-full max-w-[280px]">
                <input
                  type="email"
                  placeholder="Ecrire votre email"
                  className="w-full bg-[#4B4B4B] border-none text-white placeholder-neutral-400 text-[13px] rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-[var(--color-primary)] text-[#1A1A1A] font-semibold text-[13px] rounded-md px-4 py-3 hover:bg-[#FFCD0E]/90 transition-colors"
                >
                  S&apos;inscrire
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="border-t border-[#333333] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          {legalLinks && legalLinks.length > 0 ? (
            legalLinks.map((link, index) => (
              <Link
                key={index}
                href={link.url || '#'}
                className="text-[11px] text-neutral-400 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))
          ) : (
            <>
              <Link
                href="/politique"
                className="text-[11px] text-neutral-400 hover:text-white transition-colors"
              >
                Politique de confidentialité
              </Link>
              <span className="text-[11px] text-neutral-500">
                {copyright || 'SLS Partner © 2026 — Tous droits réservés.'}
              </span>
              <Link
                href="/mentions"
                className="text-[11px] text-neutral-400 hover:text-white transition-colors"
              >
                Mentions légales
              </Link>
            </>
          )}
        </div>
      </div>
    </footer>
  )
}
