
import React from 'react';
import { GALLERY_CASES } from '../constants';

const BeforeAfter: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden border-t border-teal-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-teal-600 font-bold text-sm tracking-widest uppercase mb-4 block">Resultados Reais</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
              A ciência transformando <br /> a estética do seu sorriso.
            </h2>
          </div>
          <p className="text-slate-500 md:max-w-xs text-sm leading-relaxed font-medium">
            Cada sorriso é único. Nossos tratamentos são personalizados para respeitar sua fisionomia e personalidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {GALLERY_CASES.map((item) => (
            <div key={item.id} className="group cursor-default">
              <div className="flex gap-4 mb-6">
                <div className="relative flex-1 aspect-[4/3] rounded-[40px] overflow-hidden shadow-lg">
                  <img src={item.imageBefore} alt="Antes" className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Antes</div>
                </div>
                <div className="relative flex-1 aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl ring-4 ring-teal-50">
                  <img src={item.imageAfter} alt="Depois" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-teal-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-teal-600/20">Depois</div>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-teal-600 uppercase tracking-tighter">{item.category}</span>
                <h3 className="text-xl font-black text-slate-900 uppercase">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
