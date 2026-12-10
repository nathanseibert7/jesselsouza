import React from 'react';
import { ListChecks, CreditCard, KeyRound, PlayCircle, ArrowRight } from 'lucide-react';

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Escolha seu plano.',
    description: 'Veja abaixo as opções disponíveis e selecione o formato ideal para o seu momento.',
    icon: <ListChecks className="w-5 h-5" />,
  },
  {
    number: '02',
    title: 'Faça sua inscrição.',
    description: 'Conclua sua assinatura com segurança pela página oficial de checkout na Kiwify.',
    icon: <CreditCard className="w-5 h-5" />,
  },
  {
    number: '03',
    title: 'Receba seu acesso.',
    description: 'Após a confirmação, seus dados de entrada chegam para acessar o ambiente do Club.',
    icon: <KeyRound className="w-5 h-5" />,
  },
  {
    number: '04',
    title: 'Comece a estudar e continue evoluindo.',
    description: 'Pratique no seu ritmo, explore os conteúdos e siga desenvolvendo sua voz.',
    icon: <PlayCircle className="w-5 h-5" />,
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="como-funciona"
      aria-labelledby="how-it-works-heading"
      className="py-20 sm:py-28 bg-[#0F172A] relative border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-xl">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
              Como Funciona?
            </div>
            <h2
              id="how-it-works-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance"
            >
              Do primeiro clique ao seu estudo diário em 4 passos.
            </h2>
          </div>

          <a
            href="#planos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-[#E31837] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ver opções de assinatura</span>
            <ArrowRight className="w-4 h-4 text-[#E31837]" />
          </a>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {STEPS.map((step) => (
            <article
              key={step.number}
              className="group rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/90 hover:border-[#E31837]/40 p-6 flex flex-col justify-between transition-all glow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                    {step.icon}
                  </div>
                  <span className="text-xs font-semibold tracking-wider text-slate-400 tabular-nums">
                    Passo {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-display leading-snug mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
