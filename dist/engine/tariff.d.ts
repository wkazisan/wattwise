/** BERC LT-A tariff — June 2026 (3 June order + 4 June amendment), verified 14 Dec 2026. */
export declare const LIFELINE_RATE = 4.63;
export declare const SLABS: ReadonlyArray<readonly [number, number]>;
export declare const DEMAND_TK_PER_KW = 42;
export declare const VAT_RATE = 0.05;
export declare const PREPAID_REBATE = 0.005;
export interface BillInput {
    units: number;
    sanctionedKw?: number;
    meterRentTk?: number;
    prepaid?: boolean;
}
export interface BillPart {
    units: number;
    rate: number;
    amount: number;
    label: string;
}
export interface BillResult {
    parts: BillPart[];
    energy: number;
    demand: number;
    meterRent: number;
    rebate: number;
    vat: number;
    total: number;
}
export declare function residentialBill(input: BillInput): BillResult;
