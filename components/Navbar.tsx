import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Palestras', href: '#palestras' },
    { name: 'Newsletter', href: '#newsletter' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className="fixed w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="font-serif text-2xl font-bold tracking-tight text-white">
              Jhonata <span className="text-electric">Emerick</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-electric transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contato"
              className="px-6 py-2.5 text-sm font-bold text-midnight bg-electric rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
            >
              Contratar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute w-full bg-midnight/95 border-b border-slate-800 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-slate-300 hover:text-electric hover:bg-slate-800/50 rounded-md"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="#contato"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-6 py-3 text-base font-bold text-midnight bg-electric rounded-md hover:bg-white transition-colors"
            >
              Contratar Palestra
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;