"use strict";
/* Module 30 — Power Quality (harmonics/SPD) */
WW.register({
  id:"powerquality", moduleNo:30, name:"Power Quality ও SPD", icon:"gauge", category:"Line ও Safety",
  desc:"THD-র ধারণা, neutral overload-এর ঝুঁকি আর SPD type বাছাই।",
  inputs:[
    {k:"thd",label:"Current THD",unit:"%",type:"number",ph:"যেমন 25"},
    {k:"load",label:"Load-এর ধরন",unit:"",type:"select",def:"vfd",options:[["vfd","VFD / drive"],["led","LED / SMPS বেশি"],["mixed","মিশ্র"],["linear","সাধারণ (linear)"]]},
    {k:"place",label:"SPD কোথায় বসবে",unit:"",type:"select",def:"db",options:[["main","Main incomer"],["db","Sub-DB"],["equip","যন্ত্রের কাছে"]]}
  ],
  example:{thd:25,load:"vfd",place:"db"},
  calculate:function(v,h){
    if(!h.has(v.thd))return null;
    var thd=h.n(v.thd);
    var verdict=thd<5?"ভালো":thd<15?"মাঝারি — নজর রাখো":thd<30?"বেশি — filter ভাবো":"অনেক বেশি — ব্যবস্থা লাগবে";
    var spd=v.place==="main"?"Type 1+2":v.place==="db"?"Type 2":"Type 3";
    var stats=[["THD অবস্থা",verdict+" ("+thd+"%)",true],["SPD বাছাই",spd,true],
      ["Neutral তার","THD বেশি হলে neutral-এ triplen harmonic জমে — neutral মোটা রাখো"]];
    var checks=[[thd>=15?"warn":"ok",
      thd>=15?"Harmonic-এ transformer/capacitor গরম হতে পারে":"THD সহনীয়",
      "সীমা সাধারণ নির্দেশিকা — যাচাই করে নিবেন (IEEE 519 মিলিয়ে দেখো)"],
      ["warn","Capacitor bank থাকলে detuned reactor যাচাই করো","Resonance-এ harmonic বাড়তে পারে"]];
    return{stats:stats,checks:checks,
      note:"THD মেপে নিতে হয় power quality analyzer দিয়ে। SPD type সাধারণ নির্দেশিকা, যাচাই করে নিবেন।",
      summary:{t:"Power Quality",lines:["THD "+thd+"% → "+verdict+", SPD "+spd]}};
  }});
