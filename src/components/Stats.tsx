import React from 'react';

const stats = [
  {
    number: '15+',
    title: "Années d'expérience",
    description: "Une expertise solide éprouvée auprès des leaders de l'industrie.",
  },
  {
    number: '50+',
    title: 'Clients accompagnés',
    description: 'Des partenariats durables basés sur la confiance et la performance.',
  },
  {
    number: '100%',
    title: 'Engagement résultat',
    description: 'Des objectifs mesurables et un ROI garanti pour chaque mission.',
  }
];

export const Stats = () => {
  return (
    <section className="py-24 bg-stone-900 text-white relative overflow-hidden" id="pourquoi-nous">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-primary)]/10 to-transparent mix-blend-overlay" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-3xl mix-blend-screen" />

      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pourquoi Choisir <span className="text-[var(--color-primary)]">SLS Partner</span> ?
          </h2>
          <p className="text-xl text-neutral-300 font-light">
            L'excellence opérationnelle au service de votre croissance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm relative group"
            >
              {/* Top border accent line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-[var(--color-primary)] rounded-b-md group-hover:w-24 transition-all duration-500" />
              
              <div className="text-6xl md:text-7xl font-black text-[var(--color-primary)] mb-6 drop-shadow-sm">
                {stat.number}
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {stat.title}
              </h3>
              <p className="text-neutral-400 leading-relaxed font-light">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
