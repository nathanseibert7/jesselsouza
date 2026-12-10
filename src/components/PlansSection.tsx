import React from 'react';
import { Check, ArrowRight, ShieldCheck, Zap, Lock } from 'lucide-react';
import {
  CLUB_PRICING_CONFIG,
  EXISTING_KIWIFY_CHECKOUT_URL,
  formatBRL,
  getAnnualPricingMetrics,
} from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';

interface PlansSectionProps {
  onSelectPlan: (planTitle: string) => void;
}

export const PlansSection: React.FC<PlansSectionProps> = ({ onSelectPlan }) => {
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
    <section id="planos" className="py-24 sm:py-32 bg-[#0F172A] relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 sm:mb-20">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
            Planos &amp; Preços
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance mb-4">
            Escolha o plano ideal para entrar no Club
          </h2>
          <p className="text-base sm:text-lg text-slate-400 font-normal">
            Assine com flexibilidade mensal ou garanta o plano anual de 12 meses com economia de
            R$ {savingsVsMonthly}.
          </p>
        </div>

        {/* 2 Plans Comparison Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* PLANO MENSAL (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl p-7 sm:p-9 flex flex-col justify-between bg-slate-900/60 border border-white/10 hover:border-white/20 transition-all">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Flexibilidade mensal
              </div>

              <h3 className="text-2xl font-bold text-white font-display mb-2">
                {monthly.name}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {monthly.description}
              </p>

              {/* Price block */}
              <div className="pb-6 mb-6 border-b border-white/10">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white font-display tabular-nums">
                    {formatBRL(monthly.price)}
                  </span>
                  <span className="text-sm text-slate-400">{monthly.periodLabel}</span>
                </div>
              </div>

              <div className="mb-8">
                <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-3">
                  O que acompanha sua assinatura:
                </span>
                <ul className="space-y-3 text-sm text-slate-300">
                  {monthly.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-slate-200" />
                      </span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              {monthly.checkoutUrl ? (
                <a
                  href={monthly.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout()}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/15"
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
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/15"
                >
                  <span>{monthly.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => onSelectPlan(`${monthly.name} (${formatBRL(monthly.price)}/mês)`)}
                className="w-full text-center text-xs text-slate-400 hover:text-white py-1 transition-colors"
              >
                Tirar dúvidas sobre o plano mensal
              </button>
            </div>
          </div>

          {/* PLANO ANUAL (7 cols — Maior Destaque & Melhor Custo-Benefício) */}
          <div className="lg:col-span-7 rounded-3xl p-7 sm:p-9 flex flex-col justify-between bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-[#E31837] shadow-2xl shadow-[#E31837]/25 relative">
            <div>
              {/* Top Ribbon inside card: Selo MAIOR ECONOMIA */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-5 border-b border-white/10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31837] text-white text-xs font-extrabold uppercase tracking-wider">
                  {annual.badge}
                </span>
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  {annual.highlightLabel}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white font-display mb-2">
                {annual.name}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                {annual.description}
              </p>

              {/* Price Display */}
              <div className="rounded-2xl border border-[#E31837]/30 bg-slate-950/60 p-5 sm:p-6 mb-6">
                {annual.isPromotionalCampaign && savings > 0 ? (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400 mb-2">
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
                  <div className="text-xs sm:text-sm text-[#E31837] font-semibold mb-2 tabular-nums">
                    Com o anual, sua economia é de R$ {savingsVsMonthly} em relação ao plano mensal
                  </div>
                )}

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white font-display tabular-nums">
                    {formatBRL(annualCurrentPrice)}
                  </span>
                  <span className="text-sm sm:text-base text-slate-300 font-medium">
                    {annual.periodLabel}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-300 pt-3 border-t border-white/10">
                  <span className="font-semibold text-white tabular-nums">
                    Equivalente a {formatBRL(monthlyEquivalent)} por mês
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>{annual.accessDurationLabel}</span>
                </div>
              </div>

              <div className="mb-8">
                <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-3">
                  Por que escolher o Plano Anual:
                </span>
                <ul className="space-y-3 text-sm text-slate-200">
                  {annual.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-[#E31837]/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-[#E31837]" />
                      </span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              {annual.checkoutUrl ? (
                <a
                  href={annual.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout()}
                  className="w-full py-4 px-6 rounded-xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 bg-[#E31837] hover:bg-[#c4122d] text-white shadow-xl shadow-[#E31837]/40 hover:shadow-[#E31837]/60 transform hover:-translate-y-0.5"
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
                  className="w-full py-4 px-6 rounded-xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 bg-[#E31837] hover:bg-[#c4122d] text-white shadow-xl shadow-[#E31837]/40"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>{annual.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400 pt-1">
                <span>{annual.campaignNote}</span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectPlan(`${annual.name} (${formatBRL(annualCurrentPrice)}/ano)`)
                  }
                  className="text-slate-300 hover:text-white underline-offset-2 hover:underline text-left sm:text-right whitespace-nowrap"
                >
                  Falar no WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Big Highlight Checkout Trust Box */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-[#E31837]/15 border border-[#E31837]/30 flex items-center justify-center text-[#E31837] shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <span>Pagamento Seguro &amp; Acesso Online pela Kiwify</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Pagamento processado com proteção pela plataforma Kiwify, com acesso online ao
                ambiente do Club liberado após a confirmação da sua assinatura.
              </p>
            </div>
          </div>

          <a
            href={EXISTING_KIWIFY_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInitiateCheckout()}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white bg-[#E31837] hover:bg-[#c4122d] shadow-xl shadow-[#E31837]/30 whitespace-nowrap shrink-0 transform hover:-translate-y-0.5 transition-all"
          >
            <Lock className="w-4 h-4" />
            <span>Inscreva-se Aqui</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
