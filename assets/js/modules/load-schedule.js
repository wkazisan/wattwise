"use strict";
/* Module 19 — Load Schedule ও SLD */
WW.register({
  id:"loadschedule", moduleNo:19, name:"Load Schedule ও SLD", icon:"layout", category:"বাসা ও ভবন",
  desc:"Feeder অনুযায়ী load যোগ করে মোট demand, main breaker আর SLD-র ছক।",
  inputs:[
    {k:"light",label:"Light + fan load",unit:"kW",type:"number",ph:"যেমন 3"},
    {k:"socket",label:"Socket load",unit:"kW",type:"number",ph:"যেমন 5"},
    {k:"ac",label:"AC load",unit:"kW",type:"number",ph:"যেমন 8"},
    {k:"motor",label:"Motor/pump load",unit:"kW",type:"number",ph:"যেমন 4"},
    {k:"other",label:"অন্যান্য load",unit:"kW",type:"number",ph:"যেমন 2"},
    {k:"df",label:"Demand factor",unit:"0–1",type:"number",def:0.8,step:"0.05"},
    {k:"pf",label:"Power factor",unit:"",type:"number",def:0.9,step:"0.01"}
  ],
  example:{light:3,socket:5,ac:8,motor:4,other:2,df:0.8,pf:0.9},
  calculate:function(v,h){
    var parts=[["Light+fan",v.light],["Socket",v.socket],["AC",v.ac],["Motor",v.motor],["অন্যান্য",v.other]]
      .filter(function(p){return h.has(p[1])&&h.n(p[1])>0;});
    if(!parts.length)return null;
    var total=parts.reduce(function(a,p){return a+h.n(p[1]);},0);
    var df=h.has(v.df)?h.n(v.df):0.8,pf=h.has(v.pf)?h.n(v.pf):0.9;
    if(!(df>0&&df<=1)||!(pf>0&&pf<=1))return{error:"Demand factor আর PF 0–1-এর মধ্যে হতে হবে।"};
    var demand=total*df,kva=demand/pf;
    var phase=demand<=7.5?1:3;
    var amps=phase===3?demand*1000/(Math.sqrt(3)*400*pf):demand*1000/(230*pf);
    var main=h.pickBreaker(amps);
    var sld="Supply → Main MCCB "+main+"A → DB → "+parts.map(function(p){return p[0]+" "+p[1]+"kW";}).join(" · ");
    var stats=[["Connected load",h.f(total,1)+" kW"],["Demand load",h.f(demand,1)+" kW",true],
      ["Demand",h.f(kva,1)+" kVA"],["Phase",phase+"-phase"],["Main current",h.f(amps,1)+" A"],
      ["Main breaker (MCCB)",main+" A",true],["SLD ছক",sld]];
    parts.forEach(function(p){
      var a=phase===3?h.n(p[1])*1000/(Math.sqrt(3)*400*pf):h.n(p[1])*1000/(230*pf);
      stats.push([p[0]+" feeder",h.f(a,1)+" A → breaker "+h.pickBreaker(a)+" A"]);
    });
    return{stats:stats,checks:[[demand>50?"warn":"ok",
      demand>50?"50 kW-এর বেশি — নিজস্ব substation লাগতে পারে (BNBC)":"Substation ছাড়াই চলতে পারে",
      "চূড়ান্ত নকশা লাইসেন্সপ্রাপ্ত প্রকৌশলীর"]],
      note:"সূত্র: demand = connected × demand factor; current 400/230 V, PF ধরে। Feeder breaker আনুমানিক — cable size-এর সঙ্গে Ib≤In≤Iz মেলাতে হয়।",
      summary:{t:"Load Schedule",lines:["Connected "+h.f(total,1)+" kW → demand "+h.f(demand,1)+" kW",
        "Main MCCB "+main+" A, "+phase+"-phase"]}};
  }});
