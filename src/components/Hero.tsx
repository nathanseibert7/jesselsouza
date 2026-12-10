import React from 'react';
import { ArrowRight, Mic, ShieldCheck, Sparkles, Instagram } from 'lucide-react';
import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  return (
    <section
      id="inicio"
      className="relative min-h-[94vh] flex items-center pt-28 pb-16 sm:py-32 lg:py-36 overflow-hidden bg-[#0F172A]"
    >
      {/* Subtle ambient red spotlight in the background */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#E31837]/15 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-10 w-72 h-72 bg-slate-800/40 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Lead Educator Kicker */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider text-[#E31837] mb-4">
              <span className="flex items-center gap-1.5 uppercase tracking-widest text-[#E31837]">
                <Mic className="w-3.5 h-3.5" />
                Jessel Souza
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-200">Cante com Confiança Club</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <a
                href="https://www.instagram.com/jesselsouza/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white flex items-center gap-1 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E31837]" />
                <span>@jesselsouza</span>
              </a>
            </div>

            {/* Giant confident headline (máx. 8 palavras) */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.08] text-balance mb-6">
              A potência e sensibilidade da sua voz.
            </h1>

            {/* Short support sentence centering Jessel's academic credentials */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-xl mb-8">
              Aprenda a cantar com afinação, segurança e consciência vocal com{' '}
              <strong className="text-white font-semibold">Jessel Souza</strong> — formado em
              Música (Licenciatura), pós-graduado em Música e Cognição, graduando em Fonoaudiologia
              e vocalista da Banda Nave Som.
            </p>

            {/* Primary Action Buttons (Prominent Kiwify CTA + WhatsApp) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout()}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-bold text-white bg-[#E31837] hover:bg-[#c4122d] rounded-xl shadow-xl shadow-[#E31837]/35 hover:shadow-[#E31837]/60 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center group"
              >
                <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
                <span>Garantir Vaga no Curso</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <a
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  onContactClick();
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold text-slate-200 hover:text-white rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-white/10 transition-all"
              >
                <span>Tirar dúvidas no WhatsApp</span>
              </a>
            </div>

            {/* Quiet micro proof (unboxed text with separators, no pills) */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-200 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#E31837]" />
                Inscrição 100% Segura no Kiwify
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Acesso Imediato</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Acesso 100% Online</span>
            </div>
          </div>

          {/* Focal Image Column (5 cols) - REAL PHOTO of Jessel Souza on Stage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Subtle crimson ambient halo frame */}
              <div
                className="absolute -inset-1.5 bg-gradient-to-tr from-[#E31837]/40 via-transparent to-slate-700/30 rounded-2xl blur-lg opacity-70"
                aria-hidden="true"
              />

              {/* Dominant Hero Image */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
                <img
                  src="/assets/aistudio/image_fc8b557b.png"
                  alt="Jessel Souza, vocalista da Banda Nave Som, cantando no palco ao vivo"
                  className="w-full h-[440px] sm:h-[520px] object-cover object-top transform hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                
                {/* Atmospheric gradient overlay at bottom for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent pointer-events-none" />
                
                {/* Quiet caption inside image */}
                <div className="absolute bottom-5 left-5 right-5 text-xs text-slate-300 font-medium flex items-center justify-between">
                  <span className="text-white font-semibold">Jessel Souza</span>
                  <span className="text-[#E31837] tracking-wider uppercase text-[11px] font-bold">
                    Música &amp; Voz
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
