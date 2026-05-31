import { DomainsFormation } from '@/components/formation/DomainsFormation';
import { HeroFormation } from '@/components/formation/HeroFormation';
import { MethodologyFormation } from '@/components/formation/MethodologyFormation';
import { WhyFormation } from '@/components/formation/WhyFormation';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { generateSeoMetadata } from '@/lib/seo/metadata';
import React from 'react';

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export function generateMetadata() {
  return generateSeoMetadata({
    canonicalUrl: 'https://slspartner.ma/services/formation',
    description: 'Nos formations en logistique et Supply Chain pour développer les compétences de vos équipes.',
    title: 'Formation Logistique & Supply Chain',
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
      {/* SEO optimization: Adding BreadcrumbList structured data helps search engines understand the website hierarchy, improving crawlability and enabling rich snippets. */}
      <BreadcrumbSchema items={breadcrumbItems} />
      <HeroFormation />
      <WhyFormation />
      <DomainsFormation />
      <MethodologyFormation />
    </main>
  );
}
