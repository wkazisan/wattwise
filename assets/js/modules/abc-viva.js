"use strict";
/* Module 21 — ABC Viva ও Equipment Library */
WW.register({
  id:"abcviva", moduleNo:21, name:"ABC Viva ও Equipment Library", icon:"book", category:"Study ও Viva",
  desc:"লাইসেন্স viva-র প্রশ্নোত্তর আর যন্ত্রের কাজ — স্তর select করে পড়ো।",
  inputs:[
    {k:"level",label:"স্তর",unit:"",type:"select",def:"",options:[["","— স্তর বেছে নাও —"],["c","C — বাসা wiring"],["b","B — মাঝারি"],["a","A — উচ্চ"]]},
    {k:"topic",label:"বিষয়",unit:"",type:"select",def:"all",options:[["all","সব"],["prot","Protection"],["earth","Earthing"],["motor","Motor"],["equip","যন্ত্র পরিচিতি"]]}
  ],
  example:{level:"c",topic:"all"},
  calculate:function(v,h){
    if(!v.level)return null;
    var QA=[
      ["c","prot","MCB-র কাজ কী?","Overload আর short-circuit-এ circuit কেটে তার বাঁচানো।"],
      ["c","prot","RCCB 30 mA কেন?","মানুষের শক বাঁচাতে 30 mA leakage-এ trip (IEC সুপারিশ)।"],
      ["c","earth","Earthing কেন লাগে?","Fault current মাটিতে পাঠিয়ে যন্ত্রের গা নিরাপদ রাখতে।"],
      ["c","equip","DB বক্স কী?","Distribution board — main breaker থেকে circuit ভাগ হয়।"],
      ["b","motor","Star-Delta starter কেন?","Starting current কমাতে (DOL-এর প্রায় ১/৩)।"],
      ["b","prot","Ib ≤ In ≤ Iz মানে কী?","Load current ≤ breaker rating ≤ তারের ক্ষমতা।"],
      ["b","earth","Earth resistance কত ভালো?","যত কম তত ভালো; সাধারণ লক্ষ্য 10 Ω-এর নিচে (নির্দেশিকা)।"],
      ["a","prot","Breaking capacity কী?","Breaker সর্বোচ্চ যে fault current নিরাপদে কাটতে পারে (kA)।"],
      ["a","motor","VFD কী করে?","Frequency বদলে motor-এর গতি নিয়ন্ত্রণ করে।"],
      ["a","equip","CT-র secondary খোলা রাখা যাবে?","না — বিপজ্জনক বেশি voltage উঠতে পারে।"]
    ];
    var order={c:0,b:1,a:2};
    var list=QA.filter(function(q){return order[q[0]]<=order[v.level]&&(v.topic==="all"||q[1]===v.topic);});
    if(!list.length)return{error:"এই বাছাইয়ে প্রশ্ন নেই — বিষয় বদলাও।"};
    var stats=[["প্রশ্ন",list.length+" টি",true]];
    list.forEach(function(q,i){stats.push(["প্রশ্ন "+(i+1),q[2]+" → "+q[3]]);});
    return{stats:stats,checks:[["ok","উত্তর মুখস্থ না করে বুঝে বলো","Viva-তে practical উদাহরণ দিলে ভালো"]],
      note:"প্রশ্নগুলো সাধারণ viva ধাঁচের — আসল পরীক্ষার প্রশ্ন আলাদা হতে পারে, যাচাই করে নিবেন।",
      summary:{t:"ABC Viva",lines:[v.level.toUpperCase()+" স্তর, "+list.length+"টি প্রশ্ন পড়া হলো"]}};
  }});
