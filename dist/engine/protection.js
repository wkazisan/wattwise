export const BREAKER_RATINGS = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320, 400, 630];
/** Load current-এর উপরের কাছাকাছি standard breaker rating (In ≥ Ib) */
export function pickBreaker(ib) {
    return BREAKER_RATINGS.find((r) => r >= ib) ?? BREAKER_RATINGS[BREAKER_RATINGS.length - 1];
}
/** IEC 60898-1 magnetic trip range, In-এর গুণকে */
export const MCB_CURVES = { B: [3, 5], C: [5, 10], D: [10, 20] };
export function tripRange(curve, ratingA) {
    const [lo, hi] = MCB_CURVES[curve];
    return [lo * ratingA, hi * ratingA];
}
/** Ib ≤ In ≤ Iz যাচাই */
export function checkIbInIz(ib, inA, iz) {
    return ib <= inA && inA <= iz;
}
