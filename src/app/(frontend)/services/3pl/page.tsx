import type { Metadata } from 'next';

import { Domains3PL } from '@/components/3pl/Domains3PL';
import { Hero3PL } from '@/components/3pl/Hero3PL';
import { Methodology3PL } from '@/components/3pl/Methodology3PL';
import { Why3PL } from '@/components/3pl/Why3PL';
import { generateSeoMetadata } from '@/lib/seo/metadata';
import React from 'react';

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export function generateMetadata(): Metadata {
  return generateSeoMetadata({
    canonicalUrl: 'https://slspartner.ma/services/3pl',
    description: 'Solutions d\'externalisation logistique 3PL sur mesure pour optimiser votre chaîne d\'approvisionnement.',
    title: 'Logistique 3PL & Externalisation',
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
