import { HeroUseCases } from '@/components/use-cases/HeroUseCases';
import { UseCaseGrid } from '@/components/use-cases/UseCaseGrid';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata = {
  title: 'Use Cases - SLS',
  description: 'Découvrez nos cas d\'usage et comment nous accompagnons les entreprises dans l\'optimisation de leur chaîne logistique.',
};

export default function UseCasesPage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#F7F7F7]">
      <HeroUseCases />
      <UseCaseGrid />
      <CtaBanner
        heading="Prêt à optimiser votre logistique ?"
        body="Contactez nos équipes pour un premier échange et découvrez comment nous pouvons transformer votre supply chain"
        button={{ label: 'Contactez-nous', url: '/contact' }}
      />
    </main>
  );
}
