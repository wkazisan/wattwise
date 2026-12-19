"use strict";
/* Module 25 — Earthing Grid ও Step/Touch */
WW.register({
  id:"earthgrid", moduleNo:25, name:"Earthing Grid ও Step/Touch", icon:"earth", category:"Line ও Safety",
  desc:"Grid-এর আকার আর মাটির resistivity থেকে grid resistance-এর ধারণা।",
  inputs:[
    {k:"rho",label:"মাটির resistivity",unit:"Ω·m",type:"number",ph:"যেমন 100"},
    {k:"length",label:"Grid-এর দৈর্ঘ্য",unit:"মিটার",type:"number",ph:"যেমন 20"},
    {k:"width",label:"Grid-এর প্রস্থ",unit:"মিটার",type:"number",ph:"যেমন 15"},
    {k:"fault",label:"Earth fault current",unit:"A",type:"number",ph:"যেমন 1000"}
  ],
  example:{rho:100,length:20,width:15,fault:1000},
  calculate:function(v,h){
    if(!h.has(v.rho)||!h.has(v.length)||!h.has(v.width))return null;
    var rho=h.n(v.rho),L=h.n(v.length),W=h.n(v.width);
    var area=L*W,perim=2*(L+W);
    /* Sverak-এর সরল রূপ আনুমানিক: R ≈ ρ/4 × √(π/A) + ρ/Lt */
    var lt=perim*3; /* ভেতরের conductor মিলিয়ে আনুমানিক */
    var r=rho/4*Math.sqrt(Math.PI/area)+rho/lt;
    var stats=[["Grid resistance",h.f(r,2)+" Ω (আনুমানিক)",true],["Grid-এর ক্ষেত্রফল",h.f(area,0)+" m²"],
      ["Conductor মোট (আনুমানিক)",h.f(lt,0)+" মিটার"]];
    var checks=[["warn","এটা প্রাথমিক ধারণা — IEEE 80 অনুযায়ী পূর্ণ নকশা লাগবে","Step/touch voltage এখানে হিসাব হয়নি, যাচাই করে নিবেন"]];
    if(h.has(v.fault)){
      var gpr=h.n(v.fault)*r;
      stats.push(["Grid potential rise (GPR)",h.f(gpr,0)+" V"]);
      checks.push([gpr>1000?"bad":"warn",gpr>1000?"GPR অনেক বেশি — grid বড় করো / rod বাড়াও":"GPR যাচাই করে নকশা চূড়ান্ত করো",
        "সহনীয় step/touch সীমা মাটি ও সময় অনুযায়ী বদলায়"]);
    }
    return{stats:stats,checks:checks,
      note:"সরল আনুমানিক সূত্র (Sverak ধাঁচে)। চূড়ান্ত earthing grid নকশা IEEE 80 / লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে করাতে হয়।",
      summary:{t:"Earthing Grid",lines:[L+"×"+W+" m grid, ρ "+rho+" → R ~"+h.f(r,2)+" Ω"]}};
  }});
