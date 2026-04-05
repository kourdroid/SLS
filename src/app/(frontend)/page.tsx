import { Hero } from '@/components/Hero';
import { Partners } from '@/components/Partners';
import { CompanyShowcase } from '@/components/CompanyShowcase';
import { ServicesSection } from '@/components/ServicesSection';
import { Ecosystem } from '@/components/Ecosystem';
import { UseCasesTestimonials } from '@/components/UseCasesTestimonials';
import { FAQ } from '@/components/FAQ';
import { CtaBanner } from '@/components/CtaBanner';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'SLS Partner | Expert en Optimisation Logistique & Supply Chain',
  description: 'Cabinet de conseil spécialisé dans l\'optimisation de la supply chain, logistique, solutions 3PL, et digitalisation des processus.',
};

export default function HomePage() {
  return (
    <main className="min-h-screen font-sans">
      <Hero />
      <Partners />
      <CompanyShowcase />
      <ServicesSection />
      <Ecosystem />
      <UseCasesTestimonials />
      <FAQ />
      <CtaBanner />
    </main>
  );
}
