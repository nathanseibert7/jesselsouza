import React from 'react';
import { Compass, Mic, ShieldCheck, TrendingUp } from 'lucide-react';

interface AudienceProfile {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    number: '01',
    title: 'Quem está começando',
    description:
      'Para quem deseja aprender a cantar, conhecer a própria voz e desenvolver os fundamentos.',
    icon: <Compass className="w-5 h-5" />,
  },
  {
    number: '02',
    title: 'Quem já canta',
    description:
      'Para quem deseja aprimorar a técnica, melhorar a afinação e desenvolver mais controle vocal.',
    icon: <Mic className="w-5 h-5" />,
  },
  {
    number: '03',
    title: 'Quem deseja mais confiança',
    description:
      'Para quem quer cantar sem medo, vencer bloqueios e se expressar melhor.',
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    number: '04',
    title: 'Quem quer continuar evoluindo',
    description:
      'Para quem já fez cursos e deseja ter acesso a novos conteúdos e oportunidades de aprendizado.',
    icon: <TrendingUp className="w-5 h-5" />,
  },
];

export const ClubAudienceSection: React.FC = () => {
  return (
    <section
      id="para-quem"
      aria-labelledby="audience-heading"
      className="py-20 sm:py-28 bg-[#0F172A] relative border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
              Para Quem É o Club?
            </div>
            <h2
              id="audience-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance"
            >
              Feito para cada momento da sua jornada vocal.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            Identifique onde você está hoje e veja como o{' '}
            <strong className="text-slate-200 font-semibold">Cante com Confiança Club</strong>{' '}
            acompanha sua evolução.
          </p>
        </div>

        {/* 2x2 Audience Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {AUDIENCE_PROFILES.map((profile) => (
            <article
              key={profile.number}
              className="group rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/90 hover:border-[#E31837]/40 p-6 sm:p-8 flex items-start gap-5 transition-all glow-card"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-[#E31837] shrink-0 group-hover:scale-105 transition-transform">
                {profile.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white font-display leading-snug">
                    {profile.title}
                  </h3>
                  <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums shrink-0">
                    {profile.number}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {profile.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
