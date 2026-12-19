"use strict";
/* Module 17 — Conduit/Trunking ও BOQ */
WW.register({
  id:"conduit", moduleNo:17, name:"Conduit/Trunking ও BOQ", icon:"cable", category:"বাসা ও ভবন",
  desc:"কয়টা তার, কত mm² — conduit size আর মালামালের (BOQ) পরিমাণ।",
  inputs:[
    {k:"wires",label:"তারের সংখ্যা",unit:"টি",type:"number",ph:"যেমন 6"},
    {k:"size",label:"তারের size",unit:"mm²",type:"select",def:"2.5",options:[["1.5","1.5 mm²"],["2.5","2.5 mm²"],["4","4 mm²"],["6","6 mm²"],["10","10 mm²"]]},
    {k:"length",label:"Conduit-এর দৈর্ঘ্য",unit:"মিটার",type:"number",ph:"যেমন 60"},
    {k:"points",label:"Point সংখ্যা",unit:"টি",type:"number",ph:"switch/socket মিলিয়ে"},
    {k:"rooms",label:"ঘর",unit:"টি",type:"number",ph:"যেমন 4"}
  ],
  example:{wires:6,size:"2.5",length:60,points:28,rooms:4},
  calculate:function(v,h){
    if(!h.has(v.wires))return null;
    var wires=h.n(v.wires),size=h.n(v.size);
    var od={1.5:3.0,2.5:3.7,4:4.4,6:5.0,10:6.4}[size]||3.7; /* insulated তারের বাইরের ব্যাস mm আনুমানিক */
    var wireArea=wires*Math.PI*od*od/4;
    var fill=0.4; /* 40% fill ধরা — আনুমানিক নিয়ম */
    var needId=Math.sqrt(4*(wireArea/fill)/Math.PI);
    var std=[16,20,25,32,40,50,63];
    var conduit=std.filter(function(s){return s>=needId;})[0]||63;
    var len=h.has(v.length)?h.n(v.length):0, pts=h.has(v.points)?h.n(v.points):0, rooms=h.has(v.rooms)?h.n(v.rooms):0;
    var stats=[["Conduit size",conduit+" mm (ভেতরের ব্যাস দরকার "+h.f(needId,1)+" mm)",true],
      ["তারের মোট ক্ষেত্রফল",h.f(wireArea,0)+" mm²"],["Fill factor","40% ধরা (আনুমানিক)"]];
    if(len>0)stats.push(["Conduit লাগবে",h.f(len*1.1,0)+" মিটার (10% বাড়তি ধরে)"],["তার লাগবে (প্রতি রঙ)",h.f(len*1.15,0)+" মিটার (আনুমানিক)"]);
    if(pts>0)stats.push(["Switch/socket plate",pts+" টি"],["Junction box",Math.ceil(pts*0.6)+" টি (আনুমানিক)"]);
    if(rooms>0)stats.push(["Ceiling rose / holder",rooms*2+" টি (আনুমানিক)"]);
    return{stats:stats,checks:[["warn","BOQ আনুমানিক — জায়গায় মেপে নিতে হবে","Bend বেশি হলে বড় conduit নাও"]],
      note:"সূত্র: conduit-এর ভেতরের ক্ষেত্রফলের 40%-এর বেশি তার ভরা যাবে না (আনুমানিক নিয়ম, যাচাই করে নিবেন)। তারের বাইরের ব্যাস প্রস্তুতকারক অনুযায়ী বদলায়।",
      summary:{t:"Conduit ও BOQ",lines:[wires+" তার × "+size+" mm² → conduit "+conduit+" mm",
        len?("দৈর্ঘ্য "+len+" মিটার, point "+pts+"টি"):""]}};
  }});
