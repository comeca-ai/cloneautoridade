import React from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

const Newsletter: React.FC = () => {
  return (
    <section id="newsletter" className="py-24 relative overflow-hidden">
      {/* Background with different tone */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight to-slate-900"></div>
      
      {/* Amber/Gold accent for "Joio do Trigo" brand */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-harvest/10 blur-[100px] rounded-full"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block p-3 rounded-full bg-harvest/10 mb-6 border border-harvest/20">
           <Mail className="w-8 h-8 text-harvest" />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
          Newsletter <span className="text-harvest">O Joio do Trigo</span>
        </h2>
        
        <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Pelo menos 15% da audiência são tomadores de decisão C-Level. Receba semanalmente análises profundas sobre Dados, IA e Tecnologia sem o <i>hype</i> vazio.
        </p>

        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-2 md:p-3 max-w-lg mx-auto flex flex-col md:flex-row gap-2 shadow-2xl shadow-black/50">
          <input 
            type="email" 
            placeholder="Seu melhor e-mail corporativo" 
            className="flex-1 bg-transparent border-none text-white placeholder-slate-500 focus:ring-0 px-4 py-3 outline-none"
          />
          <button className="bg-harvest text-midnight font-bold px-8 py-3 rounded-xl hover:bg-white transition-colors shadow-lg">
            Assinar Grátis
          </button>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-slate-400">
           <div className="flex items-center gap-2">
             <CheckCircle2 size={16} className="text-harvest" />
             <span>Análises de Mercado</span>
           </div>
           <div className="flex items-center gap-2">
             <CheckCircle2 size={16} className="text-harvest" />
             <span>Zero Spam</span>
           </div>
           <div className="flex items-center gap-2">
             <CheckCircle2 size={16} className="text-harvest" />
             <span>+20.000 Leitores</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;