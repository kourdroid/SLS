import type { Metadata } from 'next'
import Link from 'next/link'
import { generateSeoMetadata } from '@/lib/seo/metadata'

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: 'Mentions Légales',
    description: 'Mentions légales de SLS Partner, cabinet de conseil en logistique et supply chain.',
    canonicalUrl: 'https://slspartner.ma/mentions-legales',
    noIndex: true,
  })
}

export default function MentionsLegalesPage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#F7F7F7]">
      {/* Hero */}
      <section className="relative w-full bg-[#1A1A1A] py-32 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#2a2a2a] to-[#1A1A1A]" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white font-[&#39;Rubik&#39;] uppercase tracking-tight">
            Mentions Légales
          </h1>
          <p className="mt-4 text-neutral-400 text-base">SLS Partner — Document en cours de rédaction</p>
        </div>
      </section>

      {/* Content */}
      <section className="flex-grow flex items-center justify-center py-24 px-6">
        <div className="max-w-2xl w-full bg-white rounded-xl shadow-sm border border-neutral-100 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-[#FFCD0E]/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-[#FFCD0E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;] mb-4">
            Page en cours de rédaction
          </h2>
          <p className="text-neutral-500 text-sm leading-relaxed mb-8">
            Nos mentions légales sont en cours de finalisation. Elles contiendront les informations relatives à l&apos;éditeur du site, l&apos;hébergeur, les conditions d&apos;utilisation et les informations légales de la société SLS Partner.
          </p>

          <div className="bg-neutral-50 rounded-lg p-6 mb-8 text-left">
            <h3 className="text-sm font-bold text-[#1A1A1A] mb-3 uppercase tracking-wide">Éditeur du site</h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              <strong>SLS Partner</strong><br />
              BD Al bina Q.Benoussi, Casablanca<br />
              Tél&nbsp;: 05 20 00 18 78 / 79<br />
              Email&nbsp;: <a href="mailto:contact@slspartner.ma" className="text-[#FFCD0E] hover:underline">contact@slspartner.ma</a>
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#FFCD0E] text-[#1A1A1A] font-bold px-6 py-3 rounded-md text-sm hover:bg-[#FFCD0E]/90 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour à l&apos;accueil
          </Link>
        </div>
      </section>
    </main>
  )
}
