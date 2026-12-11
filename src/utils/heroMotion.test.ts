import test from 'node:test';
import assert from 'node:assert/strict';
import { computeHeroParallaxOffset, getNextHeroRoleIndex } from './heroMotion.ts';

test('computeHeroParallaxOffset clamps normalized coordinates and scales displacement', () => {
  assert.deepEqual(computeHeroParallaxOffset(0, 0, 10), { x: 0, y: 0 });
  assert.deepEqual(computeHeroParallaxOffset(0.5, -0.5, 10), { x: 5, y: -5 });
  assert.deepEqual(computeHeroParallaxOffset(3, -4, 8), { x: 8, y: -8 });
  assert.deepEqual(computeHeroParallaxOffset(Number.NaN, 0.5, 10), { x: 0, y: 0 });
  assert.deepEqual(computeHeroParallaxOffset(0.5, 0.5, 0), { x: 0, y: 0 });
});

test('getNextHeroRoleIndex wraps cleanly around the role list', () => {
  assert.equal(getNextHeroRoleIndex(0, 6), 1);
  assert.equal(getNextHeroRoleIndex(5, 6), 0);
  assert.equal(getNextHeroRoleIndex(-1, 6), 0);
  assert.equal(getNextHeroRoleIndex(2, 0), 0);
});
