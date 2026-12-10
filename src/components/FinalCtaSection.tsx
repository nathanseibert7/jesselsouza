import React from 'react';
import { ArrowRight, Zap, Check } from 'lucide-react';
import {
  CLUB_PRICING_CONFIG,
  formatBRL,
  getAnnualPricingMetrics,
} from '../config/pricing';
import { Reveal } from './Reveal';
import { trackInitiateCheckout } from '../utils/pixel';

interface FinalCtaSectionProps {
  onSelectPlan: (planTitle: string) => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onSelectPlan }) => {
  const { monthly, annual } = CLUB_PRICING_CONFIG;
  const annualCurrentPrice = annual.isPromotionalCampaign
    ? annual.promotionalPrice
    : annual.regularPrice;
  const { savings, monthlyEquivalent, savingsVsMonthly } = getAnnualPricingMetrics(
    annual.regularPrice,
    annualCurrentPrice,
    12,
    monthly.price
  );

  return (
    <section
      id="cta-final"
      aria-labelledby="final-cta-heading"
      className="py-24 sm:py-32 bg-[#0F172A] relative border-t border-white/5 overflow-hidden"
    >
      {/* Subtle crimson spotlight */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] bg-[#E31837]/15 rounded-full blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
              Cante com Confiança Club
            </div>
            <h2
              id="final-cta-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance mb-5"
            >
              Sua voz ainda tem muito a desenvolver.
            </h2>
            <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed">
              Entre para o Cante com Confiança Club e tenha um espaço para continuar aprendendo,
              praticando e evoluindo.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Plano Mensal */}
            <article className="md:col-span-5 rounded-3xl border border-white/10 bg-slate-900/70 p-7 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Flexibilidade mensal
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-2">
                  {monthly.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                  {monthly.description}
                </p>

                <div className="flex items-baseline gap-2 pb-5 mb-5 border-b border-white/10">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white font-display tabular-nums">
                    {formatBRL(monthly.price)}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-400">{monthly.periodLabel}</span>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                    <span>Acesso ao Cante com Confiança Club</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                    <span>Cobrança mês a mês</span>
                  </li>
                </ul>
              </div>

              {monthly.checkoutUrl ? (
                <a
                  href={monthly.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout()}
                  className="w-full py-3.5 px-5 rounded-xl font-bold text-xs sm:text-sm text-white bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-center gap-2 transition-all"
                >
                  <span>{monthly.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    trackInitiateCheckout();
                    onSelectPlan(`${monthly.name} (${formatBRL(monthly.price)}/mês)`);
                  }}
                  className="w-full py-3.5 px-5 rounded-xl font-bold text-xs sm:text-sm text-white bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-center gap-2 transition-all"
                >
                  <span>{monthly.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </article>

            {/* Plano Anual */}
            <article className="md:col-span-7 rounded-3xl border-2 border-[#E31837] bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-7 sm:p-8 flex flex-col justify-between shadow-2xl shadow-[#E31837]/25">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                  <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#E31837] text-white text-xs font-extrabold uppercase tracking-wider">
                    {annual.badge}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    {annual.highlightLabel}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white font-display mb-2">
                  {annual.name}
                </h3>

                <div className="rounded-2xl border border-[#E31837]/30 bg-slate-950/60 p-4 sm:p-5 mb-5">
                  {annual.isPromotionalCampaign && savings > 0 ? (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400 mb-1.5">
                      <span>
                        De{' '}
                        <span className="line-through text-slate-500 tabular-nums">
                          {formatBRL(annual.regularPrice)}
                        </span>{' '}
                        por ano
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="text-[#E31837] font-semibold tabular-nums">
                        Economia de {formatBRL(savings)}
                      </span>
                    </div>
                  ) : (
                    <div className="text-xs sm:text-sm text-[#E31837] font-semibold mb-1.5 tabular-nums">
                      Com o anual, você economiza R$ {savingsVsMonthly} em relação ao mensal
                    </div>
                  )}

                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-2">
                    <span className="text-3xl sm:text-5xl font-extrabold text-white font-display tabular-nums">
                      {formatBRL(annualCurrentPrice)}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-300">
                      {annual.periodLabel}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300 pt-2 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="font-semibold text-white tabular-nums">
                      Equivalente a {formatBRL(monthlyEquivalent)} por mês
                    </span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span>{annual.accessDurationLabel}</span>
                  </div>
                </div>
              </div>

              {annual.checkoutUrl ? (
                <a
                  href={annual.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout()}
                  className="w-full py-4 px-6 rounded-xl font-bold text-sm sm:text-base text-white bg-[#E31837] hover:bg-[#c4122d] shadow-xl shadow-[#E31837]/35 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>{annual.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    trackInitiateCheckout();
                    onSelectPlan(`${annual.name} (${formatBRL(annualCurrentPrice)}/ano)`);
                  }}
                  className="w-full py-4 px-6 rounded-xl font-bold text-sm sm:text-base text-white bg-[#E31837] hover:bg-[#c4122d] shadow-xl shadow-[#E31837]/35 flex items-center justify-center gap-2 transition-all"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>{annual.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
