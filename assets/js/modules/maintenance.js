"use strict";
/* Module 20 — Maintenance Checklist */
WW.register({
  id:"maintenance", moduleNo:20, name:"Maintenance Checklist", icon:"gear", category:"শিল্প ও Automation",
  desc:"Generator/substation-এর running hour থেকে কোন কাজ due, তার তালিকা।",
  inputs:[
    {k:"equip",label:"যন্ত্র",unit:"",type:"select",def:"gen",options:[["gen","Generator"],["sub","Substation / transformer"],["panel","Panel / DB"],["battery","Battery / IPS"],["boiler","Boiler (সাধারণ)"]]},
    {k:"hours",label:"Running hour (মোট)",unit:"ঘণ্টা",type:"number",ph:"যেমন 1250"},
    {k:"since",label:"শেষ service-এর পর চলেছে",unit:"ঘণ্টা",type:"number",ph:"যেমন 320"}
  ],
  example:{equip:"gen",hours:1250,since:320},
  calculate:function(v,h){
    if(!h.has(v.since)&&!h.has(v.hours))return null;
    var since=h.has(v.since)?h.n(v.since):0;
    var tasks={
      gen:[[50,"Engine oil level, coolant, belt যাচাই"],[250,"Oil + oil filter বদল, air filter পরিষ্কার"],
        [500,"Fuel filter, coolant পরীক্ষা, battery terminal"],[1000,"Valve clearance, injector যাচাই, বড় service"]],
      sub:[[720,"তেলের level, silica gel, তাপমাত্রা যাচাই"],[2160,"BDV test-এর জন্য তেলের নমুনা"],
        [4320,"Earthing resistance মাপা, বুশিং পরিষ্কার"],[8760,"পূর্ণাঙ্গ পরীক্ষা (IR, ratio, protection)"]],
      battery:[[720,"Terminal, পানির level (lead-acid), voltage মাপা"],[2160,"Specific gravity / BMS log, charger যাচাই"],[4320,"Load test, IR ও connection torque"],[8760,"Capacity test ও পূর্ণাঙ্গ পরীক্ষা"]],
      boiler:[[720,"Safety valve, water level, pressure gauge যাচাই"],[2160,"Blowdown, burner ও flame safeguard"],[4320,"Tube/scale পরীক্ষা, LOTO record"],[8760,"Inspector দিয়ে পূর্ণাঙ্গ পরীক্ষা — যাচাই করে নিবেন"]],
      panel:[[720,"ধুলো পরিষ্কার, গরম joint খোঁজা"],[2160,"Breaker trip test, terminal tight করা"],
        [4320,"IR test, earthing যাচাই"],[8760,"Thermography ও পূর্ণাঙ্গ audit"]]
    }[v.equip]||[];
    var due=tasks.filter(function(t){return since>=t[0];});
    var next=tasks.filter(function(t){return since<t[0];})[0];
    var stats=[["শেষ service-এর পর",since+" ঘণ্টা"],["Due কাজ",due.length+" টি",true]];
    due.forEach(function(t,i){stats.push(["Due "+(i+1)+" ("+t[0]+" ঘণ্টা)",t[1]]);});
    if(next)stats.push(["পরের কাজ",next[0]+" ঘণ্টায় — "+next[1]+" (আর "+(next[0]-since)+" ঘণ্টা)"]);
    return{stats:stats,checks:[[due.length?"warn":"ok",
      due.length?due.length+"টি কাজ due — service করাও":"কোনো কাজ due নেই","সময়সূচি সাধারণ নির্দেশিকা, যাচাই করে নিবেন"]],
      note:"Daily/weekly/monthly/3-monthly PM: রোজ চোখে দেখা, সাপ্তাহিক পরিষ্কার, মাসিক test, 3-মাসে IR/thermography/torque ও record খাতা। Service-এর ব্যবধান প্রস্তুতকারকের manual অনুযায়ী — এখানকার মান সাধারণ নির্দেশিকা, যাচাই করে নিবেন।",
      summary:{t:"Maintenance",lines:[v.equip+", শেষ service-এর পর "+since+" ঘণ্টা, due "+due.length+"টি"]}};
  }});
