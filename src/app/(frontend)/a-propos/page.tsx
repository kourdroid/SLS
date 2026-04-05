import { HeroApropos } from '@/components/apropos/HeroApropos';
import { AboutDetails } from '@/components/apropos/AboutDetails';
import { OurAdn } from '@/components/apropos/OurAdn';
import { Timeline } from '@/components/apropos/Timeline';
import { Partners } from '@/components/Partners';

export const metadata = {
  title: 'À propos | SLS Partner',
  description: 'Découvrez SLS Partner, expert en solutions logistiques et supply chain, notre mission, nos valeurs et notre histoire.',
};

export default function AProposPage() {
  return (
    <main className="min-h-screen font-sans">
      <HeroApropos />
      <AboutDetails />
      <OurAdn />
      <Timeline />
      <Partners title="Références" />
    </main>
  );
}
