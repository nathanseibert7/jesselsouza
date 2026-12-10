import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Instagram } from 'lucide-react';
import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F172A]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#inicio"
          className="text-xl sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 font-display group flex items-center gap-2"
        >
          <span>Jessel Souza</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E31837] inline-block opacity-80 group-hover:scale-125 transition-transform"></span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-300"
        >
          <a
            href="#o-club"
            className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E31837] hover:after:w-full after:transition-all whitespace-nowrap shrink-0"
          >
            O Club
          </a>
          <a
            href="#dentro-do-club"
            className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E31837] hover:after:w-full after:transition-all whitespace-nowrap shrink-0"
          >
            Conteúdos
          </a>
          <a
            href="#sobre"
            className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E31837] hover:after:w-full after:transition-all whitespace-nowrap shrink-0"
          >
            Sobre
          </a>
          <a
            href="#planos"
            className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E31837] hover:after:w-full after:transition-all whitespace-nowrap shrink-0"
          >
            Planos
          </a>
          <a
            href="#comparacao"
            className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E31837] hover:after:w-full after:transition-all whitespace-nowrap shrink-0"
          >
            Comparar
          </a>
          <a
            href="#faq"
            className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E31837] hover:after:w-full after:transition-all whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
          <a
            href="https://www.instagram.com/jesselsouza/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:flex text-slate-400 hover:text-white items-center gap-1.5 text-xs transition-colors py-1 whitespace-nowrap shrink-0"
            title="Instagram @jesselsouza"
          >
            <Instagram className="w-4 h-4 text-[#E31837]" />
            <span>@jesselsouza</span>
          </a>
        </nav>

        {/* Zone 3: Actions (Kiwify Checkout + Contato) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              onContactClick();
            }}
            className="px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap"
          >
            Falar no WhatsApp
          </a>

          <a
            href={kiwifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInitiateCheckout()}
            className="px-5 py-2.5 text-xs sm:text-sm font-bold tracking-wide text-white bg-[#E31837] hover:bg-[#c4122d] rounded-lg shadow-lg shadow-[#E31837]/30 hover:shadow-[#E31837]/50 transition-all transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comprar Curso</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex sm:hidden items-center gap-3">
          <a
            href={kiwifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInitiateCheckout()}
            className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#E31837] rounded-md shadow"
          >
            Comprar
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E31837]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0F172A]/98 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all">
          <nav className="flex flex-col gap-4 text-base font-medium text-slate-200">
            <a
              href="#o-club"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              O que é o Club?
            </a>
            <a
              href="#para-quem"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              Para quem é o Club?
            </a>
            <a
              href="#dentro-do-club"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              O que existe dentro do Club?
            </a>
            <a
              href="#cursos"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              Cursos & Metodologia
            </a>
            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              Sobre Jessel Souza
            </a>
            <a
              href="#apresentacoes"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              Apresentações & Afinação
            </a>
            <a
              href="#planos"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              Planos &amp; Preços
            </a>
            <a
              href="#comparacao"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              Comparação dos Planos
            </a>
            <a
              href="#seguranca"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              Segurança &amp; Acesso
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#E31837] transition-colors border-b border-white/5"
            >
              Perguntas Frequentes
            </a>
            <a
              href="https://www.instagram.com/jesselsouza/"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 text-[#E31837] flex items-center gap-2 border-b border-white/5 font-semibold"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram @jesselsouza</span>
            </a>
            <div className="pt-2 flex flex-col gap-3">
              <a
                href={kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout()}
                className="w-full text-center py-3 text-sm font-bold text-white bg-[#E31837] rounded-lg shadow-lg block"
              >
                Inscreva-se Aqui
              </a>
              <a
                href="#contato"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full text-center py-2.5 text-xs font-semibold text-slate-300 hover:text-white border border-white/10 rounded-lg block"
              >
                Dúvidas no WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
