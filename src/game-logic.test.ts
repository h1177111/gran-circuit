import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CARS_CATALOG,
  ZONES_CATALOG,
  computeEffectiveSpec,
  computeCarPhysics,
  evaluateLicenseMedal,
  computeRacePrize,
  formatLapTime,
} from './game-logic';

test('catalog defines all 9 cars across 3 makers and 15 circuits across 5 zones', () => {
  assert.equal(CARS_CATALOG.length, 9);
  assert.equal(ZONES_CATALOG.length, 5);
  const totalCircuits = ZONES_CATALOG.reduce((sum, z) => sum + z.circuits.length, 0);
  assert.equal(totalCircuits, 15);
});

test('computeEffectiveSpec applies tuning upgrades and clamps levels to 0..3', () => {
  const nova = CARS_CATALOG.find((c) => c.id === 'o-nova');
  assert.ok(nova);
  const upgraded = computeEffectiveSpec(nova, {
    engine: 3,
    turbo: 5, // should clamp to 3
    weight: 3,
    brakes: 2,
    tyres: 1,
    suspension: 2,
  });
  assert.equal(upgraded.power, 100 + 3 * 4 + 3 * 5);
  assert.equal(upgraded.weight, 78 - 3 * 3);
  assert.equal(upgraded.braking, 55 + 2 * 4);
  assert.equal(upgraded.grip, 84 + 4);
  assert.equal(upgraded.handling, 82 + 8);
});

test('computeCarPhysics improves acceleration and top speed with higher power', () => {
  const base = computeCarPhysics(CARS_CATALOG[0]);
  const tuned = computeCarPhysics(CARS_CATALOG[0], { engine: 3, turbo: 3, weight: 3 });
  assert.ok(tuned.accel > base.accel);
  assert.ok(tuned.top > base.top);
  assert.ok(tuned.steer > base.steer);
});

test('evaluateLicenseMedal classifies gold, silver, bronze, and fail boundaries', () => {
  const targets = { gold: 4.8, silver: 5.8, bronze: 7.5 };
  assert.equal(evaluateLicenseMedal(4.8, targets), 'gold');
  assert.equal(evaluateLicenseMedal(5.2, targets), 'silver');
  assert.equal(evaluateLicenseMedal(7.5, targets), 'bronze');
  assert.equal(evaluateLicenseMedal(7.51, targets), null);
  assert.equal(evaluateLicenseMedal(-1, targets), null);
});

test('computeRacePrize scales by finishing position and difficulty', () => {
  assert.equal(computeRacePrize(1, 0), 4300);
  assert.equal(computeRacePrize(1, 1), 5000);
  assert.equal(computeRacePrize(1, 2), 5600);
  assert.equal(computeRacePrize(7, 1), 500);
});

test('formatLapTime formats minutes, seconds, and centiseconds cleanly', () => {
  assert.equal(formatLapTime(65.43), '01:05.43');
  assert.equal(formatLapTime(0), '00:00.00');
  assert.equal(formatLapTime(null), '--:--.--');
});
