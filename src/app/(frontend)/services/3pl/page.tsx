import { Domains3PL } from '@/components/3pl/Domains3PL';
import { Hero3PL } from '@/components/3pl/Hero3PL';
import { Methodology3PL } from '@/components/3pl/Methodology3PL';
import { Why3PL } from '@/components/3pl/Why3PL';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { generateSeoMetadata } from '@/lib/seo/metadata';
import React from 'react';

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export function generateMetadata() {
  return generateSeoMetadata({
    canonicalUrl: 'https://slspartner.ma/services/3pl',
    description: 'Solutions d\'externalisation logistique 3PL sur mesure pour optimiser votre chaîne d\'approvisionnement.',
    title: 'Logistique 3PL & Externalisation',
  });
}

export default function ThreePLPage() {
  const breadcrumbItems = [
    { name: 'Accueil', url: 'https://slspartner.ma/' },
    { name: 'Services', url: 'https://slspartner.ma/services' },
    { name: 'Logistique 3PL & Externalisation', url: 'https://slspartner.ma/services/3pl' },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      {/* SEO optimization: Adding BreadcrumbList structured data helps search engines understand the website hierarchy, improving crawlability and enabling rich snippets. */}
      <BreadcrumbSchema items={breadcrumbItems} />
      <Hero3PL />
      <Why3PL />
      <Domains3PL />
      <Methodology3PL />
    </main>
  );
}
