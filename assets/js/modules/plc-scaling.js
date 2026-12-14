"use strict";
/* Module 34 — Automation/PLC Tools: analog scaling (Phase 2) */
WW.register({
  id: "plcscale", moduleNo: 34, name: "PLC Analog Scaling", icon: "gauge",
  category: "শিল্প ও Automation",
  desc: "4–20 mA / 0–10 V signal থেকে engineering মান (bar, °C, level) আর PLC raw count।",
  inputs: [
    { k: "signal", label: "Signal-এর ধরন", unit: "", type: "select", def: "ma",
      options: [["ma", "4–20 mA"], ["v", "0–10 V"], ["v2", "0–5 V"]] },
    { k: "raw", label: "মাপা signal", unit: "mA / V", type: "number", ph: "যেমন 12", step: "0.01" },
    { k: "emin", label: "Engineering সর্বনিম্ন", unit: "", type: "number", def: 0, ph: "যেমন 0" },
    { k: "emax", label: "Engineering সর্বোচ্চ", unit: "", type: "number", def: 10, ph: "যেমন 10 (bar)" },
    { k: "bits", label: "PLC analog resolution", unit: "", type: "select", def: "27648",
      options: [["27648", "Siemens S7 (0–27648)"], ["4095", "12-bit (0–4095)"],
        ["16383", "14-bit (0–16383)"], ["65535", "16-bit (0–65535)"]] }
  ],
  example: { signal: "ma", raw: 12, emin: 0, emax: 10, bits: "27648" },
  calculate: function (v, h) {
    if (!h.has(v.raw)) return null;
    var ranges = { ma: [4, 20, "mA"], v: [0, 10, "V"], v2: [0, 5, "V"] };
    var rg = ranges[v.signal] || ranges.ma;
    var raw = h.n(v.raw), emin = h.has(v.emin) ? h.n(v.emin) : 0, emax = h.has(v.emax) ? h.n(v.emax) : 10;
    var frac = (raw - rg[0]) / (rg[1] - rg[0]);
    var eng = emin + frac * (emax - emin);
    var counts = Math.round(frac * h.n(v.bits));
    var inRange = frac >= 0 && frac <= 1;
    return {
      stats: [
        ["Signal", h.f(raw) + " " + rg[2] + " (" + h.f(frac * 100, 1) + "%)"],
        ["Engineering মান", h.f(eng, 3), true],
        ["PLC raw count", h.fi(counts), true],
        ["Range", h.f(emin) + " – " + h.f(emax)]
      ],
      checks: [[inRange ? "ok" : "bad",
        inRange ? "Signal range-এর মধ্যে আছে"
                : "Signal range-এর বাইরে — তার ছেঁড়া/ঢিলা বা sensor-এর সমস্যা হতে পারে",
        v.signal === "ma" && raw < 4 ? "4 mA-এর নিচে মানেই live-zero ভেঙেছে — loop check করো" :
          "Scaled মান = min + (signal−" + rg[0] + ")÷" + (rg[1] - rg[0]) + " × (max−min)"]],
      note: "Siemens TIA Portal-এ NORM_X দিয়ে 0–27648 কে 0.0–1.0, তারপর SCALE_X দিয়ে engineering মানে নেওয়া হয় — এই হিসাবটাই সেটা।",
      summary: { t: "PLC Analog Scaling",
        lines: ["Signal " + h.f(raw) + " " + rg[2] + ", range " + h.f(emin) + "–" + h.f(emax),
          "মান " + h.f(eng, 3) + ", raw count " + h.fi(counts)] }
    };
  }
});
