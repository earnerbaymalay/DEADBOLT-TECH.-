import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createRepairSealRecord,
  createSealRecordFromConfig,
  isValidSealFormat,
  lookupSealRecord,
  normalizeSealCode,
  REPAIR_SERVICES,
} from './seals';

test('validates DBT-AU-YYYYMMDD-XXXX seal code format strictly', () => {
  assert.equal(isValidSealFormat('DBT-AU-20261210-0941'), true);
  assert.equal(isValidSealFormat('  dbt-au-20261208-0412  '), true);
  assert.equal(isValidSealFormat(''), false);
  assert.equal(isValidSealFormat('INVALID-123'), false);
  assert.equal(isValidSealFormat('DBT-US-20261210-0941'), false);
  assert.equal(normalizeSealCode(' dbt-au-20261210-0941 '), 'DBT-AU-20261210-0941');
});

test('looks up seeded seal records and returns null for unknown valid-format codes', () => {
  const found = lookupSealRecord('dbt-au-20261210-0941');
  assert.ok(found);
  assert.equal(found.qaScorePassed, 40);
  assert.equal(found.qaChecks.length, 40);
  assert.equal(found.verifiedBootStatus, 'PASS');

  const unknown = lookupSealRecord('DBT-AU-20261210-9999');
  assert.equal(unknown, null);
});

test('creates a trackable seal record from a hardware configuration with optional kit/B2B/trade-in metadata', () => {
  const created = createSealRecordFromConfig(
    'DBT-AU-20261210-7721',
    {
      modelId: 'pixel-9-pro',
      gradeId: 'open-box',
      storageId: '256gb',
      colorId: 'obsidian',
      addonIds: ['yubikey-5c-nfc', 'faraday-pouch'],
      paymentMethod: 'payid',
      bundleCreditAud: 65,
      tradeInCreditAud: 330,
    },
    'AU 3000',
    {
      b2bAbnRef: 'ABN 12 345 678 901',
      kitName: 'Sovereign Daily Kit',
      tradeInDeviceLabel: 'Google Pixel 8 (Unlocked)',
    },
  );

  assert.equal(created.sealCode, 'DBT-AU-20261210-7721');
  assert.equal(created.totalAud, 1553 - 65 - 330);
  assert.equal(created.qaChecks.length, 40);
  assert.ok(created.configSummary.includes('ABN 12 345 678 901'));
  assert.ok(created.configSummary.includes('Sovereign Daily Kit'));

  const found = lookupSealRecord('DBT-AU-20261210-7721', [created]);
  assert.ok(found);
  assert.equal(found.orderRef, created.orderRef);
});

test('creates a zero-access repair seal record that is immediately trackable', () => {
  assert.equal(REPAIR_SERVICES.length, 4);
  const repair = createRepairSealRecord('DBT-AU-20261210-5508', 'pixel-9-pro-oled', 'AU 2000', true);
  assert.equal(repair.sealCode, 'DBT-AU-20261210-5508');
  assert.equal(repair.totalAud, 349);
  assert.equal(repair.serviceType, 'Zero-Access OEM Repair');
  assert.equal(repair.passcodeCustody, 'NONE — ZERO ACCESS VERIFIED');
  assert.equal(repair.qaChecks.length, 40);

  const found = lookupSealRecord('DBT-AU-20261210-5508', [repair]);
  assert.ok(found);
  assert.equal(found.orderRef, 'RPR-55080');
});

