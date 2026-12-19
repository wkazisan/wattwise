"use strict";
/* Module 27 — Distribution Line VD ও Loss */
WW.register({
  id:"linevd", moduleNo:27, name:"Distribution Line VD ও Loss", icon:"bolt", category:"Line ও Safety",
  desc:"Line-এর দৈর্ঘ্য আর load থেকে voltage drop, বার্ষিক I²R loss, আর PBS (পল্লী বিদ্যুৎ) VDF হিসাব।",
  inputs:[
    {k:"kw",label:"Load",unit:"kW",type:"number",ph:"যেমন 100"},
    {k:"km",label:"Line-এর দৈর্ঘ্য",unit:"km",type:"number",ph:"যেমন 2",step:"0.1"},
    {k:"volt",label:"Voltage",unit:"",type:"select",def:"11000",options:[["400","400 V"],["11000","11 kV"],["33000","33 kV"]]},
    {k:"size",label:"Conductor size",unit:"mm²",type:"select",def:"70",options:[["35","35 mm²"],["50","50 mm²"],["70","70 mm²"],["95","95 mm²"],["120","120 mm²"],["185","185 mm²"]]},
    {k:"pf",label:"Power factor",unit:"",type:"number",def:0.9,step:"0.01"},
    {k:"hours",label:"বছরে চলার সময়",unit:"ঘণ্টা",type:"number",def:6000},
    {k:"system",label:"কার line",unit:"",type:"select",def:"general",
      options:[["general","সাধারণ হিসাব"],["pbs","PBS পল্লী বিদ্যুৎ (VDF পদ্ধতি)"]]},
    {k:"vdf",label:"PBS VDF মান (থাকলে)",unit:"%/kW-km",type:"number",ph:"manual থেকে",step:"0.0001"}
  ],
  example:{kw:100,km:2,volt:"11000",size:"70",pf:0.9,hours:6000,system:"pbs",vdf:""},
  calculate:function(v,h){
    if(!h.has(v.kw)||!h.has(v.km))return null;
    var kw=h.n(v.kw),km=h.n(v.km),volt=h.n(v.volt),size=h.n(v.size),pf=h.has(v.pf)?h.n(v.pf):0.9;
    var amps=kw*1000/(Math.sqrt(3)*volt*pf);
    var rho=0.028; /* aluminium আনুমানিক Ω·mm²/m */
    var rPerKm=rho*1000/size;
    var vd=Math.sqrt(3)*amps*(rPerKm*km)*pf; /* reactance বাদ — আনুমানিক */
    var vdPct=vd/volt*100;
    var lossKw=3*amps*amps*(rPerKm*km)/1000;
    var hours=h.has(v.hours)?h.n(v.hours):6000;
    var yearly=lossKw*hours;
    var stats=[["Line current",h.f(amps,1)+" A"],["Voltage drop",h.f(vd,1)+" V ("+h.f(vdPct,2)+"%)",true],
      ["Power loss",h.f(lossKw,2)+" kW ("+h.f(lossKw/kw*100,2)+"%)"],
      ["বার্ষিক loss",h.fi(yearly)+" kWh (আনুমানিক)"],
      ["System loss (এই line-এ)",h.f(lossKw/kw*100,2)+" %"]];
    var checks=[[vdPct>5?"warn":"ok",vdPct>5?"VD বেশি — বড় conductor / কাছের source ভাবো":"VD ঠিক আছে",
        "Reactance ধরা হয়নি, তাই আসল VD কিছুটা বেশি (আনুমানিক)"]];
    var summaryLines=[kw+" kW, "+km+" km, "+volt+" V → VD "+h.f(vdPct,2)+"%, loss "+h.f(lossKw,2)+" kW"];
    if(v.system==="pbs"){
      /* PBS VDF (Voltage Drop Factor): VD% = kW × km × VDF।
         VDF conductor/voltage অনুযায়ী বদলায় — manual-এর মান বসালে সেটাই,
         না বসালে এই হিসাবের VD থেকে উল্টো করে বের করা মান দেখানো হয়। */
      var kwkm=kw*km;
      var vdfUsed=h.has(v.vdf)&&h.n(v.vdf)>0?h.n(v.vdf):vdPct/kwkm;
      var vdVdf=kwkm*vdfUsed;
      stats.push(["PBS load-distance",h.fi(kwkm)+" kW-km",true],
        ["VDF মান",h.f(vdfUsed,5)+" %/kW-km"+(h.has(v.vdf)?" (তোমার বসানো)":" (হিসাব থেকে, আনুমানিক)")],
        ["VDF পদ্ধতিতে VD",h.f(vdVdf,2)+" %",true]);
      checks.push([vdVdf>5?"warn":"ok",
        vdVdf>5?"PBS হিসাবে VD বেশি — conductor বড় / line ছোট করতে হবে":"PBS হিসাবে VD ঠিক আছে",
        "VDF-এর অফিসিয়াল মান Rural Electrification manual-এ conductor অনুযায়ী — 2017-এর বইয়ের fee/stat বর্তমান নয়, যাচাই করে নিবেন"]);
      summaryLines.push("PBS: "+h.fi(kwkm)+" kW-km, VDF "+h.f(vdfUsed,5)+" → VD "+h.f(vdVdf,2)+"%");
    }
    return{stats:stats,checks:checks,
      note:"সূত্র: VD ≈ √3×I×R×cosφ; loss = 3I²R; system loss% = loss÷load×100। PBS VDF: VD% = kW × km × VDF (Rural Electrification manual পদ্ধতি, বই থেকে 16 Dec 2026)। Aluminium conductor ধরা, reactance বাদ — আনুমানিক, VDF-এর অফিসিয়াল মান যাচাই করে নিবেন।",
      summary:{t:"Line VD ও Loss",lines:summaryLines}};
  }});
