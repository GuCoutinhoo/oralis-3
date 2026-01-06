
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm border-b border-slate-100' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Group */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <span className="font-black text-2xl tracking-tighter text-[#0f172a] leading-none uppercase">
            Oralis<span className="text-teal-500">Studio.</span>
          </span>
        </div>

        {/* Dynamic Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {['A Clínica', 'Especialidades', 'Avaliações'].map((item, idx) => (
            <a 
              key={idx}
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className="text-[11px] font-bold text-slate-400 hover:text-[#0f172a] uppercase tracking-[0.2em] transition-all"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <a 
          href={WHATSAPP_LINK} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-[#0f172a] text-white px-7 py-3 rounded-full font-bold text-[11px] uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-md"
        >
          <MessageCircle className="w-4 h-4 text-teal-400" />
          <span>Falar Agora</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
