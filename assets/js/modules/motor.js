"use strict";
/* Module 12 — Motor Calculator (Phase 2) */
WW.register({
  id: "motor", moduleNo: 12, name: "Motor Calculator", icon: "gauge",
  category: "শিল্প ও Automation",
  desc: "HP দিলে FLC, starting current, torque, RPM/slip, starter, contactor, overload আর VFD rating ও affinity saving।",
  inputs: [
    { k: "hp", label: "Motor-এর ক্ষমতা", unit: "HP", type: "number", ph: "যেমন 5" },
    { k: "phase", label: "Phase", unit: "", type: "select", def: "3",
      options: [["3", "AC 3-phase (400 V)"], ["1", "AC 1-phase (230 V)"], ["dc", "DC motor (230 V ধরা)"]] },
    { k: "pf", label: "Power factor", unit: "", type: "number", def: 0.85, step: "0.01" },
    { k: "eff", label: "Efficiency (η)", unit: "", type: "number", def: 0.88, step: "0.01" },
    { k: "rpm", label: "Nameplate RPM", unit: "rpm", type: "number", ph: "যেমন 1440" },
    { k: "poles", label: "Pole সংখ্যা", unit: "", type: "select", def: "4", options: [["2","2 pole (3000 sync)"],["4","4 pole (1500 sync)"],["6","6 pole (1000 sync)"]] },
    { k: "speedpct", label: "VFD-তে speed কমাবেন", unit: "%", type: "number", def: 80 },
    { k: "starter", label: "Starter-এর ধরন", unit: "", type: "select", def: "dol",
      options: [["dol", "DOL (সরাসরি)"], ["sd", "Star-Delta"], ["soft", "Soft starter"], ["vfd", "VFD"]] }
  ],
  example: { hp: 5, phase: "3", pf: 0.85, eff: 0.88, starter: "sd", rpm: 1440, poles: "4", speedpct: 80 },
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
    /* Contactor standard rating — Zisan-এর note (17 Dec 2026):
       FLC বের করে এক সাইজ বড় Magnetic Contactor বাছতে হয়।
       Manufacturer অনুযায়ী rating বদলায় — catalogue-ই চূড়ান্ত। */
    var CONTACTORS = [9,12,18,22,25,32,38,40,45,50,65,70,80,95,115,150,185,200,225,265,300,330,400,450,500,580,630,780,800,1215,2250];
    var contactor = CONTACTORS.filter(function (r) { return r >= flc; })[0] || 2250;
    var poles = h.n(v.poles) || 4, sync = 120 * 50 / poles;
    var rpm = h.has(v.rpm) && h.n(v.rpm) > 0 ? h.n(v.rpm) : sync * 0.96;
    var slip = (sync - rpm) / sync * 100;
    var torque = 9550 * kw / rpm;
    var vfdSizes = [0.4,0.75,1.5,2.2,3.7,5.5,7.5,11,15,18.5,22,30,37,45,55,75,90,110,132,160,200,250,315];
    var vfd = vfdSizes.filter(function (r) { return r >= kw; })[0] || kw;
    var speedPct = h.has(v.speedpct) ? Math.min(100, Math.max(0, h.n(v.speedpct))) : 80;
    var affinity = Math.pow(speedPct / 100, 3) * 100;
    return {
      stats: [
        ["Shaft power", h.f(kw) + " kW"],
        ["Full-load current (FLC)", h.f(flc, 1) + " A", true],
        ["Starting current (" + names[v.starter] + ")", h.f(flc * f[0], 0) + "–" + h.f(flc * f[1], 0) + " A", true],
        ["Overload relay setting", h.f(flc, 1) + " A (FLC অনুযায়ী)"],
        ["Magnetic Contactor (note-এর standard list)", contactor + " A — FLC-র পরের সাইজ", true],
        ["MPCB / breaker rating", h.pickBreaker(flc) + " A বা তার উপরে"],
        ["Synchronous speed / slip", sync + " rpm · slip " + h.f(slip, 1) + "% (" + rpm + " rpm ধরে)"],
        ["Shaft torque (আনুমানিক)", h.f(torque, 1) + " Nm"],
        ["VFD rating", vfd + " kW শ্রেণি — output current FLC " + h.f(flc, 1) + " A-এর কম নয়", true],
        ["VFD affinity saving", "Speed " + speedPct + "% হলে power প্রায় " + h.f(affinity, 1) + "% (সাশ্রয় " + h.f(100 - affinity, 1) + "%, fan/pump-এ)"]
      ],
      checks: [[v.starter === "dol" && hp >= 10 ? "warn" : "ok",
        v.starter === "dol" && hp >= 10
          ? "10 HP বা বড় motor-এ DOL-এ starting ঝাঁকি বেশি — Star-Delta / soft starter / VFD ভাবো"
          : names[v.starter] + " starter এই motor-এর জন্য চলবে",
        "Starting current FLC-র " + f[0] + "–" + f[1] + " গুণ ধরা হয়েছে (আনুমানিক)"]],
      note: "FLC = kW×1000 ÷ (√3×400×PF×η)। Single phase: I = P/(V cosθ), three phase: IL = P/(√3 VL cosθ)। Contactor list Zisan-এর note থেকে (9–2250 A standard rating) — manufacturer অনুযায়ী বদলায়, catalogue-ই চূড়ান্ত। Starting গুণক আনুমানিক thumb rule — আসল মান nameplate/datasheet-এ।",
      summary: { t: "Motor",
        lines: [hp + " HP, " + v.phase + "-phase, " + names[v.starter],
          "FLC " + h.f(flc, 1) + " A, starting " + h.f(flc * f[0], 0) + "–" + h.f(flc * f[1], 0) + " A"] }
    };
  }
});
