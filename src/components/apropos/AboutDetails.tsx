import React from 'react';

export const AboutDetails = () => {
  return (
    <section className="bg-white py-24 pb-16 relative z-20">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-[32px] font-bold text-center text-[#1A1A1A] mb-16">
          À propos de nous
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Tarik Zaghloul block (Approx 4/12 or 5/12 width) */}
          <div className="lg:col-span-4 xl:col-span-4 bg-[#1A1A1A] rounded-md p-8 sm:p-10 flex flex-col justify-center text-left shadow-lg h-full border border-[#1A1A1A]">
            <div className="w-full aspect-square mx-auto mb-6 rounded-md overflow-hidden bg-neutral-800 shrink-0 border border-neutral-700/50">
               {/* Grayscale filter and slight opacity to match the serious tone of the screenshot */}
               <img 
                 src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop" 
                 alt="Tarik Zaghloul" 
                 className="w-full h-full object-cover grayscale opacity-90 contrast-125" 
               />
            </div>
            
            <h3 className="text-2xl lg:text-[28px] font-bold text-white mb-1 uppercase tracking-wider">
              TARIK ZAGHLOUL
            </h3>
            <p className="text-[13px] text-neutral-400 mb-6 font-medium">
              Direction Générale, SLS PARTNER | EPFL ALUMNI
            </p>
            
            <div className="w-full h-px bg-neutral-600 mb-6" />
            
            <p className="text-[13.5px] text-neutral-300 leading-snug text-justify font-light flex-grow mb-8">
              "Dans un contexte économique exigeant, SLS partner s'impose comme le partenaire opérationnel des PME marocaines. Notre mission : élever les standards de la Supply Chain par des solutions concrètes et immédiates. Nous privilégions le pragmatisme et la proximité pour bâtir notre notoriété sur une seule exigence : l'excellence au service de votre performance."
            </p>
            
            <div className="flex justify-center items-center gap-2 mt-auto text-neutral-400">
               <span className="text-[12px] font-semibold tracking-wide">TARIK ZAGHLOUL</span>
               {/* Microphone/Pin SVG Icon mimicking the screenshot */}
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
               </svg>
            </div>
          </div>

          {/* Right Column: Qui sommes-nous block (Approx 8/12 width) */}
          <div className="lg:col-span-8 xl:col-span-8 flex flex-col h-full bg-white">
            <div className="relative w-full rounded-md md:rounded-xl overflow-hidden shadow-sm aspect-[16/9] mb-8 group cursor-pointer shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1587293852726-0e1d163351ec?q=80&w=2070&auto=format&fit=crop" 
                alt="SLS Partner Plaque Video"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/5 group-hover:bg-black/10 transition-colors duration-300">
                {/* Thin transparent white circle with solid white inner triangle */}
                <div className="w-20 h-20 rounded-full border-[3px] border-white/80 flex items-center justify-center bg-transparent backdrop-blur-sm group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <svg className="w-10 h-10 ml-1.5 text-white/90" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>

            <h3 className="text-3xl md:text-[32px] font-bold text-[#1A1A1A] mb-6">
              Qui sommes-nous ?
            </h3>
            
            <div className="space-y-6 text-[14px] md:text-[15px] font-medium text-neutral-800 leading-relaxed text-justify flex-grow">
              <p>
                Avec plus de 20 ans d'expérience dans la supply chain, nous avons bâti une expertise éprouvée qui nous permet de répondre aux défis les plus complexes de la logistique moderne. Notre domaine d'expertise inclut la gestion et l'optimisation des flux logistiques, en proposant des solutions sur mesure qui répondent aux besoins spécifiques de chaque client.
              </p>
              <p>
                Notre approche repose sur une compréhension approfondie des enjeux liés à la rapidité, à la précision et à l'efficacité. Nous travaillons main dans la main avec nos partenaires pour fluidifier les processus, réduire les coûts opérationnels et maximiser la performance globale de la chaîne d'approvisionnement. En intégrant les meilleures pratiques du secteur, nous assurons une gestion fluide et transparente des opérations, de la réception des marchandises jusqu'à leur distribution finale.
              </p>
              <p>
                Grâce à notre savoir-faire, nous aidons nos clients à anticiper les évolutions du marché et à renforcer leur avantage concurrentiel. Que ce soit pour optimiser les flux d'entrepôt, améliorer la préparation des commandes ou assurer une distribution rapide, nous mettons tout en œuvre pour garantir une logistique fiable et agile. En travaillant en étroite collaboration avec nous, vous bénéficiez d'un partenaire impliqué à vos côtés, qui se consacre à la réussite et à la croissance de votre entreprise.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
