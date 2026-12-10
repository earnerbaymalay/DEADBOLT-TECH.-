import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTradeInCreditAud, TRADE_IN_DEVICES } from './tradeIn';

test('calculateTradeInCreditAud returns 0 for none and scaled AUD credits by condition', () => {
  assert.equal(calculateTradeInCreditAud('none', 'flawless'), 0);
  assert.equal(calculateTradeInCreditAud('pixel-8-pro', 'flawless'), 440);
  assert.equal(calculateTradeInCreditAud('pixel-8-pro', 'good'), 360);
  assert.equal(calculateTradeInCreditAud('pixel-8-pro', 'cracked'), 210);
  assert.ok(TRADE_IN_DEVICES.length >= 6);
});
