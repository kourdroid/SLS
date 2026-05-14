import React from 'react';
import { Hero3PL } from '@/components/3pl/Hero3PL';
import { Why3PL } from '@/components/3pl/Why3PL';
import { Domains3PL } from '@/components/3pl/Domains3PL';
import { Methodology3PL } from '@/components/3pl/Methodology3PL';
import { generateSeoMetadata } from '@/lib/seo/metadata';

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export async function generateMetadata() {
  return generateSeoMetadata({
    title: 'Logistique 3PL & Externalisation',
    description: 'Solutions d\'externalisation logistique 3PL sur mesure pour optimiser votre chaîne d\'approvisionnement.',
    canonicalUrl: 'https://slspartner.ma/services/3pl',
  });
}

export default function ThreePLPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero3PL />
      <Why3PL />
      <Domains3PL />
      <Methodology3PL />
    </main>
  );
}
