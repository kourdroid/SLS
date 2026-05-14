import React from 'react';
import { HeroConsulting } from '@/components/consulting/HeroConsulting';
import { WhyConsulting } from '@/components/consulting/WhyConsulting';
import { ConsultingDomains } from '@/components/consulting/ConsultingDomains';
import { ConsultingMethodology } from '@/components/consulting/ConsultingMethodology';
import { generateSeoMetadata } from '@/lib/seo/metadata';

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
  return (
    <main className="flex flex-col min-h-screen">
      <HeroConsulting />
      <WhyConsulting />
      <ConsultingDomains />
      <ConsultingMethodology />
    </main>
  );
}
