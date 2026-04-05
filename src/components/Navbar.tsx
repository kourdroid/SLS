import React from 'react';
import Link from 'next/link';
import { SLSLogo } from './icons/SLSLogo';

export const Navbar = () => {
  const navLinks = [
    { href: '/', label: 'Accueil', active: true },
    { href: '/a-propos', label: 'À propos' },
    { 
      label: 'Services', 
      dropdown: [
        { href: '/services/consulting', label: 'Consulting' },
        { href: '/services/3pl', label: '3PL' },
        { href: '/services/formation', label: 'Formation' },
      ]
    },
    { href: '/cas-d-usage', label: 'Use cases' },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent border-b border-white/10">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" aria-label="Accueil SLS Partner" className="flex items-center gap-2 block">
          <SLSLogo width={180} height={50} className="text-white" />
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium relative h-full">
          {navLinks.map((link, index) => (
            link.dropdown ? (
              <div key={index} className="group relative flex items-center h-full cursor-pointer">
                <span className="text-white text-sm hover:text-white/80 transition-colors duration-200 flex items-center gap-1.5 py-2">
                  {link.label}
                  <svg className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:-rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
                
                {/* Dropdown Menu */}
                <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-48 bg-white/95 backdrop-blur-md rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 border border-gray-100 overflow-hidden">
                  <div className="flex flex-col py-2">
                    {link.dropdown.map((subLink) => (
                      <Link 
                        key={subLink.href} 
                        href={subLink.href}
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
                key={link.href} 
                href={link.href || '#'}
                className={`transition-colors duration-200 text-sm flex items-center h-full ${
                  link.active 
                    ? 'text-[var(--color-primary)] font-semibold' 
                    : 'text-white hover:text-white/80'
                }`}
              >
                {link.label}
              </Link>
            )
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center">
          <Link 
            href="/contact" 
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white font-bold px-8 py-2.5 rounded-md text-sm transition-all"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 text-white" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </header>
  );
};
