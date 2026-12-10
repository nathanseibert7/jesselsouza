import React from 'react';
import { ShieldCheck, Globe, MonitorPlay, MessageSquare, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface TrustItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const TRUST_ITEMS: TrustItem[] = [
  {
    number: '01',
    title: 'Pagamento seguro',
    description:
      'Sua inscrição é processada pela Kiwify em ambiente protegido e criptografado para confirmação segura do pagamento.',
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    number: '02',
    title: 'Acesso online',
    description:
      'Estude pela internet de onde estiver, no computador, tablet ou celular, sem depender de envio físico.',
    icon: <Globe className="w-5 h-5" />,
  },
  {
    number: '03',
    title: 'Plataforma de acesso',
    description:
      'Os conteúdos ficam organizados no ambiente de membros da Kiwify, liberado após a confirmação da sua assinatura.',
    icon: <MonitorPlay className="w-5 h-5" />,
  },
  {
    number: '04',
    title: 'Suporte e contato',
    description:
      'Antes ou depois de entrar no Club, você conta com atendimento direto pelo WhatsApp e pelo formulário desta página.',
    icon: <MessageSquare className="w-5 h-5" />,
  },
];

export const SecurityTrustSection: React.FC = () => {
  return (
    <section
      id="seguranca"
      aria-labelledby="security-trust-heading"
      className="py-20 sm:py-28 bg-[#0F172A] relative border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
                Segurança &amp; Confiança
              </div>
              <h2
                id="security-trust-heading"
                className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance"
              >
                Transparência do pagamento ao seu acesso.
              </h2>
            </div>

            <a
              href="#contato"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-[#E31837] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Falar com atendimento direto</span>
              <ArrowRight className="w-4 h-4 text-[#E31837]" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {TRUST_ITEMS.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.04}>
              <article className="h-full group rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/90 hover:border-[#E31837]/40 p-6 flex flex-col justify-between transition-all glow-card">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                      {item.icon}
                    </div>
                    <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-display leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
