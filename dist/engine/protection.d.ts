import type { Ampere } from "./units.js";
export declare const BREAKER_RATINGS: number[];
/** Load current-এর উপরের কাছাকাছি standard breaker rating (In ≥ Ib) */
export declare function pickBreaker(ib: Ampere): number;
/** IEC 60898-1 magnetic trip range, In-এর গুণকে */
export declare const MCB_CURVES: {
    readonly B: readonly [3, 5];
    readonly C: readonly [5, 10];
    readonly D: readonly [10, 20];
};
export declare function tripRange(curve: keyof typeof MCB_CURVES, ratingA: number): [number, number];
/** Ib ≤ In ≤ Iz যাচাই */
export declare function checkIbInIz(ib: number, inA: number, iz: number): boolean;
