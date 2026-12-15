"use strict";
/* Module 35 — Electronics Study Tools */
WW.register({
  id:"electronics", moduleNo:35, name:"Electronics Study Tools", icon:"calc", category:"Study ও Viva",
  desc:"Diode, BJT bias, op-amp gain আর resistor colour code।",
  inputs:[
    {k:"tool",label:"কোনটা",unit:"",type:"select",def:"opamp",options:[["opamp","Op-amp gain"],["bjt","BJT bias"],["diode","Diode circuit"],["color","Colour code"]]},
    {k:"a",label:"মান A",unit:"",type:"number",ph:"op-amp: Rf (kΩ) / BJT: Vcc / diode: Vs / colour: ১ম অঙ্ক"},
    {k:"b",label:"মান B",unit:"",type:"number",ph:"op-amp: Rin (kΩ) / BJT: Rb (kΩ) / diode: R (Ω) / colour: ২য় অঙ্ক"},
    {k:"c",label:"মান C",unit:"",type:"number",ph:"BJT: β / colour: গুণক অঙ্ক"}
  ],
  example:{tool:"opamp",a:100,b:10,c:100},
  calculate:function(v,h){
    if(!h.has(v.a))return null;
    var a=h.n(v.a),b=h.has(v.b)?h.n(v.b):0,c=h.has(v.c)?h.n(v.c):0,stats=[],note="";
    if(v.tool==="opamp"){
      if(!(b>0))return{error:"B = Rin (kΩ) শূন্যের বেশি লাগবে।"};
      stats=[["Inverting gain","−"+h.f(a/b,2),true],["Non-inverting gain",h.f(1+a/b,2)]];
      note="A=Rf, B=Rin (kΩ)। Gain = −Rf/Rin (inverting)।";
    }else if(v.tool==="bjt"){
      if(!(b>0)||!(c>0))return{error:"B = Rb (kΩ), C = β লাগবে।"};
      var ib=(a-0.7)/(b*1000),ic=ib*c;
      stats=[["Base current Ib",h.f(ib*1000,3)+" mA"],["Collector current Ic",h.f(ic*1000,2)+" mA",true]];
      note="A=Vcc, B=Rb(kΩ), C=β; Vbe=0.7V ধরা। Ic=β×Ib।";
    }else if(v.tool==="diode"){
      if(!(b>0))return{error:"B = R (Ω) শূন্যের বেশি লাগবে।"};
      var i=(a-0.7)/b;
      stats=[["Diode current",h.f(i*1000,2)+" mA",true],["Resistor-এ voltage",h.f(a-0.7,2)+" V"]];
      note="A=Vs, B=R(Ω); silicon diode-এ 0.7V drop ধরা।";
    }else{
      var val=(a*10+b)*Math.pow(10,c);
      stats=[["Resistor-এর মান",h.fi(val)+" Ω",true],["kΩ-তে",h.f(val/1000,2)+" kΩ"]];
      note="A=১ম অঙ্ক, B=২য় অঙ্ক, C=গুণক (10-এর ঘাত)। যেমন বাদামি-কালো-লাল = 1,0,2 → 1000 Ω।";
    }
    return{stats:stats,checks:[["ok","পড়ার হিসাব",""]],note:note,
      summary:{t:"Electronics Study",lines:[v.tool+": A="+a+", B="+b+", C="+c]}};
  }});
