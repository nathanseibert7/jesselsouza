import React from 'react';
import {
  Repeat,
  Layers,
  Mic,
  Sliders,
  MessageCircle,
  BookPlus,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';

import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';

interface ClubPillar {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const CLUB_PILLARS: ClubPillar[] = [
  {
    number: '01',
    title: 'Aprendizado contínuo',
    description:
      'Evolução progressiva no seu ritmo, com acesso contínuo para praticar, revisar fundamentos e consolidar sua voz.',
    icon: <Repeat className="w-5 h-5" />,
  },
  {
    number: '02',
    title: 'Diferentes conteúdos em um só lugar',
    description:
      'Aulas estruturadas, exercícios guiados e materiais complementares reunidos em um ambiente organizado.',
    icon: <Layers className="w-5 h-5" />,
  },
  {
    number: '03',
    title: 'Desenvolvimento vocal',
    description:
      'Construção consciente de apoio respiratório, resistência, afinação e alcance sem esforço na garganta.',
    icon: <Mic className="w-5 h-5" />,
  },
  {
    number: '04',
    title: 'Canto e técnica',
    description:
      'Técnica vocal aplicada diretamente às músicas, equilibrando projeção, controle dinâmico e timbre natural.',
    icon: <Sliders className="w-5 h-5" />,
  },
  {
    number: '05',
    title: 'Comunicação',
    description:
      'Clareza, intenção e expressividade para transmitir verdade na voz e gerar conexão real com quem te ouve.',
    icon: <MessageCircle className="w-5 h-5" />,
  },
  {
    number: '06',
    title: 'Novos materiais e possibilidades de aprendizado',
    description:
      'Conteúdos extras e novas frentes de estudo para manter sua prática viva e sua evolução em movimento.',
    icon: <BookPlus className="w-5 h-5" />,
  },
];

export const ClubSection: React.FC = () => {
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  return (
    <section
      id="o-club"
      aria-labelledby="club-heading"
      className="py-20 sm:py-28 bg-[#0F172A] relative border-t border-white/5"
    >
      {/* Subtle ambient crimson glow aligned with site palette */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-[#E31837]/10 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
              O Que É o Club?
            </div>

            <h2
              id="club-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white font-display leading-[1.14] text-balance mb-5"
            >
              Não é apenas mais um curso. É o próximo passo da sua evolução.
            </h2>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-7">
              O <strong className="text-white font-semibold">Cante com Confiança Club</strong> foi
              criado para quem entende que desenvolver a voz é um processo contínuo. Aqui, você
              encontra diferentes conteúdos e possibilidades de aprendizado para continuar
              praticando, explorando e aprimorando suas habilidades.
            </p>

            {/* Unboxed summary row (zero-pill compliance) */}
            <div className="pt-5 border-t border-white/10 mb-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span className="text-slate-200 font-medium">Ecossistema contínuo</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Voz, técnica &amp; comunicação</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Acesso imediato Kiwify</span>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-3">
              <a
                href={kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#E31837] hover:bg-[#c4122d] rounded-xl shadow-lg shadow-[#E31837]/25 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Entrar para o Club</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#dentro-do-club"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-200 hover:text-white rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-white/10 transition-colors whitespace-nowrap"
              >
                <span>Ver o que há no Club</span>
                <ChevronDown className="w-4 h-4 text-[#E31837]" />
              </a>
            </div>
          </div>

          {/* Right Bento Grid of 6 Club Pillars (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {CLUB_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="group rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/90 hover:border-[#E31837]/40 p-5 sm:p-6 flex flex-col justify-between transition-all glow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                      {pillar.icon}
                    </div>
                    <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white font-display leading-snug mb-1.5">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
