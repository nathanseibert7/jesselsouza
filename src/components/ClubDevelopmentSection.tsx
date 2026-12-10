import React from 'react';
import { Mic, Music, ShieldCheck, MessageSquare, Check } from 'lucide-react';

interface DevelopmentCategory {
  number: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: string[];
}

const DEVELOPMENT_CATEGORIES: DevelopmentCategory[] = [
  {
    number: '01',
    title: 'Sua Voz',
    subtitle: 'Fundamentos e domínio fisiológico',
    icon: <Mic className="w-5 h-5" />,
    items: [
      'Respiração',
      'Apoio',
      'Postura',
      'Vocalizes',
      'Técnica vocal',
      'Afinação',
      'Controle vocal',
    ],
  },
  {
    number: '02',
    title: 'Seu Canto',
    subtitle: 'Aplicação musical e prática',
    icon: <Music className="w-5 h-5" />,
    items: [
      'Segurança',
      'Expressividade',
      'Interpretação',
      'Desenvolvimento técnico',
      'Prática',
    ],
  },
  {
    number: '03',
    title: 'Sua Confiança',
    subtitle: 'Liberdade emocional ao cantar',
    icon: <ShieldCheck className="w-5 h-5" />,
    items: [
      'Cantar sem medo',
      'Desenvolver segurança',
      'Vencer bloqueios',
      'Expressar-se melhor',
    ],
  },
  {
    number: '04',
    title: 'Sua Comunicação',
    subtitle: 'Clareza e conexão pela voz',
    icon: <MessageSquare className="w-5 h-5" />,
    items: ['Clareza', 'Expressão', 'Comunicação através da voz'],
  },
];

export const ClubDevelopmentSection: React.FC = () => {
  return (
    <section
      id="desenvolvimento"
      aria-labelledby="development-heading"
      className="py-20 sm:py-28 bg-[#0F172A] relative border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
              O Que Você Pode Desenvolver?
            </div>
            <h2
              id="development-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance"
            >
              Quatro frentes de evolução para a sua voz e expressão.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            Do controle técnico da respiração até a clareza ao se comunicar, cada etapa trabalha
            habilidades complementares.
          </p>
        </div>

        {/* 4 Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {DEVELOPMENT_CATEGORIES.map((category) => (
            <article
              key={category.number}
              className="group rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/90 hover:border-[#E31837]/40 p-6 flex flex-col transition-all glow-card"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                  {category.icon}
                </div>
                <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                  {category.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white font-display mb-1">
                {category.title}
              </h3>
              <p className="text-xs text-slate-400 mb-5 pb-4 border-b border-white/10">
                {category.subtitle}
              </p>

              <ul className="space-y-2.5 flex-1">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200 leading-snug"
                  >
                    <Check className="w-4 h-4 text-[#E31837] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
