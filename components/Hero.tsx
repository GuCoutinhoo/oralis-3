
import React from 'react';
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-teal-50 overflow-hidden">
      {/* Decoração de fundo unificada */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-100/30 -z-10 rounded-l-[100px]"></div>
      
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
          
          {/* Lado Esquerdo: Conteúdo Textual - Ocupando 6 colunas */}
          <div className="lg:col-span-6 space-y-8 lg:space-y-12 animate-in fade-in slide-in-from-left-6 duration-1000">
            
            <div className="space-y-6">
              <h1 className="text-6xl md:text-8xl lg:text-[110px] font-black text-[#0f172a] leading-[0.85] tracking-tighter">
                A arte de <br />
                <span className="italic text-teal-600 font-medium">sorrir</span> com <br />
                confiança.
              </h1>

              <p className="text-xl md:text-2xl text-slate-500 max-w-xl leading-relaxed font-normal">
                No Oralis Studio, transformamos tratamentos odontológicos em experiências de <span className="text-[#0f172a] font-semibold italic">bem-estar</span> e <span className="text-teal-600 font-semibold italic">tecnologia.</span>
              </p>
            </div>

            {/* Área de Conversão */}
            <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-10 pt-2">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-4 bg-[#0f172a] text-white px-10 py-6 rounded-full font-bold text-lg hover:bg-slate-800 transition-all transform active:scale-95 shadow-xl shadow-teal-900/10 group whitespace-nowrap"
              >
                Agendar Avaliação
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Social Proof */}
              <div className="flex flex-col gap-2 shrink-0">
                <div className="flex items-center">
                  <div className="flex -space-x-3 overflow-hidden">
                    {[
                      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100",
                      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100",
                      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=100",
                      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
                    ].map((src, i) => (
                      <img 
                        key={i}
                        className="inline-block h-12 w-12 rounded-full ring-2 ring-white object-cover shadow-sm" 
                        src={src} 
                        alt="Paciente" 
                      />
                    ))}
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white ring-2 ring-white shadow-sm border border-teal-100">
                      <span className="text-xs font-bold text-teal-600">+5k</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] pl-1 whitespace-nowrap">
                  Sorrisos Transformados
                </span>
              </div>
            </div>
          </div>

          {/* Lado Direito: Imagem - Ocupando 6 colunas para ficar maior e mais próxima */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start lg:pl-4 animate-in zoom-in fade-in duration-1000 delay-300">
            <div className="relative w-full max-w-[580px]">
              
              {/* Moldura da Imagem Principal - Aumentada */}
              <div className="relative z-10 rounded-[48px] rounded-tr-[160px] overflow-hidden shadow-[0_40px_100px_-15px_rgba(13,148,136,0.15)] border-[12px] border-white aspect-[5/6]">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                  alt="Oralis Studio Clinic" 
                  className="w-full h-full object-cover grayscale-[0.05] hover:grayscale-0 transition-all duration-1000"
                />
              </div>

              {/* Elementos Flutuantes (Badges) */}
              <div className="absolute -bottom-4 -left-8 lg:-left-12 z-20 bg-white p-6 rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.1)] border border-teal-50 flex items-center gap-4 animate-float">
                <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-600/30">
                  <Zap className="w-6 h-6 fill-current" />
                </div>
                <div className="pr-4">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Tecnologia</div>
                  <div className="text-sm font-black text-slate-900 uppercase whitespace-nowrap">Fluxo Digital 4.0</div>
                </div>
              </div>

              <div className="absolute top-10 -right-6 lg:-right-8 z-20 bg-white/95 backdrop-blur-xl p-4 px-6 rounded-2xl shadow-xl border border-white/50 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-wider whitespace-nowrap">ISO 9001 Certificado</span>
              </div>

              {/* Decoração de Pontos */}
              <div className="absolute -bottom-8 -right-8 grid grid-cols-4 gap-2 opacity-40 -z-10">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-teal-300 rounded-full"></div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
