import { HeroApropos } from '@/components/apropos/HeroApropos';
import { AboutDetails } from '@/components/apropos/AboutDetails';
import { OurAdn } from '@/components/apropos/OurAdn';
import { Timeline } from '@/components/apropos/Timeline';
import { Partners } from '@/components/Partners';

import { generateSeoMetadata } from '@/lib/seo/metadata'

export const metadata = generateSeoMetadata({
  title: 'À propos',
  description: 'Découvrez SLS Partner, expert en solutions logistiques et supply chain, notre mission, nos valeurs et notre histoire.',
  canonicalUrl: 'https://slspartner.ma/a-propos',
})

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
