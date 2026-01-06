
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const WhatsAppButton: React.FC = () => {
  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] group flex items-center justify-center"
      aria-label="Falar no WhatsApp"
    >
      {/* Tooltip */}
      <div className="absolute right-full mr-4 bg-white text-slate-800 px-4 py-2 rounded-xl shadow-xl border border-slate-100 font-bold text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 pointer-events-none hidden md:block">
        Fale conosco agora!
      </div>
      
      {/* Button Body */}
      <div className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transform hover:scale-110 active:scale-95 transition-all duration-300">
        <MessageCircle className="w-8 h-8" />
        {/* Pulsing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-[#25D366] animate-ping opacity-25"></div>
      </div>
    </a>
  );
};

export default WhatsAppButton;
