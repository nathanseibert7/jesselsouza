import React from 'react';
import { Check, ArrowRight, Zap } from 'lucide-react';
import {
  CLUB_PRICING_CONFIG,
  formatBRL,
  getAnnualPricingMetrics,
  getPlanComparisonRows,
} from '../config/pricing';
import { Reveal } from './Reveal';
import { trackInitiateCheckout } from '../utils/pixel';

interface PlanComparisonSectionProps {
  onSelectPlan: (planTitle: string) => void;
}

export const PlanComparisonSection: React.FC<PlanComparisonSectionProps> = ({
  onSelectPlan,
}) => {
  const { monthly, annual } = CLUB_PRICING_CONFIG;
  const rows = getPlanComparisonRows(CLUB_PRICING_CONFIG);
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
      id="comparacao"
      aria-labelledby="plan-comparison-heading"
      className="py-20 sm:py-28 bg-[#0F172A] relative border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
              Comparação dos Planos
            </div>
            <h2
              id="plan-comparison-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance mb-4"
            >
              Compare as duas modalidades lado a lado.
            </h2>
            <p className="text-sm sm:text-lg text-slate-400 font-normal leading-relaxed">
              Ambos os planos dão acesso ao Cante com Confiança Club. Escolha entre flexibilidade
              mês a mês ou 12 meses de acesso com economia de R$ {savingsVsMonthly}.
            </p>
          </div>
        </Reveal>

        {/* Desktop & Tablet Responsive Table (md+) */}
        <Reveal delay={0.05}>
          <div className="hidden md:block max-w-5xl mx-auto rounded-3xl border border-white/10 bg-slate-900/60 overflow-hidden shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-slate-950/60">
                  <th
                    scope="col"
                    className="w-[26%] p-6 lg:p-7 text-xs font-semibold uppercase tracking-widest text-slate-400 align-bottom"
                  >
                    Comparativo
                  </th>

                  <th scope="col" className="w-[37%] p-6 lg:p-7 align-top border-l border-white/10">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Flexibilidade mensal
                    </div>
                    <div className="text-xl font-bold text-white font-display mb-2">
                      {monthly.name}
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-white font-display tabular-nums">
                        {formatBRL(monthly.price)}
                      </span>
                      <span className="text-xs font-normal text-slate-400">
                        {monthly.periodLabel}
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="w-[37%] p-6 lg:p-7 align-top border-l border-[#E31837]/40 bg-[#E31837]/[0.07]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#E31837]">
                        {annual.highlightLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#E31837] text-white text-[10px] font-extrabold uppercase tracking-wider">
                        {annual.badge}
                      </span>
                    </div>
                    <div className="text-xl font-bold text-white font-display mb-2">
                      {annual.name}
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      {annual.isPromotionalCampaign && savings > 0 && (
                        <span className="text-xs text-slate-500 line-through tabular-nums font-normal">
                          {formatBRL(annual.regularPrice)}
                        </span>
                      )}
                      <span className="text-2xl font-extrabold text-white font-display tabular-nums">
                        {formatBRL(annualCurrentPrice)}
                      </span>
                      <span className="text-xs font-normal text-slate-300">
                        {annual.periodLabel} ({formatBRL(monthlyEquivalent)}/mês)
                      </span>
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {rows.map((row) => (
                  <tr
                    key={row.criterion}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <th
                      scope="row"
                      className="p-5 lg:p-6 text-sm font-semibold text-white font-display align-top"
                    >
                      {row.criterion}
                    </th>
                    <td className="p-5 lg:p-6 text-sm text-slate-300 leading-relaxed align-top border-l border-white/10">
                      <div className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-slate-200" />
                        </span>
                        <span>{row.monthlyValue}</span>
                      </div>
                    </td>
                    <td className="p-5 lg:p-6 text-sm text-slate-100 leading-relaxed align-top border-l border-[#E31837]/30 bg-[#E31837]/[0.04]">
                      <div className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-[#E31837]/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-[#E31837]" />
                        </span>
                        <div>
                          <span className="font-medium text-white">{row.annualValue}</span>
                          {row.annualSubtext && (
                            <span className="block text-xs text-slate-400 mt-1">
                              {row.annualSubtext}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr className="border-t border-white/10 bg-slate-950/40">
                  <td className="p-5 lg:p-6 text-xs text-slate-400">
                    Escolha sua modalidade
                  </td>
                  <td className="p-5 lg:p-6 border-l border-white/10">
                    {monthly.checkoutUrl ? (
                      <a
                        href={monthly.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackInitiateCheckout()}
                        className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wide text-white bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-center gap-2 transition-all"
                      >
                        <span>{monthly.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          trackInitiateCheckout();
                          onSelectPlan(`${monthly.name} (${formatBRL(monthly.price)}/mês)`);
                        }}
                        className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wide text-white bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-center gap-2 transition-all"
                      >
                        <span>{monthly.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                  <td className="p-5 lg:p-6 border-l border-[#E31837]/30 bg-[#E31837]/[0.07]">
                    {annual.checkoutUrl ? (
                      <a
                        href={annual.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackInitiateCheckout()}
                        className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wide text-white bg-[#E31837] hover:bg-[#c4122d] shadow-lg shadow-[#E31837]/30 flex items-center justify-center gap-2 transition-all"
                      >
                        <Zap className="w-3.5 h-3.5 fill-current" />
                        <span>{annual.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          trackInitiateCheckout();
                          onSelectPlan(`${annual.name} (${formatBRL(annualCurrentPrice)}/ano)`);
                        }}
                        className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wide text-white bg-[#E31837] hover:bg-[#c4122d] shadow-lg shadow-[#E31837]/30 flex items-center justify-center gap-2 transition-all"
                      >
                        <Zap className="w-3.5 h-3.5 fill-current" />
                        <span>{annual.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Reveal>

        {/* Mobile Stacked Comparison Cards (< md) */}
        <div className="md:hidden space-y-4">
          {rows.map((row) => (
            <article
              key={row.criterion}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 space-y-4"
            >
              <h3 className="text-sm font-bold text-white font-display border-b border-white/10 pb-2.5">
                {row.criterion}
              </h3>

              <div className="grid grid-cols-1 gap-3">
                <div className="rounded-xl bg-slate-950/50 border border-white/5 p-3.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    {monthly.name}
                  </div>
                  <div className="text-xs text-slate-200 leading-relaxed flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{row.monthlyValue}</span>
                  </div>
                </div>

                <div className="rounded-xl bg-[#E31837]/[0.08] border border-[#E31837]/30 p-3.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E31837] mb-1">
                    {annual.name}
                  </div>
                  <div className="text-xs text-white leading-relaxed flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#E31837] shrink-0 mt-0.5" />
                    <div>
                      <span>{row.annualValue}</span>
                      {row.annualSubtext && (
                        <span className="block text-[11px] text-slate-300 mt-1">
                          {row.annualSubtext}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
