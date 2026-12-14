import { V_1PH, V_3PH } from "./units.js";
/** PF ঠিক করতে capacitor kVAr: kW × (tan φ1 − tan φ2) */
export function capacitorKvar(kw, pfFrom, pfTo) {
    const tan = (pf) => Math.tan(Math.acos(pf));
    return kw * (tan(pfFrom) - tan(pfTo));
}
/** Transformer kVA: load kW, PF আর margin % থেকে */
export function transformerKva(loadKw, pf, marginPct = 25) {
    return (loadKw / pf) * (1 + marginPct / 100);
}
export function transformerCurrent(kva, voltageV, phase = 3) {
    return phase === 3 ? (kva * 1000) / (Math.sqrt(3) * voltageV) : (kva * 1000) / voltageV;
}
/** একটা earth rod-এর resistance (Dwight): R = ρ/(2πL) × (ln(8L/d) − 1) */
export function earthRodOhm(rhoOhmM, lengthM = 3, diaM = 0.016) {
    return (rhoOhmM / (2 * Math.PI * lengthM)) * (Math.log((8 * lengthM) / diaM) - 1);
}
/** Motor full-load current */
export function motorFlc(hp, phase, pf = 0.85, eff = 0.88) {
    const kw = hp * 0.746;
    return phase === 3 ? (kw * 1000) / (Math.sqrt(3) * V_3PH * pf * eff)
        : (kw * 1000) / (V_1PH * pf * eff);
}
export const STARTER_FACTORS = { dol: [6, 7.5], sd: [2, 2.5], soft: [2, 4], vfd: [1, 1.5] };
export function motorStartingRange(flc, starter) {
    const [lo, hi] = STARTER_FACTORS[starter];
    return [flc * lo, flc * hi];
}
/** R/Y/B load (kW) থেকে imbalance % আর neutral current */
export function phaseBalance(rKw, yKw, bKw, pf = 0.9) {
    const amps = [rKw, yKw, bKw].map((p) => (p * 1000) / (V_1PH * pf));
    const avg = (amps[0] + amps[1] + amps[2]) / 3;
    const imbalancePct = avg > 0 ? (Math.max(...amps.map((a) => Math.abs(a - avg))) / avg) * 100 : 0;
    const neutralA = Math.sqrt(Math.max(0, amps[0] ** 2 + amps[1] ** 2 + amps[2] ** 2
        - amps[0] * amps[1] - amps[1] * amps[2] - amps[2] * amps[0]));
    return { amps, avgA: avg, imbalancePct, neutralA };
}
/** Lumen method: fitting সংখ্যা */
export function lightingFittings(areaM2, targetLux, lumenPerFitting, uf = 0.6, mf = 0.8) {
    const exact = (targetLux * areaM2) / (lumenPerFitting * uf * mf);
    return { exact, count: Math.max(1, Math.ceil(exact)) };
}
/** Battery Ah: (W × ঘণ্টা) ÷ (V × DoD × efficiency) */
export function batteryAh(loadW, hours, batteryV, dod = 0.5, inverterEff = 0.85) {
    return (loadW * hours) / (batteryV * dod * inverterEff);
}
/** Analog scaling: 4–20 mA / 0–10 V → engineering মান */
export function analogScale(signal, signalMin, signalMax, engMin, engMax) {
    const fraction = (signal - signalMin) / (signalMax - signalMin);
    return { fraction, value: engMin + fraction * (engMax - engMin) };
}
