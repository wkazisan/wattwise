"use strict";
/* Module 23 — Short-Circuit / Fault Level */
WW.register({
  id:"shortcircuit", moduleNo:23, name:"Short-Circuit / Fault Level", icon:"bolt", category:"Line ও Safety",
  desc:"Transformer kVA আর %Z থেকে fault kA, breaker breaking capacity আর তারের adiabatic size।",
  inputs:[
    {k:"kva",label:"Transformer",unit:"kVA",type:"number",ph:"যেমন 500"},
    {k:"z",label:"Impedance %Z",unit:"%",type:"number",def:5,step:"0.1"},
    {k:"volt",label:"Voltage",unit:"",type:"select",def:"400",options:[["400","400 V"],["11000","11 kV"],["33000","33 kV"]]},
    {k:"time",label:"Fault কাটতে সময়",unit:"সেকেন্ড",type:"number",def:0.4,step:"0.1"},
    {k:"mat",label:"তারের insulation",unit:"",type:"select",def:"pvc",options:[["pvc","Cu PVC (k=115)"],["xlpe","Cu XLPE (k=143)"]]}
  ],
  example:{kva:500,z:5,volt:"400",time:0.4,mat:"pvc"},
  calculate:function(v,h){
    if(!h.has(v.kva))return null;
    var kva=h.n(v.kva),z=h.has(v.z)?h.n(v.z):5,volt=h.n(v.volt)||400,t=h.has(v.time)?h.n(v.time):0.4;
    if(!(kva>0)||!(z>0))return{error:"kVA আর %Z শূন্যের বেশি হতে হবে।"};
    var flc=kva*1000/(Math.sqrt(3)*volt);
    var isc=flc/(z/100);
    var mva=Math.sqrt(3)*volt*isc/1e6;
    var k=v.mat==="xlpe"?143:115;
    var smin=isc*Math.sqrt(t)/k;
    var std=[6,10,16,25,36,50,65,85,100];
    var bc=std.filter(function(x){return x>=isc/1000;})[0]||100;
    return{stats:[["Fault current (Isc)",h.f(isc/1000,1)+" kA",true],
      ["Fault level",h.f(mva,1)+" MVA"],["Full-load current",h.f(flc,1)+" A"],
      ["Breaker breaking capacity",bc+" kA বা বেশি",true],
      ["তারের সর্বনিম্ন size (adiabatic)",h.f(smin,1)+" mm²"]],
      checks:[[isc/1000>36?"warn":"ok",isc/1000>36?"Fault অনেক বেশি — বিশেষ breaker লাগতে পারে":"সাধারণ breaker-এ চলবে",
        "Motor-এর অবদান ধরা হয়নি — আসল fault কিছুটা বেশি হতে পারে (আনুমানিক)"]],
      note:"সূত্র: Isc = FLC ÷ (%Z/100); adiabatic S = Isc×√t ÷ k (Cu PVC k=115, XLPE k=143)। Source impedance ধরা হয়নি।",
      summary:{t:"Short-Circuit",lines:[kva+" kVA, %Z "+z+" → fault "+h.f(isc/1000,1)+" kA, breaker "+bc+" kA"]}};
  }});
