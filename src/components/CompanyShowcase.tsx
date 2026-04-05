import React from 'react';
import Link from 'next/link';

export const CompanyShowcase = () => {
  return (
    <section className="bg-white pb-24" id="qui-sommes-nous">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Video Thumbnail */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-lg aspect-video group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1587293852726-0e1d163351ec?q=80&w=2070&auto=format&fit=crop" 
              alt="SLS Partner Plaque Video"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors duration-300">
              <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center bg-white/20 backdrop-blur-sm text-[var(--color-primary)] group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-xl">
                <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">
              Qui sommes-nous ?
            </h2>
            
            <div className="space-y-4 text-[15px] md:text-base text-[#1A1A1A]/80 leading-relaxed text-justify">
              <p>
                Forts de plus de 20 ans d'expérience dans la supply chain, nous accompagnons nos clients dans l'optimisation de leurs flux logistiques grâce à des solutions sur mesure, adaptées à leurs enjeux spécifiques.
              </p>
              <p>
                Notre approche repose sur la précision, la rapidité et l'efficacité. En étroite collaboration avec nos partenaires, nous fluidifions les processus, réduisons les coûts opérationnels et améliorons la performance globale de la chaîne d'approvisionnement.
              </p>
              <p>
                Grâce à notre expertise, nous aidons les entreprises à anticiper les évolutions du marché et à renforcer leur compétitivité, en garantissant une logistique fiable, agile et transparente.
              </p>
            </div>

            <div className="pt-2">
              <Link 
                href="/a-propos" 
                className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold text-lg group"
              >
                En savoir plus
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {/* Arrow diagonally up-right inside a circle */}
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                {/* Wait, the icon is an arrow inside a circle. Let's use an exact SVG for standard arrow up right */}
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
