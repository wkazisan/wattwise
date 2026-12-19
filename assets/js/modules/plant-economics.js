"use strict";
/* Module 33 — Generation ও Plant Economics */
WW.register({
  id:"plantecon", moduleNo:33, name:"Generation ও Plant Economics", icon:"receipt", category:"Energy ও বিল",
  desc:"জ্বালানি খরচ থেকে প্রতি unit উৎপাদন খরচ আর দক্ষতা।",
  inputs:[
    {k:"fuelprice",label:"জ্বালানির দাম",unit:"৳/লিটার বা kg",type:"number",ph:"যেমন 110"},
    {k:"consumption",label:"জ্বালানি খরচ",unit:"লিটার/ঘণ্টা",type:"number",ph:"যেমন 18",step:"0.1"},
    {k:"kw",label:"উৎপাদন",unit:"kW",type:"number",ph:"যেমন 60"},
    {k:"hours",label:"দৈনিক চলে",unit:"ঘণ্টা",type:"number",def:8},
    {k:"maint",label:"রক্ষণাবেক্ষণ খরচ",unit:"৳/মাস",type:"number",ph:"যেমন 15000"}
  ],
  example:{fuelprice:110,consumption:18,kw:60,hours:8,maint:15000},
  calculate:function(v,h){
    if(!h.has(v.fuelprice)||!h.has(v.consumption)||!h.has(v.kw))return null;
    var fp=h.n(v.fuelprice),cons=h.n(v.consumption),kw=h.n(v.kw);
    if(!(kw>0))return{error:"উৎপাদন শূন্যের বেশি হতে হবে।"};
    var fuelPerKwh=fp*cons/kw;
    var hours=h.has(v.hours)?h.n(v.hours):8;
    var monthlyKwh=kw*hours*30;
    var maintPerKwh=h.has(v.maint)&&monthlyKwh>0?h.n(v.maint)/monthlyKwh:0;
    var total=fuelPerKwh+maintPerKwh;
    return{stats:[["জ্বালানি খরচ","৳"+h.f(fuelPerKwh,2)+" / unit",true],
      ["রক্ষণাবেক্ষণ","৳"+h.f(maintPerKwh,2)+" / unit"],
      ["মোট উৎপাদন খরচ","৳"+h.f(total,2)+" / unit",true],
      ["মাসিক উৎপাদন",h.fi(monthlyKwh)+" unit"],
      ["মাসিক জ্বালানি খরচ","৳"+h.fi(fp*cons*hours*30)]],
      checks:[[total>17.35?"warn":"ok",
        total>17.35?"Grid-এর সর্বোচ্চ slab (৳17.35) থেকেও বেশি — generator শুধু backup-এর জন্য":"Grid-এর সঙ্গে তুলনা করে দেখো",
        "মূলধন/depreciation ধরা হয়নি"]],
      note:"সূত্র: জ্বালানি ৳/unit = (দাম × লিটার/ঘণ্টা) ÷ kW। Depreciation ও সুদ ধরা হয়নি — যাচাই করে নিবেন।",
      summary:{t:"Plant Economics",lines:[kw+" kW, জ্বালানি "+cons+" L/h → ৳"+h.f(total,2)+"/unit"]}};
  }});
