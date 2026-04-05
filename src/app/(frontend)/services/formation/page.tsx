import React from 'react';
import { HeroFormation } from '@/components/formation/HeroFormation';
import { WhyFormation } from '@/components/formation/WhyFormation';
import { DomainsFormation } from '@/components/formation/DomainsFormation';
import { MethodologyFormation } from '@/components/formation/MethodologyFormation';

export const metadata = {
  title: 'Formation | SLS Partner',
  description: 'Nos formations en logistique et Supply Chain pour développer les compétences de vos équipes.',
};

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
