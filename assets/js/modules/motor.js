"use strict";
/* Module 12 — Motor Calculator (Phase 2) */
WW.register({
  id: "motor", moduleNo: 12, name: "Motor Calculator", icon: "gauge",
  category: "শিল্প ও Automation",
  desc: "HP দিলে full-load current, starting current, starter আর overload relay setting।",
  inputs: [
    { k: "hp", label: "Motor-এর ক্ষমতা", unit: "HP", type: "number", ph: "যেমন 5" },
    { k: "phase", label: "Phase", unit: "", type: "select", def: "3",
      options: [["3", "3-phase (400 V)"], ["1", "1-phase (230 V)"]] },
    { k: "pf", label: "Power factor", unit: "", type: "number", def: 0.85, step: "0.01" },
    { k: "eff", label: "Efficiency (η)", unit: "", type: "number", def: 0.88, step: "0.01" },
    { k: "starter", label: "Starter-এর ধরন", unit: "", type: "select", def: "dol",
      options: [["dol", "DOL (সরাসরি)"], ["sd", "Star-Delta"], ["soft", "Soft starter"], ["vfd", "VFD"]] }
  ],
  example: { hp: 5, phase: "3", pf: 0.85, eff: 0.88, starter: "sd" },
  calculate: function (v, h) {
    if (!h.has(v.hp)) return null;
    var hp = h.n(v.hp), pf = h.has(v.pf) ? h.n(v.pf) : 0.85, eff = h.has(v.eff) ? h.n(v.eff) : 0.88;
    if (!(hp > 0) || !(pf > 0 && pf <= 1) || !(eff > 0 && eff <= 1))
      return { error: "HP শূন্যের বেশি, PF আর efficiency 0–1-এর মধ্যে হতে হবে।" };
    var kw = hp * 0.746;
    var flc = v.phase === "3" ? kw * 1000 / (Math.sqrt(3) * 400 * pf * eff)
                              : kw * 1000 / (230 * pf * eff);
    var factors = { dol: [6, 7.5], sd: [2, 2.5], soft: [2, 4], vfd: [1, 1.5] };
    var f = factors[v.starter] || factors.dol;
    var names = { dol: "DOL", sd: "Star-Delta", soft: "Soft starter", vfd: "VFD" };
    var contactor = h.pickBreaker(flc);
    return {
      stats: [
        ["Shaft power", h.f(kw) + " kW"],
        ["Full-load current (FLC)", h.f(flc, 1) + " A", true],
        ["Starting current (" + names[v.starter] + ")", h.f(flc * f[0], 0) + "–" + h.f(flc * f[1], 0) + " A", true],
        ["Overload relay setting", h.f(flc, 1) + " A (FLC অনুযায়ী)"],
        ["Contactor / MPCB rating", contactor + " A বা তার উপরে"]
      ],
      checks: [[v.starter === "dol" && hp >= 10 ? "warn" : "ok",
        v.starter === "dol" && hp >= 10
          ? "10 HP বা বড় motor-এ DOL-এ starting ঝাঁকি বেশি — Star-Delta / soft starter / VFD ভাবো"
          : names[v.starter] + " starter এই motor-এর জন্য চলবে",
        "Starting current FLC-র " + f[0] + "–" + f[1] + " গুণ ধরা হয়েছে (আনুমানিক)"]],
      note: "FLC = kW×1000 ÷ (√3×400×PF×η)। Starting গুণক আনুমানিক thumb rule — আসল মান motor-এর nameplate/datasheet-এ। চূড়ান্ত বাছাই nameplate current দিয়েই করতে হয়।",
      summary: { t: "Motor",
        lines: [hp + " HP, " + v.phase + "-phase, " + names[v.starter],
          "FLC " + h.f(flc, 1) + " A, starting " + h.f(flc * f[0], 0) + "–" + h.f(flc * f[1], 0) + " A"] }
    };
  }
});
