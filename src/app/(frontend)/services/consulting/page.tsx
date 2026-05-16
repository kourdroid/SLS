import React from 'react';
import { HeroConsulting } from '@/components/consulting/HeroConsulting';
import { WhyConsulting } from '@/components/consulting/WhyConsulting';
import { ConsultingDomains } from '@/components/consulting/ConsultingDomains';
import { ConsultingMethodology } from '@/components/consulting/ConsultingMethodology';
import { generateSeoMetadata } from '@/lib/seo/metadata';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export async function generateMetadata() {
  return generateSeoMetadata({
    title: 'Consulting Supply Chain & Logistique',
    description: 'Expertise en stratégie et optimisation business pour votre Supply Chain et logistique au Maroc.',
    canonicalUrl: 'https://slspartner.ma/services/consulting',
  });
}

export default function ConsultingPage() {
  const breadcrumbItems = [
    { name: 'Accueil', url: 'https://slspartner.ma/' },
    { name: 'Services', url: 'https://slspartner.ma/services' },
    { name: 'Consulting Supply Chain', url: 'https://slspartner.ma/services/consulting' },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      {/* SEO optimization: BreadcrumbSchema provides structured data for search engines, helping them understand the site hierarchy and potentially displaying rich snippets in search results. */}
      <BreadcrumbSchema items={breadcrumbItems} />
      <HeroConsulting />
      <WhyConsulting />
      <ConsultingDomains />
      <ConsultingMethodology />
    </main>
  );
}
