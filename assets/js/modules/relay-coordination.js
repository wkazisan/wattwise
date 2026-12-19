"use strict";
/* Module 24 — Protection Coordination ও Relay */
WW.register({
  id:"relay", moduleNo:24, name:"Protection Coordination ও Relay", icon:"shield", category:"Line ও Safety",
  desc:"Relay pickup, PSM আর TMS থেকে trip time — selectivity যাচাই।",
  inputs:[
    {k:"ct",label:"CT primary",unit:"A",type:"number",ph:"যেমন 200"},
    {k:"pickup",label:"Pickup setting",unit:"% of CT",type:"number",def:100},
    {k:"fault",label:"Fault current",unit:"A",type:"number",ph:"যেমন 2000"},
    {k:"tms",label:"TMS",unit:"",type:"number",def:0.1,step:"0.01"},
    {k:"curve",label:"Curve",unit:"",type:"select",def:"si",options:[["si","Standard Inverse"],["vi","Very Inverse"],["ei","Extremely Inverse"]]}
  ],
  example:{ct:200,pickup:100,fault:2000,tms:0.1,curve:"si"},
  calculate:function(v,h){
    if(!h.has(v.ct)||!h.has(v.fault))return null;
    var ct=h.n(v.ct),pick=h.has(v.pickup)?h.n(v.pickup):100,fault=h.n(v.fault),tms=h.has(v.tms)?h.n(v.tms):0.1;
    var pickupA=ct*pick/100;
    if(!(ct>0)||!(pickupA>0))return{error:"CT আর pickup ঠিক করে দাও।"};
    var psm=fault/pickupA;
    if(psm<=1)return{stats:[["Pickup current",h.f(pickupA,1)+" A"],["PSM",h.f(psm,2)]],
      checks:[["bad","Fault current pickup-এর নিচে — relay trip করবে না","Pickup কমাও বা CT বদলাও"]],
      note:"PSM = fault ÷ pickup।",summary:{t:"Relay",lines:["PSM "+h.f(psm,2)+" — trip হবে না"]}};
    var coef={si:[0.14,0.02],vi:[13.5,1],ei:[80,2]}[v.curve]||[0.14,0.02];
    var time=tms*coef[0]/(Math.pow(psm,coef[1])-1);
    return{stats:[["Pickup current",h.f(pickupA,1)+" A"],["PSM",h.f(psm,2),true],
      ["Trip time",h.f(time,2)+" সেকেন্ড",true],["Curve",v.curve.toUpperCase()+", TMS "+tms]],
      checks:[[time<0.1?"warn":"ok",time<0.1?"Trip খুব দ্রুত — নিচের relay-র সঙ্গে selectivity যাচাই করো":"Trip time ঠিক আছে",
        "উপরের relay-র সঙ্গে অন্তত 0.3–0.4 সেকেন্ড ব্যবধান রাখা নির্দেশিকা (যাচাই করে নিবেন)"]],
      note:"সূত্র: t = TMS × k ÷ (PSM^α − 1) (IEC inverse curve)। আসল setting protection study দিয়ে করতে হয়।",
      summary:{t:"Relay Coordination",lines:["CT "+ct+"A, pickup "+h.f(pickupA,0)+"A, fault "+fault+"A → trip "+h.f(time,2)+"s"]}};
  }});
