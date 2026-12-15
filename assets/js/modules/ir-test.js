"use strict";
/* Module 18 — IR Test Evaluator ও Report */
WW.register({
  id:"irtest", moduleNo:18, name:"IR Test Evaluator", icon:"shield", category:"Line ও Safety",
  desc:"Insulation resistance (MΩ) reading থেকে pass/fail, DAR আর report-এর সারাংশ।",
  inputs:[
    {k:"ir",label:"IR reading",unit:"MΩ",type:"number",ph:"যেমন 85"},
    {k:"volt",label:"Circuit voltage",unit:"",type:"select",def:"400",options:[["230","230 V"],["400","400 V"],["11000","11 kV"]]},
    {k:"ir1",label:"1 মিনিটের reading",unit:"MΩ",type:"number",ph:"DAR-এর জন্য"},
    {k:"ir10",label:"10 মিনিটের reading",unit:"MΩ",type:"number",ph:"DAR-এর জন্য"},
    {k:"cont",label:"Earth continuity",unit:"Ω",type:"number",ph:"যেমন 0.4",step:"0.1"}
  ],
  example:{ir:85,volt:"400",ir1:60,ir10:95,cont:0.4},
  calculate:function(v,h){
    if(!h.has(v.ir))return null;
    var ir=h.n(v.ir),volt=h.n(v.volt);
    var minIr=volt>=11000?100:1; /* সাধারণ নির্দেশিকা — যাচাই বাকি */
    var good=volt>=11000?1000:50;
    var verdict=ir<minIr?"FAIL":ir<good?"সতর্ক — কম":"ভালো";
    var stats=[["IR ফল",verdict+" ("+ir+" MΩ)",true],["সর্বনিম্ন গ্রহণযোগ্য (নির্দেশিকা)",minIr+" MΩ"],
      ["ভালো মান",good+" MΩ বা বেশি"]];
    var checks=[[ir<minIr?"bad":ir<good?"warn":"ok",
      ir<minIr?"Insulation দুর্বল — circuit চালু করা যাবে না, কারণ খুঁজো":
      ir<good?"চলবে, তবে আর্দ্রতা/ময়লা যাচাই করে আবার মাপো":"Insulation ভালো",
      "সীমা সাধারণ নির্দেশিকা — যাচাই বাকি, প্রস্তুতকারকের মানই চূড়ান্ত"]];
    if(h.has(v.ir1)&&h.has(v.ir10)&&h.n(v.ir1)>0){
      var dar=h.n(v.ir10)/h.n(v.ir1);
      stats.push(["DAR (10min/1min)",h.f(dar,2),true]);
      checks.push([dar<1.25?"warn":"ok",dar<1.25?"DAR কম — আর্দ্রতা থাকতে পারে":"DAR ঠিক আছে","DAR 1.25-এর কম হলে সতর্ক (নির্দেশিকা)"]);
    }
    if(h.has(v.cont)){
      var c=h.n(v.cont);
      stats.push(["Earth continuity",c+" Ω"]);
      checks.push([c<=1?"ok":"bad",c<=1?"Continuity ঠিক আছে":"Continuity বেশি — joint যাচাই করো","1 Ω-এর মধ্যে রাখা নির্দেশিকা, যাচাই বাকি"]);
    }
    return{stats:stats,checks:checks,
      note:"Megger দিয়ে মাপার আগে circuit সম্পূর্ণ বিচ্ছিন্ন ও discharge করতে হয়। সীমাগুলো সাধারণ নির্দেশিকা, যাচাই বাকি — BNBC/প্রস্তুতকারকের মান মিলিয়ে নাও।",
      summary:{t:"IR Test",lines:[volt+" V circuit, IR "+ir+" MΩ → "+verdict]}};
  }});
