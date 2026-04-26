import { HeroUseCases } from '@/components/use-cases/HeroUseCases';
import { UseCaseGrid } from '@/components/use-cases/UseCaseGrid';
import { CtaBanner } from '@/components/CtaBanner';

import { generateSeoMetadata } from '@/lib/seo/metadata'

export const metadata = generateSeoMetadata({
  title: 'Cas d\'Usage',
  description: 'Découvrez nos cas d\'usage et comment nous accompagnons les entreprises dans l\'optimisation de leur chaîne logistique.',
  canonicalUrl: 'https://slspartner.ma/cas-d-usage',
})

export default function UseCasesPage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#F7F7F7]">
      <HeroUseCases />
      <UseCaseGrid />
      <CtaBanner />
    </main>
  );
}
