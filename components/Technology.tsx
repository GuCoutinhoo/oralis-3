
import React from 'react';
import { Cpu, Zap, Radio, Database } from 'lucide-react';

const Technology: React.FC = () => {
  return (
    <section className="py-12 bg-slate-900 text-white overflow-hidden relative">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#14b8a6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 lg:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex items-center gap-3 group">
            <Cpu className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
            <span className="font-bold tracking-widest text-sm uppercase">SmartCAD™ 4.0</span>
          </div>
          <div className="flex items-center gap-3 group">
            <Radio className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
            <span className="font-bold tracking-widest text-sm uppercase">BioLaser™ Tech</span>
          </div>
          <div className="flex items-center gap-3 group">
            <Database className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
            <span className="font-bold tracking-widest text-sm uppercase">CloudDent™ AI</span>
          </div>
          <div className="flex items-center gap-3 group">
            <Zap className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
            <span className="font-bold tracking-widest text-sm uppercase">iTero® Element</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
