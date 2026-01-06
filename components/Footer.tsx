
import React from 'react';
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          
          {/* Brand & Info */}
          <div className="md:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <span className="font-black text-2xl tracking-tighter text-white uppercase">
                Oralis<span className="text-teal-400">Studio.</span>
              </span>
            </div>
            <p className="text-slate-400 text-base leading-relaxed font-medium">
              Referência em odontologia estética e reabilitação oral. Unimos ciência, tecnologia e arte para criar resultados extraordinários e duradouros.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-11 h-11 bg-white/5 rounded-xl text-slate-400 hover:text-white hover:bg-teal-500/20 hover:border-teal-500/30 transition-all flex items-center justify-center border border-white/5">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 bg-white/5 rounded-xl text-slate-400 hover:text-white hover:bg-teal-500/20 hover:border-teal-500/30 transition-all flex items-center justify-center border border-white/5">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-white mb-8 uppercase text-xs tracking-widest">Navegação</h4>
            <ul className="space-y-4 text-[15px] font-medium">
              <li><a href="#diferenciais" className="hover:text-teal-400 transition-colors">Diferenciais</a></li>
              <li><a href="#servicos" className="hover:text-teal-400 transition-colors">Tratamentos</a></li>
              <li><a href="#avaliacoes" className="hover:text-teal-400 transition-colors">Avaliações</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Sobre Nós</a></li>
            </ul>
          </div>
          
          {/* Legal/Ethical */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-white mb-8 uppercase text-xs tracking-widest">Institucional</h4>
            <ul className="space-y-4 text-[15px] font-medium">
              <li><a href="#" className="hover:text-teal-400 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Código de Ética</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Trabalhe Conosco</a></li>
            </ul>
          </div>
          
          {/* Contact Details */}
          <div className="md:col-span-4">
            <h4 className="font-bold text-white mb-8 uppercase text-xs tracking-widest">Atendimento</h4>
            <ul className="space-y-6 text-[15px]">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center shrink-0 border border-teal-500/20">
                  <MapPin className="w-5 h-5 text-teal-400" />
                </div>
                <span className="text-slate-400 group-hover:text-slate-200 transition-colors font-medium">
                  Av. Brg. Faria Lima, 4500 <br /> 
                  Itaim Bibi, São Paulo - SP
                </span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center shrink-0 border border-teal-500/20">
                  <Phone className="w-5 h-5 text-teal-400" />
                </div>
                <span className="text-slate-400 group-hover:text-slate-200 transition-colors font-medium">(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center shrink-0 border border-teal-500/20">
                  <Clock className="w-5 h-5 text-teal-400" />
                </div>
                <span className="text-slate-400 group-hover:text-slate-200 transition-colors font-medium">Seg - Sex: 08h às 20h</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright & Technical Responsibility */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left space-y-1">
            <p className="text-[13px] text-slate-500 font-medium">
              © 2024 Oralis Studio. Todos os direitos reservados. 
            </p>
            <p className="text-[11px] text-slate-600 uppercase tracking-widest font-bold">
              Responsável Técnico: Dr. Lucas Andrade | CRO/SP 123.456
            </p>
          </div>
          <div className="flex items-center gap-6 grayscale opacity-30">
            <img src="https://via.placeholder.com/100x30/FFFFFF/000000?text=CFO" alt="CFO" className="h-6" />
            <img src="https://via.placeholder.com/100x30/FFFFFF/000000?text=ABO" alt="ABO" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
