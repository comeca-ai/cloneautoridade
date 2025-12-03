import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-midnight py-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Jhonata Emerick. Todos os direitos reservados.
        </div>
        <div className="flex gap-6 text-sm text-slate-500">
          <a href="#" className="hover:text-electric transition-colors">Media Kit</a>
          <a href="#" className="hover:text-electric transition-colors">Política de Privacidade</a>
          <a href="#" className="hover:text-electric transition-colors">Termos de Uso</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;