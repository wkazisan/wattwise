"use strict";
/* Module 26 — Overhead Line (sag/clearance) */
WW.register({
  id:"overhead", moduleNo:26, name:"Overhead Line Sag/Clearance", icon:"cable", category:"Line ও Safety",
  desc:"Span, conductor-এর ওজন আর tension থেকে sag, আর মাটি থেকে clearance।",
  inputs:[
    {k:"span",label:"Span-এর দৈর্ঘ্য",unit:"মিটার",type:"number",ph:"যেমন 50"},
    {k:"weight",label:"Conductor-এর ওজন",unit:"kg/মিটার",type:"number",def:0.2,step:"0.01"},
    {k:"tension",label:"Tension",unit:"kg",type:"number",ph:"যেমন 300"},
    {k:"height",label:"Pole-এ conductor-এর উচ্চতা",unit:"মিটার",type:"number",ph:"যেমন 9"}
  ],
  example:{span:50,weight:0.2,tension:300,height:9},
  calculate:function(v,h){
    if(!h.has(v.span)||!h.has(v.tension))return null;
    var span=h.n(v.span),w=h.has(v.weight)?h.n(v.weight):0.2,T=h.n(v.tension);
    if(!(span>0)||!(T>0))return{error:"Span আর tension শূন্যের বেশি হতে হবে।"};
    var sag=w*span*span/(8*T);
    var stats=[["Sag (ঝুল)",h.f(sag,2)+" মিটার",true],["Span",span+" মিটার"]];
    var checks=[];
    if(h.has(v.height)){
      var clear=h.n(v.height)-sag;
      stats.push(["মাটি থেকে clearance",h.f(clear,2)+" মিটার",true]);
      checks.push([clear<5.5?"warn":"ok",clear<5.5?"Clearance কম মনে হচ্ছে — নিয়ম মিলিয়ে দেখো":"Clearance ঠিক আছে মনে হচ্ছে",
        "সর্বনিম্ন clearance-এর নিয়ম voltage ও জায়গা অনুযায়ী বদলায় — যাচাই করে নিবেন"]);
    }
    checks.push(["warn","তাপমাত্রা বাড়লে sag বাড়ে","সবচেয়ে গরম দিনের হিসাব ধরতে হয়"]);
    return{stats:stats,checks:checks,
      note:"সূত্র: sag = w×span² ÷ (8×tension) (parabolic আনুমানিক)। Clearance-এর অফিসিয়াল সীমা যাচাই করে নিবেন।",
      summary:{t:"Overhead Line",lines:["Span "+span+" m → sag "+h.f(sag,2)+" m"]}};
  }});
