"use strict";
/* Module 28 — Transformer Analysis */
WW.register({
  id:"xfmrana", moduleNo:28, name:"Transformer Analysis", icon:"xfmr", category:"শিল্প ও Automation",
  desc:"Efficiency, voltage regulation, %Z আর parallel চালানোর যাচাই।",
  inputs:[
    {k:"kva",label:"Transformer",unit:"kVA",type:"number",ph:"যেমন 500"},
    {k:"iron",label:"Iron (no-load) loss",unit:"Watt",type:"number",ph:"যেমন 900"},
    {k:"copper",label:"Copper (full-load) loss",unit:"Watt",type:"number",ph:"যেমন 5500"},
    {k:"loadpct",label:"Loading",unit:"%",type:"number",def:75},
    {k:"pf",label:"Power factor",unit:"",type:"number",def:0.9,step:"0.01"},
    {k:"z",label:"Impedance %Z",unit:"%",type:"number",def:5,step:"0.1"}
  ],
  example:{kva:500,iron:900,copper:5500,loadpct:75,pf:0.9,z:5},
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
    return{stats:stats,checks:[
      ["ok","Parallel চালাতে %Z, ratio আর vector group মিলতে হয়","না মিললে circulating current হবে"],
      ["warn","Loss-এর মান nameplate/test report থেকে নাও","এখানে বসানো মান উদাহরণ হতে পারে"]],
      note:"সূত্র: η = output ÷ (output + iron + copper×x²)। Regulation সরল আনুমানিক।",
      summary:{t:"Transformer Analysis",lines:[kva+" kVA, loading "+(x*100)+"% → efficiency "+h.f(eff,2)+"%"]}};
  }});
