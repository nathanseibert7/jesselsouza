import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/contact';
import { trackContact } from '../utils/pixel';

export const FloatingWhatsApp: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const teacherPhone = '(51) 99543-1799';
  const whatsappUrl = buildWhatsAppLink(teacherPhone);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip */}
      <div
        className={`bg-slate-900/95 text-slate-200 text-xs px-3.5 py-2 rounded-xl shadow-xl border border-white/10 transition-all duration-300 pointer-events-none hidden sm:block ${
          hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="font-semibold text-white">Dúvidas sobre as aulas?</span>
        <span className="block text-[11px] text-slate-400">Fale com Jessel no WhatsApp</span>
      </div>

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContact()}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Abrir conversa no WhatsApp com Jessel Souza"
        className="w-14 h-14 rounded-full bg-[#E31837] hover:bg-[#c4122d] text-white flex items-center justify-center shadow-2xl shadow-[#E31837]/40 hover:shadow-[#E31837]/60 transform hover:scale-110 active:scale-95 transition-all group"
      >
        <MessageSquare className="w-6 h-6 fill-current group-hover:rotate-6 transition-transform" />
      </a>
    </div>
  );
};
