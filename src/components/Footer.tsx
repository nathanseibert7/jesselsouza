import React from 'react';
import { Phone, ArrowUp, Instagram, ExternalLink } from 'lucide-react';
import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';

export const Footer: React.FC = () => {
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0b1120] border-t border-white/5 py-16 text-slate-400 text-xs">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          {/* Brand */}
          <div>
            <a
              href="#inicio"
              className="text-lg font-bold text-white font-display tracking-tight flex items-center gap-2 mb-2"
            >
              <span>Jessel Souza</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E31837] inline-block opacity-80"></span>
            </a>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              Formado em Música (Licenciatura), pós-graduado em Música e Cognição, graduando em
              Fonoaudiologia e vocalista da Banda Nave Som. Criador do{' '}
              <strong className="text-white">Cante com Confiança Club</strong>.
            </p>
          </div>

          {/* Navigation Links Mirror + Kiwify + Instagram */}
          <nav aria-label="Navegação do rodapé" className="flex flex-wrap items-center gap-6 text-slate-300 text-xs font-medium">
            <a href="#o-club" className="hover:text-white transition-colors">O Club</a>
            <a href="#para-quem" className="hover:text-white transition-colors">Para Quem</a>
            <a href="#dentro-do-club" className="hover:text-white transition-colors">Conteúdos</a>
            <a href="#desenvolvimento" className="hover:text-white transition-colors">Desenvolvimento</a>
            <a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a>
            <a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a>
            <a href="#cursos" className="hover:text-white transition-colors">Cursos</a>
            <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
            <a href="#apresentacoes" className="hover:text-white transition-colors">Palco &amp; Afinação</a>
            <a href="#planos" className="hover:text-white transition-colors">Planos</a>
            <a href="#comparacao" className="hover:text-white transition-colors">Comparação</a>
            <a href="#seguranca" className="hover:text-white transition-colors">Segurança</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a href={kiwifyUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackInitiateCheckout()} className="text-[#E31837] hover:underline font-bold flex items-center gap-1">
              <span>Inscreva-se Aqui</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.instagram.com/jesselsouza/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Instagram className="w-4 h-4 text-[#E31837]" />
              <span>@jesselsouza</span>
            </a>
          </nav>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao início da página"
            className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#E31837]" />
              <a href="tel:+5551995431799" className="hover:text-slate-300 transition-colors">
                (51) 99543-1799
              </a>
            </div>
          </div>
          <p>© {new Date().getFullYear()} Jessel Souza. Todos os direitos reservados.</p>
        </div>

      </div>
    </footer>
  );
};
