"use strict";
/* Module 14 — UPS/IPS ও Battery (Phase 2) */
WW.register({
  id: "battery", moduleNo: 14, name: "UPS/IPS ও Battery", icon: "bolt",
  category: "Energy ও বিল",
  desc: "Load/backup থেকে IPS VA, motor surge, battery Ah, series/parallel, DoD, C-rate, runtime আর charging time।",
  inputs: [
    { k: "load", label: "মোট load", unit: "W", type: "number", ph: "যেমন 400" },
    { k: "hours", label: "Backup চাই", unit: "ঘণ্টা", type: "number", ph: "যেমন 3" },
    { k: "volt", label: "Battery voltage", unit: "", type: "select", def: "12",
      options: [["12", "12 V (1টি battery)"], ["24", "24 V (2টি series)"], ["48", "48 V (4টি series)"]] },
    { k: "type", label: "Battery-র ধরন", unit: "", type: "select", def: "0.5",
      options: [["0.5", "Lead-acid / IPS battery (DoD 50%)"], ["0.8", "Lithium (DoD 80%)"]] },
    { k: "eff", label: "Inverter efficiency", unit: "", type: "number", def: 0.85, step: "0.01" },
    { k: "surge", label: "Motor surge load (থাকলে)", unit: "W", type: "number", ph: "যেমন 500" },
    { k: "wave", label: "Waveform", unit: "", type: "select", def: "sine", options: [["sine","Pure sine — motor/fridge-এর জন্য"],["mod","Modified sine — শুধু light/fan"]] },
    { k: "pf", label: "Load-এর power factor", unit: "", type: "number", def: 0.8, step: "0.01" }
  ],
  example: { load: 400, hours: 3, volt: "12", type: "0.5", eff: 0.85, pf: 0.8, surge: 0, wave: "sine" },
  calculate: function (v, h) {
    if (!h.has(v.load) || !h.has(v.hours)) return null;
    var w = h.n(v.load), hrs = h.n(v.hours), volt = h.n(v.volt), dod = h.n(v.type);
    var eff = h.has(v.eff) ? h.n(v.eff) : 0.85, pf = h.has(v.pf) ? h.n(v.pf) : 0.8;
    if (!(w > 0) || !(hrs > 0) || !(eff > 0 && eff <= 1) || !(pf > 0 && pf <= 1))
      return { error: "Load/backup শূন্যের বেশি, efficiency/PF 0–1-এর মধ্যে হতে হবে।" };
    var va = w / pf;
    var surgeW = h.has(v.surge) ? Math.max(0, h.n(v.surge)) : 0;
    var sizes = [600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 5000];
    var ips = sizes.filter(function (s) { return s >= Math.max(va * 1.25, (w + surgeW) / pf); })[0] || sizes[sizes.length - 1];
    var ah = w * hrs / (volt * dod * eff);
    var stdAh = [40, 55, 80, 100, 120, 150, 200, 220, 250, 300];
    var pickAh = stdAh.filter(function (s) { return s >= ah; })[0];
    return {
      stats: [
        ["Load", h.fi(w) + " W = " + h.fi(va) + " VA" + (surgeW ? " · surge সহ " + h.fi((w + surgeW) / pf) + " VA" : "")],
        ["IPS/UPS নিতে হবে", h.fi(ips) + " VA (বাজারের পরের size — load VA-র উপরে marginসহ)", true],
        ["Battery লাগবে কমপক্ষে", h.fi(Math.ceil(ah)) + " Ah (" + volt + " V)", true],
        ["বাজারের কাছাকাছি size", pickAh ? pickAh + " Ah" : "300 Ah-এর বেশি — parallel/বড় bank লাগবে"],
        ["Series / parallel", (volt/12)+"টি series ("+volt+" V)"+(pickAh?"":" · Ah বেশি হলে parallel string")],
        ["C-rate (discharge)", pickAh?h.f(w/volt/pickAh,2)+"C আনুমানিক":"—"],
        ["Runtime সূত্র", "t = V × Ah × efficiency ÷ P"],
        ["Charging time (আনুমানিক)", pickAh?h.f(pickAh/(pickAh*0.1),0)+" ঘণ্টা (0.1C charger ধরে)":"—"],
        ["Waveform", v.wave==="mod"?"Modified sine — motor load-এ নয়":"Pure sine"],
        ["Charger current (আনুমানিক)", h.f(ah / 10, 1) + " A (C/10)"]
      ],
      checks: [[Math.max(va * 1.25, (w + surgeW) / pf) > 5000 ? "bad" : pickAh ? "ok" : "warn",
        Math.max(va * 1.25, (w + surgeW) / pf) > 5000 ? "দরকারি VA এই তালিকার সবচেয়ে বড় 5000 VA-রও বেশি — উপরের size যথেষ্ট নয়, বড় inverter/parallel design যাচাই করে নিবেন" :
        pickAh ? pickAh + " Ah battery-তে প্রায় " + h.f(pickAh * volt * dod * eff / w, 1) + " ঘণ্টা backup পাবে"
               : "এত backup-এর জন্য বড় battery bank লাগবে — load কমানো বা lithium ভাবো",
        "DoD " + Math.round(dod * 100) + "%, inverter efficiency " + Math.round(eff * 100) + "% ধরা হয়েছে"],
        [pickAh ? "ok" : "warn",
        pickAh ? pickAh + " Ah battery-তে প্রায় " + h.f(pickAh * volt * dod * eff / w, 1) + " ঘণ্টা backup পাবে"
               : "এত backup-এর জন্য বড় battery bank লাগবে — load কমানো বা lithium ভাবো",
        "DoD " + Math.round(dod * 100) + "%, inverter efficiency " + Math.round(eff * 100) + "% ধরা হয়েছে"]],
      note: "Ah = (W × ঘণ্টা) ÷ (V × DoD × efficiency)। Lead-acid battery অর্ধেকের বেশি খালি করলে আয়ু কমে — তাই DoD 50%। বয়স বাড়লে capacity কমে, হাতে কিছু বাড়তি রাখা ভালো।",
      summary: { t: "UPS/IPS ও Battery",
        lines: ["Load " + h.fi(w) + " W, backup " + hrs + " ঘণ্টা",
          "IPS " + h.fi(ips) + " VA, battery " + h.fi(Math.ceil(ah)) + " Ah (" + volt + " V)"] }
    };
  }
});
