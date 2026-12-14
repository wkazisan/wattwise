/** Branded unit types — Watt আর Ampere গুলিয়ে ফেললে compile-এই ধরা পড়বে। */
export type Watt = number & { readonly __unit: "W" };
export type Kilowatt = number & { readonly __unit: "kW" };
export type Ampere = number & { readonly __unit: "A" };
export type Volt = number & { readonly __unit: "V" };
export type Mm2 = number & { readonly __unit: "mm2" };
export type Metre = number & { readonly __unit: "m" };
export const watt = (v: number): Watt => v as Watt;
export const kilowatt = (v: number): Kilowatt => v as Kilowatt;
export const ampere = (v: number): Ampere => v as Ampere;
export const volt = (v: number): Volt => v as Volt;
export const mm2 = (v: number): Mm2 => v as Mm2;
export const metre = (v: number): Metre => v as Metre;
export type Phase = 1 | 3;
export const V_1PH = 230; // BNBC 2020 §1.1.4
export const V_3PH = 400;
