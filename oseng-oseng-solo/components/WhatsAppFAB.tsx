import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WA_LINK } from '../constants';

const WhatsAppFAB: React.FC = () => {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all duration-300 flex items-center justify-center group transform hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:mr-2 transition-all duration-500 font-bold text-sm">
        Hubungi Kami
      </span>
      <MessageCircle size={28} />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 -z-10 group-hover:hidden"></span>
    </a>
  );
};

export default WhatsAppFAB;