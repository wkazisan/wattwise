"use strict";
/* Module 13 — Generator Sizing (Phase 2, দৈনিক ব্যবহার) */
WW.register({
  id: "generator", moduleNo: 13, name: "Generator Sizing", icon: "bolt",
  category: "Energy ও বিল",
  desc: "Load আর সবচেয়ে বড় motor থেকে generator kVA, ATS/changeover rating আর loading %।",
  inputs: [
    { k: "kw", label: "মোট running load", unit: "kW", type: "number", ph: "যেমন 40" },
    { k: "pf", label: "Power factor", unit: "", type: "number", def: 0.8, step: "0.01" },
    { k: "motorhp", label: "সবচেয়ে বড় motor", unit: "HP", type: "number", ph: "না থাকলে 0" },
    { k: "starter", label: "ওই motor-এর starter", unit: "", type: "select", def: "dol",
      options: [["dol","DOL (সরাসরি)"],["sd","Star-Delta"],["soft","Soft starter"],["vfd","VFD"]] },
    { k: "phase", label: "Phase", unit: "", type: "select", def: "3",
      options: [["3","3-phase (400 V)"],["1","1-phase (230 V)"]] },
    { k: "alt", label: "উচ্চতা (altitude)", unit: "মিটার", type: "number", def: 0 },
    { k: "temp", label: "তাপমাত্রা", unit: "°C", type: "number", def: 35 },
    { k: "hours", label: "রোজ চলবে", unit: "ঘণ্টা", type: "number", ph: "fuel হিসাবের জন্য" },
    { k: "margin", label: "ভবিষ্যৎ margin", unit: "%", type: "number", def: 20 }
  ],
  example: { kw: 40, pf: 0.8, motorhp: 15, starter: "sd", phase: "3", margin: 20, alt: 0, temp: 35, hours: 8 },
  calculate: function (v, h) {
    if (!h.has(v.kw)) return null;
    var kw=h.n(v.kw), pf=h.has(v.pf)?h.n(v.pf):0.8, margin=h.has(v.margin)?h.n(v.margin):20;
    if (!(kw>0)||!(pf>0&&pf<=1)) return { error: "Load শূন্যের বেশি আর PF 0–1-এর মধ্যে হতে হবে।" };
    var runKva = kw/pf;
    var factors={dol:6.75,sd:2.25,soft:3,vfd:1.25};
    var names={dol:"DOL",sd:"Star-Delta",soft:"Soft starter",vfd:"VFD"};
    var mhp=h.has(v.motorhp)?h.n(v.motorhp):0;
    var motorKva = mhp>0 ? (mhp*0.746/0.85) : 0;              /* motor running kVA আনুমানিক */
    var startKva = motorKva*(factors[v.starter]||6.75);      /* starting kVA আনুমানিক */
    var otherKva = Math.max(0, runKva-motorKva);
    var needStart = otherKva + startKva;
    /* generator-এ হঠাৎ load নেওয়ার ক্ষমতা সীমিত — starting kVA-র জন্য বাড়তি ধরা (আনুমানিক) */
    var need = Math.max(runKva*(1+margin/100), needStart*0.7);
    var std=[5,7.5,10,15,20,25,30,40,50,60,75,100,125,150,200,250,300,400,500,625,750,1000];
    var kva=std.filter(function(s){return s>=need;})[0]||1000;
    var loading=runKva/kva*100;
    var amps = v.phase==="3" ? kva*1000/(Math.sqrt(3)*400) : kva*1000/230;
    var ats=h.pickBreaker(amps);
    return {
      stats: [
        ["Generator লাগবে", kva+" kVA", true],
        ["Running load", h.f(runKva,1)+" kVA ("+kw+" kW)"],
        ["Loading", h.f(loading,1)+" %", true],
        ["সবচেয়ে বড় motor starting", mhp>0?h.f(startKva,1)+" kVA ("+names[v.starter]+")":"motor নেই"],
        ["Output current", h.f(amps,1)+" A"],
        ["ATS / changeover", ats+" A বা তার উপরে", true],
      ["Fuel (আনুমানিক)", h.f(kva*0.25,1)+" L/ঘণ্টা full load-এ"+(h.has(v.hours)?" · রোজ "+h.f(kva*0.25*h.n(v.hours),0)+" L":"")],
      ["Derating", "Altitude "+(h.has(v.alt)?h.n(v.alt):0)+" m, "+(h.has(v.temp)?h.n(v.temp):35)+"°C — manufacturer table দেখে যাচাই করে নিবেন"],
      ["Exhaust / ventilation / noise", "আলাদা room, exhaust বাইরে, ventilation ও silencer — BNBC/fire rules যাচাই করে নিবেন"],
      ["Synchronizing", "Parallel চালালে sync panel ও protection study লাগবে"],
      ],
      checks: [
        [loading>85?"warn":"ok", loading>85?"Loading 85%-এর বেশি — পরের size ভাবো":"Loading ঠিক আছে (60–85% ভালো)",
         "খুব হালকা load-এ (30%-এর কম) diesel generator-এ wet stacking হতে পারে — আনুমানিক"],
        [need>1000?"bad":"ok", need>1000?"দরকার "+h.f(need,0)+" kVA — এই তালিকার সবচেয়ে বড় 1000 kVA-ও যথেষ্ট নয়, বড়/parallel generator design যাচাই করে নিবেন":"Generator size তালিকার মধ্যে আছে",""],
        [v.starter==="dol"&&mhp>=10?"warn":"ok",
         v.starter==="dol"&&mhp>=10?"বড় motor DOL-এ চালালে generator বড় লাগবে — Star-Delta/VFD-তে size কমবে":"Starter অনুযায়ী starting ধরা হয়েছে",
         "Starting গুণক আনুমানিক thumb rule"]
      ],
      note: "সূত্র: running kVA = kW÷PF; motor starting kVA আনুমানিক (DOL 6–7.5, Star-Delta 2–2.5, soft 2–4, VFD 1–1.5 গুণ — মাঝের মান ধরা)। চূড়ান্ত বাছাই generator প্রস্তুতকারকের step-load তথ্য দিয়ে যাচাই করতে হয় — সেই তথ্য যাচাই করে নিবেন।",
      summary: { t:"Generator Sizing", lines:[kw+" kW, PF "+pf+", বড় motor "+mhp+" HP ("+names[v.starter]+")",
        "Generator "+kva+" kVA, loading "+h.f(loading,1)+"%, ATS "+ats+" A"] }
    };
  }
});
