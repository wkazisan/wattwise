/** BERC LT-A tariff — June 2026 (3 June order + 4 June amendment), verified 14 Dec 2026. */
export const LIFELINE_RATE = 4.63; // 0–50 unit
export const SLABS: ReadonlyArray<readonly [number, number]> = [
  [75, 5.26], [200, 8.5], [300, 9.1], [400, 9.62], [600, 15.01], [Infinity, 17.35],
];
export const DEMAND_TK_PER_KW = 42;
export const VAT_RATE = 0.05;
export const PREPAID_REBATE = 0.005;

export interface BillInput { units: number; sanctionedKw?: number; meterRentTk?: number; prepaid?: boolean; }
export interface BillPart { units: number; rate: number; amount: number; label: string; }
export interface BillResult {
  parts: BillPart[]; energy: number; demand: number; meterRent: number;
  rebate: number; vat: number; total: number;
}
export function residentialBill(input: BillInput): BillResult {
  const u = Math.max(0, input.units);
  const parts: BillPart[] = [];
  let energy = 0;
  if (u > 0 && u <= 50) {
    energy = u * LIFELINE_RATE;
    parts.push({ units: u, rate: LIFELINE_RATE, amount: energy, label: "lifeline (50 unit পর্যন্ত)" });
  } else {
    let prev = 0;
    for (const [upTo, rate] of SLABS) {
      const take = Math.max(0, Math.min(u, upTo) - prev);
      if (take > 0) {
        parts.push({ units: take, rate, amount: take * rate,
          label: `${prev + 1}–${upTo === Infinity ? "এর বেশি" : upTo} unit` });
        energy += take * rate;
      }
      prev = upTo;
    }
  }
  const demand = (input.sanctionedKw ?? 0) * DEMAND_TK_PER_KW;
  const meterRent = input.meterRentTk ?? 40;
  const rebate = input.prepaid ? energy * PREPAID_REBATE : 0;
  const vat = (energy + demand + meterRent - rebate) * VAT_RATE;
  return { parts, energy, demand, meterRent, rebate, vat,
    total: energy + demand + meterRent - rebate + vat };
}
