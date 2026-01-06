
import React from 'react';
import { Search, Monitor, Zap, Heart, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: <Search className="w-8 h-8" />,
    title: "Bio-Scanner 3D",
    step: "01",
    description: "Capturamos a arquitetura do seu sorriso sem moldagens físicas. Precisão digital absoluta desde o primeiro contato."
  },
  {
    icon: <Monitor className="w-8 h-8" />,
    title: "Smile Design",
    step: "02",
    description: "Nossa IA projeta o resultado final, permitindo ajustes estéticos antes mesmo de iniciarmos o tratamento."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Execução 4.0",
    step: "03",
    description: "Tecnologia robótica e microscopia clínica para procedimentos minimamente invasivos e sem dor."
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "VIP Protocol",
    step: "04",
    description: "Certificação de materiais premium e acompanhamento preventivo para garantir a longevidade do seu novo sorriso."
  }
];

const Experience: React.FC = () => {
  return (
    <section className="py-40 bg-white relative overflow-hidden">
      {/* Elementos Decorativos Sutis */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-teal-50/50 to-transparent"></div>
      <div className="absolute top-1/2 -right-20 w-80 h-80 bg-teal-50 rounded-full blur-[100px] opacity-60"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Elegante */}
        <div className="max-w-4xl mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 rounded-lg border border-teal-100">
            <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-black text-teal-600 uppercase tracking-[0.3em]">Masterpiece Journey</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.95]">
            A ciência por trás do seu <br />
            <span className="text-teal-500 italic font-medium">sorriso extraordinário.</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl font-medium leading-relaxed">
            Unimos o olhar artístico de nossos especialistas com a precisão da robótica para um fluxo de atendimento exclusivo.
          </p>
        </div>

        {/* Journey Grid */}
        <div className="relative">
          {/* Linha de conexão sutil no Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 w-full h-px bg-slate-100 -z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, idx) => (
              <div 
                key={idx} 
                className="group relative flex flex-col bg-white p-10 rounded-[40px] border border-slate-50 shadow-[0_20px_50px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_80px_rgba(13,148,136,0.06)] transition-all duration-700 hover:-translate-y-4"
              >
                {/* Indicador de Passo */}
                <div className="absolute top-8 right-8 text-5xl font-black text-slate-50 group-hover:text-teal-50 transition-colors leading-none">
                  {item.step}
                </div>

                {/* Ícone com tratamento de vidro */}
                <div className="w-20 h-20 mb-10 relative">
                  <div className="absolute inset-0 bg-teal-500/5 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative w-full h-full bg-teal-50 rounded-3xl border border-teal-100 flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500 shadow-sm">
                    {item.icon}
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase group-hover:text-teal-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Micro-detalhe Final */}
                <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest">Protocolo Oralis®</span>
                  <ArrowRight className="w-4 h-4 text-teal-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selo de Garantia Inferior */}
        <div className="mt-32 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20">
          <div className="flex flex-col items-center">
            <span className="text-teal-600 font-black text-3xl leading-none">100%</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Digital Workflow</span>
          </div>
          <div className="w-px h-12 bg-slate-100 hidden md:block"></div>
          <div className="flex flex-col items-center">
            <span className="text-slate-900 font-black text-3xl leading-none">Padrão</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Internacional ISO</span>
          </div>
          <div className="w-px h-12 bg-slate-100 hidden md:block"></div>
          <div className="flex flex-col items-center">
            <span className="text-teal-600 font-black text-3xl leading-none">Zero</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Dor Protocol</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
