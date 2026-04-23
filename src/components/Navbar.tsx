import React from 'react'
import Link from 'next/link'
import { SLSLogo } from './icons/SLSLogo'

interface NavChild {
  label: string
  link: string
}

interface NavItem {
  label: string
  link?: string | null
  children?: NavChild[] | null
}

interface NavbarProps {
  navItems?: NavItem[] | null
  ctaButton?: {
    label?: string | null
    link?: string | null
  } | null
}

export const Navbar: React.FC<NavbarProps> = ({ navItems, ctaButton }) => {
  const links = navItems && navItems.length > 0 ? navItems : []

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent border-b border-white/10">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
        <Link href="/" aria-label="Accueil SLS Partner" className="flex items-center gap-2 block">
          <SLSLogo width={180} height={50} className="text-white" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium relative h-full">
          {links.map((item, index) =>
            item.children && item.children.length > 0 ? (
              <div key={index} className="group relative flex items-center h-full cursor-pointer">
                <span className="text-white text-sm hover:text-white/80 transition-colors duration-200 flex items-center gap-1.5 py-2">
                  {item.label}
                  <svg
                    className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:-rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
                <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-48 bg-white/95 backdrop-blur-md rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 border border-gray-100 overflow-hidden">
                  <div className="flex flex-col py-2">
                    {item.children.map((child, childIndex) => (
                      <Link
                        key={childIndex}
                        href={child.link}
                        className="px-5 py-2.5 text-[14px] text-gray-700 hover:bg-[#FFCD0E]/10 hover:text-[#1A1A1A] font-medium transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={index}
                href={item.link || '#'}
                className="transition-colors duration-200 text-sm flex items-center h-full text-white hover:text-white/80"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            href={ctaButton?.link || '/contact'}
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white font-bold px-8 py-2.5 rounded-md text-sm transition-all"
          >
            {ctaButton?.label || 'Contact'}
          </Link>
        </div>

        <button className="lg:hidden p-2 text-white" aria-label="Menu">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </header>
  )
}
