import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAdGuardrails,
  buildScenarioProjections,
  buildSkuEconomics,
  calculateBreakEvenUnits,
  calculateTotalFixedOverheadAud,
  calculateTotalStartupOutlayAud,
} from './unitEconomics';

test('calculates positive ex-GST contribution margins and strict 35% CPA guardrails across all SKUs', () => {
  const skus = buildSkuEconomics();
  assert.equal(skus.length, 7);
  for (const sku of skus) {
    assert.ok(sku.sellPriceExGstAud < sku.sellPriceIncGstAud);
    assert.ok(sku.contributionMarginAud > 90, `${sku.skuCode} should have >$90 margin`);
    assert.ok(
      sku.maxAllowableCpaAud <= sku.contributionMarginAud * 0.35 + 1,
      `${sku.skuCode} CPA cap must stay within 35% of contribution margin`,
    );
  }
});

test('keeps fixed monthly overhead and startup cash outlay ultra-lean under Model B', () => {
  const fixed = calculateTotalFixedOverheadAud();
  const startup = calculateTotalStartupOutlayAud();
  assert.ok(fixed > 0 && fixed < 400, `Fixed overhead (${fixed}) should remain under $400/mo`);
  assert.ok(startup > 0 && startup <= 1500, `Startup cash outlay (${startup}) should stay <= $1,500 AUD`);

  const breakEven = calculateBreakEvenUnits(305, fixed);
  assert.equal(breakEven, 2);
});

test('generates three transparent sensitivity scenarios and ad stop-loss guardrails', () => {
  const scenarios = buildScenarioProjections();
  assert.equal(scenarios.length, 3);
  assert.ok(scenarios[0].monthlyPreTaxNetAud > 0);
  assert.ok(scenarios[1].monthlyPreTaxNetAud > scenarios[0].monthlyPreTaxNetAud);
  assert.ok(scenarios[2].monthlyPreTaxNetAud > scenarios[1].monthlyPreTaxNetAud);

  const guardrails = buildAdGuardrails();
  assert.equal(guardrails.length, 7);
  assert.ok(guardrails.every((g) => g.minTargetRoas >= 3.5));
});
