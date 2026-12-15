//! WattWise core calculation engine — Rust compiled to WebAssembly.
//! Mirrors src/engine/*.ts (power, cable, protection, tariff, units).
//! All exports are plain extern "C" f64 functions: no wasm-bindgen needed,
//! the JS loader (assets/js/rust-engine.js) falls back to JS if WASM fails.
//! Verified values: BERC LT-A tariff June 2026, BNBC 230/400 V, VD limit 2.5%.

const V_1PH: f64 = 230.0; // BNBC 2020
const V_3PH: f64 = 400.0;
const LIFELINE_RATE: f64 = 4.63; // 0-50 unit
const SLABS: [(f64, f64); 6] = [
    (75.0, 5.26), (200.0, 8.50), (300.0, 9.10),
    (400.0, 9.62), (600.0, 15.01), (f64::INFINITY, 17.35),
];
const BREAKERS: [f64; 18] = [6.0,10.0,16.0,20.0,25.0,32.0,40.0,50.0,63.0,80.0,
    100.0,125.0,160.0,200.0,250.0,320.0,400.0,630.0];

/// Energy charge (Tk). flat_rate > 0 => flat category (LT-E/C1/D1), else LT-A slabs.
#[no_mangle]
pub extern "C" fn ww_bill_energy(units: f64, flat_rate: f64) -> f64 {
    let u = units.max(0.0);
    if flat_rate > 0.0 { return u * flat_rate; }
    if u > 0.0 && u <= 50.0 { return u * LIFELINE_RATE; }
    let mut energy = 0.0;
    let mut prev = 0.0;
    for (up_to, rate) in SLABS {
        let take = (u.min(up_to) - prev).max(0.0);
        energy += take * rate;
        prev = up_to;
    }
    energy
}

/// Total bill (Tk): energy + demand + meter rent - prepaid rebate 0.5% + VAT 5%.
/// Same operation order as the JS calculator, so results match exactly.
#[no_mangle]
pub extern "C" fn ww_bill_total(units: f64, kw: f64, meter_rent: f64,
                                prepaid: f64, flat_rate: f64, demand_rate: f64) -> f64 {
    let energy = ww_bill_energy(units, flat_rate);
    let demand = kw * demand_rate;
    let rebate = if prepaid > 0.5 { (energy + demand + meter_rent) * 0.005 } else { 0.0 };
    let vat = (energy + demand + meter_rent - rebate) * 0.05;
    energy + demand + meter_rent - rebate + vat
}

/// Current (A) from power (W). phase: 1 or 3.
#[no_mangle]
pub extern "C" fn ww_current(watt: f64, phase: f64, pf: f64) -> f64 {
    if phase > 1.5 { watt / (3.0_f64.sqrt() * V_3PH * pf) } else { watt / (V_1PH * pf) }
}

/// Voltage drop (V). material: 0 = copper, 1 = aluminium.
#[no_mangle]
pub extern "C" fn ww_voltage_drop_v(ib: f64, length_m: f64, size_mm2: f64,
                                    phase: f64, material: f64) -> f64 {
    let k = if phase > 1.5 { 3.0_f64.sqrt() } else { 2.0 };
    let rho = if material > 0.5 { 0.0294 } else { 0.0185 };
    k * ib * length_m * rho / size_mm2
}

/// Voltage drop percent of supply voltage.
#[no_mangle]
pub extern "C" fn ww_voltage_drop_pct(ib: f64, length_m: f64, size_mm2: f64,
                                      phase: f64, material: f64) -> f64 {
    let v = if phase > 1.5 { V_3PH } else { V_1PH };
    ww_voltage_drop_v(ib, length_m, size_mm2, phase, material) / v * 100.0
}

/// Capacitor kVAr to raise PF: kW * (tan phi1 - tan phi2).
#[no_mangle]
pub extern "C" fn ww_capacitor_kvar(kw: f64, pf_from: f64, pf_to: f64) -> f64 {
    kw * (pf_from.acos().tan() - pf_to.acos().tan())
}

/// Transformer kVA from load kW, PF and margin %.
#[no_mangle]
pub extern "C" fn ww_transformer_kva(load_kw: f64, pf: f64, margin_pct: f64) -> f64 {
    (load_kw / pf) * (1.0 + margin_pct / 100.0)
}

/// Motor full-load current (A).
#[no_mangle]
pub extern "C" fn ww_motor_flc(hp: f64, phase: f64, pf: f64, eff: f64) -> f64 {
    let kw = hp * 0.746;
    if phase > 1.5 { (kw * 1000.0) / (3.0_f64.sqrt() * V_3PH * pf * eff) }
    else { (kw * 1000.0) / (V_1PH * pf * eff) }
}

/// Single earth-rod resistance (ohm), Dwight formula.
#[no_mangle]
pub extern "C" fn ww_earth_rod_ohm(rho: f64, length_m: f64, dia_m: f64) -> f64 {
    (rho / (2.0 * std::f64::consts::PI * length_m)) * ((8.0 * length_m / dia_m).ln() - 1.0)
}

/// Battery Ah for load W over hours.
#[no_mangle]
pub extern "C" fn ww_battery_ah(load_w: f64, hours: f64, battery_v: f64,
                                  dod: f64, inverter_eff: f64) -> f64 {
    (load_w * hours) / (battery_v * dod * inverter_eff)
}

/// Analog scaling (4-20 mA etc.) to engineering value.
#[no_mangle]
pub extern "C" fn ww_analog_scale(signal: f64, sig_min: f64, sig_max: f64,
                                    eng_min: f64, eng_max: f64) -> f64 {
    let fraction = (signal - sig_min) / (sig_max - sig_min);
    eng_min + fraction * (eng_max - eng_min)
}

/// Next standard breaker rating >= Ib (A).
#[no_mangle]
pub extern "C" fn ww_pick_breaker(ib: f64) -> f64 {
    for r in BREAKERS { if r >= ib { return r; } }
    BREAKERS[BREAKERS.len() - 1]
}

/// BNBC minimum cable size (mm2) by breaker rating.
#[no_mangle]
pub extern "C" fn ww_min_cable(breaker_a: f64) -> f64 {
    if breaker_a <= 6.0 { 1.5 } else if breaker_a <= 10.0 { 2.5 }
    else if breaker_a <= 15.0 { 4.0 } else { 6.0 }
}

/// Total appliance load (W) for two rows: qty1*watt1 + qty2*watt2.
#[no_mangle]
pub extern "C" fn ww_load_total(qty1: f64, watt1: f64, qty2: f64, watt2: f64) -> f64 {
    qty1 * watt1 + qty2 * watt2
}
