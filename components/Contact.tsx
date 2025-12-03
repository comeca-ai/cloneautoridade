import React from 'react';
import { Send, Linkedin, Instagram, Youtube } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-24 bg-surface border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-white mb-6">
              Vamos conversar sobre o futuro do seu negócio?
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Para palestras, advisory, parcerias corporativas ou imprensa, entre em contato através do formulário ou diretamente com nossa equipe.
            </p>

            <div className="space-y-4 mb-10">
              <div className="p-4 bg-midnight border border-slate-800 rounded-lg">
                <h4 className="text-electric font-bold text-sm uppercase mb-1">Assessoria de Imprensa</h4>
                <p className="text-white">beatriz@imprensa.biz</p>
                <p className="text-slate-500 text-sm">(11) 94112-3784</p>
              </div>
              
              <div className="p-4 bg-midnight border border-slate-800 rounded-lg">
                <h4 className="text-electric font-bold text-sm uppercase mb-1">Datarisk</h4>
                <p className="text-white">contato@datarisk.io</p>
                <p className="text-slate-500 text-sm">Projetos Corporativos</p>
              </div>
            </div>

            <div className="flex gap-4">
               <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-electric hover:text-midnight transition-all">
                 <Linkedin size={20} />
               </a>
               <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-electric hover:text-midnight transition-all">
                 <Instagram size={20} />
               </a>
               <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-electric hover:text-midnight transition-all">
                 <Youtube size={20} />
               </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-midnight p-8 rounded-2xl border border-slate-800 shadow-2xl">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Nome Completo</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-surface border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-electric focus:border-electric outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">E-mail Corporativo</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-surface border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-electric focus:border-electric outline-none transition-all"
                  placeholder="voce@empresa.com"
                />
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-slate-400 mb-2">Interesse</label>
                <select 
                  id="interest" 
                  className="w-full bg-surface border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-electric focus:border-electric outline-none transition-all"
                >
                  <option>Contratar Palestra</option>
                  <option>Consultoria / Advisory</option>
                  <option>Imprensa / Entrevista</option>
                  <option>Outros</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Mensagem</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-surface border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-electric focus:border-electric outline-none transition-all"
                  placeholder="Detalhes sobre o evento ou projeto..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-electric text-midnight font-bold py-4 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2"
              >
                Enviar Mensagem
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;