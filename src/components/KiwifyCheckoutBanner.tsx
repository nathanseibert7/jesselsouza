import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Zap, CreditCard } from 'lucide-react';
import { trackInitiateCheckout } from '../utils/pixel';

// Links de checkout da Kiwify (um por plano)
const KIWIFY_MENSAL_URL = 'https://pay.kiwify.com.br/mGAYls0';
const KIWIFY_ANUAL_URL = 'https://pay.kiwify.com.br/RgXjyR1';

export const KiwifyCheckoutBanner: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#0F172A] relative overflow-hidden">
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E31837]/20 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="rounded-3xl border-2 border-[#E31837]/50 bg-gradient-to-br from-slate-900/95 via-slate-900 to-[#0F172A] p-8 sm:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
          
          {/* Subtle background decoration */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#E31837]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Real Course Banner Graphic (5 cols) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="/assets/aistudio/image_cad8224e.png"
                  alt="Clube do Cante com Confiança PRO com Jessel Souza"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Text & Buy CTA (7 cols) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-[#E31837] text-xs font-semibold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Inscrições Oficiais Abertas</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display leading-[1.15] mb-4 text-balance">
                Cante com a segurança e a potência de quem domina os palcos.
              </h2>

              <p className="text-base text-slate-300 max-w-2xl mb-6 leading-relaxed">
                Aprenda o passo a passo com <strong className="text-white">Jessel Souza</strong> —
                formado em Música (Licenciatura), pós-graduado em Música e Cognição, graduando em
                Fonoaudiologia e vocalista da Banda Nave Som. Técnica vocal, respiração e afinação no
                método <strong className="text-white">Cante com Confiança</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-300 mb-8">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E31837]" />
                  Acesso Imediato
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E31837]" />
                  Ambiente 100% Online
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#E31837]" />
                  Pagamento Seguro via Kiwify
                </span>
              </div>

              {/* Dois botões: plano anual (destaque) e plano mensal */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href={KIWIFY_ANUAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout()}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base text-white bg-[#E31837] hover:bg-[#c4122d] shadow-xl shadow-[#E31837]/40 hover:shadow-[#E31837]/60 transition-all transform hover:-translate-y-0.5 active:translate-y-0 group"
                >
                  <Zap className="w-5 h-5 fill-current" />
                  <span>Plano Anual</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href={KIWIFY_MENSAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout()}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base text-white border-2 border-[#E31837] hover:bg-[#E31837]/15 transition-all transform hover:-translate-y-0.5 active:translate-y-0 group"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Plano Mensal</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
