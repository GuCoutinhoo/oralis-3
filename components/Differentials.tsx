
import React from 'react';
import { DIFFERENTIALS } from '../constants';

const Differentials: React.FC = () => {
  return (
    <section id="diferenciais" className="py-32 bg-teal-50/50 border-y border-teal-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-teal-600 font-bold text-sm tracking-[0.3em] uppercase mb-4 block">Diferenciais Premium</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Onde a tecnologia <br /> encontra o cuidado.
            </h2>
          </div>
          <p className="text-slate-500 font-medium max-w-sm">
            Investimos no que há de mais avançado no mundo para garantir tratamentos precisos, rápidos e confortáveis.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {DIFFERENTIALS.map((item) => (
            <div 
              key={item.id} 
              className="group space-y-6"
            >
              <div className="w-16 h-16 bg-white border border-teal-100 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-2">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
