import React from 'react';
import { Mic2, Users, Lightbulb, ArrowRight } from 'lucide-react';

const Speaking: React.FC = () => {
  return (
    <section id="palestras" className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Left */}
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Do Potencial à Prática: <br />
              <span className="text-electric">Como a IA Constrói Valor</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Diferente de palestras futuristas que geram ansiedade, Jhonata traz táticas comprovadas. Ele explica <strong>como</strong> fazer a IA gerar dinheiro agora, e não apenas o que vai acontecer em 2050.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 bg-electric/10 rounded-full flex items-center justify-center text-electric">
                    <Mic2 size={20} />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Palestras Keynote</h4>
                  <p className="text-slate-400 text-sm mt-1">
                    Temas como "ROI da Inteligência Artificial", "Futuro do Trabalho e Copilotagem" e "O Poder da Ousadia no Empreendedorismo".
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 bg-electric/10 rounded-full flex items-center justify-center text-electric">
                    <Users size={20} />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Advisory & Board Member</h4>
                  <p className="text-slate-400 text-sm mt-1">
                    Conselhamento estratégico para empresas que precisam navegar a transformação de dados sem cair no hype.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 bg-electric/10 rounded-full flex items-center justify-center text-electric">
                    <Lightbulb size={20} />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Workshops Executivos</h4>
                  <p className="text-slate-400 text-sm mt-1">
                    Imersões de alta densidade para C-Level e decisores sobre implementação de IA e cultura Data-Driven.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10">
              <a 
                href="#contato" 
                className="inline-flex items-center px-8 py-3 text-base font-bold text-midnight bg-electric rounded-lg hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              >
                Solicitar Proposta
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Visual Right - Stacked Cards */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Card 1 */}
            <div className="absolute top-0 right-0 w-80 h-96 bg-slate-800 rounded-xl overflow-hidden shadow-2xl border border-slate-700 transform rotate-6 hover:rotate-0 transition-all duration-500 z-10">
               <img src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=600&auto=format&fit=crop" alt="Palestra Tech" className="w-full h-full object-cover opacity-80" />
               <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-midnight to-transparent">
                 <p className="text-white font-bold">Web Summit Rio</p>
               </div>
            </div>
            {/* Card 2 */}
            <div className="absolute top-10 right-20 w-80 h-96 bg-slate-800 rounded-xl overflow-hidden shadow-2xl border border-slate-700 transform -rotate-3 hover:rotate-0 transition-all duration-500 z-20">
               <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600&auto=format&fit=crop" alt="Palestra Corporate" className="w-full h-full object-cover opacity-80" />
               <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-midnight to-transparent">
                 <p className="text-white font-bold">Febraban Tech</p>
               </div>
            </div>
             {/* Decorative Circle */}
             <div className="absolute bottom-0 left-10 w-40 h-40 bg-electric/20 blur-3xl rounded-full z-0"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Speaking;