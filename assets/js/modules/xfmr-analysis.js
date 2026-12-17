"use strict";
/* Module 28 — Transformer Analysis */
WW.register({
  id:"xfmrana", moduleNo:28, name:"Transformer Analysis", icon:"xfmr", category:"শিল্প ও Automation",
  desc:"Efficiency, all-day efficiency, voltage regulation, %Z আর parallel-এ load ভাগের হিসাব।",
  inputs:[
    {k:"kva",label:"Transformer",unit:"kVA",type:"number",ph:"যেমন 500"},
    {k:"iron",label:"Iron (no-load) loss",unit:"Watt",type:"number",ph:"যেমন 900"},
    {k:"copper",label:"Copper (full-load) loss",unit:"Watt",type:"number",ph:"যেমন 5500"},
    {k:"loadpct",label:"Loading",unit:"%",type:"number",def:75},
    {k:"pf",label:"Power factor",unit:"",type:"number",def:0.9,step:"0.01"},
    {k:"z",label:"Impedance %Z",unit:"%",type:"number",def:5,step:"0.1"},
    {k:"kva2",label:"দ্বিতীয় transformer (parallel হলে)",unit:"kVA",type:"number",ph:"যেমন 315"},
    {k:"z2",label:"দ্বিতীয়টার %Z",unit:"%",type:"number",ph:"যেমন 4.5",step:"0.1"},
    {k:"totload",label:"Parallel-এ মোট load",unit:"kVA",type:"number",ph:"যেমন 600"},
    {k:"hours",label:"All-day: দিনে load চলার ধরন",unit:"",type:"select",def:"mixed",
      options:[["mixed","মিশ্র — 6h full, 12h অর্ধেক, 6h হালকা (25%)"],
        ["flat","সমতল — 24h একই loading"],["peak","Peak বেশি — 4h full, 8h 75%, 12h 25%"]]}
  ],
  example:{kva:500,iron:900,copper:5500,loadpct:75,pf:0.9,z:5,kva2:315,z2:4.5,totload:600,hours:"mixed"},
  calculate:function(v,h){
    if(!h.has(v.kva))return null;
    var kva=h.n(v.kva),x=(h.has(v.loadpct)?h.n(v.loadpct):75)/100,pf=h.has(v.pf)?h.n(v.pf):0.9;
    var iron=h.has(v.iron)?h.n(v.iron):0,copper=h.has(v.copper)?h.n(v.copper):0;
    var out=x*kva*pf*1000;
    var loss=iron+copper*x*x;
    var eff=out>0?out/(out+loss)*100:0;
    var xopt=copper>0?Math.sqrt(iron/copper):0;
    var z=h.has(v.z)?h.n(v.z):5;
    var reg=x*z*pf; /* সরল আনুমানিক */
    var stats=[["Efficiency",h.f(eff,2)+" %",true],["Output",h.f(out/1000,1)+" kW"],
      ["মোট loss",h.fi(loss)+" W"],["সবচেয়ে ভালো efficiency",h.f(xopt*100,0)+"% loading-এ"],
      ["Voltage regulation (আনুমানিক)",h.f(reg,2)+" %"]];
    var checks=[
      ["ok","Parallel চালাতে %Z, ratio আর vector group মিলতে হয়","না মিললে circulating current হবে"],
      ["warn","Loss-এর মান nameplate/test report থেকে নাও","এখানে বসানো মান উদাহরণ হতে পারে"]];
    /* All-day efficiency: সারাদিনের energy output ÷ (output + সারাদিনের loss)
       Iron loss 24 ঘণ্টাই, copper loss loading² অনুযায়ী বদলায়। */
    var profiles={mixed:[[6,1],[12,0.5],[6,0.25]],flat:[[24,x]],peak:[[4,1],[8,0.75],[12,0.25]]};
    var prof=profiles[v.hours]||profiles.mixed;
    var dayOut=0,dayLoss=iron*24;
    prof.forEach(function(seg){var xx=seg[1];
      dayOut+=xx*kva*pf*seg[0]; dayLoss+=copper/1000*xx*xx*seg[0];});
    var allDay=dayOut>0?dayOut/(dayOut+dayLoss)*100:0;
    stats.push(["All-day efficiency",h.f(allDay,2)+" %",true],
      ["দিনের output energy",h.fi(dayOut)+" kWh"],
      ["দিনের loss energy",h.f(dayLoss,1)+" kWh (iron "+h.f(iron*24/1000,1)+" + copper "+h.f(dayLoss-iron*24/1000,1)+")"]);
    /* Parallel load sharing: S1 = Stotal × (S1rated/Z1) ÷ (S1rated/Z1 + S2rated/Z2) */
    var summaryLines=[kva+" kVA, loading "+(x*100)+"% → efficiency "+h.f(eff,2)+"%, all-day "+h.f(allDay,2)+"%"];
    if(h.has(v.kva2)&&h.has(v.totload)){
      var kva2=h.n(v.kva2),z2=h.has(v.z2)?h.n(v.z2):z,tot=h.n(v.totload);
      var a1=kva/z,a2=kva2/z2;
      var s1=tot*a1/(a1+a2),s2=tot-s1;
      stats.push(["Parallel: প্রথমটা ("+kva+" kVA, %Z "+z+")",h.f(s1,1)+" kVA ("+h.f(s1/kva*100,1)+"% loading)",true],
        ["Parallel: দ্বিতীয়টা ("+kva2+" kVA, %Z "+z2+")",h.f(s2,1)+" kVA ("+h.f(s2/kva2*100,1)+"% loading)",true]);
      var over=s1>kva||s2>kva2;
      checks.push([over?"bad":"ok",
        over?"একটা transformer overload হচ্ছে — %Z অমিলের কারণে load সমান ভাগ হয়নি":"Parallel ভাগ ঠিক আছে, কোনোটাই overload নয়",
        "Load ভাগ হয় kVA/%Z অনুপাতে; %Z কম যার, সে বেশি load নেয়"]);
      summaryLines.push("Parallel "+tot+" kVA load: "+h.f(s1,1)+" + "+h.f(s2,1)+" kVA");
    }
    return{stats:stats,checks:checks,
      note:"সূত্র: η = output ÷ (output + iron + copper×x²)। All-day η = দিনের kWh output ÷ (output + দিনের loss kWh); iron loss 24 ঘণ্টা, copper loss loading-এর বর্গ অনুযায়ী। Parallel ভাগ: S1 = মোট × (S1/%Z1) ÷ (S1/%Z1 + S2/%Z2)। Regulation সরল আনুমানিক।",
      summary:{t:"Transformer Analysis",lines:summaryLines}};
  }});
