"use strict";
/* Module 29 — Solar PV Sizing (Phase 3 → দৈনিক ব্যবহারে এগিয়ে) */
WW.register({
  id: "solarpv", moduleNo: 29, name: "Solar PV Sizing", icon: "bulb",
  category: "Energy ও বিল",
  desc: "দৈনিক unit থেকে panel kWp, panel সংখ্যা, battery, net metering আর payback-এর ধারণা।",
  inputs: [
    { k: "kwh", label: "দৈনিক ব্যবহার", unit: "unit/kWh", type: "number", ph: "যেমন 15" },
    { k: "psh", label: "রোদ (peak sun hour)", unit: "ঘণ্টা/দিন", type: "number", def: 4.5, step: "0.1" },
    { k: "panelw", label: "একটা panel", unit: "Watt", type: "select", def: "550",
      options: [["550","550 W"],["450","450 W"],["330","330 W"],["200","200 W"]] },
    { k: "system", label: "System-এর ধরন", unit: "", type: "select", def: "grid",
      options: [["grid","Grid-tied (net metering)"],["hybrid","Hybrid (battery সহ)"],["off","Off-grid (শুধু battery)"]] },
    { k: "sanctioned", label: "Sanctioned load", unit: "kW", type: "number", ph: "net metering-এর জন্য" },
    { k: "backup", label: "Battery backup চাই", unit: "ঘণ্টা", type: "number", ph: "hybrid/off-grid হলে" },
    { k: "export", label: "মাসে export হবে (থাকলে)", unit: "unit", type: "number", ph: "90% credit হিসাব" },
    { k: "loadw", label: "Backup load", unit: "Watt", type: "number", ph: "যেমন 800" }
  ],
  example: { kwh: 15, psh: 4.5, panelw: "550", system: "hybrid", sanctioned: 5, backup: 4, loadw: 800 },
  calculate: function (v, h) {
    if (!h.has(v.kwh)) return null;
    var kwh=h.n(v.kwh), psh=h.has(v.psh)?h.n(v.psh):4.5, pw=h.n(v.panelw)||550;
    if (!(kwh>0)||!(psh>0)) return { error: "দৈনিক unit আর রোদের ঘণ্টা শূন্যের বেশি হতে হবে।" };
    var eff=0.78; /* system loss ধরে — আনুমানিক */
    var kwp=kwh/(psh*eff);
    var panels=Math.ceil(kwp*1000/pw);
    var actualKwp=panels*pw/1000;
    var daily=actualKwp*psh*eff, monthly=daily*30;
    var roof=panels*2.6; /* প্রতি panel ~2.6 m² আনুমানিক */
    var stats=[
      ["Panel লাগবে", h.f(actualKwp,2)+" kWp", true],
      ["Panel সংখ্যা", panels+" টি × "+pw+" W", true],
      ["দৈনিক উৎপাদন", h.f(daily,1)+" unit (আনুমানিক)"],
      ["মাসিক উৎপাদন", h.f(monthly,0)+" unit (আনুমানিক)"],
      ["ছাদের জায়গা", "প্রায় "+h.f(roof,0)+" m² (আনুমানিক)"],
      ["Inverter / MPPT", h.f(actualKwp,1)+" kW শ্রেণি — AC output sanctioned load-এর 100%-এর বেশি নয়"],
      ["Charge controller (off-grid)", h.f(actualKwp*1000/48,0)+" A শ্রেণি (48 V ধরে, আনুমানিক)"],
      ["DC cable ধারণা", "Panel থেকে inverter যত ছোট, drop তত কম — Cable calculator-এ যাচাই করুন"],
      ["Net metering credit", "Export-এর 90% credit, 10% maintenance charge বাদ"+(h.has(v.export)?" · "+h.n(v.export)+" unit export → "+h.f(h.n(v.export)*0.9,0)+" unit credit":"")],
      ["Settlement", "ত্রৈমাসিক (Mar/Jun/Sep/Dec) bulk tariff-এ; demand/meter charge + VAT তবু দিতে হয়"],
    ];
    var checks=[];
    if (v.system==="grid"||v.system==="hybrid") {
      var sanc=h.has(v.sanctioned)?h.n(v.sanctioned):0;
      if (sanc>0) checks.push([actualKwp<=sanc?"ok":"warn",
        actualKwp<=sanc?"Net metering: sanctioned load-এর মধ্যে আছে":"Net metering: panel sanctioned load-এর বেশি",
        "নিয়ম: inverter AC output sanctioned load-এর 100% পর্যন্ত, export credit 90% (Net Metering Guideline 2025)"]);
      else checks.push(["warn","Sanctioned load লিখলে net metering যাচাই হবে","inverter AC output sanctioned load-এর 100% পর্যন্ত, export credit 90%"]);
    }
    if (v.system!=="grid" && h.has(v.backup) && h.has(v.loadw)) {
      var wh=h.n(v.loadw)*h.n(v.backup);
      var ah12=wh/(12*0.5*0.85), ah24=wh/(24*0.5*0.85);
      stats.push(["Battery (12 V)", h.f(ah12,0)+" Ah (আনুমানিক)"],["Battery (24 V)", h.f(ah24,0)+" Ah (আনুমানিক)"]);
      checks.push(["warn","Battery হিসাব DoD 50% + efficiency ধরে আনুমানিক","Lithium হলে DoD বেশি পাওয়া যায়"]);
    }
    checks.push(["ok","বাংলাদেশে রোদ 4–6.5 kWh/m²/day","এখানে রক্ষণশীল "+psh+" ঘণ্টা ধরা হয়েছে"]);
    return { stats:stats, checks:checks,
      note:"সূত্র: kWp = দৈনিক kWh ÷ (রোদের ঘণ্টা × 0.78 system efficiency, আনুমানিক)। Net metering export credit 90%, 10% maintenance charge বাদ (Net Metering Guideline 2025)। দাম/payback জায়গা অনুযায়ী বদলায় — এখানে ধরা হয়নি, যাচাই করে নিবেন।",
      summary:{ t:"Solar PV Sizing", lines:["দৈনিক "+kwh+" unit, রোদ "+psh+" ঘণ্টা",
        actualKwp.toFixed(2)+" kWp, "+panels+" panel, মাসে ~"+h.f(monthly,0)+" unit"] } };
  }
});
