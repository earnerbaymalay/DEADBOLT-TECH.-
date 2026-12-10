import test from 'node:test';
import assert from 'node:assert/strict';
import { generateQrMatrix, QR_SIZE } from './qrMatrix';

test('generateQrMatrix produces deterministic 25x25 matrix with valid finder anchors', () => {
  const m1 = generateQrMatrix('https://deadbolttech.com.au/verify?seal=DBT-AU-20261210-0941');
  const m2 = generateQrMatrix('https://deadbolttech.com.au/verify?seal=DBT-AU-20261210-0941');
  const m3 = generateQrMatrix('https://deadbolttech.com.au/verify?seal=DBT-AU-20261210-9999');

  assert.equal(m1.length, QR_SIZE);
  assert.equal(m1[0].length, QR_SIZE);
  assert.deepEqual(m1, m2);
  assert.notDeepEqual(m1, m3);

  // Verify top-left 7x7 finder corners and center dot
  assert.equal(m1[0][0], true);
  assert.equal(m1[0][6], true);
  assert.equal(m1[3][3], true);
  assert.equal(m1[1][1], false);
  assert.equal(m1[7][7], false); // Separator
});
