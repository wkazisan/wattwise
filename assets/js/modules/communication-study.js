"use strict";
/* Module 36 — Communication Study Tools */
WW.register({
  id:"communication", moduleNo:36, name:"Communication Study Tools", icon:"gauge", category:"Study ও Viva",
  desc:"AM/FM, Shannon capacity, PCM bit rate আর optical fiber-এর হিসাব।",
  inputs:[
    {k:"tool",label:"কোনটা",unit:"",type:"select",def:"shannon",options:[["shannon","Shannon capacity"],["pcm","PCM bit rate"],["am","AM modulation"],["fm","FM bandwidth"]]},
    {k:"a",label:"মান A",unit:"",type:"number",ph:"Shannon/PCM/FM: bandwidth বা sampling (kHz) / AM: carrier amplitude"},
    {k:"b",label:"মান B",unit:"",type:"number",ph:"Shannon: SNR (dB) / PCM: bit / AM: message amplitude / FM: deviation (kHz)"}
  ],
  example:{tool:"shannon",a:4,b:30},
  calculate:function(v,h){
    if(!h.has(v.a))return null;
    var a=h.n(v.a),b=h.has(v.b)?h.n(v.b):0,stats=[],note="";
    if(v.tool==="shannon"){
      var snr=Math.pow(10,b/10),cap=a*Math.log2(1+snr);
      stats=[["Channel capacity",h.f(cap,1)+" kbps",true],["SNR (রৈখিক)",h.f(snr,0)]];
      note="A=bandwidth(kHz), B=SNR(dB); C = B×log₂(1+SNR)।";
    }else if(v.tool==="pcm"){
      stats=[["Bit rate",h.f(a*b,0)+" kbps",true],["Quantization level",Math.pow(2,b)+" টি"]];
      note="A=sampling(kHz), B=bit/sample; bit rate = fs×n।";
    }else if(v.tool==="am"){
      if(!(a>0))return{error:"A = carrier amplitude শূন্যের বেশি লাগবে।"};
      var m=b/a;
      stats=[["Modulation index",h.f(m,2),true],["শতকরায়",h.f(m*100,0)+"%"]];
      note="A=carrier, B=message amplitude; m = Am/Ac, 1-এর বেশি হলে over-modulation।";
    }else{
      var bw=2*(b+a);
      stats=[["FM bandwidth (Carson)",h.f(bw,1)+" kHz",true]];
      note="A=message bandwidth(kHz), B=deviation(kHz); BW ≈ 2(Δf+fm)।";
    }
    return{stats:stats,checks:[["ok","পড়ার হিসাব",""]],note:note,
      summary:{t:"Communication Study",lines:[v.tool+": A="+a+", B="+b]}};
  }});
