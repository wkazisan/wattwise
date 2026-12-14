import type { Ampere, Metre, Mm2, Phase, Watt } from "./units.js";
/** [mm², ampacity A — copper PVC in conduit; table যাচাই বাকি, IEC 60364-5-52 ভিত্তি] */
export declare const CABLES: ReadonlyArray<readonly [number, number]>;
export declare const RHO: {
    readonly cu: 0.0185;
    readonly al: 0.0294;
};
export declare const VD_LIMIT_PCT = 2.5;
export declare function currentFromPower(w: Watt, phase: Phase, pf: number): Ampere;
/** BNBC §1.3.7.2 minimum cable by circuit rating */
export declare function minCableMm2(breakerA: number): Mm2;
export declare function ampacity(size: Mm2, material?: "cu" | "al"): number;
export interface VoltageDrop {
    dropV: number;
    pct: number;
    maxLengthM: number;
    pass: boolean;
}
export declare function voltageDrop(ib: Ampere, length: Metre, size: Mm2, phase: Phase, material?: "cu" | "al"): VoltageDrop;
export declare function pickCable(ib: Ampere, breakerA: number, length: Metre, phase: Phase, material?: "cu" | "al"): Mm2;
/** Earth conductor size from phase conductor (IEC 60364-5-54 table ধাঁচে) */
export declare function earthWireMm2(phaseSize: Mm2): Mm2;
