'use client';
import React, { useState } from 'react';

const faqs = [
  { question: 'Comment se déroule un premier rendez-vous ?', answer: 'Lors de notre premier échange, nous analysons vos besoins spécifiques, vos processus actuels et vos objectifs pour définir la meilleure approche d\'accompagnement.' },
  { question: 'Travaillez-vous uniquement avec de grands comptes ?', answer: 'Nous accompagnons des entreprises de toutes tailles, des PME aux grands groupes internationaux, avec des solutions adaptées à chaque échelle.' },
  { question: 'Proposez-vous des solutions sur mesure ?', answer: 'Absolument. Chaque chaîne d\'approvisionnement est unique, c\'est pourquoi toutes nos recommandations et stratégies sont personnalisées.' },
  { question: 'Intervenez-vous à l\'international ?', answer: 'Oui, nous accompagnons nos clients sur des projets d\'envergure internationale grâce à notre réseau de partenaires et notre expertise globale.' },
  { question: 'Quels sont vos délais de mise en œuvre ?', answer: 'Les délais varient selon la complexité du projet. Un audit rapide peut prendre quelques semaines, tandis qu\'une transformation complète s\'étale sur plusieurs mois.' },
  { question: 'Assurez-vous la formation de nos équipes ?', answer: 'Oui, le transfert de compétences fait partie intégrante de notre approche pour pérenniser les résultats obtenus.' },
  { question: 'Comment mesurez-vous la performance de vos solutions ?', answer: 'Nous définissons ensemble des KPIs précis (coûts, délais, qualité) avant le début du projet et assurons un suivi régulier de ces indicateurs.' },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#F9F9F9] py-24" id="faq">
      <div className="container max-w-5xl mx-auto px-6 lg:px-12">
        <div className="bg-white rounded-[2rem] p-8 md:p-16 lg:p-20 shadow-[0_4px_40px_rgba(0,0,0,0.03)] border border-neutral-100">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-[32px] font-bold text-[#1A1A1A] mb-3">
              Questions fréquentes
            </h2>
            <p className="text-[#9CA3AF] text-[15px]">
              Trouvez rapidement les réponses à vos questions
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border border-neutral-100 rounded-xl overflow-hidden bg-white hover:border-neutral-200 transition-colors duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center bg-transparent focus:outline-none"
                >
                  <span className="font-semibold text-[15px] text-[#1A1A1A] pr-8">
                    {faq.question}
                  </span>
                  <span className="shrink-0 text-neutral-400">
                    <svg 
                      className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                
                {/* Expandable Content */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-[500px] opacity-100 pb-5 px-6' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-[#6B7280] text-[14px] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
