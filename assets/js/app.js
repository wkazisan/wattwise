"use strict";
/* ================= icons ================= */
var P={
 bolt:'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/>',
 home:'<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
 grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
 file:'<path d="M6 2.5h8L19 8v13.5H6z"/><path d="M13.5 2.5V8H19"/><path d="M9 13h6M9 17h6"/>',
 book:'<path d="M4 3.5h13A2.5 2.5 0 0 1 19.5 6v14.5H6.5A2.5 2.5 0 0 1 4 18z"/><path d="M4 18a2.5 2.5 0 0 1 2.5-2.5h13"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
 cable:'<path d="M9 7V3M15 7V3"/><path d="M6.5 7h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 16v2.5a3 3 0 0 0 3 3h4"/>',
 shield:'<path d="M12 2.8 5 5.5v6c0 4.6 3 8 7 9.7 4-1.7 7-5.1 7-9.7v-6z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.4"/>',
 earth:'<path d="M12 3v9"/><path d="M4.5 12.5h15M7 16.5h10M9.8 20.5h4.4"/>',
 receipt:'<path d="M6 2.5h12v19l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5z"/><path d="M9 7.5h6M9 11.5h6M9 15.5h3.5"/>',
 gauge:'<path d="M4 19a9 9 0 1 1 16 0"/><path d="M12 15 15.5 9.5"/><circle cx="12" cy="15" r="1.4"/>',
 xfmr:'<path d="M3 8h4M3 16h4M17 8h4M17 16h4"/><path d="M7 5.5a3.2 3.2 0 0 1 0 6.5 3.2 3.2 0 0 1 0 6.5M17 5.5a3.2 3.2 0 0 0 0 6.5 3.2 3.2 0 0 0 0 6.5"/><path d="M12 4v16"/>',
 building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13.5 7h2M9 11h2M13.5 11h2M9 15h2M13.5 15h2"/><path d="M10.5 21v-3h3v3"/>',
 calc:'<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8.5 6.5h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01"/>',
 layout:'<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M3.5 12h8V3.5M11.5 15.5h9M15.5 12v3.5"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.7-4.7"/>',
 eraser:'<path d="m7 21-4.3-4.3a2 2 0 0 1 0-2.8L13 3.6a2 2 0 0 1 2.8 0l4.6 4.6a2 2 0 0 1 0 2.8L13 18.4"/><path d="M7.5 10.5 14 17M5 21h16"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 check:'<path d="m4.5 12.5 5 5 10-11"/>',
 arrow:'<path d="M4 12h15M14 6.5 19.5 12 14 17.5"/>',
 back:'<path d="M20 12H5M10 6.5 4.5 12 10 17.5"/>',
 download:'<path d="M12 3.5V15M7 10.5l5 5 5-5"/><path d="M4 19.5h16"/>',
 upload:'<path d="M12 15V3.5M7 8.5l5-5 5 5"/><path d="M4 19.5h16"/>',
 print:'<path d="M7 8V3.5h10V8"/><rect x="3.5" y="8" width="17" height="8" rx="1.5"/><path d="M7 13.5h10v7H7z"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 warn:'<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.4h.01"/>',
 bulb:'<path d="M9 18h6M10 21.5h4"/><path d="M12 3a6.5 6.5 0 0 0-3.7 11.8c.7.6 1.2 1.4 1.4 2.2h4.6c.2-.8.7-1.6 1.4-2.2A6.5 6.5 0 0 0 12 3z"/>',
 play:'<path d="M7 4.5v15l12-7.5z"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'
};
function ic(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(P[n]||P.bolt)+'</svg>';}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

/* data আলাদা ফাইলে: assets/js/data.js (tariff, cable table, যন্ত্রের তালিকা) */
var TOOLS={
 load:{cat:'বাসা ও ভবন',n:'Load Calculator',i:'bolt',d:'যন্ত্র select করলেই গড় watt আসবে — মোট load, তার, MCB, voltage drop সব একসঙ্গে।'},
 cable:{cat:'বাসা ও ভবন',n:'Cable ও Voltage Drop',i:'cable',d:'Load আর দৈর্ঘ্য দিলে কত mm² তার, drop কত %, সর্বোচ্চ কত মিটার।'},
 protection:{cat:'Line ও Safety',n:'MCB / MCCB / RCBO',i:'shield',d:'Load-এর ধরন অনুযায়ী breaker rating, B/C/D curve আর Ib ≤ In ≤ Iz যাচাই।'},
 earthing:{cat:'Line ও Safety',n:'Earthing',i:'earth',d:'মাটির ধরন select করলে resistivity আসবে — কয়টা rod-এ কত ohm।'},
 bill:{cat:'Energy ও বিল',n:'বিদ্যুৎ বিল',i:'receipt',d:'Unit দিলে slab ভাগ, demand charge, VAT সহ পুরো বিল।'},
 pf:{cat:'শিল্প ও Automation',n:'PF / PFI',i:'gauge',d:'Power factor বাড়াতে কত kVAr capacitor, কয়টা step, surcharge কত।'},
 xfmr:{cat:'শিল্প ও Automation',n:'Transformer',i:'xfmr',d:'Load থেকে kVA, HT/LT current, loading আর substation লাগবে কিনা।'},
 desco:{cat:'বাসা ও ভবন',n:'DESCO Sanctioned Load',i:'building',d:'Flat-এর sq ft দিলে ন্যূনতম sanctioned load, common load, LT/MT শ্রেণি।'},
 layout:{cat:'বাসা ও ভবন',n:'বাসা Layout ও DB',i:'layout',d:'সুইচ-সকেট কত cm উপরে, DB কত way, main breaker কত amp।'},
 basic:{cat:'Study ও Viva',n:'Basic Tools',i:'calc',d:'kW → Ampere, HP → kW, Ohm-এর সূত্র, kWh — রোজকার ছোট হিসাব।'}
};
var TOOL_ORDER=['load','cable','protection','earthing','bill','pf','xfmr','desco','layout','basic'];
/* অনুমোদিত design-এর ৫ বিভাগ (11+6+9+8+5=39, 17 Dec 2026 LPS/Busbar/Wiring যোগ) */
var CATS=['বাসা ও বিল','Energy ও ব্যাকআপ','শিল্প ও সেফটি','Line ও Power System','Study Tools'];
var CAT_ICON={'বাসা ও বিল':'🏠','Energy ও ব্যাকআপ':'⚡','শিল্প ও সেফটি':'🏭','Line ও Power System':'🔌','Study Tools':'📚'};
var CAT_COLOR={'বাসা ও বিল':'#0B6E4F','Energy ও ব্যাকআপ':'#B77900','শিল্প ও সেফটি':'#5B5BD6','Line ও Power System':'#C73E54','Study Tools':'#147A5C'};
var TOOL_SRC={load:'BNBC Table 8.1.16',cable:'IEC 60364',protection:'IEC 60898',earthing:'BNBC',bill:'BERC জুন ২০২৬',desco:'DESCO',layout:'BNBC',lighting:'Lux method',conduit:'Fill %',loadschedule:'Demand',pf:'kVAr',xfmr:'kVA',battery:'Ah',generator:'ATS',solarpv:'Net metering',plantecon:'৳/unit',phasebal:'Neutral',motor:'FLC',ctpt:'MF',irtest:'MΩ',maintenance:'Due',plcscale:'mA',safety:'Arc flash/LPS',audit:'CAP',shortcircuit:'Fault kA',relay:'TMS',earthgrid:'Step/touch',overhead:'Sag',linevd:'I²R',xfmrana:'Efficiency',powerquality:'THD/SPD',basic:'Ohm',abcviva:'Licence',eeestudy:'Thevenin',electronics:'Op-amp',communication:'Shannon',lps:'BNBC LPS',busbar:'A/mm²',wiringref:'Quick ref'};
var CAT_OF={load:'বাসা ও বিল',cable:'বাসা ও বিল',protection:'বাসা ও বিল',earthing:'বাসা ও বিল',bill:'বাসা ও বিল',
 desco:'বাসা ও বিল',layout:'বাসা ও বিল',lighting:'বাসা ও বিল',conduit:'বাসা ও বিল',loadschedule:'বাসা ও বিল',wiringref:'বাসা ও বিল',
 pf:'Energy ও ব্যাকআপ',xfmr:'Energy ও ব্যাকআপ',battery:'Energy ও ব্যাকআপ',generator:'Energy ও ব্যাকআপ',
 solarpv:'Energy ও ব্যাকআপ',plantecon:'Energy ও ব্যাকআপ',
 phasebal:'শিল্প ও সেফটি',motor:'শিল্প ও সেফটি',ctpt:'শিল্প ও সেফটি',irtest:'শিল্প ও সেফটি',
 maintenance:'শিল্প ও সেফটি',plcscale:'শিল্প ও সেফটি',safety:'শিল্প ও সেফটি',audit:'শিল্প ও সেফটি',busbar:'শিল্প ও সেফটি',
 shortcircuit:'Line ও Power System',relay:'Line ও Power System',earthgrid:'Line ও Power System',
 overhead:'Line ও Power System',linevd:'Line ও Power System',xfmrana:'Line ও Power System',powerquality:'Line ও Power System',lps:'Line ও Power System',
 basic:'Study Tools',abcviva:'Study Tools',eeestudy:'Study Tools',electronics:'Study Tools',communication:'Study Tools'};
function catOf(k){return CAT_OF[k]||(TOOLS[k]&&TOOLS[k].cat)||'অন্যান্য';}
function catCount(c){return TOOL_ORDER.filter(function(k){return catOf(k)===c;}).length;}
/* ৩৬ module — plan-এর ছক থেকে: [নং, নাম, phase, কাজ, input, output, page?] */
var MODULES=[
[1,'Power Converter ও Basic Tools','MVP','Ohm, 1φ/3φ power, star/delta, unit converter','kW/kVA/PF, V, I, HP','রূপান্তরিত মান, A, Ω','basic'],
[2,'Load Calculator','MVP','যন্ত্রের তালিকা থেকে connected ও demand load','যন্ত্র, watt, PF, area','kW, kVA, A, circuit সংখ্যা','load'],
[3,'Cable Size + Voltage Drop','MVP','Ampacity, derating, VD ও সর্বোচ্চ দৈর্ঘ্য','Load, দৈর্ঘ্য, Cu/Al','mm², VD %, pass/fail','cable'],
[4,'Protection Selector','MVP','MCB/MCCB/RCBO/RCCB/fuse বাছাই','Load A, ধরন, starting A','Rating, curve, Ib≤In≤Iz','protection'],
[5,'Earthing Checker','MVP','ECC size, earth resistance, electrode','Phase mm², মাটি, rod','ECC mm², ohm, rod সংখ্যা','earthing'],
[6,'Energy ও Bill Calculator','MVP','Slab বিল, demand charge, payback','শ্রেণি, unit, sanctioned load','Slab ভাগ, VAT, মোট বিল','bill'],
[7,'PF / PFI Calculator','MVP','Capacitor kVAr, step, surcharge','kW, PF1 → PF2','kVAr, step, µF','pf'],
[8,'Transformer Basic','MVP','kVA sizing, substation, loading','Load kW, PF, margin','kVA, HT/LT A, loading %','xfmr'],
[9,'DESCO Sanctioned Load','MVP','Flat/common/lift sanctioned load','Sq ft, তলা, lift','ন্যূনতম kW, LT/MT/HT','desco'],
[10,'Phase Balancing','Phase 2','R/Y/B load-এর imbalance ও neutral current','তিন phase-এর load','Imbalance %, neutral A'],
[11,'Lighting Calculator','Phase 2','Lux/lumen method-এ fitting সংখ্যা','Room area, target lux','Fitting সংখ্যা, মোট watt'],
[12,'Motor Calculator','Phase 2','FLC, starter, contactor, overload, slip','HP/kW, V, PF, η','FLC, starting A, relay setting'],
[13,'Generator Sizing','Phase 2','Generator kVA, ATS, changeover','Load তালিকা, বড় motor','kVA, loading %, ATS A'],
[14,'UPS/IPS ও Battery','Phase 2','IPS/battery backup ও charger','Load W, backup ঘণ্টা','VA, Ah, charger A'],
[15,'CT/PT ও Metering','Phase 2','CT/PT ratio, burden, multiplying factor','Load A/kVA, reading','Ratio, burden VA, MF'],
[16,'Panel/DB ও Busbar Sizing','Phase 2','DB way, panel schedule, busbar','Load, feeder তালিকা','Rating, busbar, spare way','layout'],
[17,'Conduit/Trunking ও BOQ','Phase 2','Conduit size আর মালামালের পরিমাণ','Circuit, তারের size, room','Conduit size, item পরিমাণ'],
[18,'IR Test Evaluator ও Report','Phase 2','IR, continuity, DAR — pass/fail report','Reading, cable/breaker তথ্য','Pass/fail, print-ready report'],
[19,'Load Schedule ও SLD','Phase 2','Building load schedule ও single-line diagram','ভবনের বিবরণ, feeder','Schedule table, SLD'],
[20,'Maintenance Checklist','Phase 2','Running-hour অনুযায়ী due কাজ','Generator/substation, ঘণ্টা','Due কাজের তালিকা'],
[21,'ABC Viva ও Equipment Library','Phase 2','Viva practice, licence category','C/B/A স্তর','Flashcard, প্রশ্নোত্তর'],
[22,'EEE Study Tools','Phase 2','KCL/KVL, Thevenin, number system, Boolean','Circuit মান / সংখ্যা','সমাধান, truth table'],
[23,'Short-Circuit / Fault Level','Phase 3','Fault kA ও breaking capacity যাচাই','Transformer kVA, %Z','Fault kA, S mm²'],
[24,'Protection Coordination ও Relay','Phase 3','Selectivity, relay TMS, pickup/PSM','Curve, pickup, fault A','Trip time, selectivity'],
[25,'Earthing Grid ও Step/Touch','Phase 3','Ground-grid, step/touch voltage','Resistivity, fault A','Grid ohm, step/touch V'],
[26,'Overhead Line (sag/clearance)','Phase 3','Sag/tension, clearance, insulator','Span, conductor, voltage','Sag, clearance, পরিমাণ'],
[27,'Distribution Line VD ও Loss','Phase 3','Line VD, I²R loss, system loss','kW, km, conductor','VD, বার্ষিক loss kWh'],
[28,'Transformer Analysis','Phase 3','%Z, efficiency, tap, parallel, test','Loss, load %, turns','Efficiency, regulation %'],
[29,'Solar PV Sizing','Phase 3','Off-grid, net metering, payback','দৈনিক kWh, ছাদ, load','kWp, panel/battery, payback'],
[30,'Power Quality (harmonics/SPD)','Phase 3','THD ধারণা, SPD type','Load ধরন, network','THD, SPD type'],
[31,'Safety (arc flash/LPS/fire)','Phase 3','Fire, lightning, arc flash','Building, fault data','PPE, risk class'],
[32,'Audit Checklist (RSC ধাঁচে)','Phase 3','Audit/CAP report, SAIDI/SAIFI','Panel/wiring অবস্থা','CAP report, index'],
[33,'Generation ও Plant Economics','Phase 3','Fuel, per-unit cost, depreciation','Fuel, plant cost','দক্ষতা, টাকা/kWh'],
[34,'Automation/PLC Tools','Phase 2','Analog scaling, RTD, I/O sizing','mA/bit, তাপমাত্রা, I/O','Scaled মান, ঠিকানা'],
[35,'Electronics Study Tools','Phase 3','Diode, BJT, op-amp, colour code','Circuit মান, bias','Q-point, gain, frequency'],
[36,'Communication Study Tools','Phase 3','AM/FM, PCM/Shannon, optical fiber','Carrier, SNR, fiber','BW, bit rate, capacity'],
[37,'Lightning / LPS','Phase 3','Down conductor, air terminal radius, BNBC earth লক্ষ্য','ভবনের মাপ, তলা, class','Down conductor সংখ্যা, radius, Ω'],
[38,'Busbar Sizing','Phase 2','Panel busbar-এর mm×mm বাছাই','Current, তামা/অ্যালুমিনিয়াম, margin','Busbar size, mm², ক্ষমতা'],
[39,'Wiring Quick Reference','Phase 2','Subcircuit, service cable, উচ্চতার quick মান','বিষয়, load kW','Quick reference তালিকা']
];

/* ================= state ================= */
function defaults(){return {
 home:{q:'',cat:'সব'},
 library:{q:'',phase:'সব',open:null},
 load:{rows:[{item:'',qty:'',watt:''}],demand:0.8,pf:0.9,length:'',phase:'auto'},
 cable:{power:'',phase:'1',pf:0.9,length:'',size:'auto',mat:'cu'},
 protection:{type:'',power:'',phase:'1',pf:0.9,cable:'auto'},
 earthing:{soil:'',rho:'',length:3,dia:1.6,rods:'',target:10},
 bill:{provider:'desco',type:'lta',units:'',kw:'',meter:'1p',prepaid:'no',late:'no'},
 pf:{kw:'',pf1:'',target:'0.98',step:'10'},
 xfmr:{kw:'',pf:0.9,margin:25,ht:'11'},
 desco:{sqft:'',flats:1,floors:'',lift:'no'},
 layout:{room:'bed',light:'',socket:'',ac:'',heavy:'',kw:'',phase:'auto',spare:25},
 basic:{type:'kwA3',a:'',b:0.9,c:''},
 reference:{q:''},
 settings:{theme:'auto',dec:'2',notice:'yes'}
};}
var S=defaults();
try{var _tp=localStorage.getItem('ww-theme');if(['auto','light','dark'].indexOf(_tp)>-1)S.settings.theme=_tp;}catch(e){}
/* Clean URL routing: / = home, /bill, /load ... ; পুরনো #/bill link-ও চলে (replace হয়ে /bill হয়) */
function pathFor(p){return p==='home'?'/':'/'+p;}
function pageFromLocation(){
  var h=(location.hash||'').replace(/^#\/?/,'');
  if(h)return h;
  var p=(location.pathname||'/').replace(/^\/+|\/+$/g,'');
  return p||'home';
}
var page=pageFromLocation(), report=[], recent=[], summaries={};
var EXAMPLES={
 load:function(){S.load.rows=[{item:'0',qty:5,watt:15},{item:'7',qty:2,watt:1800},{item:'2',qty:4,watt:100}];S.load.length=30;},
 cable:function(){S.cable.power=2000;S.cable.length=30;},
 protection:function(){S.protection.type='ac';S.protection.power=3600;},
 earthing:function(){S.earthing.soil='1';S.earthing.rho=100;S.earthing.rods=5;},
 bill:function(){S.bill.units=350;S.bill.kw=6;},
 pf:function(){S.pf.kw=100;S.pf.pf1=0.8;},
 xfmr:function(){S.xfmr.kw=80;},
 desco:function(){S.desco.sqft=1200;S.desco.flats=12;S.desco.floors=8;S.desco.lift='yes';},
 layout:function(){S.layout.light=4;S.layout.socket=4;S.layout.ac=2;S.layout.heavy=1;S.layout.kw=6;},
 basic:function(){S.basic.type='hp';S.basic.a=5;S.basic.b=0.85;}
};

/* ================= helpers ================= */
function n(v){var x=parseFloat(v);return isFinite(x)?x:NaN;}
function has(v){return v!==''&&v!=null&&isFinite(parseFloat(v));}
function f(x,d){if(!isFinite(x))return '—';d=(d==null?+S.settings.dec:d);
  return x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function fi(x){return isFinite(x)?Math.round(x).toLocaleString('en-US'):'—';}
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var toastT;
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);
  toastT=setTimeout(function(){t.classList.remove('show');},2600);}
function current(w,phase,pf){if(window.WW_RUST&&window.WW_RUST.ready)return window.WW_RUST.current(w,phase,pf);
  return phase===3? w/(Math.sqrt(3)*400*pf) : w/(230*pf);}
function pickBreaker(ib){for(var i=0;i<BREAKERS.length;i++)if(BREAKERS[i]>=ib)return BREAKERS[i];return BREAKERS[BREAKERS.length-1];}
function minCable(inA){/* BNBC ন্যূনতম: 5A→1.5, 10A→2.5, 15A→4, 20A→6 mm²।
   Standard breaker 16A-তে আগে 6mm² আসত (15-এর বেশি বলে) — অযথা মোটা;
   16A পর্যন্ত 4mm²-ই floor (fix 17 Dec 2026), ampacity check আলাদা আছেই। */
  if(inA<=6)return 1.5;if(inA<=10)return 2.5;if(inA<=16)return 4;return 6;}
function ampOf(size,mat){for(var i=0;i<CABLES.length;i++)if(CABLES[i][0]===size)return mat==='al'?Math.round(CABLES[i][1]*0.78):CABLES[i][1];return NaN;}
function vdCalc(ib,len,size,phase,mat){
  var v=phase===3?400:230, k=phase===3?Math.sqrt(3):2, rho=RHO[mat||'cu'];
  var drop=(window.WW_RUST&&window.WW_RUST.ready)?window.WW_RUST.voltageDropV(ib,len,size,phase,mat==='al'?1:0)
    :k*ib*len*rho/size;
  return {v:drop,pct:drop/v*100,max:(VD_LIMIT/100*v*size)/(k*ib*rho)};}
function pickCable(ib,inA,len,phase,mat){
  var mn=minCable(inA),cand=CABLES.filter(function(c){return c[0]>=mn&&ampOf(c[0],mat)>=inA;});
  if(!cand.length)cand=[CABLES[CABLES.length-1]];
  if(has(len)&&len>0){for(var i=0;i<cand.length;i++)if(vdCalc(ib,len,cand[i][0],phase,mat).pct<=VD_LIMIT)return cand[i][0];}
  return has(len)&&len>0?cand[cand.length-1][0]:cand[0][0];}
function earthWire(size){if(size<=16)return size;if(size<=35)return 16;
  var half=size/2;for(var i=0;i<CABLES.length;i++)if(CABLES[i][0]>=half)return CABLES[i][0];return 150;}
function dbWays(circuits,spare){var need=Math.ceil(circuits*(1+(spare==null?25:spare)/100));
  var std=[4,6,8,12,16,18,24,36,48];for(var i=0;i<std.length;i++)if(std[i]>=need)return std[i];return 48;}
function pfBad(pf){return !(pf>0&&pf<=1);}

function field(label,unit,inner){return '<div class="field"><label>'+label+(unit?' <span class="unit">('+unit+')</span>':'')+'</label>'+inner+'</div>';}
function num(k,v,ph,step){return '<input type="number" inputmode="decimal" data-k="'+k+'" value="'+esc(v)+'" placeholder="'+esc(ph||'')+'"'+(step?' step="'+step+'"':'')+'>';}
function sel(k,v,opts){return '<select data-k="'+k+'">'+opts.map(function(o){
  return '<option value="'+esc(o[0])+'"'+(String(v)===String(o[0])?' selected':'')+'>'+esc(o[1])+'</option>';}).join('')+'</select>';}
function stat(l,v,hl){return '<div class="stat'+(hl?' hl':'')+'"><div class="l">'+l+'</div><div class="v">'+v+'</div></div>';}
function check(kind,title,sub){var i=kind==='ok'?'check':kind==='bad'?'x':'warn';
  return '<div class="check '+kind+'"><span class="dot">'+ic(i)+'</span><div>'+title+(sub?'<small>'+sub+'</small>':'')+'</div></div>';}
function gauge(pct){
  var w=Math.min(100,Math.max(0,pct/VD_LIMIT*100)),bad=pct>VD_LIMIT;
  return '<div class="gauge"><div class="gl"><span>Voltage drop '+f(pct)+'%</span><span>BNBC সীমা '+VD_LIMIT+'%</span></div>'+
  '<div class="track"><div class="fill'+(bad?' bad':'')+'" style="width:'+w+'%"></div></div></div>';}
function emptyResult(msg){return '<div class="empty">'+ic('bolt')+'<b>ফল এখানে আসবে</b>'+msg+'</div>';}
function racts(pg,extra){
  return '<div class="racts">'+(extra||'')+
  '<button class="btn ghost" data-act="report" data-pg="'+pg+'">'+ic('file')+'Report-এ যোগ</button></div>';}
function stepsBox(title,body){
  return '<details class="steps"><summary>'+ic('info')+title+'</summary><div class="body">'+body+'</div></details>';}
function noticeBox(){
  if(S.settings.notice!=='yes')return '';
  return '<div class="notice">'+ic('warn')+'<div>প্রাথমিক নকশা সহায়ক হিসাব। যেখানে “যাচাই বাকি” লেখা, সেই মান অফিসিয়াল সূত্রে মেলানো হয়নি — চূড়ান্ত অনুমোদন লাইসেন্সপ্রাপ্ত প্রকৌশলীর।</div></div>';}
var TRUST={
 load:'সূত্র: BNBC Table 8.1.16 · যাচাই ১৪ ডিসেম্বর ২০২৬',
 cable:'সূত্র: BNBC voltage drop সীমা 2.5% · যাচাই ১৪ ডিসেম্বর ২০২৬',
 protection:'সূত্র: IEC 60898-1 (MCB curve) · যাচাই ১৪ ডিসেম্বর ২০২৬',
 earthing:'সূত্র: rod resistance সূত্র · মাটির মান যাচাই বাকি',
 bill:'সূত্র: BERC আদেশ জুন ২০২৬ · যাচাই ১৫ ডিসেম্বর ২০২৬',
 pf:'সূত্র: Qc = kW(tanθ₁−tanθ₂) · surcharge নিয়ম যাচাই বাকি',
 xfmr:'সূত্র: BNBC substation নির্দেশনা · যাচাই ১৪ ডিসেম্বর ২০২৬',
 desco:'সূত্র: DESCO নীতিমালা · যাচাই বাকি',
 layout:'সূত্র: প্রচলিত উচ্চতা (cm) · clause যাচাই বাকি',
 basic:'সূত্র: Ohm ও power-এর মৌলিক সূত্র'};
function head(title,sub,pg,opts){
  opts=opts||{};
  if(TRUST[pg])sub=(sub?sub+' ':'')+'<span class="trustline">'+TRUST[pg]+'</span>';
  return '<div class="phead">'+(opts.back?'<button class="btn backbtn" data-go="library" aria-label="ফিরে যান">'+ic('back')+'</button>':'')+
  '<div class="tt"><h1>'+title+'</h1>'+(sub?'<p class="sub">'+sub+'</p>':'')+'</div>'+
  '<div class="acts">'+(EXAMPLES[pg]?'<button class="btn" data-act="example" data-pg="'+pg+'">'+ic('play')+'উদাহরণ বসান</button>':'')+
  (TOOLS[pg]?'<button class="btn primary bigcalc" data-act="calcnow" data-pg="'+pg+'">হিসাব করুন</button>':'')+
  '<button class="btn clear" data-act="clear" data-pg="'+pg+'">'+ic('eraser')+'রিসেট (মুছুন)</button></div></div>';}
function legend(){
  return '<div class="legend"><span><span class="sw" style="background:var(--select-bg)"></span>Select করুন</span>'+
  '<span><span class="sw" style="background:var(--input-bg)"></span>নিজে লিখুন</span>'+
  '<span><span class="sw" style="background:var(--green-bg)"></span>নিজে হিসাব হবে</span></div>';}

/* ================= navigation ================= */
var MAIN_NAV=[['home','Home','home'],['library','Calculator Library','grid'],['report','Report','file'],['reference','Reference','book'],['settings','Settings','gear']];
function isDarkNow(){
  var t=document.documentElement.getAttribute('data-theme');
  if(t==='dark')return true; if(t==='light')return false;
  var pref=S.settings.theme;
  if(pref==='dark')return true; if(pref==='light')return false;
  return !!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
}
function renderNav(){
  var cfg=window.WW_CONFIG||{};
  var h='<div class="topbar"><button class="brand" data-go="home"><span class="blogo">'+ic('bolt')+'</span><span><b>'+esc(cfg.name||'WattWise')+'</b><small>বাংলাদেশের Electrical Calculator</small></span></button>';
  h+='<nav class="topnav" aria-label="প্রধান মেনু">'+
    '<button class="tnav'+(page==='home'?' on':'')+'" data-go="home">হোম</button>'+
    '<button class="tnav'+(page==='library'?' on':'')+'" data-go="library">সব Calculator</button>'+
    '<span class="dd"><button class="tnav" data-act="toggledd" aria-haspopup="true">বিভাগ ▼</button>'+
    '<span class="ddmenu" id="elecdd" hidden>'+CATS.map(function(c){
      return '<button data-homecat="'+c+'">'+CAT_ICON[c]+' '+c+' <b>'+catCount(c)+'</b></button>';}).join('')+'</span></span>'+
    '<span class="dd"><button class="tnav" data-act="toggledd2" aria-haspopup="true">আরো ▼</button>'+
    '<span class="ddmenu" id="moredd" hidden>'+MAIN_NAV.filter(function(m){return ['report','reference','settings'].indexOf(m[0])>-1;}).map(function(m){
      return '<button data-go="'+m[0]+'">'+m[1]+
        (m[0]==='report'&&report.length?' <b>'+report.length+'</b>':'')+'</button>';}).join('')+
      '<div class="themerow" role="group" aria-label="Theme"><span>Theme</span>'+
      [['auto','Auto'],['light','Light'],['dark','Dark']].map(function(t){
        return '<button data-theme-choice="'+t[0]+'" class="'+(S.settings.theme===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div></span></span>'+
    '</nav>';
  h+='<div class="topsearch">'+ic('search')+'<input type="text" id="navq" placeholder="Calculator খুঁজুন…" aria-label="Calculator খুঁজুন"><kbd>Ctrl K</kbd></div>';
  h+='<a class="contact" href="mailto:wkazisan@gmail.com?subject=WattWise%20যোগাযোগ">✉️ যোগাযোগ</a>';
  var _dark=isDarkNow();
  h+='<button class="themebtn" data-act="themetoggle" aria-label="'+(_dark?'হালকা (Light) theme চালু করুন':'গাঢ় (Dark) theme চালু করুন')+'" title="'+(_dark?'Light theme':'Dark theme')+'">'+ic(_dark?'sun':'moon')+'</button></div>';
  $('#sidebar').innerHTML=h;
  var nq=document.getElementById('navq');
  if(nq)nq.addEventListener('input',function(){
    S.home.q=nq.value;if(page!=='home'){page='home';try{history.replaceState({ww:'home'},'',pathFor('home'));}catch(e){}}
    render();var e2=document.getElementById('navq');if(e2){e2.focus();e2.value=S.home.q;
      try{e2.setSelectionRange(e2.value.length,e2.value.length);}catch(e){}}});
  var tabs=[['home','হোম','home'],['library','হিসাব (৩৯)','grid'],['bill','বিদ্যুৎ বিল','receipt']];
  $('#bottomnav').innerHTML=tabs.map(function(m){
    var on=page===m[0]||(m[0]==='library'&&TOOLS[page]&&page!=='bill');
    return '<button class="'+(on?'on':'')+'" data-go="'+m[0]+'">'+ic(m[2])+m[1]+'</button>';
  }).join('')+
  '<button class="'+(['report','reference','settings'].indexOf(page)>-1?'on':'')+'" data-act="togglemore" aria-haspopup="true">'+ic('gear')+'আরো'+
    (report.length?'<span class="dotn">'+report.length+'</span>':'')+'</button>'+
  '<div class="moresheet" id="moresheet" hidden>'+
    MAIN_NAV.filter(function(m){return ['report','reference','settings'].indexOf(m[0])>-1;}).map(function(m){
      return '<button data-go="'+m[0]+'">'+ic(m[2])+m[1]+(m[0]==='report'&&report.length?' <b>'+report.length+'</b>':'')+'</button>';}).join('')+
    '<div class="themerow" role="group" aria-label="Theme"><span>Theme</span>'+
    [['auto','Auto'],['light','Light'],['dark','Dark']].map(function(t){
      return '<button data-theme-choice="'+t[0]+'" class="'+(S.settings.theme===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div></div>';
}
function pageFromHash(){
  var p=pageFromLocation();
  return PAGES[p]?p:'home';
}
/* History: stack-এ সবসময় [Home, বর্তমান page] — calculator থেকে phone/browser
   back দিলে site থেকে বেরিয়ে না গিয়ে Home-এ যাবে। সরাসরি #/bill link-এ
   ঢুকলেও নিচে Home বসিয়ে দেওয়া হয় (seedHistory)। */
function go(p){
  if(!PAGES[p])p='home';
  if(p==='home'&&page!=='home'&&history.state&&history.state.ww&&history.state.ww!=='home'){
    history.back();return; /* popstate Home render করবে */
  }
  page=p;
  try{
    if(history.state&&history.state.ww==='home'&&p!=='home')
      history.pushState({ww:p},'',pathFor(p));
    else
      history.replaceState({ww:p},'',pathFor(p));
  }catch(e){}
  if(TOOLS[p]){recent=[p].concat(recent.filter(function(x){return x!==p;})).slice(0,4);}
  render();window.scrollTo(0,0);
}
function seedHistory(){
  if(!PAGES[page])page='home';
  try{
    if(page==='home')history.replaceState({ww:'home'},'',pathFor('home'));
    else{
      history.replaceState({ww:'home'},'',pathFor('home'));
      history.pushState({ww:page},'',pathFor(page));
    }
  }catch(e){}
}
window.addEventListener('popstate',function(){
  page=pageFromHash();
  if(TOOLS[page]){recent=[page].concat(recent.filter(function(x){return x!==page;})).slice(0,4);}
  render();window.scrollTo(0,0);
});
window.addEventListener('hashchange',function(){
  var p=pageFromHash();
  try{history.replaceState({ww:p},'',pathFor(p));}catch(e){}
  if(p!==page){page=p;render();window.scrollTo(0,0);}
});
function toolCard(k){
  var t=TOOLS[k],col=CAT_COLOR[catOf(k)]||'#0B6E4F';
  return '<a class="tool" href="'+pathFor(k)+'" data-go="'+k+'"><span class="ti" style="background:'+col+'22;color:'+col+'">'+ic(t.i)+'</span><b>'+t.n+'</b><p>'+t.d+'</p>'+
    '<span class="cfoot"><span class="src">'+esc(TOOL_SRC[k]||catOf(k))+'</span>'+
    '<span class="views" data-views="'+k+'">👁 … বার দেখা</span></span></a>';
}
/* ---- View count: Vercel /api (Upstash), fallback abacus. সবসময় idle-এ,
   render কখনো আটকায় না; শেষ জানা সংখ্যা cache থেকে সঙ্গে সঙ্গে দেখায় ---- */
function fmtViews(v){return '👁 '+(v>=1000?(v/1000).toFixed(1).replace(/\.0$/,'')+'k':v)+' বার দেখা';}
function idleRun(fn){
  if(window.requestIdleCallback)requestIdleCallback(fn,{timeout:2500});
  else setTimeout(fn,350);
}
function viewsCache(){
  try{return JSON.parse(localStorage.getItem('ww_views')||'{}');}catch(e){return {};}
}
function viewsCacheSave(patch){
  try{
    var c=viewsCache();for(var k in patch)c[k]=patch[k];
    localStorage.setItem('ww_views',JSON.stringify(c));
  }catch(e){}
}
function abacusKey(p){return p.length<3?p+'-page':p;} /* 'pf' 2 অক্ষর — abacus 400 দিত */
function abacusCount(p,hit){
  return fetch('https://abacus.jasoncameron.dev/'+(hit?'hit':'get')+'/wattwise-asf-sale/'+abacusKey(p),{keepalive:true})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(d){return d&&d.value!=null?d.value:null;});
}
function fillCardViews(){
  var els=$$('[data-views]');
  if(!els.length)return;
  var cache=viewsCache();
  els.forEach(function(el){
    var k=el.dataset.views;
    if(cache[k]!=null)el.textContent=fmtViews(cache[k]);
  });
  if(typeof fetch!=='function')return;
  idleRun(function(){
    /* একটাই batched call — ৩৬টা আলাদা fetch নয় */
    fetch('/api/views',{keepalive:true}).then(function(r){return r.json();}).then(function(d){
      if(d&&d.configured&&d.views){
        viewsCacheSave(d.views);
        $$('[data-views]').forEach(function(el){
          var v=d.views[el.dataset.views];
          if(v!=null)el.textContent=fmtViews(v);
        });
        return;
      }
      throw new Error('api unconfigured');
    }).catch(function(){
      /* /api unconfigured: card প্রতি abacus call নয় (37টা call + 404, PageSpeed) —
         cache-এর সংখ্যা থাকলে সেটাই, না থাকলে '…' থাকে। Page-এর নিজের
         countPageView-ই একমাত্র fallback hit, তাই count হারায় না। */
    });
  });
}
function countPageView(p){
  var el=document.getElementById('viewcount');
  var cache=viewsCache();
  if(el)el.textContent=cache[p]!=null?fmtViews(cache[p]):'👁 … বার দেখা';
  if(typeof fetch!=='function')return;
  var key='ww_seen_'+p,seen=false;
  try{seen=sessionStorage.getItem(key)==='1';sessionStorage.setItem(key,'1');}catch(e){}
  idleRun(function(){
    var req=seen
      ?fetch('/api/view?page='+encodeURIComponent(p),{keepalive:true})
      :fetch('/api/view',{method:'POST',keepalive:true,
          headers:{'Content-Type':'application/json'},body:JSON.stringify({page:p})});
    req.then(function(r){return r.json();}).then(function(d){
      if(d&&d.configured&&d.count!=null)return d.count;
      throw new Error('api unconfigured');
    }).catch(function(){return abacusCount(p,!seen);})
    .then(function(v){
      if(v==null)return;
      viewsCacheSave((function(o){o[p]=v;return o;})({}));
      var e2=document.getElementById('viewcount');
      if(e2&&page===p)e2.textContent=fmtViews(v);
    }).catch(function(){});
  });
}

/* ================= ১. Home ================= */
function pgHome(){
  var q=S.home.q.trim().toLowerCase();
  var found=TOOL_ORDER.filter(function(k){return !q||(TOOLS[k].n+' '+TOOLS[k].d+' '+catOf(k)).toLowerCase().indexOf(q)>-1;});
  var h='<section class="hero"><div class="eyebrow">BANGLADESH ELECTRICAL ENGINEERING SUITE · BNBC · DESCO/DPDC · BERC জুন ২০২৬</div>'+
    '<h1>ইলেকট্রিক্যাল হিসাব এখন সহজ, নির্ভুল ও অফলাইনে</h1>'+
    '<p>'+TOOL_ORDER.length+'টা calculator, 258+ calculation — electrician, diploma/BSc engineer আর বাড়ির মালিকের জন্য। সম্পূর্ণ ফ্রি, open source।</p>'+
    '<a class="btn primary herocta" href="/bill" data-go="bill">🧾 বিদ্যুৎ বিল হিসাব (BERC ২০২৬)</a></section>';
  h+='<div class="searchbar bigsearch">'+ic('search')+'<input type="text" id="hq" placeholder="যেকোনো calculator খুঁজুন… যেমন: Load, Cable, MCB, Earthing, Bill, Motor, Solar" value="'+esc(S.home.q)+'" aria-label="Calculator খুঁজুন"></div>';
  h+='<div class="chips catchips" role="group" aria-label="বিভাগ">'+
    '<button class="chip'+(S.home.cat==='সব'?' on':'')+'" data-homecat="সব">সব ('+TOOL_ORDER.length+')</button>'+
    CATS.map(function(c){return '<button class="chip'+(S.home.cat===c?' on':'')+'" data-homecat="'+c+'">'+c+' ('+catCount(c)+')</button>';}).join('')+'</div>';
  h+='<p class="countline"><b>'+found.length+'টা</b> ফ্রি calculator — 👁 সংখ্যা মানুষ ঢুকলেই auto count</p>';
  if(q&&!found.length)h+='<div class="card"><p style="color:var(--muted)">কিছু পাওয়া যায়নি। অন্য শব্দ দিয়ে দেখুন।</p></div>';
  CATS.forEach(function(c){
    if(S.home.cat!=='সব'&&S.home.cat!==c)return;
    var ks=found.filter(function(k){return catOf(k)===c;});
    if(ks.length)h+='<h2 class="sect">'+CAT_ICON[c]+' '+c+' ('+ks.length+')</h2><div class="toolgrid">'+ks.map(toolCard).join('')+'</div>';
  });
  var rest=found.filter(function(k){return CATS.indexOf(catOf(k))<0;});
  if(rest.length)h+='<div class="toolgrid">'+rest.map(toolCard).join('')+'</div>';
  if(!q){
    h+='<div class="card" style="margin-top:26px"><h2>একটার ফল পরেরটার input</h2><p class="hint">Load-এর হিসাব এক ট্যাপে Cable-এ যাবে, সেখান থেকে Protection, শেষে Report।</p><div class="flow">'+
      [['load','Load','kW ও Ampere'],['cable','Cable','mm² ও voltage drop'],['protection','Protection','MCB / RCBO'],['earthing','Earthing','rod ও ohm'],['report','Report','সব এক জায়গায়']]
      .map(function(x,i,a){return '<button class="step" data-go="'+x[0]+'"><b>'+x[1]+'</b><span>'+x[2]+'</span></button>'+
        (i<a.length-1?'<span class="arr">'+ic('arrow')+'</span>':'');}).join('')+'</div></div>';
    if(recent.length)h+='<h2 class="sect">সম্প্রতি ব্যবহৃত</h2><div class="toolgrid">'+recent.map(toolCard).join('')+'</div>';
    h+='<h2 class="sect">পুরো পরিকল্পনা</h2><div class="statstrip">'+
      '<div class="s"><div class="n">'+TOOL_ORDER.length+'</div><div class="l">module — Phase 1, 2, 3 সব চলছে</div></div>'+
      '<div class="s"><div class="n">258</div><div class="l">calculation-এর তালিকা</div></div>'+
      '<div class="s"><div class="n">2.5%</div><div class="l">BNBC voltage drop-এর সীমা</div></div></div>'+
      '<div style="margin-top:14px"><a class="btn navy" href="/library" data-go="library">'+ic('grid')+'সব '+TOOL_ORDER.length+' module দেখুন</a></div>';
    h+='<h2 class="sect">সাধারণ প্রশ্ন</h2><div class="card">'+FAQ_HOME.map(function(q){
      return '<details class="steps"><summary>'+esc(q[0])+'</summary><div class="body"><p>'+esc(q[1])+'</p></div></details>';}).join('')+'</div>';
  }
  return h;
}

/* ================= ২. Library ================= */
function modCard(m){
  var pill=m[6]?'<span class="pill">এখনই চলছে</span>':m[2]==='Phase 2'?'<span class="pill p2">Phase 2</span>':'<span class="pill p3">Phase 3</span>';
  return (m[6]?'<a class="tool" href="'+pathFor(m[6])+'" data-go="'+m[6]+'">':'<button class="tool" data-mod="'+m[0]+'">')+
    '<span class="ti">'+ic(m[6]?TOOLS[m[6]].i:'bolt')+'</span><b>'+m[0]+'. '+esc(m[1])+'</b><p>'+esc(m[3])+'</p>'+pill+(m[6]?'</a>':'</button>');
}
function pgLibrary(){
  var st=S.library,q=st.q.trim().toLowerCase();
  var list=MODULES.filter(function(m){
    if(st.phase==='এখনই চলছে'&&!m[6])return false;
    if(['MVP','Phase 2','Phase 3'].indexOf(st.phase)>-1&&m[2]!==st.phase)return false;
    return !q||(m[1]+' '+m[3]+' '+m[4]+' '+m[5]).toLowerCase().indexOf(q)>-1;});
  var h=head('Calculator Library',TOOL_ORDER.length+'টি module — যেগুলো চলছে সেগুলোতে চাপ দিলেই calculator খুলবে, বাকিগুলোতে কী থাকবে তা দেখাবে।','library');
  h+='<div class="searchbar">'+ic('search')+'<input type="text" id="lq" placeholder="Module খুঁজুন…" value="'+esc(st.q)+'" aria-label="Module খুঁজুন"></div>';
  h+='<div class="chips">'+['সব','এখনই চলছে','MVP','Phase 2','Phase 3'].map(function(c){
    return '<button class="chip'+(st.phase===c?' on':'')+'" data-phase="'+c+'">'+c+'</button>';}).join('')+
    '<span style="align-self:center;color:var(--muted);font-size:14px">'+list.length+'টি module</span></div>';
  if(st.open){
    var m=MODULES.filter(function(x){return x[0]===st.open;})[0];
    if(m)h+='<div class="moddetail"><div style="display:flex;gap:10px;align-items:flex-start"><div style="flex:1">'+
      '<h2 style="font-size:19px">'+m[0]+'. '+esc(m[1])+'</h2><p style="color:var(--muted);font-size:14.5px;margin-top:3px">'+esc(m[3])+'</p></div>'+
      '<span class="pill '+(m[2]==='Phase 2'?'p2':'p3')+'">'+m[2]+'</span>'+
      '<button class="iconbtn" data-act="closemod" aria-label="বন্ধ করুন" style="height:38px">'+ic('x')+'</button></div>'+
      '<dl class="kv"><dt>Input</dt><dd>'+esc(m[4])+'</dd><dt>Output</dt><dd>'+esc(m[5])+'</dd>'+
      '<dt>অবস্থা</dt><dd>'+m[2]+'-এ বানানো হবে — পেজের গঠন বাকি calculator-এর মতোই: বামে input, ডানে live ফল, উপরে মুছুন বোতাম।</dd></dl></div>';
  }
  h+=list.length?'<div class="toolgrid">'+list.map(modCard).join('')+'</div>'
    :'<div class="card"><p style="color:var(--muted)">এই filter-এ কোনো module নেই। <b>মুছুন</b> চাপলে সব ফিরে আসবে।</p></div>';
  return h;
}

/* ================= Load ================= */
function appRow(r,i){
  var opts='<option value="">— যন্ত্র select করুন —</option>'+APPLIANCES.map(function(a,j){
    return '<option value="'+j+'"'+(String(r.item)===String(j)?' selected':'')+'>'+esc(a[0])+'</option>';}).join('');
  var tot=(has(r.qty)&&has(r.watt))?n(r.qty)*n(r.watt):NaN;
  var src=r.item!==''&&APPLIANCES[+r.item]?APPLIANCES[+r.item][2]:'';
  return '<div class="approw" data-row="'+i+'">'+
   '<div class="c-sel"><span class="mini">যন্ত্র</span><select data-rf="item" aria-label="যন্ত্র select করুন">'+opts+'</select>'+
     (src?'<div class="src">গড় মান: '+esc(src)+'</div>':'')+'</div>'+
   '<div class="c-qty"><span class="mini">সংখ্যা</span><input type="number" inputmode="numeric" data-rf="qty" value="'+esc(r.qty)+'" placeholder="সংখ্যা" aria-label="সংখ্যা"></div>'+
   '<div class="c-watt"><span class="mini">Watt / টি</span><input type="number" inputmode="decimal" data-rf="watt" value="'+esc(r.watt)+'" placeholder="Watt" aria-label="প্রতিটার Watt"></div>'+
   '<div class="c-tot"><span class="mini">মোট</span><div class="tot"><span data-rowtot>'+(isFinite(tot)?fi(tot):'—')+'</span><small>Watt</small></div></div>'+
   '<div class="c-del"><span class="mini">&nbsp;</span><button class="iconbtn" data-act="delrow" data-i="'+i+'" aria-label="এই সারি বাদ দিন">'+ic('x')+'</button></div></div>';
}
function pgLoad(){
  var st=S.load;
  return head('Load Calculator','আগে থেকে কিছু বসানো নেই — আপনার যন্ত্র select করুন, গড় watt নিজে আসবে, চাইলে বদলে নিন।','load',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>যন্ত্রের তালিকা</h2>'+
  '<p class="hint">Select করলেই BNBC/DESCO-র গড় watt বসবে। সংখ্যা লিখলেই পাশে মোট। আরেকটা load চাইলে নিচের বোতাম।</p>'+
  '<div class="rowhead"><div>যন্ত্র</div><div>সংখ্যা</div><div>Watt / টি</div><div style="text-align:right">মোট</div><div>x</div></div>'+
  '<div id="rows">'+st.rows.map(appRow).join('')+'</div>'+
  '<button class="addrow" data-act="addrow">'+ic('plus')+'আরেকটা যন্ত্র যোগ করুন</button>'+
  '<div style="height:18px"></div><div class="frow">'+
    field('তার কত লম্বা হবে','মিটার',num('length',st.length,'যেমন 30'))+
    field('Phase','',sel('phase',st.phase,[['auto','Auto — নিজে ঠিক করবে'],['1','1-phase (230 V)'],['3','3-phase (400 V)']]))+
  '</div><div class="frow">'+
    field('Demand factor','0–1',num('demand',st.demand,'0.8','0.05'))+
    field('Power factor','',num('pf',st.pf,'0.9','0.01'))+
  '</div><p style="font-size:13.5px;color:var(--muted)">তার যত লম্বা, voltage তত বেশি কমে — DB বক্স থেকে load পর্যন্ত মিটারে লিখুন।</p></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcLoad(){
  var st=S.load,rows=st.rows.filter(function(r){return r.item!==''&&has(r.qty)&&has(r.watt)&&n(r.qty)>0;});
  var total=rows.reduce(function(a,r){return a+n(r.qty)*n(r.watt);},0);
  summaries.load=null;
  if(!rows.length||total<=0){$('#res').innerHTML=emptyResult('বামে একটা যন্ত্র select করে সংখ্যা লিখুন — মোট load, তারের size, MCB আর voltage drop এখানে নিজে নিজে আসবে।');$('#extra').innerHTML=noticeBox();return;}
  var pf=n(st.pf),df=n(st.demand);
  if(pfBad(pf)||!(df>0&&df<=1)){$('#res').innerHTML='<div class="rlabel">মান ঠিক করুন</div><div class="checks">'+
    check('bad','Power factor আর demand factor 0-এর বেশি, 1 বা তার কম হতে হবে।','এখন PF = '+esc(st.pf)+', demand factor = '+esc(st.demand))+'</div>';return;}
  var demandW=total*df, kw=demandW/1000;
  var phase=st.phase==='auto'?(kw<=7.5?1:3):+st.phase;
  var ib=current(demandW,phase,pf), inA=pickBreaker(ib);
  var len=has(st.length)?n(st.length):NaN;
  var size=pickCable(ib,inA,len,phase,'cu'), iz=ampOf(size,'cu');
  var vd=isFinite(len)&&len>0?vdCalc(ib,len,size,phase,'cu'):null;
  var sanctioned=Math.max(1,Math.ceil(kw)), ways=dbWays(Math.max(2,rows.length+2),25);
  var h='<div class="rlabel">Final হিসাব</div><div class="big"><span class="amber">'+f(kw)+' kW</span> · '+f(ib)+' A</div>'+
    '<div class="bigsmall">'+phase+'-phase'+(st.phase==='auto'?' (auto — '+(kw<=7.5?'7.5 kW পর্যন্ত 1-phase':'7.5 kW-এর বেশি তাই 3-phase')+')':'')+
    ' · sanctioned load নিন প্রায় '+sanctioned+' kW</div>';
  h+='<div class="statgrid">'+
    stat('Connected load',fi(total)+' <small>Watt</small>')+
    stat('Demand load',f(kw)+' <small>kW</small>')+
    stat('Current (Ib)',f(ib)+' <small>A</small>')+
    stat('Phase ব্যবহৃত',phase+'-phase <small>'+(phase===3?'400 V':'230 V')+'</small>')+'</div>';
  var mx=Math.max.apply(null,rows.map(function(r){return n(r.qty)*n(r.watt);}));
  h+='<div class="secttl">কোন যন্ত্র কত load নিচ্ছে</div>'+rows.map(function(r){
    var t=n(r.qty)*n(r.watt);
    return '<div class="bar-row"><span class="nm">'+esc(APPLIANCES[+r.item][0])+' × '+esc(r.qty)+'</span><b>'+fi(t)+' W</b>'+
      '<span class="tr"><span class="fl" style="width:'+(t/mx*100)+'%"></span></span></div>';}).join('');
  h+='<div class="secttl">নিচে suggestion — তার, breaker, drop</div><div class="statgrid" style="margin-top:0">'+
    stat('তার (তামা)',size+' <small>mm²</small>',1)+
    stat((inA<=63?'MCB':'MCCB')+' suggestion',inA+' <small>A</small>',1)+
    (vd?stat('Voltage drop',f(vd.v)+' <small>V · '+f(vd.pct)+'%</small>')+stat('এই তারে সর্বোচ্চ',f(vd.max,1)+' <small>মিটার</small>')
       :stat('Voltage drop','<small>তারের দৈর্ঘ্য (মিটার) লিখুন</small>')+stat('তারের ক্ষমতা (Iz)',iz+' <small>A</small>'))+
    stat('Earth wire',earthWire(size)+' <small>mm²</small>')+
    stat('DB way (আনুমানিক)',ways+' <small>way</small>')+'</div>';
  if(vd)h+=gauge(vd.pct);
  h+='<div class="checks">'+
    check(ib<=inA&&inA<=iz?'ok':'bad','Ib ≤ In ≤ Iz — '+f(ib)+' ≤ '+inA+' ≤ '+iz+' A','Load-এর current ≤ breaker ≤ তারের ক্ষমতা')+
    (vd?check(vd.pct<=VD_LIMIT?'ok':'bad','BNBC 2.5% check — '+(vd.pct<=VD_LIMIT?'Pass':'Fail'),
        vd.pct<=VD_LIMIT?f(len,1)+' মিটারে drop '+f(vd.pct)+'%':'এই দৈর্ঘ্যে আরও মোটা তার বা কাছের DB লাগবে'):'')+
    (kw>50?check('warn','50 kW-এর বেশি — BNBC অনুযায়ী নিজস্ব substation লাগবে','Transformer পেজে kVA দেখে নিন'):'')+
    '</div>';
  h+=racts('load','<button class="btn primary" data-act="load2cable">'+ic('cable')+'Cable-এ পাঠান</button>');
  $('#res').innerHTML=h;
  summaries.load={t:'Load Calculator',lines:[
    rows.map(function(r){return APPLIANCES[+r.item][0]+' × '+r.qty+' = '+fi(n(r.qty)*n(r.watt))+' W';}).join(', '),
    'Connected '+fi(total)+' W · Demand '+f(kw)+' kW · '+phase+'-phase · Current '+f(ib)+' A',
    'Suggestion: তার '+size+' mm², breaker '+inA+' A'+(vd?', voltage drop '+f(vd.pct)+'% ('+f(len,1)+' মিটার)':'')+', earth wire '+earthWire(size)+' mm², DB প্রায় '+ways+' way']};
  S._loadOut={w:Math.round(demandW),phase:phase,pf:pf,length:st.length};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র ও ধাপ',
    '<span class="mono">Demand = Connected × '+df+' = '+fi(total)+' × '+df+' = '+fi(demandW)+' W</span>'+
    '<span class="mono">I = '+(phase===3?'P / (√3 × 400 × PF)':'P / (230 × PF)')+' = '+f(ib)+' A</span>'+
    '<span class="mono">Breaker: Ib-এর ঠিক উপরের standard মান = '+inA+' A · তার: ampacity, BNBC ন্যূনতম size আর 2.5% drop — তিনটার মধ্যে বড়টা = '+size+' mm²</span>'+
    'যন্ত্রের গড় watt BNBC Table 8.1.16 ও DESCO নীতিমালা থেকে; যেখানে “যাচাই বাকি” সেখানে গড় মান ধরা। ফ্যান/inductive load-এ BNBC-র 1.65 factor প্রযোজ্য হতে পারে। তারের ampacity table যাচাই বাকি।')+noticeBox();
}

/* ================= Cable & VD ================= */
function cableOpts(autoLabel){
  return [['auto',autoLabel]].concat(CABLES.map(function(c){return [String(c[0]),c[0]+' mm² — ক্ষমতা '+c[1]+' A'];}));
}
function pgCable(){
  var st=S.cable;
  return head('Cable ও Voltage Drop','Load আর তারের দৈর্ঘ্য মিটারে দিন — size নিজে বাছাই হবে, চাইলে নিজেও select করতে পারবেন।','cable',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>Load ও তার</h2><p class="hint">Size select করলে তার ক্ষমতা (ampacity) নিজে চলে আসবে।</p>'+
  field('Load','Watt',num('power',st.power,'যেমন 2000'))+
  '<div class="frow">'+field('তার কত লম্বা','মিটার',num('length',st.length,'যেমন 30'))+
  field('Phase','',sel('phase',st.phase,[['1','1-phase (230 V)'],['3','3-phase (400 V)']]))+'</div>'+
  '<div class="frow">'+field('Power factor','',num('pf',st.pf,'0.9','0.01'))+
  field('তারের ধাতু','',sel('mat',st.mat,[['cu','তামা (Cu)'],['al','অ্যালুমিনিয়াম (Al)']]))+'</div>'+
  field('তারের size','mm²',sel('size',st.size,cableOpts('Auto — হিসাব করে বাছাই করবে')))+
  '<p style="font-size:13.5px;color:var(--muted)">BNBC অনুযায়ী voltage drop সর্বোচ্চ 2.5% — তার বেশি হলে মোটা তার লাগবে।</p></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcCable(){
  var st=S.cable;summaries.cable=null;
  if(!has(st.power)||n(st.power)<=0){$('#res').innerHTML=emptyResult('Load (Watt) আর তারের দৈর্ঘ্য মিটারে লিখুন।');$('#extra').innerHTML=noticeBox();return;}
  var pf=n(st.pf);if(pfBad(pf)){$('#res').innerHTML='<div class="checks">'+check('bad','Power factor 0-এর বেশি, 1 বা তার কম হতে হবে।')+'</div>';return;}
  var phase=+st.phase,ib=current(n(st.power),phase,pf),inA=pickBreaker(ib);
  var len=has(st.length)?n(st.length):NaN;
  var auto=pickCable(ib,inA,len,phase,st.mat);
  var size=st.size==='auto'?auto:+st.size, iz=ampOf(size,st.mat);
  var vd=isFinite(len)&&len>0?vdCalc(ib,len,size,phase,st.mat):null;
  var okAmp=iz>=inA, okVd=!vd||vd.pct<=VD_LIMIT;
  var h='<div class="rlabel">'+(st.size==='auto'?'হিসাব করে বাছাই করা তার':'আপনার select করা তার')+'</div>'+
    '<div class="big"><span class="amber">'+size+' mm²</span> '+(st.mat==='cu'?'তামা':'অ্যালুমিনিয়াম')+'</div>'+
    '<div class="bigsmall">'+(inA<=63?'MCB':'MCCB')+' '+inA+' A'+(vd?' · voltage drop '+f(vd.pct)+'% — '+(okVd&&okAmp?'Pass':'Fail'):'')+'</div>';
  h+='<div class="statgrid">'+stat('Current (Ib)',f(ib)+' <small>A</small>')+
    stat('Breaker (In)',inA+' <small>A</small>')+
    stat('তারের ক্ষমতা (Iz)',iz+' <small>A</small>')+
    stat('Earth wire',earthWire(size)+' <small>mm²</small>')+
    (vd?stat('Voltage drop',f(vd.v)+' <small>V</small>',1)+stat('এই তারে সর্বোচ্চ',f(vd.max,1)+' <small>মিটার</small>',1)
       :stat('Voltage drop','<small>দৈর্ঘ্য মিটারে লিখুন</small>')+stat('BNBC সীমা','2.5 <small>%</small>'))+'</div>';
  if(vd)h+=gauge(vd.pct);
  h+='<div class="checks">'+
    check(okAmp?'ok':'bad','Ampacity — তার '+iz+' A, breaker '+inA+' A',okAmp?'Ib ≤ In ≤ Iz ঠিক আছে':'তার breaker-এর চেয়ে দুর্বল — অন্তত '+auto+' mm² নিন')+
    (vd?check(okVd?'ok':'bad','BNBC 2.5% check — '+(okVd?'Pass':'Fail'),
      okVd?f(len,1)+' মিটারে '+f(vd.v)+' V কমবে':'সর্বোচ্চ '+f(vd.max,1)+' মিটার চলবে — অন্তত '+auto+' mm² নিন'):'')+
    (st.size!=='auto'&&size!==auto?check('warn','হিসাব বলছে '+auto+' mm²','আপনি select করেছেন '+size+' mm²'):'')+'</div>';
  h+=racts('cable','<button class="btn primary" data-act="cable2prot">'+ic('shield')+'Protection-এ পাঠান</button>');
  $('#res').innerHTML=h;
  summaries.cable={t:'Cable ও Voltage Drop',lines:[
    'Load '+fi(n(st.power))+' W, '+phase+'-phase'+(vd?', তার '+f(len,1)+' মিটার':''),
    'তার '+size+' mm² ('+(st.mat==='cu'?'তামা':'অ্যালুমিনিয়াম')+'), breaker '+inA+' A, current '+f(ib)+' A'+(vd?', drop '+f(vd.pct)+'%':'')]};
  S._cableOut={power:st.power,phase:phase,pf:pf,size:size};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র ও ধাপ',
    '<span class="mono">I = '+(phase===3?'P / (√3 × 400 × PF)':'P / (230 × PF)')+' = '+f(ib)+' A</span>'+
    '<span class="mono">VD = '+(phase===3?'√3':'2')+' × I × L × ρ / A'+(vd?' = '+f(vd.v)+' V':'')+'</span>'+
    'Size বাছাইয়ের নিয়ম: ampacity check → BNBC ন্যূনতম size (10A → 2.5, 15A → 4, 20A → 6 mm²) → 2.5% drop check; তিনটার মধ্যে বড়টাই final। Ampacity table যাচাই বাকি।')+noticeBox();
}

/* ================= Protection ================= */
var LOAD_TYPES={
 light:['লাইট / ফ্যান','B','সাধারণ লাইটিং সার্কিটে B curve যথেষ্ট'],
 socket:['সাধারণ সকেট','C','মিশ্র load-এ C curve নিরাপদ'],
 ac:['AC','C','কম্প্রেসর চালু হওয়ার ঝাঁকিতে যেন trip না করে'],
 motor:['মোটর / পাম্প','D','Starting current প্রায় 6 গুণ — D curve'],
 geyser:['গিজার / হিটার','B','Resistive load, starting ঝাঁকি নেই'],
 bath:['বাথরুম / ভেজা জায়গা','C','RCBO 30 mA বাধ্যতামূলক ধরা হয়'],
 main:['Main / DB incomer','C','পুরো বাসার main breaker']
};
function pgProtection(){
  var st=S.protection;
  var opts=[['','— load-এর ধরন select করুন —']].concat(Object.keys(LOAD_TYPES).map(function(k){return [k,LOAD_TYPES[k][0]];}));
  return head('MCB / MCCB / RCBO','ধরন select করলেই B/C/D curve নিজে সাজেস্ট হবে।','protection',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>Load-এর তথ্য</h2><p class="hint">নিয়ম একটাই: Ib ≤ In ≤ Iz — load ≤ breaker ≤ তার।</p>'+
  field('Load-এর ধরন','',sel('type',st.type,opts))+
  field('Load','Watt',num('power',st.power,'যেমন 3600'))+
  '<div class="frow">'+field('Phase','',sel('phase',st.phase,[['1','1-phase (230 V)'],['3','3-phase (400 V)']]))+
  field('Power factor','',num('pf',st.pf,'0.9','0.01'))+'</div>'+
  field('বসানো তার','mm²',sel('cable',st.cable,cableOpts('Auto — হিসাবের তার ধরবে')))+'</div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcProtection(){
  var st=S.protection;summaries.protection=null;
  if(!has(st.power)||n(st.power)<=0){$('#res').innerHTML=emptyResult('Load-এর ধরন select করে Watt লিখুন — breaker, curve আর RCBO লাগবে কিনা এখানে আসবে।');$('#extra').innerHTML=noticeBox();return;}
  var pf=n(st.pf);if(pfBad(pf)){$('#res').innerHTML='<div class="checks">'+check('bad','Power factor 0-এর বেশি, 1 বা তার কম হতে হবে।')+'</div>';return;}
  var phase=+st.phase,ib=current(n(st.power),phase,pf),inA=pickBreaker(ib);
  var t=LOAD_TYPES[st.type]||['সাধারণ load','C','ধরন select করলে curve আরও নির্ভুল হবে'];
  var size=st.cable==='auto'?pickCable(ib,inA,NaN,phase,'cu'):+st.cable, iz=ampOf(size,'cu');
  var dev=st.type==='bath'?'RCBO':(inA<=63?'MCB':'MCCB');
  var pole=phase===3?'TPN / 4-pole':'SPN / 2-pole';
  var ok=ib<=inA&&inA<=iz;
  var h='<div class="rlabel">Suggestion</div><div class="big"><span class="amber">'+dev+' '+inA+' A</span> · '+t[1]+' curve</div>'+
    '<div class="bigsmall">'+pole+(st.type==='bath'?' · 30 mA':'')+' — '+t[2]+'</div>';
  h+='<div class="statgrid">'+stat('Current (Ib)',f(ib)+' <small>A</small>')+
    stat('Breaker (In)',inA+' <small>A</small>',1)+
    stat('তার',size+' <small>mm² · '+iz+' A</small>')+
    stat('Earth leakage',st.type==='bath'?'30 <small>mA RCBO</small>':'30 <small>mA RCCB পরামর্শ</small>')+
    (st.type==='motor'||st.type==='ac'?stat('Starting current (প্রায়)',f(ib*(st.type==='motor'?6:5),1)+' <small>A</small>')+
      stat('Curve কেন',t[1]+' <small>curve</small>'):'')+'</div>';
  h+='<div class="checks">'+
    check(ok?'ok':'bad','Ib ≤ In ≤ Iz — '+f(ib)+' ≤ '+inA+' ≤ '+iz+' A',ok?'Breaker তারকে রক্ষা করবে':'তার দুর্বল — মোটা তার নিন, breaker বড় করবেন না')+
    check('warn','Fault current / earth-loop যাচাই বাকি','Breaking capacity (kA) জায়গার fault level দেখে ঠিক করতে হবে')+'</div>';
  h+=racts('protection');
  $('#res').innerHTML=h;
  summaries.protection={t:'Protection',lines:[t[0]+' '+fi(n(st.power))+' W, '+phase+'-phase, current '+f(ib)+' A',
    dev+' '+inA+' A, '+t[1]+' curve, '+pole+', তার '+size+' mm²']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র ও ধাপ',
    '<span class="mono">I = '+(phase===3?'P / (√3 × 400 × PF)':'P / (230 × PF)')+' = '+f(ib)+' A → পরের standard rating '+inA+' A</span>'+
    'B curve 3–5 গুণে, C curve 5–10 গুণে, D curve 10–20 গুণে trip করে। Curve ও RCD মান যাচাই বাকি।')+noticeBox();
}

/* ================= Earthing ================= */
function pgEarthing(){
  var st=S.earthing;
  var opts=[['','— মাটির ধরন select করুন —']].concat(SOILS.map(function(s,i){return [String(i),s[0]];}));
  return head('Earthing','মাটি select করলেই resistivity-র গড় মান আসবে — মাপা মান থাকলে বদলে নিন।','earthing',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>মাটি ও rod</h2><p class="hint">Rod-এর দৈর্ঘ্য মিটারে, মোটা cm-এ।</p>'+
  field('মাটির ধরন','',sel('soil',st.soil,opts))+
  '<div class="frow">'+field('Soil resistivity','Ω·m',num('rho',st.rho,'select করলেই আসবে'))+
  field('Rod সংখ্যা','',num('rods',st.rods,'যেমন 5'))+'</div>'+
  '<div class="frow3">'+field('Rod-এর দৈর্ঘ্য','মিটার',num('length',st.length,'3','0.5'))+
  field('Rod কত মোটা','cm',num('dia',st.dia,'1.6','0.1'))+
  field('লক্ষ্য','Ω',num('target',st.target,'10'))+'</div>'+
  '<p style="font-size:13.5px;color:var(--muted)">Rod-গুলোর মাঝে দূরত্ব অন্তত rod-এর দৈর্ঘ্যের সমান রাখুন। BNBC অনুযায়ী earth rod অন্তত 1.25 cm মোটা।</p></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function rodR(rho,L,dCm){var d=dCm/100;return rho/(2*Math.PI*L)*(Math.log(8*L/d)-1);}
function calcEarthing(){
  var st=S.earthing;summaries.earthing=null;
  if(!has(st.rho)||!has(st.rods)||n(st.rods)<1){$('#res').innerHTML=emptyResult('মাটির ধরন select করে rod সংখ্যা লিখুন।');$('#extra').innerHTML=noticeBox();return;}
  var rho=n(st.rho),L=n(st.length)||3,d=n(st.dia)||1.6,k=Math.round(n(st.rods)),target=n(st.target)||10;
  var one=rodR(rho,L,d);
  function total(m){var eff=m===1?1:Math.max(.55,1-0.07*(m-1));return one/(m*eff);}
  var r=total(k),need=k;while(total(need)>target&&need<60)need++;
  var ok=r<=target;
  var h='<div class="rlabel">'+k+'টি rod-এ earth resistance</div><div class="big"><span class="amber">'+f(r)+' Ω</span></div>'+
    '<div class="bigsmall">লক্ষ্য '+target+' Ω — '+(ok?'Pass':'আরও rod লাগবে')+'</div>';
  h+='<div class="statgrid">'+stat('একটা rod',f(one)+' <small>Ω</small>')+
    stat(k+'টি rod একসঙ্গে',f(r)+' <small>Ω</small>',1)+
    stat('লক্ষ্যে পৌঁছাতে',need+' <small>টি rod</small>')+
    stat('Rod-এর মাঝে দূরত্ব',f(L,1)+' <small>মিটার অন্তত</small>')+'</div>';
  h+='<div class="secttl">Rod বাড়ালে resistance</div>'+[1,2,3,5,8,12].map(function(m){
    return '<div class="bar-row"><span class="nm">'+m+'টি rod'+(m===k?' — আপনারটা':'')+'</span><b>'+f(total(m))+' Ω</b>'+
    '<span class="tr"><span class="fl" style="width:'+Math.min(100,total(m)/one*100)+'%"></span></span></div>';}).join('');
  h+='<div class="checks">'+check(ok?'ok':'bad',f(r)+' Ω '+(ok?'≤':'>')+' লক্ষ্য '+target+' Ω',
      ok?'মেপে নিশ্চিত হয়ে নিন — হিসাব গড় resistivity-র ওপর':'অন্তত '+need+'টি rod, অথবা লম্বা rod / treatment লাগবে')+
    (d<1.25?check('bad','Rod '+d+' cm — BNBC-র ন্যূনতম 1.25 cm-এর কম'):'')+'</div>';
  h+=racts('earthing');
  $('#res').innerHTML=h;
  summaries.earthing={t:'Earthing',lines:['Resistivity '+rho+' Ω·m, rod '+f(L,1)+' মিটার × '+d+' cm, '+k+'টি',
    'Earth resistance প্রায় '+f(r)+' Ω (লক্ষ্য '+target+' Ω)']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র ও ধাপ',
    '<span class="mono">একটা rod: R = ρ/(2πL) × (ln(8L/d) − 1) = '+f(one)+' Ω</span>'+
    'একসঙ্গে অনেক rod-এ পারস্পরিক প্রভাবের জন্য কার্যকারিতা কম ধরা হয়েছে। মাটির resistivity গড় মান — যাচাই বাকি; জায়গায় মেপে নেওয়াই নিয়ম।')+noticeBox();
}

/* ================= Bill ================= */
var PROVIDERS={desco:'DESCO (ঢাকা উত্তর / টঙ্গী / গাজীপুর)',dpdc:'DPDC (ঢাকা দক্ষিণ / নারায়ণগঞ্জ)',
 nesco:'NESCO (রাজশাহী / রংপুর)',bpdb:'BPDB (চট্টগ্রাম / সিলেট / ময়মনসিংহ / কুমিল্লা)',
 breb:'BREB পল্লী বিদ্যুৎ (গ্রাম)',wzpdcl:'WZPDCL (খুলনা / বরিশাল)'};
var BILL_CATS={lta:{n:'LT-A আবাসিক',demand:42},
 ltb:{n:'LT-B সেচ/কৃষি পাম্প',demand:42,rate:6.04},
 ltc1:{n:'LT-C1 ক্ষুদ্র শিল্প',demand:48,rate:12.73},
 ltc2:{n:'LT-C2 নির্মাণ',demand:120,rate:18.09},
 ltd1:{n:'LT-D1 শিক্ষা/ধর্মীয়/হাসপাতাল',demand:60,rate:9.05},
 ltd2:{n:'LT-D2 Street light ও পানির পাম্প',demand:90,rate:11.46},
 ltd3:{n:'LT-D3 EV/battery charging',demand:90,rate:11.36},
 lte:{n:'LT-E বাণিজ্যিক ও অফিস',demand:90,rate:15.36},
 ltt:{n:'LT-T অস্থায়ী',demand:120,rate:23.81}};
function pgBill(){
  var st=S.bill;
  return head('বিদ্যুৎ বিল ক্যালকুলেটর ২০২৬','এলাকা অনুযায়ী বিতরণ সংস্থা বেছে নিন — BERC-র রেট সব সংস্থায় একই, slab ভাগসহ পুরো বিল আসবে।','bill',{back:1})+
  legend()+'<div class="preset">দ্রুত হিসাব: '+[50,100,180,300,500].map(function(u){
    return '<button data-preset="'+u+'">'+u+' unit</button>';}).join('')+'</div>'+
  '<div class="workspace"><div class="card"><h2>ব্যবহার</h2><p class="hint">সূত্র: BERC আদেশ জুন ২০২৬ (যাচাই ১৫ ডিসেম্বর ২০২৬)। সব বিতরণ সংস্থায় একই রেট — এলাকা শুধু সংস্থা চেনার জন্য।</p>'+
  field('বিতরণ সংস্থা (এলাকা)','',sel('provider',st.provider,Object.keys(PROVIDERS).map(function(k){return [k,PROVIDERS[k]];})))+
  field('ক্যাটাগরি','',sel('type',st.type,Object.keys(BILL_CATS).map(function(k){return [k,BILL_CATS[k].n+(BILL_CATS[k].rate?' — ৳'+BILL_CATS[k].rate+'/unit':' — slab অনুযায়ী')];})))+
  '<div class="frow">'+field('ব্যবহার','unit / kWh',num('units',st.units,'যেমন 350'))+
  field('Sanctioned load','kW',num('kw',st.kw,'যেমন 6'))+'</div>'+
  '<div class="frow">'+field('Meter','',sel('meter',st.meter,[['1p','1-phase — ভাড়া ৳40'],['3p','3-phase — ভাড়া ৳250'],['own','নিজের কেনা — ভাড়া নেই']]))+
  field('মিটারের ধরন','',sel('prepaid',st.prepaid,[['no','পোস্টপেইড'],['yes','প্রিপেইড — 0.5% ছাড়']]))+'</div>'+
  field('দেরিতে বিল দেওয়া (late fee)','',sel('late',st.late,[['no','সময়মতো — late fee নেই'],['yes','দেরি হয়েছে — এককালীন 5% late fee']]))+'</div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcBill(){
  var st=S.bill;summaries.bill=null;
  var type=st.type==='res'?'lta':st.type==='com'?'lte':st.type;
  var cat=BILL_CATS[type]||BILL_CATS.lta;
  if(!has(st.units)||n(st.units)<0){$('#res').innerHTML=emptyResult('মাসে কত unit ব্যবহার হয়েছে লিখুন।');$('#extra').innerHTML=noticeBox();return;}
  var u=n(st.units),kw=has(st.kw)?n(st.kw):0,parts=[],energy=0;
  if(cat.rate){energy=u*cat.rate;parts=[[u,cat.rate,energy,cat.n+' flat rate']];}
  else if(u<=50&&u>0){energy=u*4.63;parts=[[u,4.63,energy,'lifeline (50 unit পর্যন্ত)']];}
  else{var prev=0;SLABS.forEach(function(s){
    var take=Math.max(0,Math.min(u,s[0])-prev);
    if(take>0){parts.push([take,s[1],take*s[1],(prev+1)+'–'+(s[0]===Infinity?'এর বেশি':s[0])+' unit']);energy+=take*s[1];}
    prev=s[0];});}
  var demand=kw*cat.demand;
  var rent=st.meter==='1p'?40:st.meter==='3p'?250:0;
  var rebate=st.prepaid==='yes'?(energy+demand+rent)*0.005:0;
  var vat=(energy+demand+rent-rebate)*0.05;
  /* Rust billTotal-এ late fee নেই — base bill Rust/JS দুটোতেই এক, late fee পরে যোগ হয় */
  var base=(window.WW_RUST&&window.WW_RUST.ready)
    ?window.WW_RUST.billTotal(u,kw,rent,st.prepaid==='yes'?1:0,cat.rate||0,cat.demand)
    :energy+demand+rent-rebate+vat;
  var lateFee=st.late==='yes'?base*0.05:0;
  var total=base+lateFee;
  var prov=PROVIDERS[st.provider]||PROVIDERS.desco;
  var h='<div class="rlabel">সর্বমোট প্রদেয় বিল — '+esc(prov.split(' (')[0])+'</div><div class="big bigtotal"><span class="amber">৳'+f(total)+'</span></div>'+
    '<div class="bigsmall">'+fi(u)+' unit'+(kw?' · sanctioned '+kw+' kW':'')+(u?' · গড়ে ৳'+f(total/u)+' / unit':'')+'</div>';
  h+='<div class="secttl">Slab ভাগ</div>'+parts.map(function(p){
    return '<div class="bar-row"><span class="nm">'+esc(p[3])+' — '+fi(p[0])+' unit × ৳'+f(p[1])+'</span><b>৳'+f(p[2])+'</b>'+
    '<span class="tr"><span class="fl" style="width:'+(energy?p[2]/energy*100:0)+'%"></span></span></div>';}).join('');
  h+='<div class="statgrid">'+stat('Energy charge','৳'+f(energy))+
    stat('Demand charge','৳'+f(demand)+'<small> · ৳'+cat.demand+'/kW</small>')+
    stat('Meter rent','৳'+fi(rent))+
    (rebate?stat('প্রিপেইড ছাড় 0.5%','− ৳'+f(rebate)):'')+
    stat('VAT 5%','৳'+f(vat))+
    (lateFee?stat('Late fee 5% (এককালীন)','৳'+f(lateFee),1):'')+'</div>';
  if(type==='lta'&&u>50&&u<=75)h+='<div class="checks">'+check('warn','50 unit পেরোলেই lifeline শেষ','51 unit থেকে প্রথম ধাপ ৳5.26/unit')+'</div>';
  if(type==='lta'&&u>400)h+='<div class="checks">'+check('warn','400 unit পেরোলেই slab-এর দাম প্রায় দেড় গুণ','401–600 unit-এ ৳15.01/unit — AC-র ব্যবহারই এখানে সবচেয়ে বড়')+'</div>';
  h+=racts('bill','<button class="btn" data-act="copybill">'+ic('copy')+'সারাংশ কপি</button>'+
    '<a class="btn" href="mailto:wkazisan@gmail.com?subject=WattWise%20Bill%20Report">✉️ ভুল জানান</a>');
  $('#res').innerHTML=h;
  summaries.bill={t:'বিদ্যুৎ বিল',lines:[prov+', '+cat.n+', '+fi(u)+' unit'+(kw?', sanctioned '+kw+' kW':''),
    'Energy ৳'+f(energy)+' + demand ৳'+f(demand)+' + rent ৳'+fi(rent)+(rebate?' − ছাড় ৳'+f(rebate):'')+' + VAT ৳'+f(vat)+(lateFee?' + late fee ৳'+f(lateFee):'')+' = ৳'+f(total)]};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — slab ও charge',
    '<span class="mono">LT-A: lifeline ৳4.63 · 0–75 ৳5.26 · 76–200 ৳8.50 · 201–300 ৳9.10 · 301–400 ৳9.62 · 401–600 ৳15.01 · 600+ ৳17.35</span>'+
    'LT-B সেচ ৳6.04 (demand ৳42) · LT-C1 ৳12.73 (৳48) · LT-C2 নির্মাণ ৳18.09 (৳120) · LT-D1 ৳9.05 (৳60) · LT-D2 ৳11.46 (৳90) · LT-D3 EV ৳11.36 (৳90) · LT-E ৳15.36 (৳90) · LT-T অস্থায়ী ৳23.81 (৳120)। VAT 5%, প্রিপেইডে 0.5% ছাড়, late fee এককালীন 5%। মিটার ভাড়া: কোম্পানির 1-phase ৳40, 3-phase ৳250, নিজের কেনা হলে ০। সূত্র: BERC আদেশ জুন ২০২৬, যাচাই ১৫ ডিসেম্বর ২০২৬।')+noticeBox();
}

/* ================= PF / PFI ================= */
function pgPf(){
  var st=S.pf;
  return head('PF / PFI Calculator','Power factor কততে তুলতে চান select করুন — capacitor-এর kVAr আর step আসবে।','pf',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>Load ও power factor</h2><p class="hint">PF 0.95-এর নিচে থাকলে প্রতি 0.01 কমের জন্য 0.75% surcharge।</p>'+
  '<div class="frow">'+field('Load','kW',num('kw',st.kw,'যেমন 100'))+
  field('এখনকার PF','',num('pf1',st.pf1,'যেমন 0.8','0.01'))+'</div>'+
  '<div class="frow">'+field('লক্ষ্য PF','',sel('target',st.target,[['0.95','0.95 — surcharge এড়াতে'],['0.98','0.98 — ভালো মান'],['0.99','0.99'],['1','1.00 — unity']]))+
  field('একটা step','kVAr',sel('step',st.step,[['5','5 kVAr'],['10','10 kVAr'],['12.5','12.5 kVAr'],['25','25 kVAr']]))+'</div></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcPf(){
  var st=S.pf;summaries.pf=null;
  if(!has(st.kw)||!has(st.pf1)){ $('#res').innerHTML=emptyResult('Load (kW) আর এখনকার power factor লিখুন।');$('#extra').innerHTML=noticeBox();return;}
  var kw=n(st.kw),p1=n(st.pf1),p2=n(st.target);
  if(pfBad(p1)){$('#res').innerHTML='<div class="checks">'+check('bad','Power factor 0-এর বেশি, 1 বা তার কম হতে হবে।')+'</div>';return;}
  if(p2<=p1){$('#res').innerHTML='<div class="rlabel">ফল</div><div class="checks">'+check('ok','PF এখনই '+p1+' — লক্ষ্য '+p2+'-এর উপরে, capacitor লাগবে না।')+'</div>';$('#extra').innerHTML=noticeBox();return;}
  var qc=kw*(Math.tan(Math.acos(p1))-Math.tan(Math.acos(Math.min(p2,0.9999))));
  var steps=Math.ceil(qc/n(st.step)),bank=steps*n(st.step);
  var i1=kw*1000/(Math.sqrt(3)*400*p1),i2=kw*1000/(Math.sqrt(3)*400*p2);
  var sur=p1<0.95?Math.round((0.95-p1)*100)*0.75:0;
  var h='<div class="rlabel">Capacitor লাগবে</div><div class="big"><span class="amber">'+f(qc,1)+' kVAr</span></div>'+
    '<div class="bigsmall">PF '+p1+' → '+p2+' · বাজারের bank '+f(bank,1)+' kVAr ('+steps+' step × '+st.step+' kVAr)</div>';
  h+='<div class="statgrid">'+stat('PFI bank',f(bank,1)+' <small>kVAr</small>',1)+
    stat('Step',steps+' <small>টি</small>')+
    stat('Current আগে',f(i1,1)+' <small>A</small>')+
    stat('Current পরে',f(i2,1)+' <small>A · '+f((1-i2/i1)*100,1)+'% কম</small>')+
    stat('kVA আগে',f(kw/p1,1)+' <small>kVA</small>')+
    stat('kVA পরে',f(kw/p2,1)+' <small>kVA</small>')+'</div>';
  h+='<div class="checks">'+(sur?check('bad','এখন surcharge প্রায় '+f(sur)+'%','PF 0.95-এর নিচে প্রতি 0.01-এ energy charge-এর 0.75%')
      :check('ok','PF 0.95 বা উপরে — surcharge নেই'))+
    check('warn','হালকা load-এ over-compensation যাচাই করুন','APFC relay দিয়ে step নিজে ওঠানামা করাই নিয়ম')+'</div>';
  h+=racts('pf');
  $('#res').innerHTML=h;
  summaries.pf={t:'PF / PFI',lines:[kw+' kW, PF '+p1+' → '+p2,
    'Capacitor '+f(qc,1)+' kVAr — bank '+f(bank,1)+' kVAr, '+steps+' step; current '+f(i1,1)+' A → '+f(i2,1)+' A']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র',
    '<span class="mono">Qc = kW × (tanθ₁ − tanθ₂) = '+kw+' × ('+f(Math.tan(Math.acos(p1)),3)+' − '+f(Math.tan(Math.acos(Math.min(p2,0.9999))),3)+') = '+f(qc,1)+' kVAr</span>'+
    'Surcharge-এর নিয়ম BERC order থেকে যাচাই বাকি।')+noticeBox();
}

/* ================= Transformer ================= */
function pgXfmr(){
  var st=S.xfmr;
  return head('Transformer','Load দিলে standard kVA, HT/LT current আর substation লাগবে কিনা।','xfmr',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>Load</h2><p class="hint">BNBC: 50 kW-এর বেশি হলে নিজস্ব substation।</p>'+
  field('Demand load','kW',num('kw',st.kw,'যেমন 80'))+
  '<div class="frow3">'+field('Power factor','',num('pf',st.pf,'0.9','0.01'))+
  field('ভবিষ্যৎ margin','%',num('margin',st.margin,'25'))+
  field('HT voltage','kV',sel('ht',st.ht,[['11','11 kV (MT)'],['33','33 kV (HT)']]))+'</div></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcXfmr(){
  var st=S.xfmr;summaries.xfmr=null;
  if(!has(st.kw)||n(st.kw)<=0){$('#res').innerHTML=emptyResult('Demand load kW-তে লিখুন।');$('#extra').innerHTML=noticeBox();return;}
  var kw=n(st.kw),pf=n(st.pf);if(pfBad(pf)){$('#res').innerHTML='<div class="checks">'+check('bad','Power factor 0-এর বেশি, 1 বা তার কম হতে হবে।')+'</div>';return;}
  var need=kw/pf*(1+(n(st.margin)||0)/100);
  var std=[25,50,63,100,160,200,250,315,400,500,630,800,1000,1250,1500,2000,2500];
  var kva=std.filter(function(s){return s>=need;})[0]||2500;
  var loading=kw/pf/kva*100, ht=n(st.ht);
  var iHT=kva/(Math.sqrt(3)*ht), iLT=kva*1000/(Math.sqrt(3)*400);
  var h='<div class="rlabel">Standard transformer</div><div class="big"><span class="amber">'+kva+' kVA</span></div>'+
    '<div class="bigsmall">'+ht+' kV / 400 V · এখন loading '+f(loading,1)+'%</div>';
  h+='<div class="statgrid">'+stat('দরকার (margin সহ)',f(need,1)+' <small>kVA</small>')+
    stat('বাছাই করা',kva+' <small>kVA</small>',1)+
    stat('HT current',f(iHT,1)+' <small>A</small>')+
    stat('LT current',fi(iLT)+' <small>A</small>')+
    stat('Loading',f(loading,1)+' <small>%</small>')+
    stat('খালি ক্ষমতা',f(kva-kw/pf,1)+' <small>kVA</small>')+'</div>';
  h+='<div class="gauge"><div class="gl"><span>Loading '+f(loading,1)+'%</span><span>BNBC load factor 80%</span></div>'+
    '<div class="track"><div class="fill'+(loading>80?' bad':'')+'" style="width:'+Math.min(100,loading)+'%"></div></div></div>';
  h+='<div class="checks">'+
    (kw>50?check('warn','50 kW-এর বেশি — নিজস্ব substation লাগবে','BNBC 2020 Part 8')
          :check('ok','50 kW বা কম — LT সংযোগেই হতে পারে','3-phase LT সর্বোচ্চ 80 kW'))+
    check(loading<=80?'ok':'bad','Loading '+f(loading,1)+'% '+(loading<=80?'≤':'>')+' 80%')+'</div>';
  h+=racts('xfmr');
  $('#res').innerHTML=h;
  summaries.xfmr={t:'Transformer',lines:[kw+' kW, PF '+pf+', margin '+st.margin+'%',
    kva+' kVA ('+ht+' kV/400 V), loading '+f(loading,1)+'%, HT '+f(iHT,1)+' A, LT '+fi(iLT)+' A']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র',
    '<span class="mono">kVA = kW/PF × (1+margin) = '+f(need,1)+' → পরের standard '+kva+' kVA</span>'+
    '<span class="mono">I = kVA × 1000 / (√3 × V)</span>Standard rating-এর তালিকা যাচাই বাকি।')+noticeBox();
}

/* ================= DESCO ================= */
function pgDesco(){
  var st=S.desco;
  return head('DESCO Sanctioned Load','Flat-এর মাপ দিলে DESCO নীতিমালা অনুযায়ী ন্যূনতম sanctioned load।','desco',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>Flat ও ভবন</h2><p class="hint">একটা flat-এর জন্য শুধু sq ft দিলেই হবে; পুরো ভবন হলে flat, তলা আর lift-ও দিন।</p>'+
  field('Flat-এর মাপ','sq ft',num('sqft',st.sqft,'যেমন 1200'))+
  '<div class="frow3">'+field('Flat সংখ্যা','',num('flats',st.flats,'1'))+
  field('তলা','',num('floors',st.floors,'যেমন 8'))+
  field('Lift আছে?','',sel('lift',st.lift,[['no','না'],['yes','হ্যাঁ']]))+'</div></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcDesco(){
  var st=S.desco;summaries.desco=null;
  if(!has(st.sqft)||n(st.sqft)<=0){$('#res').innerHTML=emptyResult('Flat-এর মাপ sq ft-এ লিখুন।');$('#extra').innerHTML=noticeBox();return;}
  var sq=n(st.sqft),per=DESCO_TABLE.filter(function(t){return sq<=t[0];})[0][1];
  var flats=Math.max(1,Math.round(n(st.flats)||1)),floors=n(st.floors);
  var common=st.lift==='yes'?(floors>10?16:floors>=7?12:8):0;
  var total=per*flats+common;
  var cls=total<=80?'LT (400 V)':total<=5000?'MT (11 kV)':'HT (33 kV)';
  var demandPerFlat=per*42; /* BERC LT-A demand ৳42/kW/month, জুন ২০২৬ */
  var supply=per<=7.5?'1-phase 230V (≤7.5 kW)':per<=80?'3-phase LT 400V (8–80 kW)':'MT 11 kV (>80 kW)';
  var h='<div class="rlabel">প্রতি flat-এ ন্যূনতম sanctioned load</div><div class="big"><span class="amber">'+per+' kW</span></div>'+
    '<div class="bigsmall">'+fi(sq)+' sq ft · '+supply+' · বেশি চাইলে চাহিদা অনুযায়ী নেওয়া যায়</div>';
  h+='<div class="statgrid">'+stat('প্রতি flat',per+' <small>kW</small>',1)+
    stat('সরবরাহের ধরন',supply)+
    stat('Demand charge / flat','৳'+fi(demandPerFlat)+'<small> /মাস · ৳42/kW</small>',1)+
    stat('Demand VATসহ','৳'+f(demandPerFlat*1.05)+'<small> /মাস</small>')+
    (flats>1||common?stat(flats+'টি flat মিলে',fi(per*flats)+' <small>kW</small>')+
      stat('Common / lift load',common+' <small>kW</small>')+
      stat('ভবনের মোট',fi(total)+' <small>kW</small>',1)+stat('সরবরাহ শ্রেণি',cls)+
      stat('ভবনের demand charge','৳'+fi(total*42)+'<small> /মাস (LT-A হারে)</small>',1):'')+'</div>';
  h+='<div class="secttl">সরবরাহের সীমা (supply threshold)</div><div class="statgrid" style="margin-top:0">'+
    stat('1-phase 230V','≤ 7.5 <small>kW</small>')+stat('3-phase LT 400V','8–80 <small>kW</small>')+
    stat('MT 11 kV','> 80 <small>kW</small>')+stat('নিজস্ব substation','> 50 <small>kW হলে (BNBC)</small>')+'</div>';
  h+='<div class="secttl">DESCO-র ছক</div><div class="statgrid" style="margin-top:0">'+
    DESCO_TABLE.map(function(t,i){
      var lo=i===0?'700 পর্যন্ত':(DESCO_TABLE[i-1][0]+1)+'–'+(t[0]===Infinity?'এর বেশি':t[0]);
      return stat(lo+' sq ft',t[1]+' <small>kW</small>',t[1]===per?1:0);}).join('')+'</div>';
  if(total>50&&(flats>1||common))h+='<div class="checks">'+check('warn','ভবনের মোট 50 kW-এর বেশি — substation-এর জায়গা রাখতে হবে','BNBC 2020 Part 8')+'</div>';
  h+=racts('desco');
  $('#res').innerHTML=h;
  summaries.desco={t:'DESCO Sanctioned Load',lines:[fi(sq)+' sq ft flat → ন্যূনতম '+per+' kW, '+supply+', demand charge ৳'+fi(demandPerFlat)+'/মাস (৳42/kW, BERC জুন ২০২৬)',
    (flats>1||common)?flats+'টি flat + common '+common+' kW = মোট '+fi(total)+' kW, '+cls+', demand ৳'+fi(total*42)+'/মাস':supply]};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — নীতিমালা',
    'DESCO লোড নির্ধারণ নীতিমালা ২০২১: flat-এর মাপ অনুযায়ী ন্যূনতম load; তলা অনুযায়ী lift/common load (6 তলা পর্যন্ত 8 kW, 7–10 তলা 12 kW, 10-এর বেশি 16 kW); socket load-এ diversity 0.20। সরবরাহ সীমা: 1-phase ≤7.5 kW, 3-phase LT 8–80 kW, MT 11 kV >80 kW। Demand charge BERC LT-A ৳42/kW/মাস (জুন ২০২৬) — sanctioned load বাড়লেই প্রতি kW-তে মাসে +৳42, ব্যবহার না বাড়লেও। অন্য বিতরণ কোম্পানির ছক আলাদা হতে পারে।')+noticeBox();
}

/* ================= বাসা Layout ও DB ================= */
function wallSVG(){
  var items=[['DB বক্স',165,86,'var(--navy)','#f5b301',44,58],['সুইচ',120,168,'var(--card)','var(--teal)',38,24],
    ['সকেট',30,238,'var(--card)','var(--teal)',30,20],['রান্নাঘর',110,312,'var(--card)','var(--amber-ink)',38,22],
    ['AC পয়েন্ট',200,398,'var(--card)','var(--teal)',34,22]];
  var s='<svg class="wall" viewBox="0 0 470 352" role="img" aria-label="দেয়ালে সুইচ, সকেট, DB বক্স ও AC পয়েন্টের উচ্চতা cm-এ">';
  s+='<rect x="34" y="18" width="428" height="300" rx="6" fill="var(--card2)" stroke="var(--line)"/>';
  [0,100,200,300].forEach(function(c){var y=318-c;
    s+='<line x1="34" y1="'+y+'" x2="462" y2="'+y+'" stroke="var(--line)" stroke-dasharray="3 5"/>'+
       '<text x="30" y="'+(y+4)+'" text-anchor="end" font-size="12" fill="var(--muted)">'+c+'</text>';});
  s+='<line x1="20" y1="318" x2="466" y2="318" stroke="var(--muted)" stroke-width="3"/>';
  s+='<text x="30" y="340" text-anchor="end" font-size="12" fill="var(--muted)">cm</text>';
  items.forEach(function(it){
    var y=318-it[1];
    s+='<line x1="'+it[2]+'" y1="'+y+'" x2="'+it[2]+'" y2="318" stroke="var(--amber)" stroke-width="1.6" stroke-dasharray="4 4"/>';
    s+='<rect x="'+(it[2]-it[5]/2)+'" y="'+(y-it[6]/2)+'" width="'+it[5]+'" height="'+it[6]+'" rx="5" fill="'+it[3]+'" stroke="'+it[4]+'" stroke-width="2"/>';
    s+='<circle cx="'+it[2]+'" cy="'+y+'" r="3" fill="'+it[4]+'"/>';
    s+='<text x="'+it[2]+'" y="'+(y-it[6]/2-8)+'" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">'+it[0]+'</text>';
    s+='<text x="'+(it[2]+7)+'" y="'+(318-6)+'" font-size="13.5" font-weight="700" fill="var(--amber-ink)">'+it[1]+' cm</text>';
  });
  return s+'</svg>';
}
function pgLayout(){
  var st=S.layout,room=ROOMS[st.room];
  return head('বাসা Layout ও DB বক্স','ঘর select করলে point-এর তালিকা আসবে; circuit দিলে DB কত way আর main breaker কত amp।','layout',{back:1})+
  legend()+'<div class="workspace"><div style="display:flex;flex-direction:column;gap:16px">'+
  '<div class="card"><h2>ঘর অনুযায়ী point</h2><p class="hint">উচ্চতা সব cm-এ, মেঝে থেকে।</p>'+
  field('ঘর','',sel('room',st.room,Object.keys(ROOMS).map(function(k){return [k,ROOMS[k].n];})))+
  '<div class="pts">'+room.pts.map(function(p){
    return '<div class="pt"><div><b>'+esc(p[0])+'</b>'+(p[1]?'<small>'+esc(p[1])+'</small>':'')+'</div>'+
      (p[2]?'<span class="h">'+p[2]+' cm<small style="color:var(--muted);font-weight:500">'+f(p[2]/100)+' মিটার</small></span>':'')+'</div>';
  }).join('')+'</div></div>'+
  '<div class="card"><h2>DB বক্সের হিসাব</h2><p class="hint">কয়টা circuit হবে লিখুন — spare জায়গাসহ way বের হবে।</p>'+
  '<div class="frow">'+field('লাইট / ফ্যান circuit','',num('light',st.light,'যেমন 4'))+
  field('সকেট circuit','',num('socket',st.socket,'যেমন 4'))+'</div>'+
  '<div class="frow">'+field('AC circuit','',num('ac',st.ac,'যেমন 2'))+
  field('গিজার / ভারী load','',num('heavy',st.heavy,'যেমন 1'))+'</div>'+
  '<div class="frow3">'+field('মোট load','kW',num('kw',st.kw,'যেমন 6'))+
  field('Spare','%',num('spare',st.spare,'25'))+
  field('Phase','',sel('phase',st.phase,[['auto','Auto'],['1','1-phase'],['3','3-phase']]))+'</div></div></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>'+
  '<div class="card" style="margin-top:18px"><h2>দেয়ালে কোনটা কত উপরে</h2><p class="hint">মেঝে থেকে cm-এ — এই উচ্চতাগুলো প্রচলিত মান, অফিসিয়াল যাচাই বাকি।</p>'+
  '<div class="workspace"><div>'+wallSVG()+'</div>'+
  '<div class="pts">'+HEIGHTS.map(function(h){
    return '<div class="pt"><div><b>'+h[0]+'</b><small>'+h[2]+'</small></div><span class="h">'+h[1]+' cm<small style="color:var(--muted);font-weight:500">'+f(h[1]/100)+' মিটার</small></span></div>';
  }).join('')+'</div></div></div>';
}
function calcLayout(){
  var st=S.layout;summaries.layout=null;
  var c={light:Math.max(0,Math.round(n(st.light)||0)),socket:Math.max(0,Math.round(n(st.socket)||0)),
         ac:Math.max(0,Math.round(n(st.ac)||0)),heavy:Math.max(0,Math.round(n(st.heavy)||0))};
  var total=c.light+c.socket+c.ac+c.heavy;
  if(!total){$('#res').innerHTML=emptyResult('Circuit সংখ্যা লিখুন — DB বক্সের ছবিসহ কত way লাগবে এখানে আসবে।');$('#extra').innerHTML=noticeBox();return;}
  var spare=has(st.spare)?n(st.spare):25, ways=dbWays(total,spare);
  var kw=n(st.kw),phase=st.phase==='auto'?((kw||0)<=7.5?1:3):+st.phase;
  var ib=has(st.kw)&&kw>0?current(kw*1000,phase,0.9):NaN;
  var main=isFinite(ib)?pickBreaker(ib):NaN;
  var slots=[];
  ['light','socket','ac','heavy'].forEach(function(k){for(var i=0;i<c[k];i++)slots.push(k);});
  while(slots.length<ways)slots.push('');
  var h='<div class="rlabel">DB বক্স</div><div class="big"><span class="amber">'+ways+'-way DB</span>'+
    (isFinite(main)?' · main '+main+' A':'')+'</div>'+
    '<div class="bigsmall">'+total+'টি circuit + '+spare+'% spare · '+(ways-total)+'টি জায়গা খালি থাকবে · বক্সের মাঝখান মেঝে থেকে 165 cm</div>';
  h+='<div class="dbbox" style="margin-top:16px;background:var(--result-card);border-color:var(--result-line)">'+
    '<div style="display:flex;gap:8px;align-items:center;font-size:13.5px;color:var(--result-muted)">'+
    '<span class="slot main" style="width:52px;min-height:38px;aspect-ratio:auto"></span>'+
    '<span>Main breaker '+(isFinite(main)?main+' A · '+phase+'-phase':'— মোট load (kW) লিখুন')+' + RCCB 30 mA</span></div>'+
    '<div class="dbgrid">'+slots.slice(0,ways).map(function(s){return '<span class="slot '+s+'"></span>';}).join('')+'</div>'+
    '<div class="dblegend" style="color:var(--result-muted)">'+
    [['#f5b301','লাইট/ফ্যান '+c.light],['#5b93d6','সকেট '+c.socket],['#2db3bf','AC '+c.ac],['#ff7a6b','ভারী '+c.heavy],['#7e97b8','খালি '+(ways-total)]]
      .map(function(l){return '<span><span class="sw" style="background:'+l[0]+';border:0"></span>'+l[1]+'</span>';}).join('')+'</div></div>';
  h+='<div class="statgrid">'+stat('মোট circuit',total+' <small>টি</small>')+
    stat('DB size',ways+' <small>way</small>',1)+
    (isFinite(main)?stat('Main breaker',main+' <small>A · '+phase+'-phase</small>',1)+stat('Load current',f(ib)+' <small>A</small>')
                   :stat('Main breaker','<small>মোট load kW-তে লিখুন</small>')+stat('Spare',spare+' <small>%</small>'))+'</div>';
  h+='<div class="checks">'+
    check('ok','প্রতিটা AC আর গিজারে আলাদা circuit','Socket circuit-এ BNBC অনুযায়ী সর্বোচ্চ 3টি socket')+
    check('warn','বাথরুমের circuit-এ RCBO 30 mA রাখুন')+'</div>';
  h+=racts('layout');
  $('#res').innerHTML=h;
  summaries.layout={t:'বাসা Layout ও DB',lines:[
    'Circuit: লাইট/ফ্যান '+c.light+', সকেট '+c.socket+', AC '+c.ac+', ভারী '+c.heavy+' = '+total+'টি',
    ways+'-way DB'+(isFinite(main)?', main breaker '+main+' A ('+phase+'-phase)':'')+', DB-র মাঝখান মেঝে থেকে 165 cm',
    'উচ্চতা: সুইচ 120 cm, সকেট 30 cm, রান্নাঘরের সকেট 110 cm, AC পয়েন্ট 200 cm']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল',
    '<span class="mono">Way = '+total+' circuit × (1 + '+spare+'%) → পরের standard size '+ways+'-way</span>'+
    'উচ্চতাগুলো প্রচলিত মান — অফিসিয়াল যাচাই বাকি। BNBC থেকে নিশ্চিত: socket circuit-এ সর্বোচ্চ 3টি socket, branch-এ 20% spare, লাইট/ফ্যান point-এ অন্তত 1.5 mm²।')+noticeBox();
}

/* ================= Basic Tools ================= */
var BASIC={
 kwA3:{n:'kW → Ampere (3-phase, 400 V)',f:[['a','Load','kW','যেমন 10'],['b','Power factor','','0.9']],
   c:function(s){var i=n(s.a)*1000/(Math.sqrt(3)*400*n(s.b));return [f(i)+' A','I = kW×1000 / (√3 × 400 × PF)',[['kVA',f(n(s.a)/n(s.b))+' kVA'],['পরের breaker',pickBreaker(i)+' A']]];}},
 kwA1:{n:'Watt → Ampere (1-phase, 230 V)',f:[['a','Load','Watt','যেমন 2000'],['b','Power factor','','0.9']],
   c:function(s){var i=n(s.a)/(230*n(s.b));return [f(i)+' A','I = P / (230 × PF)',[['পরের MCB',pickBreaker(i)+' A'],['kW',f(n(s.a)/1000)+' kW']]];}},
 hp:{n:'HP → kW ও Ampere',f:[['a','মোটর','HP','যেমন 5'],['b','দক্ষতা (η)','','0.85']],
   c:function(s){var kw=n(s.a)*0.746,inp=kw/(n(s.b)||0.85),i=inp*1000/(Math.sqrt(3)*400*0.85);
     return [f(kw)+' kW','1 HP = 0.746 kW · input = output / η',[['Input',f(inp)+' kW'],['Current (3φ, PF 0.85)',f(i)+' A'],['Starting (প্রায় 6 গুণ)',f(i*6,1)+' A']]];}},
 ohm:{n:'Ohm-এর সূত্র (V = I × R)',f:[['a','Current','A','যেমন 10'],['b','Resistance','Ω','যেমন 23']],
   c:function(s){return [f(n(s.a)*n(s.b))+' V','V = I × R · P = I²R',[['Power',f(n(s.a)*n(s.a)*n(s.b))+' W']]];}},
 kva:{n:'kW → kVA',f:[['a','Load','kW','যেমন 80'],['b','Power factor','','0.9']],
   c:function(s){return [f(n(s.a)/n(s.b))+' kVA','kVA = kW / PF',[['kVAr',f(n(s.a)*Math.tan(Math.acos(Math.min(n(s.b),1))))+' kVAr']]];}},
 kwh:{n:'Unit (kWh) হিসাব',f:[['a','Load','Watt','যেমন 1500'],['b','রোজ কত ঘণ্টা','','6']],
   c:function(s){var d=n(s.a)*n(s.b)/1000;return [f(d)+' unit / দিন','kWh = Watt × ঘণ্টা / 1000',[['মাসে (30 দিন)',f(d*30,1)+' unit']]];}},
 cap:{n:'ফ্যানের capacitor',f:[['a','ফ্যান','Watt','যেমন 75'],['b','Voltage','V','230']],
   c:function(s){var uf=n(s.a)*0.033;return [f(uf,1)+' µF (প্রায়)','প্রচলিত আন্দাজ — ফ্যানের nameplate দেখে নিন',[['বাজারের কাছের মান',(uf<2.75?'2.5':uf<3.25?'3.0':'3.5')+' µF']]];}}
};
function pgBasic(){
  var st=S.basic,t=BASIC[st.type];
  return head('Basic Tools','হিসাবের ধরন select করুন — ঘরগুলো সেই অনুযায়ী বদলে যাবে।','basic',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>ছোট হিসাব</h2><p class="hint">রোজকার রূপান্তর — kW, Ampere, HP, unit।</p>'+
  field('হিসাবের ধরন','',sel('type',st.type,Object.keys(BASIC).map(function(k){return [k,BASIC[k].n];})))+
  '<div class="frow">'+t.f.map(function(x){return field(x[1],x[2],num(x[0],st[x[0]],x[3],'any'));}).join('')+'</div></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcBasic(){
  var st=S.basic,t=BASIC[st.type];summaries.basic=null;
  if(!has(st.a)||!has(st.b)||n(st.b)===0){$('#res').innerHTML=emptyResult('মান বসালেই ফল এখানে আসবে।');$('#extra').innerHTML=noticeBox();return;}
  var r=t.c(st);
  $('#res').innerHTML='<div class="rlabel">'+esc(t.n)+'</div><div class="big"><span class="amber">'+r[0]+'</span></div>'+
    '<div class="statgrid">'+r[2].map(function(x){return stat(x[0],x[1]);}).join('')+'</div>'+racts('basic');
  summaries.basic={t:'Basic Tools — '+t.n,lines:[t.f.map(function(x){return x[1]+' '+st[x[0]]+(x[2]?' '+x[2]:'');}).join(', ')+' → '+r[0]]};
  $('#extra').innerHTML=stepsBox('সূত্র','<span class="mono">'+esc(r[1])+'</span>')+noticeBox();
}

/* ================= Report ================= */
function pgReport(){
  var h=head('Report','যে calculator থেকে “Report-এ যোগ” চেপেছেন, সব এখানে এক জায়গায়।','report');
  if(!report.length)return h+'<div class="card" style="text-align:center;padding:38px 20px">'+
    '<div style="color:var(--amber-ink)">'+ic('file')+'</div><h2 style="margin:10px 0 6px">এখনো কিছু যোগ হয়নি</h2>'+
    '<p style="color:var(--muted);margin-bottom:18px">Load থেকে শুরু করুন — ফল এলে “Report-এ যোগ” চাপলেই এখানে জমবে। আগের export থাকলে নিচে import করুন।</p>'+
    '<button class="btn primary" data-go="load">'+ic('bolt')+'Load Calculator খুলুন</button></div>'+exportCard();
  h+=report.map(function(r,i){
    return '<div class="repitem"><h3>'+ic(TOOLS[r.pg]?TOOLS[r.pg].i:'bolt')+'<span style="flex:1">'+esc(r.t)+'</span>'+
      '<button class="btn small no-print" data-go="'+r.pg+'">আবার খুলুন</button>'+
      '<button class="iconbtn no-print" data-act="delrep" data-i="'+i+'" aria-label="Report থেকে বাদ দিন" style="height:38px">'+ic('x')+'</button></h3>'+
      '<ul>'+r.lines.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul></div>';
  }).join('');
  h+=exportCard()+'<div style="margin-top:16px">'+noticeBox()+'</div>';
  return h;
}
function reportText(){
  return 'WattWise — হিসাবের Report\n'+'='.repeat(30)+'\n\n'+report.map(function(r){
    return r.t+'\n'+r.lines.map(function(l){return '  • '+l;}).join('\n');}).join('\n\n')+
    '\n\nপ্রাথমিক নকশা সহায়ক হিসাব। “যাচাই বাকি” মান অফিসিয়াল সূত্রে মেলানো হয়নি — চূড়ান্ত অনুমোদন লাইসেন্সপ্রাপ্ত প্রকৌশলীর।\n';
}


/* ================= export / import =================
   হিসাবের data নামানো (JSON/CSV/TXT/Print) আর আগের JSON থেকে ফিরিয়ে আনা।
   JSON-এ সব calculator-এর input (registry moduleসহ), report আর summary থাকে —
   import করলে হুবহু আগের অবস্থা ফিরে আসে, data হারায় না। */
function exportStamp(d){
  d=d||new Date();
  function p2(x){return String(x).padStart(2,'0');}
  return d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'-'+p2(d.getHours())+p2(d.getMinutes());
}
function deepCopy(o){return JSON.parse(JSON.stringify(o));}
function buildExportData(now){
  var inputs={};
  Object.keys(S).forEach(function(k){if(k.charAt(0)!=='_')inputs[k]=deepCopy(S[k]);});
  var sums={};
  Object.keys(summaries).forEach(function(k){if(summaries[k])sums[k]=deepCopy(summaries[k]);});
  return {app:'WattWise',kind:'wattwise-export',version:1,
    exportedAt:(now||new Date()).toISOString(),
    report:deepCopy(report),inputs:inputs,summaries:sums};
}
function exportJSONText(){return JSON.stringify(buildExportData(),null,2);}
function csvCell(v){
  v=String(v==null?'':v);
  return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;
}
function exportCSVText(){
  var rows=[['Calculator','বিবরণ']];
  report.forEach(function(r){(r.lines||[]).forEach(function(l){rows.push([r.t,l]);});});
  /* BOM: Excel-এ Bangla ঠিক দেখানোর জন্য */
  return '\uFEFF'+rows.map(function(r){return r.map(csvCell).join(',');}).join('\r\n')+'\r\n';
}
function parseImport(text){
  var d;
  try{d=JSON.parse(text);}catch(e){throw new Error('ফাইলটা পড়া যায়নি — WattWise-এর JSON export ফাইল বেছে নিন।');}
  if(!d||typeof d!=='object'||d.kind!=='wattwise-export'||!d.inputs||typeof d.inputs!=='object'||Array.isArray(d.inputs))
    throw new Error('এটা WattWise export ফাইল নয় — আগের নামানো JSON ফাইলটা বেছে নিন।');
  if(!Array.isArray(d.report))d.report=[];
  d.report=d.report.filter(function(r){return r&&typeof r.t==='string'&&Array.isArray(r.lines);})
    .map(function(r){return {pg:String(r.pg||''),t:r.t,lines:r.lines.map(String)};});
  if(!d.summaries||typeof d.summaries!=='object'||Array.isArray(d.summaries))d.summaries={};
  return d;
}
function applyImport(d){
  var base=defaults(),next={};
  Object.keys(base).forEach(function(k){
    next[k]=(d.inputs[k]&&typeof d.inputs[k]==='object'&&!Array.isArray(d.inputs[k]))
      ?Object.assign({},base[k],deepCopy(d.inputs[k])):base[k];
  });
  /* ভবিষ্যতের/অচেনা module-এর input-ও রেখে দেওয়া হয় */
  Object.keys(d.inputs).forEach(function(k){
    if(!(k in next)&&k.charAt(0)!=='_'&&d.inputs[k]&&typeof d.inputs[k]==='object')
      next[k]=deepCopy(d.inputs[k]);
  });
  S=next;
  report=deepCopy(d.report);
  summaries={};
  Object.keys(d.summaries).forEach(function(k){
    var v=d.summaries[k];
    if(v&&typeof v.t==='string'&&Array.isArray(v.lines))
      summaries[k]={t:v.t,lines:v.lines.map(String)};
  });
  applyTheme();
}
function downloadFile(name,content,type){
  var blob=new Blob([content],{type:type});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
}
function exportCard(){
  return '<div class="card no-print" style="margin-top:16px"><h2>Data export / import</h2>'+
    '<p class="hint">সব হিসাবের data নামিয়ে রাখুন — JSON ফাইলটা পরে import করলে input আর report হুবহু ফিরে আসবে। CSV Excel/Google Sheet-এ খুলবে।</p>'+
    '<div style="display:flex;gap:9px;flex-wrap:wrap">'+
    '<button class="btn primary" data-act="expjson">'+ic('download')+'JSON export</button>'+
    '<button class="btn" data-act="expcsv">'+ic('download')+'CSV export</button>'+
    '<button class="btn" data-act="dlreport">'+ic('download')+'TXT report</button>'+
    '<button class="btn" data-act="printreport">'+ic('print')+'Print / PDF</button>'+
    '<button class="btn" data-act="copyreport">'+ic('copy')+'লেখা copy করুন</button>'+
    '<button class="btn navy" data-act="importreport">'+ic('upload')+'JSON import</button>'+
    '<input type="file" id="importfile" accept=".json,application/json" hidden aria-label="WattWise JSON export ফাইল বেছে নিন">'+
    '</div></div>';
}

/* ================= Reference ================= */
function pgReference(){
  var q=S.reference.q.trim().toLowerCase();
  var apps=APPLIANCES.filter(function(a){return !q||(a[0]+' '+a[2]).toLowerCase().indexOf(q)>-1;});
  var h=head('Reference','কোন মান কোথা থেকে এসেছে, আর কোনটা এখনো যাচাই বাকি — সব খোলামেলা।','reference');
  h+='<div class="card"><h2>BNBC 2020 থেকে নিশ্চিত</h2><p class="hint">Part 8, অফিসিয়াল gazette থেকে পড়া।</p><div class="pts">'+
    [['Voltage drop-এর সীমা','2.5%','§1.3.9.2'],['ন্যূনতম তার','10A → 2.5 · 15A → 4 · 20A → 6 mm²','লাইট/ফ্যান point-এ অন্তত 1.5 mm²'],
     ['ফ্যান / inductive load','1.65 factor','§1.3.2.4'],['Socket circuit','সর্বোচ্চ 3টি socket','Branch-এ 20% spare'],
     ['Substation','50 kW-এর বেশি হলে','Load factor 80%'],['Earth rod','অন্তত 1.25 cm মোটা',''],
     ['LT সংযোগ','1-phase 7.5 kW · 3-phase 80 kW পর্যন্ত','230 / 400 V']]
    .map(function(r){return '<div class="pt"><div><b>'+r[0]+'</b>'+(r[2]?'<small>'+r[2]+'</small>':'')+'</div><span class="h" style="white-space:normal">'+r[1]+'</span></div>';}).join('')+'</div></div>';
  h+='<div class="searchbar" style="margin-top:20px">'+ic('search')+'<input type="text" id="rq" placeholder="যন্ত্র খুঁজুন…" value="'+esc(S.reference.q)+'" aria-label="যন্ত্র খুঁজুন"></div>';
  h+='<div class="workspace"><div class="card"><h2>যন্ত্রের গড় watt</h2><p class="hint">Load Calculator-এ select করলে এই মানই আসে।</p>'+
    (apps.length?'<table class="tbl"><tr><th>যন্ত্র</th><th>উৎস</th><th class="num">Watt</th></tr>'+
      apps.map(function(a){return '<tr><td>'+esc(a[0])+'</td><td style="color:var(--muted);font-size:13px">'+esc(a[2])+'</td><td class="num">'+(a[1]||'—')+'</td></tr>';}).join('')+'</table>'
      :'<p style="color:var(--muted)">কিছু পাওয়া যায়নি — উপরের <b>মুছুন</b> চাপুন।</p>')+'</div>'+
    '<div style="display:flex;flex-direction:column;gap:16px">'+
    '<div class="card"><h2>তারের ক্ষমতা (ampacity)</h2><p class="hint">তামা, conduit-এ PVC — <b>table যাচাই বাকি</b>।</p>'+
    '<table class="tbl"><tr><th>Size</th><th class="num">তামা</th><th class="num">অ্যালুমিনিয়াম</th></tr>'+
    CABLES.map(function(c){return '<tr><td>'+c[0]+' mm²</td><td class="num">'+c[1]+' A</td><td class="num">'+ampOf(c[0],'al')+' A</td></tr>';}).join('')+'</table></div>'+
    '<div class="card"><h2>Note-এর cable table (17 Dec 2026)</h2><p class="hint">Zisan-এর হাতে লেখা note থেকে হুবহু তোলা। <b>Installation condition লেখা নেই</b> বলে এই মান হিসাবের table-এ বসানো হয়নি — হিসাব উপরের IEC-ভিত্তিক মানেই হয়, যেটা রক্ষণশীল। 25 mm²-এর breaker 86 A standard rating নয় (লেখা যেমন আছে তেমনই রাখা), 128/156 mm²-ও note-এর লেখা অনুযায়ী।</p>'+
    '<table class="tbl"><tr><th>Cable</th><th class="num">Note: max current</th><th class="num">Note: breaker</th><th class="num">WattWise হিসাব</th></tr>'+
    [[0.5,5,'—'],[0.75,7.5,'—'],[1,10,'—'],[1.5,14,10],[2,20,'—'],[2.5,22,20],[6,33,32],[10,58,50],[16,77,63],[25,102,86],[35,125,100],[50,150,125],[70,192,160],[95,230,200],[128,267,250],[156,290,250]]
    .map(function(r){var w=null;for(var i=0;i<CABLES.length;i++)if(CABLES[i][0]===r[0])w=CABLES[i][1];
      return '<tr><td>'+r[0]+' mm²</td><td class="num">'+r[1]+' A</td><td class="num">'+(r[2]==='—'?'—':r[2]+' A')+'</td><td class="num">'+(w?w+' A':'—')+'</td></tr>';}).join('')+
    '</table><p style="font-size:13.5px;color:var(--muted);margin-top:10px">Note-এ 4 mm² নেই; WattWise-এ 4 mm² = 24 A আছে। Condition (conduit/খোলা বাতাস, PVC/XLPE) জানা গেলে এই table যাচাই করে হিসাবের সঙ্গে মেলানো যাবে — ততদিন যাচাই বাকি।</p></div>'+
    '<div class="card"><h2>সব category-র রেট (জুন ২০২৬)</h2><p class="hint">BERC জাতীয় রেট — DESCO, DPDC, NESCO, BPDB, পল্লী বিদ্যুৎ, WZPDCL সব সংস্থায় একই।</p>'+
    '<table class="tbl"><tr><th>Category</th><th class="num">৳ / unit</th><th class="num">Demand ৳/kW</th></tr>'+
    '<tr><td>LT-A আবাসিক</td><td class="num">slab অনুযায়ী</td><td class="num">42</td></tr>'+
    Object.keys(BILL_CATS).filter(function(k){return BILL_CATS[k].rate;}).map(function(k){var c=BILL_CATS[k];
      return '<tr><td>'+c.n+'</td><td class="num">'+f(c.rate)+'</td><td class="num">'+c.demand+'</td></tr>';}).join('')+
    '</table><p style="font-size:13.5px;color:var(--muted);margin-top:10px">মিটার ভাড়া: কোম্পানির meter 1-phase ৳40/মাস, 3-phase ৳250/মাস; নিজের কেনা meter হলে ভাড়া ০। VAT 5% · প্রিপেইড ছাড় 0.5% · late fee এককালীন 5% · PF 0.95-এর নিচে প্রতি 0.01-এ 0.75% surcharge।</p></div>'+
    '<div class="card"><h2>বিলের slab (LT-A)</h2><p class="hint">BERC আদেশ ৩ জুন ২০২৬ + সংশোধনী ৪ জুন ২০২৬ — <b>যাচাই করা</b>।</p>'+
    '<table class="tbl"><tr><th>Unit</th><th class="num">৳ / unit</th></tr>'+
    '<tr><td>Lifeline — 50 পর্যন্ত</td><td class="num">4.63</td></tr>'+
    SLABS.map(function(s,i){var lo=i===0?0:SLABS[i-1][0]+1;
      return '<tr><td>'+lo+'–'+(s[0]===Infinity?'এর বেশি':s[0])+'</td><td class="num">'+f(s[1])+'</td></tr>';}).join('')+
    '</table><p style="font-size:13.5px;color:var(--muted);margin-top:10px">Demand charge আবাসিক ৳42/kW — প্রতি 1 kW sanctioned load বাড়লে মাসে +৳42 (VATসহ ৳44.10), ব্যবহার না বাড়লেও।</p></div>'+
    '<div class="card"><h2>এখনো যাচাই বাকি</h2><div class="pts" style="margin-top:10px">'+
    ['সুইচ-সকেটের উচ্চতা (cm) — প্রচলিত মান','DESCO/NESCO ছাড়া বাকি কোম্পানির load sheet','মাটির resistivity-র গড় মান','আয়রন 1500W-এর BNBC label','Cable catalogue-এর edition ও XLPE 1.5mm² 23/24A দ্বন্দ্ব','BERC মূল আদেশের gazette নম্বর']
    .map(function(x){return '<div class="pt">'+ic('warn')+'<div>'+x+'</div></div>';}).join('')+'</div></div>'+
    '</div></div>';
  return h;
}


/* ================= Settings ================= */
function pgSettings(){
  var st=S.settings;
  return head('Settings','চেহারা আর সংখ্যার ধরন — বদলালেই সঙ্গে সঙ্গে সব পেজে কাজ করবে।','settings')+
  '<div class="card" style="max-width:620px"><h2>পছন্দ</h2><p class="hint">মুছুন চাপলে সব আগের অবস্থায় ফিরবে।</p>'+
  field('Theme','',sel('theme',st.theme,[['auto','Auto — device অনুযায়ী'],['light','Light — হালকা'],['dark','Dark — গাঢ়']]))+
  field('দশমিকের পর কয় ঘর','',sel('dec',st.dec,[['1','1 ঘর — 15.8 A'],['2','2 ঘর — 15.75 A'],['3','3 ঘর — 15.750 A']]))+
  field('সতর্কতা ও যাচাইয়ের নোট','',sel('notice',st.notice,[['yes','দেখাবেন'],['no','লুকিয়ে রাখুন']]))+
  '<div class="pts" style="margin-top:6px">'+
  '<div class="pt">'+ic('layout')+'<div><b>একক</b><small>দৈর্ঘ্য মিটারে, উচ্চতা cm-এ — সব পেজে একই</small></div><span class="h">মিটার · cm</span></div>'+
  '<div class="pt">'+ic('bolt')+'<div><b>Voltage</b><small>বাংলাদেশের সরবরাহ</small></div><span class="h">230 / 400 V</span></div>'+
  '<div class="pt">'+ic('book')+'<div><b>নিয়ম</b><small>BNBC 2020 Part 8 · DESCO ২০২১ · BERC</small></div></div>'+
  '</div></div>'+
  '<div class="card" style="max-width:620px;margin-top:16px"><h2>Open Source</h2>'+
  '<p class="hint">'+esc((window.WW_CONFIG||{}).credit||'Open Source (MIT) · Built with Muse AI')+
  ' — যে কেউ contribute করতে পারবে: নতুন calculator, যেকোনো দেশের হিসাব, যেকোনো ভাষা।</p>'+
  '<a class="btn navy" href="'+esc((window.WW_CONFIG||{}).repo||'https://github.com/wkazisan/wattwise')+'" target="_blank" rel="noopener">'+ic('grid')+'Contribute on GitHub</a></div>';
}

/* ================= render & events ================= */
var PAGES={home:pgHome,library:pgLibrary,load:pgLoad,cable:pgCable,protection:pgProtection,earthing:pgEarthing,
  bill:pgBill,pf:pgPf,xfmr:pgXfmr,desco:pgDesco,layout:pgLayout,basic:pgBasic,report:pgReport,
  reference:pgReference,settings:pgSettings};
var CALC={load:calcLoad,cable:calcCable,protection:calcProtection,earthing:calcEarthing,bill:calcBill,
  pf:calcPf,xfmr:calcXfmr,desco:calcDesco,layout:calcLayout,basic:calcBasic};
function applyTheme(){
  var pref=['auto','light','dark'].indexOf(S.settings.theme)>-1?S.settings.theme:'auto';
  S.settings.theme=pref;
  try{localStorage.setItem('ww-theme',pref);}catch(e){}
  var dark=pref==='dark'||(pref==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme',dark?'dark':'light');
  document.documentElement.setAttribute('data-theme-pref',pref);
  var meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',dark?'#0E1411':'#0B6E4F');
}
if(window.matchMedia){
  var _mq=matchMedia('(prefers-color-scheme: dark)');
  var _onMq=function(){if(S.settings.theme==='auto')applyTheme();};
  if(_mq.addEventListener)_mq.addEventListener('change',_onMq);
  else if(_mq.addListener)_mq.addListener(_onMq);
}

/* ================= SEO: per-page title/meta/canonical/OG/JSON-LD ================= */
var SITE='https://wattwise.asf.sale';
var PAGE_META={
 home:{t:'WattWise — বাংলাদেশের Electrical Calculator | বিদ্যুৎ বিল, Load, Cable হিসাব',
       d:'বাংলাদেশের BNBC, DESCO ও BERC জুন ২০২৬ নিয়মে বিদ্যুৎ বিল, load, cable size, MCB, earthing, solarসহ ৩৯ calculator — ফ্রি, open source, অফলাইনেও চলে।'},
 library:{t:'সব Calculator — WattWise | ৩৬ Electrical Calculator',
       d:'WattWise-এর সব ৩৯ electrical calculator এক জায়গায়: বাসা ও বিল, energy ও ব্যাকআপ, শিল্প ও সেফটি, line ও power system, study tools।'},
 report:{t:'Report — WattWise',d:'আপনার করা electrical হিসাবগুলো এক জায়গায় — JSON, CSV, TXT export ও print।'},
 reference:{t:'Reference ও রেট তালিকা — WattWise | BERC Tariff, BNBC মান',
       d:'BERC জুন ২০২৬ tariff, demand charge, মিটার ভাড়া, BNBC cable/MCB মান ও সূত্রের তালিকা।'},
 settings:{t:'Settings — WattWise',d:'WattWise theme (Auto/Light/Dark) ও অন্যান্য সেটিংস।'}
};
var FAQ_HOME=[
 ['বিদ্যুৎ বিল হিসাব কোন রেটে হয়?','BERC-এর জুন ২০২৬ আদেশের জাতীয় রেটে — DESCO, DPDC, NESCO, BPDB, পল্লী বিদ্যুৎ ও WZPDCL সব সংস্থায় unit-এর রেট একই। Slab, demand charge, মিটার ভাড়া ও VATসহ পুরো বিল আসে।'],
 ['WattWise কি ফ্রি?','হ্যাঁ, সম্পূর্ণ ফ্রি ও open source (MIT)। কোনো রেজিস্ট্রেশন লাগে না, বিজ্ঞাপনও নেই।'],
 ['অফলাইনে চলবে?','হ্যাঁ, একবার খুললে PWA হিসেবে অফলাইনেও সব calculator চলে।'],
 ['হিসাবগুলো কোন নিয়মে করা?','BNBC, BERC ও DESCO-র যাচাই করা মান অনুযায়ী; যেখানে মান যাচাই বাকি, সেখানে পেজেই লেখা থাকে।']
];
function setMeta(sel,attr,val){var el=document.querySelector(sel);if(el)el.setAttribute(attr,val);}
function toolTitle(name){
  var n=String(name||'').trim().replace(/(\bCalculator\b)(\s+\1\b)+/gi,'$1');
  return /\bCalculator\b/i.test(n)?n:n+' Calculator';
}
function updateMeta(){
  var m=PAGE_META[page];
  if(!m&&TOOLS[page])m={t:toolTitle(TOOLS[page].n)+' — WattWise | বাংলায় হিসাব',
    d:TOOLS[page].d+' সূত্র: '+(TOOL_SRC[page]||'BNBC/BERC')+'। ফ্রি, রেজিস্ট্রেশন ছাড়াই।'};
  if(!m)m=PAGE_META.home;
  var url=SITE+pathFor(page);
  document.title=m.t;
  setMeta('meta[name="description"]','content',m.d);
  setMeta('link[rel="canonical"]','href',url);
  setMeta('meta[property="og:title"]','content',m.t);
  setMeta('meta[property="og:description"]','content',m.d);
  setMeta('meta[property="og:url"]','content',url);
  setMeta('meta[name="twitter:title"]','content',m.t);
  setMeta('meta[name="twitter:description"]','content',m.d);
  var ld=document.getElementById('ww-jsonld');
  if(ld){
    var graph=[{'@type':'WebApplication','@id':SITE+'/#app',name:'WattWise',url:SITE+'/',
      applicationCategory:'UtilitiesApplication',operatingSystem:'Any',inLanguage:'bn',
      description:PAGE_META.home.d,offers:{'@type':'Offer',price:'0',priceCurrency:'BDT'},
      author:{'@type':'Person',name:'Waiz Kuruni Ahmed Zisan'},
      license:'https://opensource.org/licenses/MIT',isAccessibleForFree:true}];
    if(page!=='home')graph.push({'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'হোম',item:SITE+'/'},
      {'@type':'ListItem',position:2,name:(TOOLS[page]?TOOLS[page].n:page),item:url}]});
    if(page==='home')graph.push({'@type':'FAQPage',mainEntity:FAQ_HOME.map(function(q){
      return {'@type':'Question',name:q[0],acceptedAnswer:{'@type':'Answer',text:q[1]}};})});
    ld.textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph});
  }
}
function render(){
  updateMeta();
  if(!PAGES[page])page='home';
  /* Analytics: কোন calculator বেশি চলে — Vercel-এ pageview হিসেবে গোনা হয় */
  try{if(window.va)window.va('pageview',{route:pathFor(page)});}catch(e){}
  renderNav();
  var side='';
  if(TOOLS[page]){
    var rel=TOOL_ORDER.filter(function(k){return k!==page&&catOf(k)===catOf(page);}).slice(0,3);
    side='<aside class="sidepanel">'+
      '<div class="card"><h2>✉️ ভুল / মতামত জানান</h2><p class="hint">wkazisan@gmail.com</p>'+
      '<a class="btn" href="mailto:wkazisan@gmail.com?subject=WattWise%20'+encodeURIComponent(TOOLS[page].n)+'">Email পাঠান</a></div>'+
      '<div class="card"><h2>🔗 এই calculator-এর link</h2><p class="hint mono">wattwise.asf.sale'+pathFor(page)+'</p>'+
      '<button class="btn" data-act="copylink">'+ic('copy')+'Link copy করুন</button></div>'+
      '<div class="card"><h2>সম্পর্কিত Calculator</h2>'+rel.map(function(k){
        return '<a class="rellink" href="'+pathFor(k)+'" data-go="'+k+'"><span>'+TOOLS[k].n+'</span><span>›</span></a>';}).join('')+'</div></aside>';
  }
  $('#page').innerHTML='<div class="fade"><div id="viewcount" style="text-align:right;color:var(--muted,#888);font-size:13px;margin-bottom:6px;min-height:18px">👁 … বার দেখা</div>'+
    (side?'<div class="pagewrap"><div class="pagemain">'+PAGES[page]()+'</div>'+side+'</div>':PAGES[page]())+'</div>';
  fillCardViews();
  /* দর্শক সংখ্যা: প্রতি page কতবার দেখা হলো (শুধু count, personal data নয়);
     idle-এ চলে, render/load time-এ প্রভাব নেই */
  countPageView(page);
  bind();
  if(CALC[page])CALC[page]();
}
function rerenderKeepFocus(id){
  var el=document.getElementById(id),pos=el?el.selectionStart:null;
  render();
  var e2=document.getElementById(id);
  if(e2){e2.focus();if(pos!=null)try{e2.setSelectionRange(pos,pos);}catch(e){}}
}
function bindRows(){
  $$('#rows .approw').forEach(function(rowEl){
    var i=+rowEl.dataset.row;
    $$('[data-rf]',rowEl).forEach(function(el){
      var k=el.dataset.rf;
      el.addEventListener(el.tagName==='SELECT'?'change':'input',function(){
        var r=S.load.rows[i];r[k]=el.value;
        if(k==='item'){
          if(el.value!==''){r.watt=APPLIANCES[+el.value][1]||'';if(!has(r.qty))r.qty=1;}
          else{r.watt='';r.qty='';}
          $('#rows').innerHTML=S.load.rows.map(appRow).join('');bindRows();
        }else{
          var t=(has(r.qty)&&has(r.watt))?fi(n(r.qty)*n(r.watt)):'—';
          var cell=$('[data-rowtot]',rowEl);if(cell)cell.textContent=t;
        }
        calcLoad();
      });
    });
  });
}
var BASIC_B={kwA3:0.9,kwA1:0.9,hp:0.85,ohm:'',kva:0.9,kwh:6,cap:230};
function bind(){
  $$('[data-k]').forEach(function(el){
    el.addEventListener(el.tagName==='SELECT'?'change':'input',function(){
      var k=el.dataset.k;S[page][k]=el.value;
      if(page==='earthing'&&k==='soil'&&el.value!==''){
        S.earthing.rho=SOILS[+el.value][1];
        var r=$('[data-k="rho"]');if(r)r.value=S.earthing.rho;
      }
      if(page==='basic'&&k==='type'){S.basic.a='';S.basic.b=BASIC_B[el.value];render();return;}
      if(page==='layout'&&k==='room'){render();return;}
      if(page==='settings'){applyTheme();toast('বদলে দেওয়া হয়েছে');return;}
      if(CALC[page])CALC[page]();
    });
  });
  if(page==='load')bindRows();
  [['hq','home'],['lq','library'],['rq','reference']].forEach(function(x){
    var el=document.getElementById(x[0]);
    if(el)el.addEventListener('input',function(){S[x[1]].q=el.value;rerenderKeepFocus(x[0]);});
  });
}
document.addEventListener('click',function(e){
  if(!e.target.closest('.dd,.catdd,#bottomnav')){
    ['elecdd','moredd','catmenu','moresheet'].forEach(function(id){
      var el=document.getElementById(id);if(el)el.hidden=true;});
  }
  var tc=e.target.closest('[data-theme-choice]');
  if(tc){S.settings.theme=tc.dataset.themeChoice;applyTheme();render();toast('Theme: '+tc.textContent);return;}
  var g=e.target.closest('[data-go]');
  if(g){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();go(g.dataset.go);return;}
  var md=e.target.closest('[data-mod]');
  if(md){S.library.open=+md.dataset.mod;if(page!=='library')go('library');else{render();window.scrollTo(0,0);}return;}
  var hc=e.target.closest('[data-homecat]');
  if(hc){S.home.cat=hc.dataset.homecat;if(page!=='home')go('home');else render();return;}
  var pr=e.target.closest('[data-preset]');
  if(pr){S.bill.units=+pr.dataset.preset;render();return;}
  var ph=e.target.closest('[data-phase]');
  if(ph){S.library.phase=ph.dataset.phase;render();return;}
  var b=e.target.closest('[data-act]');if(!b)return;
  var act=b.dataset.act,pg=b.dataset.pg;
  if(act==='themetoggle'){S.settings.theme=isDarkNow()?'light':'dark';applyTheme();render();toast('Theme: '+(S.settings.theme==='dark'?'Dark':'Light'));return;}
  if(act==='togglemore'){var ms=document.getElementById('moresheet');if(ms)ms.hidden=!ms.hidden;
    b.setAttribute('aria-expanded',String(ms&&!ms.hidden));return;}
  if(act==='toggledd'||act==='toggledd2'||act==='togglecat'){
    var targetId=act==='toggledd'?'elecdd':act==='toggledd2'?'moredd':'catmenu';
    ['elecdd','moredd','catmenu','moresheet'].forEach(function(id){
      var el=document.getElementById(id);if(!el)return;
      el.hidden=(id===targetId)?!el.hidden:true;
    });
    b.setAttribute('aria-expanded',String(!document.getElementById(targetId).hidden));
    return;}
  if(act==='calcnow'){if(CALC[page])CALC[page]();
    var res=document.querySelector('.result');if(res)res.scrollIntoView({behavior:'smooth',block:'center'});return;}
  if(act==='copylink'){
    var url='https://wattwise.asf.sale'+pathFor(page);
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(url).then(function(){toast('Link copy হয়েছে');},function(){toast(url);});
    else toast(url);return;}
  if(act==='clear'){
    /* শুধু user-এর বসানো তথ্য মুছবে — সূত্র আর default গড় মান আগের মতোই থাকবে */
    if(pg==='report')report=[];
    else if(S[pg]){var _th=S.settings.theme;S[pg]=defaults()[pg];if(pg==='settings')S.settings.theme=_th;}
    summaries[pg]=null;
    render();
    toast(pg==='report'?'Report খালি করা হয়েছে':'মুছে ফেলা হয়েছে — সূত্র আর গড় মান আগের মতোই আছে');
  }
  else if(act==='example'){S[pg]=defaults()[pg];EXAMPLES[pg]();render();toast('উদাহরণ বসানো হয়েছে — মান বদলে দেখুন, ফল নিজে বদলাবে');}
  else if(act==='addrow'){
    S.load.rows.push({item:'',qty:'',watt:''});
    $('#rows').innerHTML=S.load.rows.map(appRow).join('');bindRows();
    var sels=$$('#rows select');if(sels.length)sels[sels.length-1].focus();
  }
  else if(act==='delrow'){
    S.load.rows.splice(+b.dataset.i,1);
    if(!S.load.rows.length)S.load.rows=[{item:'',qty:'',watt:''}];
    $('#rows').innerHTML=S.load.rows.map(appRow).join('');bindRows();calcLoad();
  }
  else if(act==='closemod'){S.library.open=null;render();}
  else if(act==='report'){
    var s=summaries[pg];
    if(!s){toast('আগে মান বসিয়ে ফল বের করুন');return;}
    report=report.filter(function(r){return r.pg!==pg;});
    report.push({pg:pg,t:s.t,lines:s.lines});
    renderNav();toast('Report-এ যোগ হয়েছে ('+report.length+'টি)');
  }
  else if(act==='delrep'){report.splice(+b.dataset.i,1);render();}
  else if(act==='load2cable'){
    var o=S._loadOut;if(!o)return;
    S.cable=defaults().cable;S.cable.power=o.w;S.cable.phase=String(o.phase);
    S.cable.pf=o.pf;S.cable.length=o.length;go('cable');
    toast('Load-এর ফল Cable-এ বসানো হয়েছে');
  }
  else if(act==='cable2prot'){
    var c=S._cableOut;if(!c)return;
    var t=S.protection.type;S.protection=defaults().protection;S.protection.type=t;
    S.protection.power=c.power;S.protection.phase=String(c.phase);
    S.protection.pf=c.pf;S.protection.cable=String(c.size);go('protection');
    toast('Cable-এর ফল Protection-এ বসানো হয়েছে');
  }
  else if(act==='dlreport'){
    downloadFile('WattWise-report-'+exportStamp()+'.txt',reportText(),'text/plain;charset=utf-8');
    toast('TXT report নামানো হয়েছে');
  }
  else if(act==='expjson'){
    downloadFile('WattWise-export-'+exportStamp()+'.json',exportJSONText(),'application/json;charset=utf-8');
    toast('JSON export নামানো হয়েছে — পরে import করে ফিরিয়ে আনা যাবে');
  }
  else if(act==='expcsv'){
    downloadFile('WattWise-report-'+exportStamp()+'.csv',exportCSVText(),'text/csv;charset=utf-8');
    toast('CSV নামানো হয়েছে — Excel/Sheet-এ খুলবে');
  }
  else if(act==='printreport'){window.print();}
  else if(act==='importreport'){
    var fi=document.getElementById('importfile');if(fi)fi.click();
  }
  else if(act==='copybill'){
    var s2=summaries.bill;if(!s2){toast('আগে বিলের হিসাব করুন');return;}
    var txt2='WattWise বিল হিসাব\n'+s2.lines.join('\n')+'\nwattwise.asf.sale/bill';
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(txt2).then(function(){toast('বিলের সারাংশ copy হয়েছে');},function(){toast('Copy করা যায়নি');});
    else toast('Copy করা যায়নি');
  }
  else if(act==='copyreport'){
    var txt=reportText();
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(txt).then(function(){toast('Copy হয়েছে');},function(){toast('Copy করা যায়নি — নামিয়ে নিন');});
    else toast('Copy করা যায়নি — নামিয়ে নিন');
  }
});

document.addEventListener('change',function(e){
  if(!e.target||e.target.id!=='importfile')return;
  var file=e.target.files&&e.target.files[0];
  e.target.value='';
  if(!file)return;
  var reader=new FileReader();
  reader.onload=function(){
    try{
      applyImport(parseImport(String(reader.result||'')));
      go('report');
      toast('Import হয়েছে — আগের হিসাব ফিরে এসেছে ('+report.length+'টি report)');
    }catch(err){toast(err.message||'Import করা যায়নি — ফাইলটা দেখে নিন।');}
  };
  reader.onerror=function(){toast('ফাইলটা পড়া যায়নি — আবার চেষ্টা করুন।');};
  reader.readAsText(file);
});

/* ================= dynamic modules (registry) =================
   assets/js/modules/*.js-এ WW.register() করা calculatorগুলো
   এখানে নিজে নিজে site-এ যোগ হয় — নতুন module-এ app.js ছোঁয়া লাগে না। */
function moduleDefaults(m){
  var d={};m.inputs.forEach(function(i){d[i.k]=(i.def!=null?i.def:'');});return d;
}
function pgGeneric(m){
  var st=S[m.id];
  var fields=m.inputs.map(function(i){
    var inner=i.type==='select'?sel(i.k,st[i.k],i.options)
      :num(i.k,st[i.k],i.ph||'',i.step||'any');
    return field(i.label,i.unit||'',inner);
  }).join('');
  return head(m.name,m.desc+' <span class="trustline">সূত্র ও যাচাই: নিচে ফলের সঙ্গে দেওয়া আছে · ১৫ ডিসেম্বর ২০২৬</span>',m.id,{back:true})+legend()+
    '<div class="workspace"><div class="card"><h2>মান বসাও</h2>'+fields+'</div>'+
    '<div class="resultcol"><div class="result" id="res-'+m.id+'"></div></div></div>'+noticeBox();
}
function calcGeneric(m){
  var box=document.getElementById('res-'+m.id);if(!box)return;
  var h={n:n,has:has,f:f,fi:fi,pickBreaker:pickBreaker,esc:esc};
  var r=null;
  try{r=m.calculate(S[m.id],h);}catch(e){r={error:'হিসাবে সমস্যা হয়েছে — মানগুলো দেখে নাও।'};}
  if(!r){summaries[m.id]=null;
    box.innerHTML=emptyResult('বামে মান বসালেই ফল এখানে সঙ্গে সঙ্গে আসবে।');return;}
  if(r.error){summaries[m.id]=null;box.innerHTML=check('bad',esc(r.error),'');return;}
  summaries[m.id]=r.summary||null;
  box.innerHTML='<div class="rlabel">ফলাফল</div><div class="statgrid">'+(r.stats||[]).map(function(s){return stat(s[0],s[1],s[2]);}).join('')+'</div>'+
    '<div class="checks">'+(r.checks||[]).map(function(c){return check(c[0],c[1],c[2]);}).join('')+'</div>'+
    (r.note?stepsBox('সূত্র ও সতর্কতা','<p>'+esc(r.note)+'</p>'):'')+
    racts(m.id);
}
(function integrateModules(){
  var list=(window.WW&&window.WW.modules)||[];
  list.forEach(function(m){
    TOOLS[m.id]={n:m.name,i:m.icon||'bolt',d:m.desc||'',cat:m.category||'অন্যান্য'};
    if(TOOL_ORDER.indexOf(m.id)<0)TOOL_ORDER.push(m.id);
    S[m.id]=moduleDefaults(m);
    PAGES[m.id]=(function(mm){return function(){return pgGeneric(mm);};})(m);
    CALC[m.id]=(function(mm){return function(){calcGeneric(mm);};})(m);
    if(m.example)EXAMPLES[m.id]=(function(mm){return function(){
      var d=moduleDefaults(mm);Object.keys(mm.example).forEach(function(k){d[k]=mm.example[k];});
      S[mm.id]=d;};})(m);
    if(m.moduleNo)MODULES.forEach(function(row){if(row[0]===m.moduleNo)row[6]=m.id;});
  });
  var _defaults=defaults;
  defaults=function(){var d=_defaults();
    list.forEach(function(m){d[m.id]=moduleDefaults(m);});return d;};
})();

/* ================= site config প্রয়োগ ================= */
(function applyConfig(){
  var cfg=window.WW_CONFIG;if(!cfg)return;
  if(cfg.name&&page==='home')document.title=cfg.name+(cfg.tagline?' — '+cfg.tagline:'');
  var c=cfg.colors||{},root=document.documentElement;
  if(c.accent)root.style.setProperty('--amber',c.accent);
  if(c.teal)root.style.setProperty('--teal',c.teal);
  if(c.navy){root.style.setProperty('--navy',c.navy);
    var meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.setAttribute('content',c.navy);}
  try{if(!localStorage.getItem('ww-theme')&&cfg.defaultTheme)S.settings.theme=cfg.defaultTheme;}catch(e){}
})();

document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
    ['elecdd','moredd','catmenu','moresheet'].forEach(function(id){
      var el=document.getElementById(id);if(el)el.hidden=true;});
    return;}
  if((e.ctrlKey||e.metaKey)&&String(e.key).toLowerCase()==='k'){
    e.preventDefault();var el=document.getElementById('hq')||document.getElementById('navq');
    if(el){el.focus();el.select&&el.select();}}});
window.addEventListener('ww-rust-ready',function(){if(CALC[page])CALC[page]();});
applyTheme();
seedHistory();
render();
