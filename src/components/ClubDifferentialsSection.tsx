import React from 'react';
import { Mic, Layers, Repeat, Globe, Music, FolderKanban } from 'lucide-react';

interface ClubDifferential {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const CLUB_DIFFERENTIALS: ClubDifferential[] = [
  {
    number: '01',
    title: 'Desenvolvimento vocal',
    description:
      'Construção consciente da voz com foco em fundamentos, controle, afinação e segurança.',
    icon: <Mic className="w-5 h-5" />,
  },
  {
    number: '02',
    title: 'Diversidade de conteúdos',
    description:
      'Trilhas e materiais variados para atender desde os primeiros passos até o aprofundamento vocal.',
    icon: <Layers className="w-5 h-5" />,
  },
  {
    number: '03',
    title: 'Aprendizado contínuo',
    description:
      'Um formato pensado para acompanhar sua evolução de forma constante, sem interromper sua prática.',
    icon: <Repeat className="w-5 h-5" />,
  },
  {
    number: '04',
    title: 'Acesso online',
    description:
      'Estude de onde estiver e no seu melhor horário, revisitando os conteúdos sempre que precisar.',
    icon: <Globe className="w-5 h-5" />,
  },
  {
    number: '05',
    title: 'Universo musical',
    description:
      'Experiência conectada à música na prática, integrando voz, canto, expressão e contato com o violão.',
    icon: <Music className="w-5 h-5" />,
  },
  {
    number: '06',
    title: 'Conteúdos organizados em um único ambiente',
    description:
      'Tudo estruturado em um só lugar para você saber exatamente por onde começar e como avançar.',
    icon: <FolderKanban className="w-5 h-5" />,
  },
];

export const ClubDifferentialsSection: React.FC = () => {
  return (
    <section
      id="diferenciais"
      aria-labelledby="differentials-heading"
      className="py-20 sm:py-28 bg-[#0F172A] relative border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
            Diferenciais do Club
          </div>
          <h2
            id="differentials-heading"
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance mb-4"
          >
            Por que o Club reúne o que você precisa para evoluir.
          </h2>
          <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed">
            Cada detalhe foi pensado para oferecer continuidade, organização e clareza no seu
            estudo vocal.
          </p>
        </div>

        {/* 6 Differentials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {CLUB_DIFFERENTIALS.map((item) => (
            <article
              key={item.number}
              className="group rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/90 hover:border-[#E31837]/40 p-6 sm:p-7 flex flex-col justify-between transition-all glow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white font-display leading-snug mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
