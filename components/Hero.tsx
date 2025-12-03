import React from 'react';
import { ArrowRight, Brain, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-midnight z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-electric/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 opacity-40"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>
        
        {/* Binary/Data pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Left Content */}
        <div className="space-y-8 text-center lg:text-left pt-10 lg:pt-0">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-electric animate-pulse"></span>
            <span className="text-xs font-medium text-slate-300 tracking-wide uppercase">Visionário Pragmático</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight text-white">
            O Empreendedor que te ensina a separar <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric to-blue-400">O Joio do Trigo</span> <br />
            em Inteligência Artificial
          </h1>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            PhD em IA, CEO da Datarisk e Presidente da ABRIA. Transformo a complexidade da "caixa-preta" dos algoritmos em alavancas de valor tangível para o C-Level.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a 
              href="#palestras" 
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-midnight bg-electric rounded-lg hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] group"
            >
              Contrate para Palestras
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#newsletter" 
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-transparent border border-slate-600 rounded-lg hover:border-electric hover:text-electric transition-all duration-300"
            >
              Assine a Newsletter
            </a>
          </div>

          {/* Mini trust indicators */}
          <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 text-slate-500 text-sm font-medium">
             <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-slate-400" />
                <span>PhD pela USP</span>
             </div>
             <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-slate-400" />
                <span>CEO Datarisk</span>
             </div>
          </div>
        </div>

        {/* Right Image (Jhonata Emerick) */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md aspect-[4/5] lg:aspect-square">
            <div className="absolute inset-0 bg-gradient-to-tr from-electric/20 to-transparent rounded-2xl -rotate-6 transform scale-95 blur-sm"></div>
            <div className="absolute inset-0 bg-slate-800 rounded-2xl rotate-3 transform border border-slate-700/50"></div>
            {/* Image Container */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden border border-slate-700/50 bg-slate-900 flex items-end justify-center shadow-2xl">
               <img 
                 src="https://unavatar.io/twitter/jhonataemck" 
                 alt="Jhonata Emerick - PhD em IA e CEO da Datarisk" 
                 className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent"></div>
               
               {/* Floating Card */}
               <div className="absolute bottom-8 left-8 right-8 bg-surface/90 backdrop-blur-md p-4 rounded-xl border border-slate-700 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-electric/20 rounded-full flex items-center justify-center text-electric">
                      <TrendingUp size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold">1.4M+ Impactados</p>
                      <p className="text-xs text-slate-400">Através de publicações e palestras</p>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;