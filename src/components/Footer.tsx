import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-20 pb-8 overflow-hidden">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & About */}
          <div className="flex flex-col space-y-6">
            {/* Logo Placeholder (Visual match to the screenshot) */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 relative flex items-center justify-center shrink-0">
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-[var(--color-primary)]">
                  <path d="M20,60 C40,80 80,60 90,20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="28" cy="20" r="8" fill="white" />
                  <path d="M10,80 C30,90 70,80 90,40" stroke="white" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-white leading-none mb-1">
                  SLS <span className="font-normal text-white">Partner</span>
                </span>
                <span className="text-[11px] font-medium text-white/70 uppercase tracking-wide">
                  Shining Logistics Solution
                </span>
              </div>
            </div>
            
            <p className="text-[12px] text-neutral-400 leading-relaxed text-justify max-w-sm">
              Expert en solutions logistiques et supply chain pour les grands comptes. Nous optimisons vos flux, réduisons vos coûts et améliorons votre performance opérationnelle.
            </p>
            
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-neutral-200 transition-colors">
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-neutral-200 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col space-y-5 lg:ml-8">
            <h4 className="text-[15px] font-bold text-white tracking-wide">Navigation</h4>
            <nav className="flex flex-col space-y-3.5">
              <Link href="/" className="text-[13px] text-neutral-300 hover:text-[var(--color-primary)] transition-colors">Accueil</Link>
              <Link href="/a-propos" className="text-[13px] text-neutral-300 hover:text-[var(--color-primary)] transition-colors">A propos</Link>
              <Link href="/cas-d-usage" className="text-[13px] text-neutral-300 hover:text-[var(--color-primary)] transition-colors">Use cases</Link>
              <Link href="/formation" className="text-[13px] text-neutral-300 hover:text-[var(--color-primary)] transition-colors">Formation</Link>
              <Link href="/contact" className="text-[13px] text-neutral-300 hover:text-[var(--color-primary)] transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col space-y-5">
            <h4 className="text-[15px] font-bold text-white tracking-wide">Contact</h4>
            <ul className="flex flex-col space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5">
                   <svg className="w-3.5 h-3.5 text-[#1A1A1A]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <span className="text-[13px] text-neutral-300 mt-0.5">05 20 00 18 78 /79</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5">
                   <svg className="w-3.5 h-3.5 text-[#1A1A1A]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <span className="text-[13px] text-neutral-300 mt-0.5">contact@slspartner.ma</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5">
                   <svg className="w-3.5 h-3.5 text-[#1A1A1A]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <span className="text-[13px] text-neutral-300 mt-0.5">BD Al bina Q.Benoussi Casablanca</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5">
                   <svg className="w-3.5 h-3.5 text-[#1A1A1A]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <span className="text-[13px] text-neutral-300 mt-0.5 max-w-[180px]">Appart N°8, 59 Rue Al Khansa. Casablanca 20250</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col space-y-5">
            <h4 className="text-[15px] font-bold text-white tracking-wide">Restez à jour</h4>
            <p className="text-[12px] text-neutral-400 leading-relaxed text-left max-w-[280px]">
              Inscrivez-vous à notre newsletter pour recevoir nos actualités, analyses et bonnes pratiques en supply chain et logistique.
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
                S'inscrire
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#333333] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <Link href="/politique" className="text-[11px] text-neutral-400 hover:text-white transition-colors">Politique de confidentialité</Link>
          <span className="text-[11px] text-neutral-500">SLS Partner © 2026 — Tous droits réservés.</span>
          <Link href="/mentions" className="text-[11px] text-neutral-400 hover:text-white transition-colors">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
};
