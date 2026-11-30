import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateEpoxyFloorCost } from './index.js';

test('calculates 2-car 440 sq ft pro flake estimate with materials', () => {
  const res = estimateEpoxyFloorCost({ sqFt: 440, system: 'pro_flake', condition: 'minor_cracks', flakeBroadcast: 'full' });
  assert.equal(res.totalUsd.low, 2530);
  assert.equal(res.totalUsd.high, 4510);
  assert.ok(res.materials.epoxyGallons >= 2.5);
  assert.equal(res.materials.flakeLbs, 52.8);
});

test('rejects invalid square footage', () => {
  assert.throws(() => estimateEpoxyFloorCost({ sqFt: -10 }), RangeError);
});
