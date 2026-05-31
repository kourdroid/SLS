import { ConsultingDomains } from '@/components/consulting/ConsultingDomains';
import { ConsultingMethodology } from '@/components/consulting/ConsultingMethodology';
import { HeroConsulting } from '@/components/consulting/HeroConsulting';
import { WhyConsulting } from '@/components/consulting/WhyConsulting';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { generateSeoMetadata } from '@/lib/seo/metadata';
import React from 'react';

// SEO optimization: Using generateSeoMetadata ensures consistent metadata structure (OpenGraph, Twitter)
// and providing a canonical URL prevents duplicate content issues in search engines.
export function generateMetadata() {
  return generateSeoMetadata({
    canonicalUrl: 'https://slspartner.ma/services/consulting',
    description: 'Expertise en stratégie et optimisation business pour votre Supply Chain et logistique au Maroc.',
    title: 'Consulting Supply Chain & Logistique',
  });
}

export default function ConsultingPage() {
  const breadcrumbItems = [
    { name: 'Accueil', url: 'https://slspartner.ma/' },
    { name: 'Services', url: 'https://slspartner.ma/services' },
    { name: 'Consulting Supply Chain & Logistique', url: 'https://slspartner.ma/services/consulting' },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      {/* SEO optimization: Adding BreadcrumbList structured data helps search engines understand the website hierarchy, improving crawlability and enabling rich snippets. */}
      <BreadcrumbSchema items={breadcrumbItems} />
      <HeroConsulting />
      <WhyConsulting />
      <ConsultingDomains />
      <ConsultingMethodology />
    </main>
  );
}
