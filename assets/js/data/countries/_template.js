"use strict";
/* ============================================================
   Country pack template — নতুন দেশের হিসাব যোগ করতে এই ফাইল copy করে
   assets/js/data/countries/<country-code>.js নামে রাখো (যেমন in.js, pk.js, np.js)।
   প্রতিটা মানের পাশে source লিখতে হবে — source ছাড়া মান "যাচাই করে নিবেন"।
   Copy this file to add your country. Every value needs a source;
   without a source it must be marked "unverified" (যাচাই করে নিবেন).
   ============================================================ */
window.WW_COUNTRIES = window.WW_COUNTRIES || {};
window.WW_COUNTRIES.xx = {
  code: "xx",                    // ISO country code, lowercase
  name: "Your Country",
  currency: "XXX",               // e.g. BDT, INR, PKR
  voltage: { single: 230, three: 400, frequency: 50 },  // V, Hz — source:
  code: {
    name: "Your national electrical/building code",       // e.g. BNBC 2020 (BD)
    voltageDropLimitPct: 2.5,    // clause:
    minCableMm2: { "5A": 1.5, "10A": 2.5, "15A": 4, "20A": 6 }  // clause:
  },
  tariff: {
    authority: "Your tariff regulator",   // e.g. BERC (BD)
    effective: "YYYY-MM",                 // order date + amendment, if any
    slabs: [                              // [up-to units, price per kWh]
      [75, 0.00], [200, 0.00], [Infinity, 0.00]
    ],
    lifeline: { upToUnits: 50, price: 0.00 },
    demandChargePerKwMonth: 0,
    vatPct: 0,
    prepaidRebatePct: 0
  },
  appliances: [                  // [name, average watt, source]
    ["Ceiling fan", 100, "source / average · unverified"]
  ],
  soils: [                       // [soil type, resistivity ohm·m]
    ["Loam", 100]
  ],
  heightsCm: { switch: 120, socket: 30, kitchenSocket: 110, acPoint: 200, dbCentre: 165, geyser: 180 }
};
