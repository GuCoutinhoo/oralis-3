
import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const SocialProof: React.FC = () => {
  return (
    <section id="avaliacoes" className="py-24 bg-teal-50/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-teal-600 font-bold text-xs tracking-widest uppercase mb-4 block">Experiências</span>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Confiança de quem já transformou seu sorriso.</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="p-8 rounded-3xl bg-white border border-teal-50 flex flex-col gap-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1 text-teal-500">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              
              <p className="text-slate-600 italic leading-relaxed font-medium">
                "{item.text}"
              </p>
              
              <div className="flex items-center gap-3 pt-4 border-t border-teal-50">
                <div className="w-10 h-10 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center font-bold text-sm">
                  {item.initials}
                </div>
                <div className="text-sm">
                  <div className="font-bold text-slate-900">{item.name}</div>
                  <div className="text-teal-600 text-[10px] font-bold uppercase tracking-wider">Paciente Verificado</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex flex-wrap items-center justify-center gap-12 opacity-30 grayscale pointer-events-none">
          <span className="font-black text-2xl tracking-tighter">ASSOC. ODONTO</span>
          <span className="font-black text-2xl tracking-tighter text-teal-600">PREMIUM HEALTH</span>
          <span className="font-black text-2xl tracking-tighter">GLOBO SAÚDE</span>
          <span className="font-black text-2xl tracking-tighter text-teal-600">ESTÉTICA VIVA</span>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
