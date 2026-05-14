import React from 'react';
import { HeroFormation } from '@/components/formation/HeroFormation';
import { WhyFormation } from '@/components/formation/WhyFormation';
import { DomainsFormation } from '@/components/formation/DomainsFormation';
import { MethodologyFormation } from '@/components/formation/MethodologyFormation';
import { generateSeoMetadata } from '@/lib/seo/metadata';

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export async function generateMetadata() {
  return generateSeoMetadata({
    title: 'Formation Logistique & Supply Chain',
    description: 'Nos formations en logistique et Supply Chain pour développer les compétences de vos équipes.',
    canonicalUrl: 'https://slspartner.ma/services/formation',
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
