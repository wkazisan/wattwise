import type { Phase } from "./units.js";
/** PF ঠিক করতে capacitor kVAr: kW × (tan φ1 − tan φ2) */
export declare function capacitorKvar(kw: number, pfFrom: number, pfTo: number): number;
/** Transformer kVA: load kW, PF আর margin % থেকে */
export declare function transformerKva(loadKw: number, pf: number, marginPct?: number): number;
export declare function transformerCurrent(kva: number, voltageV: number, phase?: Phase): number;
/** একটা earth rod-এর resistance (Dwight): R = ρ/(2πL) × (ln(8L/d) − 1) */
export declare function earthRodOhm(rhoOhmM: number, lengthM?: number, diaM?: number): number;
/** Motor full-load current */
export declare function motorFlc(hp: number, phase: Phase, pf?: number, eff?: number): number;
export declare const STARTER_FACTORS: {
    readonly dol: readonly [6, 7.5];
    readonly sd: readonly [2, 2.5];
    readonly soft: readonly [2, 4];
    readonly vfd: readonly [1, 1.5];
};
export declare function motorStartingRange(flc: number, starter: keyof typeof STARTER_FACTORS): [number, number];
/** R/Y/B load (kW) থেকে imbalance % আর neutral current */
export declare function phaseBalance(rKw: number, yKw: number, bKw: number, pf?: number): {
    amps: number[];
    avgA: number;
    imbalancePct: number;
    neutralA: number;
};
/** Lumen method: fitting সংখ্যা */
export declare function lightingFittings(areaM2: number, targetLux: number, lumenPerFitting: number, uf?: number, mf?: number): {
    exact: number;
    count: number;
};
/** Battery Ah: (W × ঘণ্টা) ÷ (V × DoD × efficiency) */
export declare function batteryAh(loadW: number, hours: number, batteryV: number, dod?: number, inverterEff?: number): number;
/** Analog scaling: 4–20 mA / 0–10 V → engineering মান */
export declare function analogScale(signal: number, signalMin: number, signalMax: number, engMin: number, engMax: number): {
    fraction: number;
    value: number;
};
