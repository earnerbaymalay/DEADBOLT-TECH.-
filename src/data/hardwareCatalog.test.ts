import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateHardwarePrice,
  formatAud,
  generateSerializedSealCode,
  HARDWARE_MODELS,
} from './hardwareCatalog';

test('calculates real-time AUD total accurately across grade, storage, and security add-ons', () => {
  const result = calculateHardwarePrice({
    modelId: 'pixel-9-pro', // base 1069
    gradeId: 'open-box', // +180 -> 1249
    storageId: '512gb', // +320 -> 1569
    colorId: 'hazel',
    addonIds: ['yubikey-5c-nfc', 'faraday-pouch', 'sandboxed-au-banking'], // +95 + 59 + 0 = 154
    paymentMethod: 'payid', // $0 surcharge
  });

  assert.equal(result.baseAud, 1069);
  assert.equal(result.gradeDeltaAud, 180);
  assert.equal(result.storageDeltaAud, 320);
  assert.equal(result.addonsAud, 154);
  assert.equal(result.cardSurchargeAud, 0);
  assert.equal(result.totalAud, 1723);
  assert.equal(result.warrantyMonths, 24);
  assert.equal(result.gstIncludedAud, 156.64);
});

test('B-Grade discount reduces price and adjusts ACL warranty tier to 12 months', () => {
  const result = calculateHardwarePrice({
    modelId: 'pixel-8a', // 699
    gradeId: 'b-grade', // -140 -> 559
    storageId: '128gb',
    colorId: 'obsidian',
    addonIds: [],
    paymentMethod: 'payid',
  });

  assert.equal(result.totalAud, 559);
  assert.equal(result.warrantyMonths, 12);
});

test('router ignores condition grade delta and applies transparent Stripe card surcharge when card selected', () => {
  const payidResult = calculateHardwarePrice({
    modelId: 'beryl-ax-router', // 349
    gradeId: 'open-box', // ignored since supportsConditionGrades = false
    storageId: 'vault-sd', // +49 -> 398
    colorId: 'anodized-black',
    addonIds: [],
    paymentMethod: 'payid',
  });
  const cardResult = calculateHardwarePrice({
    modelId: 'beryl-ax-router',
    gradeId: 'open-box',
    storageId: 'vault-sd',
    colorId: 'anodized-black',
    addonIds: [],
    paymentMethod: 'card',
  });

  assert.equal(payidResult.gradeDeltaAud, 0);
  assert.equal(payidResult.totalAud, 398);
  assert.equal(cardResult.cardSurchargeAud, 7); // Math.round(398 * 0.0175)
  assert.equal(cardResult.totalAud, 405);
});

test('formatAud formats Australian currency cleanly and seal codes match DBT-AU-YYYYMMDD-XXXX', () => {
  assert.equal(formatAud(1723), '$1,723 AUD');
  assert.equal(formatAud(156.64, true), '$156.64 AUD');
  const code = generateSerializedSealCode('20261210', 941);
  assert.equal(code, 'DBT-AU-20261210-0941');
  assert.ok(HARDWARE_MODELS.length >= 5);
});

test('deducts Sovereign Starter Kit bundle credit and circular trade-in buyback credit accurately', () => {
  const result = calculateHardwarePrice({
    modelId: 'pixel-9-pro', // 1069
    gradeId: 'a-grade', // 0
    storageId: '256gb', // +150
    colorId: 'obsidian',
    addonIds: ['yubikey-5c-nfc', 'faraday-pouch', 'privacy-glass-shutter'], // +193 -> 1412
    paymentMethod: 'payid',
    bundleCreditAud: 65,
    tradeInCreditAud: 360,
  });

  assert.equal(result.bundleCreditAud, 65);
  assert.equal(result.tradeInCreditAud, 360);
  assert.equal(result.totalAud, 987);
});
