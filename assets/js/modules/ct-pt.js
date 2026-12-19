"use strict";
/* Module 15 — CT/PT ও Metering (Phase 2, দৈনিক ব্যবহার) */
WW.register({
  id: "ctpt", moduleNo: 15, name: "CT/PT ও Metering", icon: "gauge",
  category: "শিল্প ও Automation",
  desc: "Load current থেকে CT ratio, burden, multiplying factor আর PT ratio।",
  inputs: [
    { k: "amps", label: "Load current", unit: "A", type: "number", ph: "যেমন 180" },
    { k: "kva", label: "অথবা transformer", unit: "kVA", type: "number", ph: "current না জানলে" },
    { k: "volt", label: "Voltage", unit: "", type: "select", def: "400",
      options: [["400","400 V (LT)"],["11000","11 kV (MT)"],["33000","33 kV (HT)"]] },
    { k: "secondary", label: "CT secondary", unit: "", type: "select", def: "5",
      options: [["5","5 A"],["1","1 A"]] },
    { k: "burden", label: "Meter + relay burden", unit: "VA", type: "number", def: 5 },
    { k: "cablelen", label: "CT থেকে meter তার", unit: "মিটার", type: "number", ph: "যেমন 15" },
    { k: "reading", label: "Meter reading (MF গুণের জন্য)", unit: "unit", type: "number", ph: "যেমন 1250" }
  ],
  example: { amps: 180, volt: "400", secondary: "5", burden: 5, cablelen: 15, reading: 1250 },
  calculate: function (v, h) {
    var amps=h.has(v.amps)?h.n(v.amps):0, volt=h.n(v.volt)||400;
    if (!amps && h.has(v.kva)) amps=h.n(v.kva)*1000/(Math.sqrt(3)*volt);
    if (!(amps>0)) return null;
    var sec=h.n(v.secondary)||5;
    var std=[30,40,50,60,75,80,100,150,200,250,300,400,500,600,800,1000,1200,1500,2000,2500,3000];
    /* CT primary সাধারণত load-এর 120–150% এর মধ্যে রাখা হয় (আনুমানিক নিয়ম) */
    var prim=std.filter(function(s){return s>=amps*1.2;})[0]||3000;
    var mf=prim/sec;
    var ptRatio = volt>400 ? (volt/110) : 1;
    var totalMf = mf*ptRatio;
    var burden=h.has(v.burden)?h.n(v.burden):5;
    var len=h.has(v.cablelen)?h.n(v.cablelen):0;
    /* 2.5mm² তামার তারে lead burden: I²×2L×ρ/S */
    var leadVa = len>0 ? sec*sec*(2*len*0.0185/2.5) : 0;
    var totalBurden=burden+leadVa;
    var stdBurden=[2.5,5,10,15,30].filter(function(b){return b>=totalBurden;})[0]||30;
    var stats=[
      ["CT ratio", prim+"/"+sec+" A", true],
      ["Load current", h.f(amps,1)+" A ("+h.f(amps/prim*100,0)+"% of CT)"],
      ["Multiplying factor (CT)", h.f(mf,0), true],
      ["PT ratio", volt>400?(volt/1000)+" kV/110 V = "+h.f(ptRatio,1):"PT লাগবে না (LT)"],
      ["মোট MF (CT×PT)", h.f(totalMf,0)],
      ["CT burden লাগবে", stdBurden+" VA বা বেশি (হিসাব "+h.f(totalBurden,1)+" VA)"]
    ];
    if (h.has(v.reading)) stats.push(["আসল ব্যবহার", h.fi(h.n(v.reading)*totalMf)+" unit", true]);
    return { stats:stats,
      checks:[
        [amps/prim<0.4?"warn":"ok", amps/prim<0.4?"CT অনেক বড় — হালকা load-এ accuracy কমবে":"CT size ঠিক আছে",
         "সাধারণত load CT primary-র 40–100%-এর মধ্যে রাখা হয় (আনুমানিক)"],
        ["warn","Accuracy class metering-এ 0.5 বা 0.5S, protection-এ 5P/10P","বিতরণ সংস্থার অনুমোদন লাগে — যাচাই করে নিবেন"]
      ],
      note:"সূত্র: MF = (CT primary÷secondary) × (PT primary÷110)। Lead burden 2.5mm² তামা ধরে আনুমানিক। Metering CT বসানোর আগে সংশ্লিষ্ট বিতরণ সংস্থার অনুমোদন নিতে হয়।",
      summary:{ t:"CT/PT ও Metering", lines:["Load "+h.f(amps,1)+" A, "+volt+" V",
        "CT "+prim+"/"+sec+" A, MF "+h.f(totalMf,0)+", burden "+stdBurden+" VA"] } };
  }
});
