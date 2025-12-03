import React from 'react';
import { BookOpen, LineChart, Code2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-surface relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-midnight/50 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Quem é <span className="text-electric">Jhonata Emerick</span>?
          </h2>
          <div className="w-20 h-1 bg-electric mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
            A ponte entre a ciência de dados avançada e o resultado de negócios. Nem apenas acadêmico, nem apenas executivo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Acadêmico */}
          <div className="bg-midnight/50 border border-slate-800 p-8 rounded-2xl hover:border-electric/50 transition-all duration-300 hover:-translate-y-2 group">
            <div className="w-14 h-14 bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-colors">
              <BookOpen className="w-7 h-7 text-blue-400 group-hover:text-electric" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Rigor Científico</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Doutor em Engenharia da Computação pela Poli-USP com tese em Visão Computacional Médica. Mestre em Finanças Quantitativas pela FGV.
            </p>
            <ul className="text-sm text-slate-500 space-y-2">
              <li className="flex items-center">• Engenheiro Aeronáutico (EESC-USP)</li>
              <li className="flex items-center">• Autor de "Econometria com Eviews"</li>
            </ul>
          </div>

          {/* Card 2: Empreendedor */}
          <div className="bg-midnight/50 border border-slate-800 p-8 rounded-2xl hover:border-electric/50 transition-all duration-300 hover:-translate-y-2 group relative">
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-electric text-midnight text-xs font-bold px-3 py-1 rounded-full">
                Track Record
             </div>
            <div className="w-14 h-14 bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-colors">
              <LineChart className="w-7 h-7 text-blue-400 group-hover:text-electric" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Execução de Negócios</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Co-fundador da Rapiddo (Exit para iFood em 2018). CEO da Datarisk, liderando +500 projetos de IA para grandes empresas.
            </p>
            <ul className="text-sm text-slate-500 space-y-2">
              <li className="flex items-center">• Ciclo de Liquidez Completo</li>
              <li className="flex items-center">• Gestão de Equipes de Alta Performance</li>
            </ul>
          </div>

          {/* Card 3: Institucional */}
          <div className="bg-midnight/50 border border-slate-800 p-8 rounded-2xl hover:border-electric/50 transition-all duration-300 hover:-translate-y-2 group">
            <div className="w-14 h-14 bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-colors">
              <Code2 className="w-7 h-7 text-blue-400 group-hover:text-electric" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Liderança em IA</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Presidente da Associação Brasileira de Inteligência Artificial (ABRIA). Atua no centro das discussões regulatórias e éticas do setor no Brasil.
            </p>
            <ul className="text-sm text-slate-500 space-y-2">
              <li className="flex items-center">• Influência em Políticas Públicas</li>
              <li className="flex items-center">• Estadista do Setor Tech</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;