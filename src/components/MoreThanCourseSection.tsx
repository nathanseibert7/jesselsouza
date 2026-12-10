import React from 'react';
import { Minus, Check, ArrowRight } from 'lucide-react';
import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';

const ISOLATED_COURSE_TRAITS = [
  'Você compra um único conteúdo fechado e segue sozinho após concluir.',
  'Ao terminar as aulas, surge a dúvida sobre qual deve ser o próximo passo.',
  'Foco restrito a um único tema, sem integrar voz, canto e comunicação.',
  'Ritmo linear sem novas possibilidades de aprofundamento no mesmo ambiente.',
];

const CLUB_ENVIRONMENT_TRAITS = [
  'Ambiente contínuo que acompanha sua evolução para além de uma única aula.',
  'Diferentes frentes reunidas em um só lugar: START, PRO, comunicação e materiais extras.',
  'Possibilidade de revisar fundamentos e avançar para conteúdos mais profundos.',
  'Espaço preparado para receber novos conteúdos e materiais ao longo do tempo.',
];

export const MoreThanCourseSection: React.FC = () => {
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  return (
    <section
      id="diferencial"
      aria-labelledby="more-than-course-heading"
      className="py-20 sm:py-28 bg-[#0F172A] relative border-t border-white/5"
    >
      {/* Subtle ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-1/4 -left-24 w-96 h-96 bg-[#E31837]/10 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
            Mais do Que um Curso
          </div>

          <h2
            id="more-than-course-heading"
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance mb-5"
          >
            Seu desenvolvimento não precisa parar quando uma aula termina.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            Você não precisa comprar um curso, concluir as aulas e ficar sem saber qual é o próximo
            passo. O Club foi pensado para acompanhar sua jornada, reunindo diferentes
            possibilidades de aprendizado em um único ambiente.
          </p>
        </div>

        {/* Visual Comparison: Isolated Course vs Continuous Learning Environment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left: Curso Isolado (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/45 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Modelo tradicional
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-200 font-display mb-6 pb-5 border-b border-white/10">
                Comprar um curso isolado
              </h3>

              <ul className="space-y-4">
                {ISOLATED_COURSE_TRAITS.map((trait) => (
                  <li key={trait} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                    <span className="w-5 h-5 rounded-md bg-slate-800 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-slate-500">
                      <Minus className="w-3.5 h-3.5" />
                    </span>
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-8 border-t border-white/5 text-xs text-slate-500">
              Experiência pontual com início e fim definidos
            </div>
          </div>

          {/* Right: Cante com Confiança Club (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl border border-[#E31837]/40 bg-gradient-to-br from-slate-900/95 via-slate-900 to-[#0F172A] p-7 sm:p-9 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#E31837] mb-2">
                Proposta contínua
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-6 pb-5 border-b border-white/10">
                Cante com Confiança Club: aprendizado contínuo
              </h3>

              <ul className="space-y-4">
                {CLUB_ENVIRONMENT_TRAITS.map((trait) => (
                  <li key={trait} className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                    <span className="w-5 h-5 rounded-md bg-[#E31837]/20 border border-[#E31837]/40 flex items-center justify-center shrink-0 mt-0.5 text-[#E31837]">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-slate-300">
                Diferentes possibilidades reunidas em um único ambiente.
              </span>

              <a
                href={kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E31837] hover:bg-[#c4122d] shadow-lg shadow-[#E31837]/25 transition-all transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>Fazer parte do Club</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
