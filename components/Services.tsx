
import React from 'react';
import { MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { SERVICES, WHATSAPP_LINK } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-40 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 rounded-xl border border-teal-100">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span className="text-[10px] font-black text-teal-600 uppercase tracking-[0.2em]">Tecnologia de Ponta</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tighter leading-[0.9] uppercase">
              O futuro da <br />
              <span className="text-slate-200">Odontologia.</span>
            </h2>
          </div>
          <p className="text-lg text-slate-500 font-medium max-w-sm leading-relaxed border-l-2 border-teal-100 pl-8">
            Tratamentos milimétricos, indolores e com previsibilidade digital total. Escolha a excelência.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <div 
              key={service.id} 
              className="group relative bg-white p-12 rounded-[48px] border border-slate-100 transition-all duration-700 hover:border-teal-600/20 hover:shadow-[0_40px_90px_-20px_rgba(13,148,136,0.1)] flex flex-col h-full overflow-hidden hover:-translate-y-3"
            >
              {/* Background Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50/50 rounded-bl-[100px] -z-10 group-hover:bg-teal-50 transition-colors"></div>
              
              <div className="relative mb-12">
                <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-400 group-hover:bg-teal-600 group-hover:text-white group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-sm">
                  {service.icon}
                </div>
                <div className="absolute -top-4 -right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-[#0f172a] text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                    Expertise 4K
                  </span>
                </div>
              </div>

              <h3 className="text-2xl font-black text-slate-950 mb-6 tracking-tight leading-tight group-hover:text-teal-600 transition-colors uppercase">
                {service.title}
              </h3>
              
              <p className="text-slate-500 mb-12 flex-grow leading-relaxed font-medium text-[15px] group-hover:text-slate-600 transition-colors">
                {service.description}
              </p>
              
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-slate-900 font-black text-[11px] uppercase tracking-[0.25em] group/btn"
              >
                <span className="relative">
                  Consultar via WhatsApp
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-teal-500 scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left"></span>
                </span>
                <div className="p-3 bg-teal-50 rounded-full group-hover/btn:bg-teal-500 group-hover/btn:text-white transition-all transform group-hover/btn:rotate-45">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>
            </div>
          ))}
        </div>
        
        {/* Quality Badges */}
        <div className="mt-24 pt-16 border-t border-teal-100 flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
          <span className="font-black text-xl tracking-tighter">99% PREVISIBILIDADE</span>
          <span className="font-black text-xl tracking-tighter">FLUXO 100% DIGITAL</span>
          <span className="font-black text-xl tracking-tighter text-teal-600">ZERO DOR PROTOCOL</span>
        </div>
      </div>
    </section>
  );
};

export default Services;
