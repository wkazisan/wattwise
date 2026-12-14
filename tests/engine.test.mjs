import { test } from "node:test";
import assert from "node:assert/strict";
import * as E from "../dist/engine/index.js";

const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} ≈ ${b}`);

test("bill: 350 unit, 6 kW sanctioned (BERC June-2026 slabs)", () => {
  const r = E.residentialBill({ units: 350, sanctionedKw: 6, meterRentTk: 40 });
  near(r.energy, 2848);           // 75×5.26 + 125×8.50 + 100×9.10 + 50×9.62
  near(r.demand, 252);            // 6 × 42
  near(r.vat, 157);               // 5% of 3140
  near(r.total, 3297);
  assert.equal(r.parts.length, 4);
});
test("bill: lifeline 40 unit", () => {
  const r = E.residentialBill({ units: 40, sanctionedKw: 0, meterRentTk: 0 });
  near(r.energy, 40 * 4.63); near(r.total, 40 * 4.63 * 1.05);
});
test("bill: prepaid rebate 0.5%", () => {
  const r = E.residentialBill({ units: 100, prepaid: true, meterRentTk: 0 });
  near(r.energy, 75 * 5.26 + 25 * 8.5);
  near(r.rebate, r.energy * 0.005);
});
test("current: 2000 W 1-phase pf 0.9", () => near(E.currentFromPower(2000, 1, 0.9), 9.66));
test("current: 10 kW 3-phase pf 0.85", () => near(E.currentFromPower(10000, 3, 0.85), 16.98));
test("voltage drop: 10 A, 30 m, 2.5 mm², 1-phase", () => {
  const vd = E.voltageDrop(10, 30, 2.5, 1);
  near(vd.dropV, 4.44); near(vd.pct, 1.93); assert.equal(vd.pass, true);
  near(vd.maxLengthM, 38.85, 0.1);
});
test("voltage drop fail: 20 A, 60 m, 1.5 mm²", () =>
  assert.equal(E.voltageDrop(20, 60, 1.5, 1).pass, false));
test("BNBC minimum cable", () => {
  assert.equal(E.minCableMm2(5), 1.5); assert.equal(E.minCableMm2(10), 2.5);
  assert.equal(E.minCableMm2(15), 4); assert.equal(E.minCableMm2(20), 6);
});
test("pick cable respects ampacity + VD", () => {
  assert.equal(E.pickCable(9.66, 10, 30, 1), 2.5);
  assert.ok(E.pickCable(9.66, 10, 200, 1) >= 6); // লম্বা দূরত্বে মোটা তার
});
test("earth wire size", () => {
  assert.equal(E.earthWireMm2(10), 10); assert.equal(E.earthWireMm2(25), 16);
  assert.equal(E.earthWireMm2(70), 35);
});
test("breaker pick + curve + Ib≤In≤Iz", () => {
  assert.equal(E.pickBreaker(9.66), 10); assert.equal(E.pickBreaker(10), 10);
  assert.equal(E.pickBreaker(10.1), 16);
  assert.deepEqual(E.tripRange("C", 16), [80, 160]);
  assert.deepEqual(E.tripRange("B", 10), [30, 50]);
  assert.equal(E.checkIbInIz(9.66, 10, 18), true);
  assert.equal(E.checkIbInIz(9.66, 20, 18), false);
});
test("PF capacitor: 100 kW, 0.80 → 0.98", () => near(E.capacitorKvar(100, 0.8, 0.98), 54.7, 0.1));
test("transformer: 80 kW pf 0.9 margin 25%", () => {
  near(E.transformerKva(80, 0.9, 25), 111.1, 0.1);
  near(E.transformerCurrent(100, 400), 144.3, 0.1);
});
test("earth rod: rho 100, 3 m rod", () => near(E.earthRodOhm(100, 3, 0.016), 33.5, 0.2));
test("motor FLC: 5 HP 3-phase", () => {
  near(E.motorFlc(5, 3), 7.2, 0.05);
  const [lo, hi] = E.motorStartingRange(E.motorFlc(5, 3), "sd");
  near(lo, 14.4, 0.1); near(hi, 18, 0.1);
});
test("phase balance: সমান load-এ neutral 0", () => {
  const r = E.phaseBalance(5, 5, 5);
  near(r.neutralA, 0, 1e-9); near(r.imbalancePct, 0, 1e-9);
});
test("phase balance: এক phase-এ সব load", () => {
  const r = E.phaseBalance(6.9, 0, 0, 1); // 30 A এক phase-এ
  near(r.amps[0], 30, 0.1); near(r.neutralA, 30, 0.1);
});
test("lighting: 14 m², 200 lux, 1500 lumen", () => {
  const r = E.lightingFittings(14, 200, 1500);
  near(r.exact, 3.89, 0.01); assert.equal(r.count, 4);
});
test("battery Ah: 400 W, 3 h, 12 V, DoD 50%", () =>
  near(E.batteryAh(400, 3, 12, 0.5, 0.85), 235.3, 0.1));
test("PLC scaling: 12 mA → 0–10 bar-এর মাঝখান", () => {
  const r = E.analogScale(12, 4, 20, 0, 10);
  near(r.fraction, 0.5); near(r.value, 5);
  near(E.analogScale(4, 4, 20, 0, 10).value, 0);
  near(E.analogScale(20, 4, 20, 0, 10).value, 10);
});
