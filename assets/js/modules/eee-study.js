"use strict";
/* Module 22 — EEE Study Tools */
WW.register({
  id:"eeestudy", moduleNo:22, name:"EEE Study Tools", icon:"calc", category:"Study ও Viva",
  desc:"KCL/KVL, Thevenin, number system আর Boolean — পড়ার হিসাব।",
  inputs:[
    {k:"tool",label:"কোনটা",unit:"",type:"select",def:"num",options:[["num","Number system"],["thev","Thevenin"],["kcl","KCL/KVL"],["bool","Boolean"]]},
    {k:"a",label:"মান A",unit:"",type:"number",ph:"যেমন 25"},
    {k:"b",label:"মান B",unit:"",type:"number",ph:"যেমন 10"},
    {k:"c",label:"মান C",unit:"",type:"number",ph:"যেমন 5"}
  ],
  example:{tool:"num",a:25,b:10,c:5},
  calculate:function(v,h){
    if(!h.has(v.a))return null;
    var a=h.n(v.a),b=h.has(v.b)?h.n(v.b):0,c=h.has(v.c)?h.n(v.c):0,stats=[],note="";
    if(v.tool==="num"){
      var nint=Math.max(0,Math.floor(a));
      stats=[["Decimal",nint,true],["Binary",nint.toString(2)],["Octal",nint.toString(8)],["Hexadecimal",nint.toString(16).toUpperCase()]];
      note="ভাগশেষ পদ্ধতিতে রূপান্তর।";
    }else if(v.tool==="thev"){
      /* A=Vth, B=Rth, C=RL */
      if(!(b>0)||!(c>0))return{error:"Thevenin-এ B=Rth আর C=RL শূন্যের বেশি লাগবে।"};
      var il=a/(b+c),vl=il*c,p=vl*il,pmax=a*a/(4*b);
      stats=[["Load current",h.f(il,3)+" A",true],["Load voltage",h.f(vl,2)+" V"],["Load power",h.f(p,2)+" W"],
        ["সর্বোচ্চ power (RL=Rth)",h.f(pmax,2)+" W"]];
      note="A=Vth, B=Rth, C=RL ধরে: IL=Vth÷(Rth+RL)।";
    }else if(v.tool==="kcl"){
      var missing=a-b-c;
      stats=[["অজানা current (KCL)",h.f(missing,2)+" A",true],["যোগফল যাচাই",h.f(b+c+missing,2)+" A = ঢোকার "+a+" A"]];
      note="KCL: node-এ ঢোকার current = বেরোনোর current। A=ঢুকেছে, B ও C=বেরিয়েছে।";
    }else{
      var x=a?1:0,y=b?1:0;
      stats=[["A AND B",(x&&y),true],["A OR B",(x||y)],["A XOR B",(x^y)],["NOT A",(x?0:1)],["A NAND B",((x&&y)?0:1)],["A NOR B",((x||y)?0:1)]];
      note="A/B শূন্য না হলেই 1 ধরা হয়েছে।";
    }
    return{stats:stats,checks:[["ok","পড়ার হিসাব — ধাপ বুঝে নাও",""]],note:note,
      summary:{t:"EEE Study",lines:[v.tool+": A="+a+", B="+b+", C="+c]}};
  }});
