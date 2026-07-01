import type { Metadata } from 'next';

import { DomainsFormation } from '@/components/formation/DomainsFormation';
import { HeroFormation } from '@/components/formation/HeroFormation';
import { MethodologyFormation } from '@/components/formation/MethodologyFormation';
import { WhyFormation } from '@/components/formation/WhyFormation';
import { generateSeoMetadata } from '@/lib/seo/metadata';
import React from 'react';

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export function generateMetadata(): Metadata {
  return generateSeoMetadata({
    canonicalUrl: 'https://slspartner.ma/services/formation',
    description: 'Nos formations en logistique et Supply Chain pour développer les compétences de vos équipes.',
    title: 'Formation Logistique & Supply Chain',
  });
}

export default function FormationPage() {
  return (
    <main className="w-full">
      <HeroFormation />
      <WhyFormation />
      <DomainsFormation />
      <MethodologyFormation />
    </main>
  );
}
