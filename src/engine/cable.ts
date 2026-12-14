import type { Ampere, Metre, Mm2, Phase, Watt } from "./units.js";
import { V_1PH, V_3PH } from "./units.js";

/** [mm², ampacity A — copper PVC in conduit; table যাচাই বাকি, IEC 60364-5-52 ভিত্তি] */
export const CABLES: ReadonlyArray<readonly [number, number]> = [
  [1.5, 13], [2.5, 18], [4, 24], [6, 31], [10, 42], [16, 56], [25, 73], [35, 89],
  [50, 108], [70, 136], [95, 164], [120, 188], [150, 216], [185, 245], [240, 286], [300, 328],
];
export const RHO = { cu: 0.0185, al: 0.0294 } as const; // ohm·mm²/m
export const VD_LIMIT_PCT = 2.5; // BNBC 2020 §1.3.9.2

export function currentFromPower(w: Watt, phase: Phase, pf: number): Ampere {
  return (phase === 3 ? w / (Math.sqrt(3) * V_3PH * pf) : w / (V_1PH * pf)) as Ampere;
}
/** BNBC §1.3.7.2 minimum cable by circuit rating */
export function minCableMm2(breakerA: number): Mm2 {
  if (breakerA <= 6) return 1.5 as Mm2;
  if (breakerA <= 10) return 2.5 as Mm2;
  if (breakerA <= 15) return 4 as Mm2;
  return 6 as Mm2;
}
export function ampacity(size: Mm2, material: "cu" | "al" = "cu"): number {
  const row = CABLES.find(([s]) => s === size);
  if (!row) return NaN;
  return material === "al" ? Math.round(row[1] * 0.78) : row[1];
}
export interface VoltageDrop { dropV: number; pct: number; maxLengthM: number; pass: boolean; }
export function voltageDrop(ib: Ampere, length: Metre, size: Mm2, phase: Phase,
    material: "cu" | "al" = "cu"): VoltageDrop {
  const v = phase === 3 ? V_3PH : V_1PH;
  const k = phase === 3 ? Math.sqrt(3) : 2;
  const rho = RHO[material];
  const dropV = (k * ib * length * rho) / size;
  const pct = (dropV / v) * 100;
  return { dropV, pct, maxLengthM: ((VD_LIMIT_PCT / 100) * v * size) / (k * ib * rho),
    pass: pct <= VD_LIMIT_PCT };
}
export function pickCable(ib: Ampere, breakerA: number, length: Metre, phase: Phase,
    material: "cu" | "al" = "cu"): Mm2 {
  const mn = minCableMm2(breakerA);
  let cand = CABLES.filter(([s]) => s >= mn && ampacity(s as Mm2, material) >= breakerA);
  if (!cand.length) cand = [CABLES[CABLES.length - 1]];
  if (length > 0) {
    for (const [s] of cand)
      if (voltageDrop(ib, length, s as Mm2, phase, material).pct <= VD_LIMIT_PCT) return s as Mm2;
    return cand[cand.length - 1][0] as Mm2;
  }
  return cand[0][0] as Mm2;
}
/** Earth conductor size from phase conductor (IEC 60364-5-54 table ধাঁচে) */
export function earthWireMm2(phaseSize: Mm2): Mm2 {
  if (phaseSize <= 16) return phaseSize;
  if (phaseSize <= 35) return 16 as Mm2;
  const half = CABLES.find(([s]) => s >= phaseSize / 2);
  return (half ? half[0] : 150) as Mm2;
}
