import React from 'react';

const timelineData = [
  {
    year: '2022',
    title: 'Déploiement des formations professionnelles',
    desc: 'Certification ISO des processus logistiques.'
  },
  {
    year: '2021',
    title: 'Lancement des services 3PL',
    desc: 'Implantation à SOFTPARK, incubateur des concepts logistiques 4.0.'
  },
  {
    year: '2016',
    title: 'Développement du consulting logistique',
    desc: 'Mise sur le marché de WMS PROLOG (Genèse du virage digital).'
  },
  {
    year: '2010',
    title: 'SLS PARTNER',
    desc: 'Création de SLS PARTNER.'
  }
];

export const Timeline = () => {
  return (
    <section className="bg-[#1C1C1C] py-24 overflow-hidden relative" id="historique">
      <div className="container max-w-5xl mx-auto px-6">
        <h2 className="text-3xl lg:text-[34px] font-bold text-center text-white mb-20 tracking-wide">
          Historique de l'entreprise
        </h2>
        
        <div className="relative">
          {/* Central Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-neutral-600 -translate-x-1/2 z-0" />
          
          <div className="space-y-16">
            {timelineData.map((item, index) => {
              const textOnRight = index % 2 === 0;
              
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-start w-full group">
                  
                  {/* The dot on the timeline. Aligned with center of the Pill (top~15px) */}
                  {/* The top-most dot is solid white/light grey, others are hollow */}
                  <div className={`hidden md:block absolute left-1/2 top-[15px] -translate-x-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full z-10 
                    ${index === 0 ? 'bg-[#D9D9D9] border-none' : 'bg-[#1C1C1C] border-[1.5px] border-neutral-400'}`} 
                  />

                  {/* Left Side Content */}
                  <div className={`w-full md:w-1/2 flex mb-4 md:mb-0
                    ${textOnRight ? 'md:justify-end md:pr-10' : 'md:justify-end md:pr-10'}
                  `}>
                    {textOnRight ? (
                      // Pill for Even index (Year on the left)
                      <div className="bg-[#D9D9D9] text-[#1A1A1A] font-bold px-8 py-1.5 text-[15px] shadow-sm shrink-0 h-[30px] flex items-center justify-center">
                        {item.year}
                      </div>
                    ) : (
                      // Text for Odd index (Text on the left)
                      <div className="text-left md:text-right max-w-[320px]">
                        <h4 className="text-white font-bold text-[18px] lg:text-[20px] mb-2 leading-tight lg:leading-snug">{item.title}</h4>
                        <p className="text-neutral-400 text-[14px] lg:text-[15px] leading-relaxed">{item.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Right Side Content */}
                  <div className={`w-full md:w-1/2 flex 
                    ${textOnRight ? 'md:justify-start md:pl-10' : 'md:justify-start md:pl-10'}
                  `}>
                    {textOnRight ? (
                      // Text for Even index (Text on the right)
                      <div className="text-left max-w-[320px]">
                        <h4 className="text-white font-bold text-[18px] lg:text-[20px] mb-2 leading-tight lg:leading-snug">{item.title}</h4>
                        <p className="text-neutral-400 text-[14px] lg:text-[15px] leading-relaxed">{item.desc}</p>
                      </div>
                    ) : (
                      // Pill for Odd index (Year on the right)
                      <div className="bg-[#D9D9D9] text-[#1A1A1A] font-bold px-8 py-1.5 text-[15px] shadow-sm shrink-0 h-[30px] flex items-center justify-center">
                        {item.year}
                      </div>
                    )}
                  </div>
                  
                </div>
              );
            })}
          </div>
          
        </div>
      </div>
    </section>
  );
};
