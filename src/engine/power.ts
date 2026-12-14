import type { Phase } from "./units.js";
import { V_1PH, V_3PH } from "./units.js";

/** PF ঠিক করতে capacitor kVAr: kW × (tan φ1 − tan φ2) */
export function capacitorKvar(kw: number, pfFrom: number, pfTo: number): number {
  const tan = (pf: number) => Math.tan(Math.acos(pf));
  return kw * (tan(pfFrom) - tan(pfTo));
}
/** Transformer kVA: load kW, PF আর margin % থেকে */
export function transformerKva(loadKw: number, pf: number, marginPct = 25): number {
  return (loadKw / pf) * (1 + marginPct / 100);
}
export function transformerCurrent(kva: number, voltageV: number, phase: Phase = 3): number {
  return phase === 3 ? (kva * 1000) / (Math.sqrt(3) * voltageV) : (kva * 1000) / voltageV;
}
/** একটা earth rod-এর resistance (Dwight): R = ρ/(2πL) × (ln(8L/d) − 1) */
export function earthRodOhm(rhoOhmM: number, lengthM = 3, diaM = 0.016): number {
  return (rhoOhmM / (2 * Math.PI * lengthM)) * (Math.log((8 * lengthM) / diaM) - 1);
}
/** Motor full-load current */
export function motorFlc(hp: number, phase: Phase, pf = 0.85, eff = 0.88): number {
  const kw = hp * 0.746;
  return phase === 3 ? (kw * 1000) / (Math.sqrt(3) * V_3PH * pf * eff)
                     : (kw * 1000) / (V_1PH * pf * eff);
}
export const STARTER_FACTORS = { dol: [6, 7.5], sd: [2, 2.5], soft: [2, 4], vfd: [1, 1.5] } as const;
export function motorStartingRange(flc: number, starter: keyof typeof STARTER_FACTORS): [number, number] {
  const [lo, hi] = STARTER_FACTORS[starter];
  return [flc * lo, flc * hi];
}
/** R/Y/B load (kW) থেকে imbalance % আর neutral current */
export function phaseBalance(rKw: number, yKw: number, bKw: number, pf = 0.9) {
  const amps = [rKw, yKw, bKw].map((p) => (p * 1000) / (V_1PH * pf));
  const avg = (amps[0] + amps[1] + amps[2]) / 3;
  const imbalancePct = avg > 0 ? (Math.max(...amps.map((a) => Math.abs(a - avg))) / avg) * 100 : 0;
  const neutralA = Math.sqrt(Math.max(0,
    amps[0] ** 2 + amps[1] ** 2 + amps[2] ** 2
    - amps[0] * amps[1] - amps[1] * amps[2] - amps[2] * amps[0]));
  return { amps, avgA: avg, imbalancePct, neutralA };
}
/** Lumen method: fitting সংখ্যা */
export function lightingFittings(areaM2: number, targetLux: number, lumenPerFitting: number,
    uf = 0.6, mf = 0.8): { exact: number; count: number } {
  const exact = (targetLux * areaM2) / (lumenPerFitting * uf * mf);
  return { exact, count: Math.max(1, Math.ceil(exact)) };
}
/** Battery Ah: (W × ঘণ্টা) ÷ (V × DoD × efficiency) */
export function batteryAh(loadW: number, hours: number, batteryV: number,
    dod = 0.5, inverterEff = 0.85): number {
  return (loadW * hours) / (batteryV * dod * inverterEff);
}
/** Analog scaling: 4–20 mA / 0–10 V → engineering মান */
export function analogScale(signal: number, signalMin: number, signalMax: number,
    engMin: number, engMax: number): { fraction: number; value: number } {
  const fraction = (signal - signalMin) / (signalMax - signalMin);
  return { fraction, value: engMin + fraction * (engMax - engMin) };
}
