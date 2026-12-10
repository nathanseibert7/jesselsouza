import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLUB_PRICING_CONFIG,
  formatBRL,
  getAnnualPricingMetrics,
  getPlanComparisonRows,
} from './pricing.js';

test('annual pricing metrics compute exact monthly equivalent and R$ 88 savings vs monthly', () => {
  const { regularPrice, promotionalPrice, savingsVsMonthlyAmount } = CLUB_PRICING_CONFIG.annual;
  const metrics = getAnnualPricingMetrics(regularPrice, promotionalPrice, 12);

  assert.equal(regularPrice, 390.0);
  assert.equal(promotionalPrice, 390.0);
  assert.equal(savingsVsMonthlyAmount, 88);
  assert.equal(metrics.savings, 0);
  assert.equal(metrics.monthlyEquivalent, 32.5);
  assert.equal(metrics.savingsVsMonthly, 88);
});

test('formatBRL formats currency in Brazilian Real with standard spacing', () => {
  assert.equal(formatBRL(39.9), 'R$ 39,90');
  assert.equal(formatBRL(32.5), 'R$ 32,50');
  assert.equal(formatBRL(390.0), 'R$ 390,00');
  assert.equal(formatBRL(88), 'R$ 88,00');
});

test('getPlanComparisonRows includes all five required criteria with R$ 390,00 annual price and R$ 88 savings', () => {
  const rows = getPlanComparisonRows();
  assert.equal(rows.length, 5);
  assert.deepEqual(
    rows.map((r) => r.criterion),
    [
      'Acesso ao Club',
      'Conteúdos disponíveis',
      'Materiais disponíveis',
      'Modalidade de pagamento',
      'Período de acesso',
    ]
  );
  assert.match(rows[0].monthlyValue, /Incluído/);
  assert.match(rows[0].annualValue, /Incluído/);
  assert.match(rows[4].annualValue, /12 meses/);
  assert.match(rows[3].monthlyValue, /R\$ 39,90/);
  assert.match(rows[3].annualValue, /R\$ 390,00/);
  assert.match(rows[3].annualSubtext ?? '', /R\$ 88/);
});
