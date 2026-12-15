"use strict";
/* Module 27 — Distribution Line VD ও Loss */
WW.register({
  id:"linevd", moduleNo:27, name:"Distribution Line VD ও Loss", icon:"bolt", category:"Line ও Safety",
  desc:"Line-এর দৈর্ঘ্য আর load থেকে voltage drop আর বার্ষিক I²R loss।",
  inputs:[
    {k:"kw",label:"Load",unit:"kW",type:"number",ph:"যেমন 100"},
    {k:"km",label:"Line-এর দৈর্ঘ্য",unit:"km",type:"number",ph:"যেমন 2",step:"0.1"},
    {k:"volt",label:"Voltage",unit:"",type:"select",def:"11000",options:[["400","400 V"],["11000","11 kV"],["33000","33 kV"]]},
    {k:"size",label:"Conductor size",unit:"mm²",type:"select",def:"70",options:[["35","35 mm²"],["50","50 mm²"],["70","70 mm²"],["95","95 mm²"],["120","120 mm²"],["185","185 mm²"]]},
    {k:"pf",label:"Power factor",unit:"",type:"number",def:0.9,step:"0.01"},
    {k:"hours",label:"বছরে চলার সময়",unit:"ঘণ্টা",type:"number",def:6000}
  ],
  example:{kw:100,km:2,volt:"11000",size:"70",pf:0.9,hours:6000},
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
    return{stats:[["Line current",h.f(amps,1)+" A"],["Voltage drop",h.f(vd,1)+" V ("+h.f(vdPct,2)+"%)",true],
      ["Power loss",h.f(lossKw,2)+" kW ("+h.f(lossKw/kw*100,2)+"%)"],
      ["বার্ষিক loss",h.fi(yearly)+" kWh (আনুমানিক)"]],
      checks:[[vdPct>5?"warn":"ok",vdPct>5?"VD বেশি — বড় conductor / কাছের source ভাবো":"VD ঠিক আছে",
        "Reactance ধরা হয়নি, তাই আসল VD কিছুটা বেশি (আনুমানিক)"]],
      note:"সূত্র: VD ≈ √3×I×R×cosφ; loss = 3I²R। Aluminium conductor ধরা, reactance বাদ — আনুমানিক।",
      summary:{t:"Line VD ও Loss",lines:[kw+" kW, "+km+" km, "+volt+" V → VD "+h.f(vdPct,2)+"%, loss "+h.f(lossKw,2)+" kW"]}};
  }});
