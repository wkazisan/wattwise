"use strict";
/* Module 18 — IR Test Evaluator ও Report */
WW.register({
  id:"irtest", moduleNo:18, name:"IR Test Evaluator", icon:"shield", category:"Line ও Safety",
  desc:"Insulation resistance (MΩ) reading থেকে pass/fail, DAR (1min/30s), PI (10min/1min), 50/point নিয়ম আর transformer IR — report-এর সারাংশসহ।",
  inputs:[
    {k:"ir",label:"IR reading",unit:"MΩ",type:"number",ph:"যেমন 85"},
    {k:"volt",label:"Circuit voltage",unit:"",type:"select",def:"400",options:[["230","230 V"],["400","400 V"],["11000","11 kV"]]},
    {k:"ir30",label:"30 সেকেন্ডের reading",unit:"MΩ",type:"number",ph:"DAR-এর জন্য"},
    {k:"ir1",label:"1 মিনিটের reading",unit:"MΩ",type:"number",ph:"DAR ও PI-এর জন্য"},
    {k:"ir10",label:"10 মিনিটের reading",unit:"MΩ",type:"number",ph:"PI-এর জন্য"},
    {k:"cont",label:"Earth continuity",unit:"Ω",type:"number",ph:"যেমন 0.4",step:"0.1"},
    {k:"points",label:"বাসা wiring হলে point সংখ্যা",unit:"",type:"number",ph:"যেমন 40"},
    {k:"equip",label:"কীসের IR মাপছ",unit:"",type:"select",def:"wiring",
      options:[["wiring","বাসা / building wiring"],["motor","Motor"],["xfmr","Transformer"],["cable","Cable"]]}
  ],
  example:{ir:85,volt:"400",ir30:40,ir1:60,ir10:120,cont:0.4,points:40,equip:"wiring"},
  calculate:function(v,h){
    if(!h.has(v.ir))return null;
    var ir=h.n(v.ir),volt=h.n(v.volt);
    var minIr=volt>=11000?100:1; /* সাধারণ নির্দেশিকা — যাচাই করে নিবেন */
    var good=volt>=11000?1000:50;
    var verdict=ir<minIr?"FAIL":ir<good?"সতর্ক — কম":"ভালো";
    var stats=[["IR ফল",verdict+" ("+ir+" MΩ)",true],["সর্বনিম্ন গ্রহণযোগ্য (নির্দেশিকা)",minIr+" MΩ"],
      ["ভালো মান",good+" MΩ বা বেশি"]];
    var checks=[[ir<minIr?"bad":ir<good?"warn":"ok",
      ir<minIr?"Insulation দুর্বল — circuit চালু করা যাবে না, কারণ খুঁজো":
      ir<good?"চলবে, তবে আর্দ্রতা/ময়লা যাচাই করে আবার মাপো":"Insulation ভালো",
      "সীমা সাধারণ নির্দেশিকা — যাচাই করে নিবেন, প্রস্তুতকারকের মানই চূড়ান্ত"]];
    if(h.has(v.ir30)&&h.has(v.ir1)&&h.n(v.ir30)>0){
      var dar=h.n(v.ir1)/h.n(v.ir30);
      stats.push(["DAR (1min/30s)",h.f(dar,2),true]);
      checks.push([dar<1.25?"warn":"ok",dar<1.25?"DAR কম — আর্দ্রতা থাকতে পারে":"DAR ঠিক আছে","DAR = 1 মিনিটের reading ÷ 30 সেকেন্ডের reading; 1.25-এর কম হলে সতর্ক (নির্দেশিকা)"]);
    }
    if(h.has(v.ir1)&&h.has(v.ir10)&&h.n(v.ir1)>0){
      var pi=h.n(v.ir10)/h.n(v.ir1);
      stats.push(["PI (10min/1min)",h.f(pi,2),true]);
      checks.push([pi<2?"warn":"ok",pi<2?"PI কম — আর্দ্রতা/ময়লা থাকতে পারে":"PI ঠিক আছে","PI = 10 মিনিটের reading ÷ 1 মিনিটের reading; 2-এর কম হলে সতর্ক (নির্দেশিকা, যাচাই করে নিবেন)"]);
    }
    /* 50/point নিয়ম (অ্যাডভান্স ইলেকট্রিক্যাল বই): ন্যূনতম IR = 50 ÷ point সংখ্যা MΩ।
       বইভেদে flat 1 MΩ-ও আছে — দুটোই দেখানো হয়, যাচাই করে নিবেন। */
    if(h.has(v.points)&&h.n(v.points)>0){
      var pts=Math.round(h.n(v.points)),rule=50/pts;
      stats.push(["50/point নিয়মে ন্যূনতম",h.f(rule,2)+" MΩ ("+pts+" point)"]);
      checks.push([ir>=rule?"ok":"bad",
        ir>=rule?"50/point নিয়মে pass":"50/point নিয়মে fail — insulation দুর্বল",
        "বইয়ের নিয়ম 50÷point; অন্য বইয়ে flat 1 MΩ — অমিল আছে, যাচাই করে নিবেন"]);
    }
    if(v.equip==="xfmr"){
      stats.push(["Transformer IR নির্দেশিকা","200 MΩ বা বেশি ভালো (বইয়ের মান, যাচাই করে নিবেন)"]);
      checks.push([ir>=200?"ok":"warn",
        ir>=200?"Transformer IR ভালো":"Transformer IR কম — আর্দ্রতা/তেলের অবস্থা যাচাই, PI test ভাবো",
        "তাপমাত্রা অনুযায়ী IR বদলায়; manufacturer-এর মানই চূড়ান্ত, যাচাই করে নিবেন"]);
    }
    if(v.equip==="motor"){
      stats.push(["Motor IR নির্দেশিকা","1 MΩ প্রতি kV + 1 (প্রচলিত নিয়ম, যাচাই করে নিবেন)"]);
    }
    if(h.has(v.cont)){
      var c=h.n(v.cont);
      stats.push(["Earth continuity",c+" Ω"]);
      checks.push([c<=1?"ok":"bad",c<=1?"Continuity ঠিক আছে":"Continuity বেশি — joint যাচাই করো","1 Ω-এর মধ্যে রাখা নির্দেশিকা, যাচাই করে নিবেন"]);
    }
    return{stats:stats,checks:checks,
      note:"Megger দিয়ে মাপার আগে circuit সম্পূর্ণ বিচ্ছিন্ন ও discharge করতে হয়। 50/point নিয়ম ও transformer 200 MΩ বই থেকে (অ্যাডভান্স ইলেকট্রিক্যাল, 17 Dec 2026 পড়া) — বইভেদে অমিল আছে, যাচাই করে নিবেন। BNBC/প্রস্তুতকারকের মান মিলিয়ে নাও।",
      summary:{t:"IR Test",lines:[volt+" V circuit, IR "+ir+" MΩ → "+verdict]}};
  }});
