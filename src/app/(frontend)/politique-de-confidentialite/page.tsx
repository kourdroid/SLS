import type { Metadata } from 'next'
import Link from 'next/link'
import { generateSeoMetadata } from '@/lib/seo/metadata'

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: 'Politique de Confidentialité',
    description: 'Politique de confidentialité de SLS Partner, cabinet de conseil en logistique et supply chain.',
    canonicalUrl: 'https://slspartner.ma/politique-de-confidentialite',
    noIndex: true,
  })
}

export default function PolitiqueDeConfidentialitePage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#F7F7F7]">
      {/* Hero */}
      <section className="relative w-full bg-[#1A1A1A] py-32 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#2a2a2a] to-[#1A1A1A]" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white font-[&#39;Rubik&#39;] uppercase tracking-tight">
            Politique de Confidentialité
          </h1>
          <p className="mt-4 text-neutral-400 text-base">SLS Partner — Document en cours de rédaction</p>
        </div>
      </section>

      {/* Content */}
      <section className="flex-grow flex items-center justify-center py-24 px-6">
        <div className="max-w-2xl w-full bg-white rounded-xl shadow-sm border border-neutral-100 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-[#FFCD0E]/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-[#FFCD0E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;] mb-4">
            Page en cours de rédaction
          </h2>
          <p className="text-neutral-500 text-sm leading-relaxed mb-8">
            Notre politique de confidentialité est en cours de finalisation. Elle détaillera la manière dont nous collectons, utilisons et protégeons vos données personnelles conformément au RGPD et à la législation marocaine en vigueur.
          </p>

          <p className="text-neutral-400 text-sm mb-8">
            Pour toute question concernant vos données personnelles, contactez-nous directement&nbsp;:
            <a href="mailto:contact@slspartner.ma" className="text-[#FFCD0E] hover:underline ml-1 font-medium">
              contact@slspartner.ma
            </a>
          </p>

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
