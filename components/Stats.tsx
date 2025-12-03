import React from 'react';

const Stats: React.FC = () => {
  return (
    <section className="py-20 bg-midnight border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-800">
          <div className="text-center px-4">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif">
              +500
            </div>
            <div className="text-sm md:text-base text-electric font-medium uppercase tracking-wider">
              Soluções Entregues
            </div>
            <p className="text-xs text-slate-500 mt-2">Datarisk & Consultoria</p>
          </div>
          
          <div className="text-center px-4">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif">
              1.4M+
            </div>
            <div className="text-sm md:text-base text-electric font-medium uppercase tracking-wider">
              Pessoas Impactadas
            </div>
            <p className="text-xs text-slate-500 mt-2">Conteúdo & Publicações</p>
          </div>

          <div className="text-center px-4">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif">
              R$ Bi+
            </div>
            <div className="text-sm md:text-base text-electric font-medium uppercase tracking-wider">
              Redução de Risco
            </div>
            <p className="text-xs text-slate-500 mt-2">Em carteiras analisadas</p>
          </div>

          <div className="text-center px-4">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif">
              #1
            </div>
            <div className="text-sm md:text-base text-electric font-medium uppercase tracking-wider">
              Liderança
            </div>
            <p className="text-xs text-slate-500 mt-2">Presidente ABRIA</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;