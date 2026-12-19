"use strict";
/* Bangladesh country pack — WattWise-এর মূল data (assets/js/data.js) থেকে সাজানো।
   মান যাচাই করা 14 Dec 2026: BERC June-2026 tariff, BNBC 2020 clauses।
   "যাচাই করে নিবেন" মান আইন নয়। */
window.WW_COUNTRIES = window.WW_COUNTRIES || {};
window.WW_COUNTRIES.bd = {
  code: "bd",
  name: "Bangladesh",
  currency: "BDT",
  voltage: { single: 230, three: 400, frequency: 50 },  // BNBC 2020 §1.1.4
  code: {
    name: "BNBC 2020 Part 8",
    voltageDropLimitPct: 2.5,    // §1.3.7.2, §1.3.9.2(a)
    minCableMm2: { "5A": 1.5, "10A": 2.5, "15A": 4, "20A": 6 }  // §1.3.7.2(a)–(d)
  },
  tariff: {
    authority: "BERC",
    effective: "2026-06",        // order 3 Jun 2026 + amendment 4 Jun 2026
    slabs: [[75, 5.26], [200, 8.50], [300, 9.10], [400, 9.62], [600, 15.01], [Infinity, 17.35]],
    lifeline: { upToUnits: 50, price: 4.63 },
    demandChargePerKwMonth: 42,
    vatPct: 5,
    prepaidRebatePct: 0.5
  },
  appliances: [                  // [নাম, গড় Watt, উৎস] — পুরো তালিকা assets/js/data.js-এ
    ["সিলিং ফ্যান", 100, "BNBC Table 8.1.16"],
    ["AC 1 ton (split)", 1300, "BNBC Table 8.1.16"],
    ["আয়রন", 1500, "গড় মান · যাচাই করে নিবেন"]
  ],
  soils: [["জলাভূমি / ভেজা মাটি", 30], ["দোআঁশ মাটি", 100], ["এঁটেল মাটি", 150],
          ["শুকনো মাটি", 300], ["বালি", 1000], ["নুড়ি / পাথুরে", 1500]],
  heightsCm: { switch: 120, socket: 30, kitchenSocket: 110, acPoint: 200, dbCentre: 165, geyser: 180 }
};
