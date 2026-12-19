"use strict";
/* Module 31 — Safety (arc flash/LPS/fire) */
WW.register({
  id:"safety", moduleNo:31, name:"Safety — Arc Flash / LPS / Fire", icon:"shield", category:"Line ও Safety",
  desc:"Fault level থেকে arc-flash ঝুঁকির ধারণা, বজ্র সুরক্ষা আর আগুনের প্রাথমিক যাচাই।",
  inputs:[
    {k:"fault",label:"Fault current",unit:"kA",type:"number",ph:"যেমন 20"},
    {k:"volt",label:"Voltage",unit:"",type:"select",def:"400",options:[["400","400 V"],["11000","11 kV"]]},
    {k:"height",label:"ভবনের উচ্চতা",unit:"মিটার",type:"number",ph:"LPS-এর জন্য"},
    {k:"area",label:"ভবনের ক্ষেত্রফল",unit:"m²",type:"number",ph:"যেমন 400"}
  ],
  example:{fault:20,volt:"400",height:18,area:400},
  calculate:function(v,h){
    if(!h.has(v.fault)&&!h.has(v.height))return null;
    var stats=[],checks=[];
    if(h.has(v.fault)){
      var ka=h.n(v.fault);
      var ppe=ka<5?"সাধারণ সতর্কতা":ka<15?"Arc-rated পোশাক ভাবো":ka<30?"Arc flash suit লাগতে পারে":"বিশেষজ্ঞ study ছাড়া কাজ নয়";
      stats.push(["Arc-flash ঝুঁকি (ধারণা)",ppe,true],["Fault level",ka+" kA, "+v.volt+" V"]);
      checks.push(["bad","Live কাজ যতটা সম্ভব এড়াও — বন্ধ করে কাজ করাই নিয়ম","PPE বাছাই arc-flash study দিয়ে, যাচাই করে নিবেন"]);
    }
    if(h.has(v.height)){
      var ht=h.n(v.height);
      stats.push(["বজ্র সুরক্ষা (LPS)",ht>=15?"LPS নকশা ভাবা উচিত":"ঝুঁকি তুলনামূলক কম"]);
      checks.push(["warn","LPS লাগবে কিনা ঝুঁকি হিসাব (risk assessment) দিয়ে ঠিক হয়","উচ্চতা একা যথেষ্ট নয় — যাচাই করে নিবেন"]);
    }
    if(h.has(v.area)){
      stats.push(["Fire extinguisher (ধারণা)",Math.max(1,Math.ceil(h.n(v.area)/200))+" টি (আনুমানিক)"]);
    }
    return{stats:stats,checks:checks,
      note:"এগুলো প্রাথমিক ধারণা মাত্র — arc-flash/LPS/fire-এর চূড়ান্ত নকশা বিশেষজ্ঞ ও অফিসিয়াল নিয়ম দিয়ে, যাচাই করে নিবেন।",
      summary:{t:"Safety",lines:["Fault "+(v.fault||"—")+" kA, ভবন "+(v.height||"—")+" মিটার"]}};
  }});
