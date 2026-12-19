"use strict";
/* Module 10 — Phase Balancing (Phase 2) */
WW.register({
  id: "phasebal", moduleNo: 10, name: "Phase Balancing", icon: "gauge",
  category: "বাসা ও ভবন",
  desc: "R/Y/B তিন phase-এর load দিলে imbalance %, neutral current আর কোন phase থেকে load সরাতে হবে।",
  inputs: [
    { k: "r", label: "R phase load", unit: "kW", type: "number", ph: "যেমন 4.5" },
    { k: "y", label: "Y phase load", unit: "kW", type: "number", ph: "যেমন 3.8" },
    { k: "b", label: "B phase load", unit: "kW", type: "number", ph: "যেমন 5.2" },
    { k: "pf", label: "Power factor", unit: "", type: "number", def: 0.9, step: "0.01" }
  ],
  example: { r: 4.5, y: 3.8, b: 5.2, pf: 0.9 },
  calculate: function (v, h) {
    if (!h.has(v.r) && !h.has(v.y) && !h.has(v.b)) return null;
    var pf = h.has(v.pf) ? h.n(v.pf) : 0.9;
    if (!(pf > 0 && pf <= 1)) return { error: "Power factor 0-এর বেশি আর 1 বা তার কম হতে হবে।" };
    var kw = [h.n(v.r) || 0, h.n(v.y) || 0, h.n(v.b) || 0];
    var amps = kw.map(function (p) { return p * 1000 / (230 * pf); });
    var avg = (amps[0] + amps[1] + amps[2]) / 3;
    if (avg <= 0) return null;
    var dev = amps.map(function (a) { return Math.abs(a - avg); });
    var imbalance = Math.max.apply(null, dev) / avg * 100;
    var neutral = Math.sqrt(Math.max(0,
      amps[0] * amps[0] + amps[1] * amps[1] + amps[2] * amps[2]
      - amps[0] * amps[1] - amps[1] * amps[2] - amps[2] * amps[0]));
    var names = ["R", "Y", "B"];
    var hi = amps.indexOf(Math.max.apply(null, amps));
    var lo = amps.indexOf(Math.min.apply(null, amps));
    var moveKw = (kw[hi] - kw[lo]) / 2;
    var ok = imbalance <= 10;
    return {
      stats: [
        ["R / Y / B current", h.f(amps[0], 1) + " / " + h.f(amps[1], 1) + " / " + h.f(amps[2], 1) + " A"],
        ["গড় current", h.f(avg, 1) + " A"],
        ["Imbalance", h.f(imbalance, 1) + " %", true],
        ["Neutral current", h.f(neutral, 1) + " A", true],
        ["মোট load", h.f(kw[0] + kw[1] + kw[2]) + " kW"],
        ["Busbar / main breaker ধারণা", Math.max.apply(null,amps)>63?"MCCB range — Busbar calculator-এ size দেখুন":"MCB range — Protection Device-এ curve দেখুন"]
      ],
      checks: [[ok ? "ok" : "bad",
        ok ? "Balance ভালো — imbalance 10%-এর মধ্যে" : "Imbalance বেশি — 10%-এর উপরে",
        ok ? "Neutral তারে চাপ কম থাকবে" :
          names[hi] + " phase থেকে প্রায় " + h.f(moveKw) + " kW load " + names[lo] + " phase-এ সরালে balance হবে"]],
      note: "Neutral current phasor হিসাব: √(Ir²+Iy²+Ib²−Ir·Iy−Iy·Ib−Ib·Ir)। তিন phase সমান হলে neutral-এ 0 A। Imbalance 10% সীমা প্রচলিত ভালো অভ্যাস — আইন নয়।",
      summary: { t: "Phase Balancing",
        lines: ["R/Y/B: " + kw.join(" / ") + " kW, PF " + pf,
          "Imbalance " + h.f(imbalance, 1) + "%, neutral " + h.f(neutral, 1) + " A"] }
    };
  }
});
