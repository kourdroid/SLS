import React from 'react';
import { HeroFormation } from '@/components/formation/HeroFormation';
import { WhyFormation } from '@/components/formation/WhyFormation';
import { DomainsFormation } from '@/components/formation/DomainsFormation';
import { MethodologyFormation } from '@/components/formation/MethodologyFormation';
import { generateSeoMetadata } from '@/lib/seo/metadata';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';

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
  const breadcrumbItems = [
    { name: 'Accueil', url: 'https://slspartner.ma/' },
    { name: 'Services', url: 'https://slspartner.ma/services' },
    { name: 'Formation Logistique & Supply Chain', url: 'https://slspartner.ma/services/formation' },
  ];

  return (
    <main className="w-full">
      {/* SEO optimization: BreadcrumbSchema provides structured data for search engines, helping them understand the site hierarchy and potentially displaying rich snippets in search results. */}
      <BreadcrumbSchema items={breadcrumbItems} />
      <HeroFormation />
      <WhyFormation />
      <DomainsFormation />
      <MethodologyFormation />
    </main>
  );
}
