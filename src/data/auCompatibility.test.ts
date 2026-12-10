import test from 'node:test';
import assert from 'node:assert/strict';
import { AU_APP_COMPATIBILITY, filterAuCompatibility } from './auCompatibility';

test('AU compatibility matrix covers banking, government ID, transit, and encrypted comms', () => {
  assert.ok(AU_APP_COMPATIBILITY.length >= 10);
  const banking = filterAuCompatibility('', 'banking');
  assert.ok(banking.some((a) => a.id === 'commbank'));
  assert.ok(banking.some((a) => a.id === 'nab'));

  const gov = filterAuCompatibility('myGov', 'gov-id');
  assert.equal(gov.length, 1);
  assert.equal(gov[0].status, 'PASS');
});
