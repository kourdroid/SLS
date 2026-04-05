import React from 'react';
import { HeroConsulting } from '@/components/consulting/HeroConsulting';
import { WhyConsulting } from '@/components/consulting/WhyConsulting';
import { ConsultingDomains } from '@/components/consulting/ConsultingDomains';
import { ConsultingMethodology } from '@/components/consulting/ConsultingMethodology';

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
