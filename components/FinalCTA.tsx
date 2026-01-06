
import React from 'react';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-32 bg-slate-900 px-6 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[100px] -z-0"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-teal-500/10 rounded-full border border-teal-500/20 text-teal-400 text-[10px] font-black uppercase tracking-[0.4em]">
              <ShieldCheck className="w-4 h-4" />
              Atendimento Referência
            </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter">
            O seu melhor sorriso <br />
            <span className="text-teal-400">começa hoje.</span>
          </h2>
          
          <p className="text-slate-400 text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
            Não comprometa sua saúde e autoestima com amadorismos. Escolha a excelência que seu sorriso merece.
          </p>
          
          <div className="pt-10 flex flex-col items-center gap-10">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-6 bg-teal-500 text-white px-16 py-8 rounded-[24px] font-black text-2xl hover:bg-white hover:text-teal-600 transition-all transform hover:-translate-y-2 shadow-2xl shadow-teal-500/30 group active:scale-95"
            >
              <MessageCircle className="w-10 h-10 group-hover:rotate-12 transition-transform" />
              FALAR NO WHATSAPP
            </a>
            
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4 opacity-40">
              <span className="text-white font-black text-sm tracking-[0.3em] uppercase">ISO 9001 CERTIFIED</span>
              <span className="text-teal-400 font-black text-sm tracking-[0.3em] uppercase">PREMIUM CARE</span>
              <span className="text-white font-black text-sm tracking-[0.3em] uppercase">BIOTECH READY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
