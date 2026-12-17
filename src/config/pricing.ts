/**
 * Configuração centralizada e facilmente editável de planos, preços promocionais
 * e links de checkout do Cante com Confiança Club.
 */

/** Checkout oficial da Kiwify para o Plano Mensal. */
export const KIWIFY_MONTHLY_CHECKOUT_URL = 'https://pay.kiwify.com.br/mGAYls0';

/** Checkout oficial da Kiwify para o Plano Anual. */
export const KIWIFY_ANNUAL_CHECKOUT_URL = 'https://pay.kiwify.com.br/RgXjyR1';

/** Âncora da seção Planos, destino dos botões genéricos de compra. */
export const PLANS_SECTION_ANCHOR = '#planos';

export interface PricingConfig {
  monthly: {
    id: string;
    name: string;
    price: number;
    periodLabel: string;
    description: string;
    ctaLabel: string;
    /** Link de checkout da Kiwify do plano mensal. */
    checkoutUrl: string;
    features: string[];
  };
  annual: {
    id: string;
    name: string;
    badge: string;
    highlightLabel: string;
    regularPrice: number;
    promotionalPrice: number;
    isPromotionalCampaign: boolean;
    savingsVsMonthlyAmount: number;
    campaignNote: string;
    periodLabel: string;
    accessDurationLabel: string;
    description: string;
    ctaLabel: string;
    /** Link de checkout da Kiwify do plano anual. */
    checkoutUrl: string;
    features: string[];
  };
}

export const CLUB_PRICING_CONFIG: PricingConfig = {
  monthly: {
    id: 'mensal',
    name: 'Plano Mensal',
    price: 39.9,
    periodLabel: 'por mês',
    description: 'Para quem prefere flexibilidade e pagamento mês a mês.',
    ctaLabel: 'QUERO O PLANO MENSAL',
    checkoutUrl: KIWIFY_MONTHLY_CHECKOUT_URL,
    features: [
      'Acesso online ao Cante com Confiança Club',
      'Cante com Confiança START e trilhas do Club',
      'Conteúdos de comunicação e materiais de apoio',
      'Prévia de Construindo Violonistas (Tiago Carmo)',
      'Flexibilidade com cobrança mensal',
    ],
  },
  annual: {
    id: 'anual',
    name: 'Plano Anual',
    badge: 'MAIOR ECONOMIA',
    highlightLabel: 'Melhor custo-benefício',
    regularPrice: 390.0,
    promotionalPrice: 390.0,
    isPromotionalCampaign: false,
    savingsVsMonthlyAmount: 88,
    campaignNote: 'Economia de R$ 88 em relação a 12 meses no plano mensal.',
    periodLabel: 'por ano',
    accessDurationLabel: 'Acesso por 12 meses',
    description: 'A opção completa e mais vantajosa para evoluir sua voz durante o ano inteiro.',
    ctaLabel: 'QUERO GARANTIR MEU ACESSO',
    checkoutUrl: KIWIFY_ANNUAL_CHECKOUT_URL,
    features: [
      'Acesso por 12 meses ao Cante com Confiança Club',
      'Cante com Confiança START + Cante com Confiança PRO',
      'Conteúdos de comunicação e novos materiais adicionados ao Club',
      'Prévia de Construindo Violonistas em parceria com Tiago Carmo',
      'Economia de R$ 88 em relação à assinatura mensal',
    ],
  },
};

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(value)
    .replace(/[\u00A0\u202F]/g, ' ');
}

export function getAnnualPricingMetrics(
  regularPrice: number,
  promotionalPrice: number,
  months = 12,
  monthlyPrice = CLUB_PRICING_CONFIG.monthly.price
) {
  const safeMonths = months > 0 ? months : 12;
  const activeAnnualPrice = promotionalPrice > 0 ? promotionalPrice : regularPrice;
  const savings = Math.max(0, Number((regularPrice - activeAnnualPrice).toFixed(2)));
  const monthlyEquivalent = Number((activeAnnualPrice / safeMonths).toFixed(2));
  const savingsVsMonthly = Math.max(
    0,
    Math.floor(monthlyPrice * safeMonths - activeAnnualPrice)
  );
  return {
    savings,
    monthlyEquivalent,
    savingsVsMonthly,
  };
}

export interface PlanComparisonRow {
  criterion: string;
  monthlyValue: string;
  annualValue: string;
  annualSubtext?: string;
}

export function getPlanComparisonRows(
  config: PricingConfig = CLUB_PRICING_CONFIG
): PlanComparisonRow[] {
  const annualCurrentPrice = config.annual.isPromotionalCampaign
    ? config.annual.promotionalPrice
    : config.annual.regularPrice;
  const { monthlyEquivalent, savingsVsMonthly } = getAnnualPricingMetrics(
    config.annual.regularPrice,
    annualCurrentPrice,
    12,
    config.monthly.price
  );

  return [
    {
      criterion: 'Acesso ao Club',
      monthlyValue: 'Incluído — ambiente completo do Club',
      annualValue: 'Incluído — ambiente completo do Club',
    },
    {
      criterion: 'Conteúdos disponíveis',
      monthlyValue:
        'START, PRO, comunicação, prévia de Construindo Violonistas e novos conteúdos',
      annualValue:
        'START, PRO, comunicação, prévia de Construindo Violonistas e novos conteúdos',
    },
    {
      criterion: 'Materiais disponíveis',
      monthlyValue: 'Aulas gravadas e materiais de apoio reunidos na plataforma',
      annualValue: 'Aulas gravadas e materiais de apoio reunidos na plataforma',
    },
    {
      criterion: 'Modalidade de pagamento',
      monthlyValue: `Pagamento mensal (${formatBRL(config.monthly.price)} ${config.monthly.periodLabel})`,
      annualValue: `Pagamento anual (${formatBRL(annualCurrentPrice)} ${config.annual.periodLabel})`,
      annualSubtext: `Equivalente a ${formatBRL(monthlyEquivalent)}/mês · Economia de R$ ${savingsVsMonthly}`,
    },
    {
      criterion: 'Período de acesso',
      monthlyValue: 'Renovação mês a mês enquanto a assinatura estiver ativa',
      annualValue: '12 meses de acesso mediante pagamento anual',
    },
  ];
}
