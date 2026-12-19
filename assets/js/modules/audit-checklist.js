"use strict";
/* Module 32 — Audit Checklist */
WW.register({
  id:"audit", moduleNo:32, name:"Audit Checklist", icon:"check", category:"Line ও Safety",
  desc:"Panel/wiring-এর অবস্থা select করে audit score আর CAP (সংশোধন) তালিকা।",
  inputs:[
    {k:"panel",label:"Panel-এর অবস্থা",unit:"",type:"select",def:"ok",options:[["ok","ভালো"],["mid","মাঝারি"],["bad","খারাপ"]]},
    {k:"earth",label:"Earthing",unit:"",type:"select",def:"ok",options:[["ok","মাপা ও ঠিক"],["mid","আছে, মাপা হয়নি"],["bad","নেই/খারাপ"]]},
    {k:"label",label:"Label / SLD",unit:"",type:"select",def:"mid",options:[["ok","আছে ও হালনাগাদ"],["mid","আংশিক"],["bad","নেই"]]},
    {k:"protect",label:"Protection (MCB/RCCB)",unit:"",type:"select",def:"ok",options:[["ok","ঠিক আছে"],["mid","কিছু ঘাটতি"],["bad","ঝুঁকিপূর্ণ"]]},
    {k:"outage",label:"মাসে বিদ্যুৎ যায়",unit:"বার",type:"number",ph:"SAIDI/SAIFI ধারণা"},
    {k:"customers",label:"গ্রাহক/ব্যবহারকারী",unit:"জন",type:"number",ph:"যেমন 200"}
  ],
  example:{panel:"mid",earth:"mid",label:"bad",protect:"ok",outage:6,customers:200},
  calculate:function(v,h){
    if(!h.has(v.outage))return null;
    var score={ok:25,mid:12,bad:0};
    var total=score[v.panel]+score[v.earth]+score[v.label]+score[v.protect];
    var caps=[];
    if(v.panel!=="ok")caps.push("Panel পরিষ্কার/মেরামত, গরম joint যাচাই");
    if(v.earth!=="ok")caps.push("Earthing মেপে record রাখা");
    if(v.label!=="ok")caps.push("সব circuit-এ label + SLD হালনাগাদ");
    if(v.protect!=="ok")caps.push("MCB/RCCB যাচাই ও বদলি");
    var stats=[["Audit score",total+" / 100",true],
      ["অবস্থা",total>=85?"ভালো":total>=60?"মাঝারি — সংশোধন লাগবে":"ঝুঁকিপূর্ণ — দ্রুত ব্যবস্থা"]];
    caps.forEach(function(c,i){stats.push(["CAP "+(i+1),c]);});
    if(h.has(v.outage))stats.push(["বিদ্যুৎ যাওয়া","মাসে "+v.outage+" বার"+(h.has(v.customers)?" ("+v.customers+" জন প্রভাবিত)":"")]);
    return{stats:stats,checks:[[total>=85?"ok":total>=60?"warn":"bad",
      total>=85?"অবস্থা ভালো":"সংশোধনের তালিকা (CAP) ধরে কাজ করো","Audit-এর অফিসিয়াল মানদণ্ড যাচাই করে নিবেন"]],
      note:"Score এই tool-এর নিজস্ব ধারণা — অফিসিয়াল audit (যেমন RSC ধাঁচে) আলাদা মানদণ্ডে হয়, যাচাই করে নিবেন।",
      summary:{t:"Audit Checklist",lines:["Score "+total+"/100, CAP "+caps.length+"টি"]}};
  }});
