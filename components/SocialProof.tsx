import React from 'react';

const SocialProof: React.FC = () => {
  // Placeholder logic for logos - normally these would be SVGs
  const brands = [
    { name: "Forbes", text: "Forbes" },
    { name: "Exame", text: "Exame" },
    { name: "USP", text: "USP" },
    { name: "FGV", text: "FGV" },
    { name: "Datarisk", text: "Datarisk" },
    { name: "Safra", text: "Banco Safra" },
    { name: "CNBC", text: "CNBC" },
  ];

  return (
    <section className="py-10 border-y border-slate-800 bg-midnight/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-slate-500 text-sm mb-6 uppercase tracking-widest font-semibold">
          Confiança de grandes instituições e mídia
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, index) => (
            <div key={index} className="text-xl md:text-2xl font-serif font-bold text-slate-400 hover:text-electric transition-colors cursor-default">
              {brand.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;