import React from 'react';

const partners = [
  { name: 'LabelTech', logo: 'https://placehold.co/200x80/FFFFFF/1A1A1A?text=LABEL+TECH' },
  { name: 'Leibinger', logo: 'https://placehold.co/200x80/FFFFFF/1A1A1A?text=LEIBINGER' },
  // Adding a few more generic placeholders just to fill the layout properly as typical in marquees
  { name: 'Partner 3', logo: 'https://placehold.co/200x80/FFFFFF/1A1A1A?text=PARTNER' },
];

export const Partners = ({ title = "Ils nous font confiance" }: { title?: string }) => {
  return (
    <section className="py-20 bg-white" id="partenaires">
      <div className="container max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">
            {title}
          </h2>
        </div>

        {/* Logo Grid */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {partners.map((partner, index) => (
            <div key={index} className="transition-transform duration-300 transform hover:scale-105">
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`} 
                className="h-12 md:h-16 w-auto object-contain mix-blend-multiply"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
