/** Branded unit types — Watt আর Ampere গুলিয়ে ফেললে compile-এই ধরা পড়বে। */
export type Watt = number & {
    readonly __unit: "W";
};
export type Kilowatt = number & {
    readonly __unit: "kW";
};
export type Ampere = number & {
    readonly __unit: "A";
};
export type Volt = number & {
    readonly __unit: "V";
};
export type Mm2 = number & {
    readonly __unit: "mm2";
};
export type Metre = number & {
    readonly __unit: "m";
};
export declare const watt: (v: number) => Watt;
export declare const kilowatt: (v: number) => Kilowatt;
export declare const ampere: (v: number) => Ampere;
export declare const volt: (v: number) => Volt;
export declare const mm2: (v: number) => Mm2;
export declare const metre: (v: number) => Metre;
export type Phase = 1 | 3;
export declare const V_1PH = 230;
export declare const V_3PH = 400;
