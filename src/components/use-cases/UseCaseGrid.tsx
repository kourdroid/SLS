import React from 'react';
import Image from 'next/image';

const useCases = [
  {
    id: 1,
    title: 'Optimisation d’entrepôt industriel',
    quote: '"Grâce à leur expertise, nous avons réduit nos coûts logistiques de 25% tout en améliorant nos délais de livraison. Un partenaire de confiance."',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c86a76?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Externalisation logistique PME',
    quote: '"La visibilité en temps réel sur nos flux nous a permis de gagner en réactivité et de mieux servir nos clients. Une solution vraiment performante."',
    image: 'https://images.unsplash.com/photo-1553413002-9c2b4fe8bc60?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Digitalisation des stocks',
    quote: '"L\'accompagnement personnalisé et l\'expertise des équipes ont été déterminants dans la transformation de notre supply chain."',
    image: 'https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Mise en place KPI logistiques',
    quote: '"Grâce à leur expertise, nous avons réduit nos coûts logistiques de 25% tout en améliorant nos délais de livraison. Un partenaire de confiance."',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Formation équipes logistiques',
    quote: '"La visibilité en temps réel sur nos flux nous a permis de gagner en réactivité et de mieux servir nos clients. Une solution vraiment performante."',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'Traçabilité & visibilité supply chain',
    quote: '"L\'accompagnement personnalisé et l\'expertise des équipes ont été déterminants dans la transformation de notre supply chain."',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1600&auto=format&fit=crop',
  },
];

export const UseCaseGrid = () => {
  return (
    <section className="bg-[#F7F7F7] relative z-20 py-16 lg:py-24">
      <div className="w-full max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        {/* Title */}
        <div className="flex justify-center items-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-[40px] font-bold text-[#1D1D1B] font-['Rubik']">
            Use cases
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {useCases.map((useCase) => (
            <div 
              key={useCase.id} 
              className="group relative flex flex-col w-full h-[580px] lg:h-[600px] rounded-[10px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-[#1D1D1B] border border-gray-200"
            >
              {/* Background Image */}
              <div className="absolute top-0 left-0 w-full h-[65%]">
                <img 
                  src={useCase.image} 
                  alt={useCase.title} 
                  className="w-full h-full object-cover rounded-t-[10px] transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Overlay Gradient (smooth fade into dark bottom) */}
              <div 
                className="absolute inset-0 rounded-[10px]"
                style={{
                  background: 'linear-gradient(180deg, rgba(29, 29, 27, 0) 40%, #1D1D1B 65%)'
                }}
              />

              {/* Content box - pinned to bottom with flex layout for better spacing */}
              <div className="absolute inset-x-0 bottom-0 p-8 lg:p-10 flex flex-col items-start justify-end h-[50%]">
                <h3 className="text-white text-[28px] lg:text-[30px] font-bold font-['Rubik'] leading-tight mb-2">
                  Use case {useCase.id}
                </h3>
                <h4 className="text-[#FFCD0E] text-[22px] lg:text-[24px] font-['Rubik'] italic font-normal mb-4 leading-snug">
                  {useCase.title}
                </h4>
                <p className="text-white/70 text-[16px] xl:text-[17px] font-['Rubik'] font-normal leading-relaxed text-justify line-clamp-4">
                  {useCase.quote}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-5 mt-16 lg:mt-24">
          <button className="w-[55px] h-[55px] rounded-full flex items-center justify-center bg-white shadow-[0px_2px_8px_rgba(0,0,0,0.11)] group transition-all duration-300">
            <span className="text-[#1D1D1B] text-[24px] font-['Rubik'] font-normal">1</span>
          </button>
          <button className="w-[48px] h-[48px] rounded-full flex items-center justify-center bg-[#C8C3C4]/50 shadow-[0px_2px_8px_rgba(0,0,0,0.11)] hover:bg-white hover:w-[55px] hover:h-[55px] transition-all duration-300 group">
            <span className="text-[#1D1D1B] text-[20px] font-['Rubik'] font-normal group-hover:text-[24px]">2</span>
          </button>
        </div>
      </div>
    </section>
  );
};
