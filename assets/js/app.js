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
 protection:{cat:'শিল্প ও সেফটি',n:'Protection Device',i:'shield',d:'MCB, MCCB, RCBO, RCCB, overload relay, SPD — BD-তে পাওয়া size, curve/category আর Ib ≤ In ≤ Iz যাচাই।'},
 earthing:{cat:'Line ও Safety',n:'Earthing',i:'earth',d:'মাটির ধরন select করলে resistivity আসবে — কয়টা rod-এ কত ohm।'},
 bill:{cat:'বাসা ও বিল',n:'বিদ্যুৎ বিল Calculator',i:'receipt',d:'Unit দিলে slab ভাগ, demand charge, VAT, prepaid rechargeসহ পুরো বিল।'},
 pf:{cat:'শিল্প ও Automation',n:'PF / PFI Calculator',i:'gauge',d:'Power factor বাড়াতে কত kVAr capacitor, কয়টা step, surcharge কত।'},
 xfmr:{cat:'শিল্প ও Automation',n:'Transformer',i:'xfmr',d:'Load থেকে kVA, HT/LT current, loading আর substation লাগবে কিনা।'},
 basic:{cat:'Study ও Viva',n:'Basic Tools',i:'calc',d:'kW → Ampere, HP → kW, Ohm-এর সূত্র, kWh — রোজকার ছোট হিসাব।'}
};
var TOOL_ORDER=['load','cable','protection','earthing','bill','pf','xfmr','basic'];
/* v0.27 SEO URL: /<slug>-calculator, পুরনো /bill জাতীয় link redirect হয়ে আসবে */
var SLUGS={load:'load-calculator',cable:'cable-voltage-drop-calculator',protection:'protection-device-calculator',earthing:'earthing-calculator',bill:'electricity-bill-calculator',pf:'pf-pfi-calculator',xfmr:'transformer-calculator',basic:'basic-tools-calculator',phasebal:'phase-balancing-calculator',motor:'motor-calculator',battery:'ups-ips-battery-calculator',generator:'generator-calculator',solarpv:'solar-pv-calculator',irtest:'ir-test-calculator',maintenance:'maintenance-checklist-calculator',shortcircuit:'short-circuit-calculator',relay:'protection-coordination-relay-calculator',safety:'safety-calculator',electronics:'electronics-study-tools-calculator',lps:'lightning-lps-calculator',busbar:'busbar-calculator',wiringref:'wiring-quick-reference-calculator'};
var SLUG_TO_ID={};Object.keys(SLUGS).forEach(function(k){SLUG_TO_ID[SLUGS[k]]=k;});
var REMOVED_PAGES=['desco','layout','plantecon','ctpt','audit','earthgrid','overhead','linevd','xfmrana','powerquality','abcviva','eeestudy','communication','plcscale','lighting','conduit','loadschedule','components','lighting-calculator','conduit-boq-calculator','load-schedule-calculator'];
/* অনুমোদিত design-এর ৫ বিভাগ (11+6+9+8+5=39, 17 Dec 2026 LPS/Busbar/Wiring যোগ) */
var CATS=['বাসা ও বিল','Energy ও ব্যাকআপ','শিল্প ও সেফটি','Line ও Power System','Study Tools'];
var CAT_ICON={'বাসা ও বিল':'🏠','Energy ও ব্যাকআপ':'⚡','শিল্প ও সেফটি':'🏭','Line ও Power System':'🔌','Study Tools':'📚'};
var CAT_COLOR={'বাসা ও বিল':'#0B6E4F','Energy ও ব্যাকআপ':'#B77900','শিল্প ও সেফটি':'#5B5BD6','Line ও Power System':'#C73E54','Study Tools':'#147A5C'};
var TOOL_SRC={load:'BNBC Table 8.1.16',cable:'IEC 60364',protection:'IEC 60898/60947',earthing:'BNBC',bill:'BERC জুন ২০২৬',pf:'Rules 2020 · kVAr',xfmr:'BNBC · Rules 2020',battery:'Ah',generator:'ATS',solarpv:'Net Metering Guideline 2025',phasebal:'Neutral',motor:'FLC',irtest:'MΩ',maintenance:'Due',safety:'Arc flash/LPS',shortcircuit:'Fault kA',relay:'TMS',basic:'Ohm',electronics:'Op-amp',lps:'BNBC LPS · SPD',busbar:'A/mm²',wiringref:'BNBC Quick ref'};
var CAT_OF={load:'বাসা ও বিল',cable:'বাসা ও বিল',earthing:'বাসা ও বিল',bill:'বাসা ও বিল',wiringref:'বাসা ও বিল',pf:'Energy ও ব্যাকআপ',xfmr:'Energy ও ব্যাকআপ',battery:'Energy ও ব্যাকআপ',generator:'Energy ও ব্যাকআপ',solarpv:'Energy ও ব্যাকআপ',protection:'শিল্প ও সেফটি',phasebal:'শিল্প ও সেফটি',motor:'শিল্প ও সেফটি',irtest:'শিল্প ও সেফটি',maintenance:'শিল্প ও সেফটি',safety:'শিল্প ও সেফটি',busbar:'শিল্প ও সেফটি',relay:'শিল্প ও সেফটি',shortcircuit:'Line ও Power System',lps:'Line ও Power System',basic:'Study Tools',electronics:'Study Tools'};
function catOf(k){return CAT_OF[k]||(TOOLS[k]&&TOOLS[k].cat)||'অন্যান্য';}
function catCount(c){return TOOL_ORDER.filter(function(k){return catOf(k)===c;}).length;}
/* ৩৬ module — plan-এর ছক থেকে: [নং, নাম, phase, কাজ, input, output, page?] */
var MODULES=[
[1,'Basic Tools','MVP','Ohm, 1φ/3φ power, star/delta, unit converter','kW/kVA/PF, V, I, HP','রূপান্তরিত মান, A, Ω','basic'],
[2,'Load Calculator','MVP','যন্ত্রের তালিকা থেকে connected ও demand load','যন্ত্র, watt, PF, area','kW, kVA, A, circuit সংখ্যা','load'],
[3,'Cable ও Voltage Drop','MVP','Ampacity, derating, VD ও সর্বোচ্চ দৈর্ঘ্য','Load, দৈর্ঘ্য, Cu/Al','mm², VD %, pass/fail','cable'],
[4,'Protection Device','MVP','MCB/MCCB/RCBO/RCCB/fuse বাছাই','Load A, ধরন, starting A','Rating, curve, Ib≤In≤Iz','protection'],
[5,'Earthing','MVP','ECC size, earth resistance, electrode','Phase mm², মাটি, rod','ECC mm², ohm, rod সংখ্যা','earthing'],
[6,'বিদ্যুৎ বিল Calculator','MVP','Slab বিল, demand charge, payback','শ্রেণি, unit, sanctioned load','Slab ভাগ, VAT, মোট বিল','bill'],
[7,'PF / PFI','MVP','Capacitor kVAr, step, surcharge','kW, PF1 → PF2','kVAr, step, µF','pf'],
[8,'Transformer','MVP','kVA sizing, substation, loading','Load kW, PF, margin','kVA, HT/LT A, loading %','xfmr'],
[10,'Phase Balancing','Phase 2','R/Y/B load-এর imbalance ও neutral current','তিন phase-এর load','Imbalance %, neutral A'],
[12,'Motor Calculator','Phase 2','FLC, starter, contactor, overload, slip','HP/kW, V, PF, η','FLC, starting A, relay setting'],
[13,'Generator Sizing','Phase 2','Generator kVA, ATS, changeover','Load তালিকা, বড় motor','kVA, loading %, ATS A'],
[14,'UPS/IPS ও Battery','Phase 2','IPS/battery backup ও charger','Load W, backup ঘণ্টা','VA, Ah, charger A'],
[18,'IR Test Evaluator ও Report','Phase 2','IR, continuity, DAR — pass/fail report','Reading, cable/breaker তথ্য','Pass/fail, print-ready report'],
[20,'Maintenance Checklist','Phase 2','Running-hour অনুযায়ী due কাজ','Generator/substation, ঘণ্টা','Due কাজের তালিকা'],
[23,'Short-Circuit / Fault Level','Phase 3','Fault kA ও breaking capacity যাচাই','Transformer kVA, %Z','Fault kA, S mm²'],
[24,'Protection Coordination ও Relay','Phase 3','Selectivity, relay TMS, pickup/PSM','Curve, pickup, fault A','Trip time, selectivity'],
[29,'Solar PV Sizing','Phase 3','Off-grid, net metering, payback','দৈনিক kWh, ছাদ, load','kWp, panel/battery, payback'],
[31,'Safety (arc flash/LPS/fire)','Phase 3','Fire, lightning, arc flash','Building, fault data','PPE, risk class'],
[35,'Electronics Study Tools','Phase 3','Diode, BJT, op-amp, colour code','Circuit মান, bias','Q-point, gain, frequency'],
[37,'Lightning / LPS','Phase 3','Down conductor, air terminal radius, BNBC earth লক্ষ্য','ভবনের মাপ, তলা, class','Down conductor সংখ্যা, radius, Ω'],
[38,'Busbar Sizing','Phase 2','Panel busbar-এর mm×mm বাছাই','Current, তামা/অ্যালুমিনিয়াম, margin','Busbar size, mm², ক্ষমতা'],
[39,'Wiring Quick Reference','Phase 2','Subcircuit, service cable, উচ্চতার quick মান','বিষয়, load kW','Quick reference তালিকা']
];

/* ================= state ================= */
function defaults(){return {
 home:{q:'',cat:'সব'},
 library:{q:'',phase:'সব',open:null},
 load:{rows:[{item:'',qty:'',watt:''}],demand:0.8,pf:0.9,length:'',phase:'auto',days:30},
 cable:{power:'',phase:'1',pf:0.9,length:'',size:'auto',mat:'cu',derate:100,type:'bya',install:'conduit',ambient:35,grouping:'1',sysv:'230'},
 protection:{type:'',device:'auto',power:'',phase:'1',pf:0.9,cable:'auto',fault:'',rcd:'30'},
 earthing:{soil:'',rho:'',length:3,dia:1.6,rods:'',target:10,method:'rod',rodtype:'gi',pipetype:'gi',pipedia:5,pipewall:3.2,perforated:'yes',backfill:'charcoal',platetype:'cu',platew:0.6,plateh:0.6,platethick:3,platedepth:3,chemtype:'compound',bore:20,compoundkg:25,watering:'6m'},
 bill:{provider:'desco',type:'lta',units:'',kw:'',meter:'1p',prepaid:'no',late:'no',recharge:'',first:'yes',missed:0},
 pf:{kw:'',pf1:'',target:'0.98',step:'10',harmonics:'no',monthly:''},
 xfmr:{kw:'',pf:0.9,margin:25,ht:'11',z:5,tap:0,vector:'Dyn11',cooling:'ONAN',type:'oil'},
 basic:{type:'kwA3',a:'',b:0.9,c:''},
 reference:{q:''},
 settings:{theme:'auto',dec:'2',notice:'yes'}
};}
var S=defaults();
try{var _tp=localStorage.getItem('ww-theme');if(['auto','light','dark'].indexOf(_tp)>-1)S.settings.theme=_tp;}catch(e){}
/* Clean URL routing: / = home, /bill, /load ... ; পুরনো #/bill link-ও চলে (replace হয়ে /bill হয়) */
function pathFor(p){if(p==='home')return '/';if(p.indexOf('guide:')===0)return '/guides/'+p.slice(6);if(p.indexOf('maths:')===0)return '/'+SLUGS[p.slice(6)]+'#formula';if(SLUGS[p])return '/'+SLUGS[p];return '/'+p;}
function pageFromLocation(){
  var h=(location.hash||'').replace(/^#\/?/,'');
  var p=(h||(location.pathname||'/').replace(/^\/+|\/+$/g,'')).toLowerCase();
  if(!p)return 'home';
  if(p.indexOf('guides/')===0)return 'guide:'+p.slice(7);
  if(p.slice(-6)==='/maths'){var base=p.slice(0,-6);var id=SLUG_TO_ID[base]||base;return SLUGS[id]?id:'library';}
  if(SLUG_TO_ID[p])return SLUG_TO_ID[p];
  if(REMOVED_PAGES.indexOf(p)>-1)return 'library';
  if(p==='privacy')return 'privacy-policy';
  if(p==='use')return 'use-policy';
  return p;
}
var page=pageFromLocation(), report=[], recent=[], summaries={};
/* Report persistence: /report reload-এর পরও থাকে (localStorage) */
function saveReport(){try{localStorage.setItem('ww-report',JSON.stringify(report));}catch(e){}}
try{var _rep=JSON.parse(localStorage.getItem('ww-report')||'[]');
  if(Array.isArray(_rep))report=_rep.filter(function(r){return r&&typeof r.t==='string'&&Array.isArray(r.lines);})
    .map(function(r){return {pg:String(r.pg||''),t:r.t,lines:r.lines.map(String)};});}catch(e){}
var EXAMPLES={
 load:function(){S.load.rows=[{item:'0',qty:5,watt:15},{item:'7',qty:2,watt:1800},{item:'2',qty:4,watt:100}];S.load.length=30;},
 cable:function(){S.cable.power=2000;S.cable.length=30;},
 protection:function(){S.protection.type='ac';S.protection.power=3600;},
 earthing:function(){S.earthing.soil='1';S.earthing.rho=100;S.earthing.rods=5;},
 bill:function(){S.bill.units=350;S.bill.kw=6;},
 pf:function(){S.pf.kw=100;S.pf.pf1=0.8;},
 xfmr:function(){S.xfmr.kw=80;},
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
function pickCable(ib,inA,len,phase,mat,factor){
  factor=factor||1;
  var mn=minCable(inA),cand=CABLES.filter(function(c){return c[0]>=mn&&ampOf(c[0],mat)*factor>=inA;});
  if(!cand.length)cand=[CABLES[CABLES.length-1]];
  if(has(len)&&len>0){for(var i=0;i<cand.length;i++)if(vdCalc(ib,len,cand[i][0],phase,mat).pct<=VD_LIMIT)return cand[i][0];}
  return has(len)&&len>0?cand[cand.length-1][0]:cand[0][0];}
function earthWire(size){if(size<=16)return size;if(size<=35)return 16;
  var half=size/2;for(var i=0;i<CABLES.length;i++)if(CABLES[i][0]>=half)return CABLES[i][0];return 150;}
function dbWays(circuits,spare){var need=Math.ceil(circuits*(1+(spare==null?25:spare)/100));
  var std=[4,6,8,12,16,18,24,36,48];for(var i=0;i<std.length;i++)if(std[i]>=need)return std[i];return 48;}
function pfBad(pf){return !(pf>0&&pf<=1);}

function field(label,unit,inner){
  var m=inner.match(/data-k="([^"]+)"/),id=m?'fld-'+m[1].replace(/[^a-zA-Z0-9_-]/g,''):'';
  if(id&&inner.indexOf(' id=')<0)inner=inner.replace(/^(<input|<select)/,'$1 id="'+id+'"');
  return '<div class="field"><label'+(id?' for="'+id+'"':'')+'>'+label+(unit?' <span class="unit">('+unit+')</span>':'')+'</label>'+inner+'</div>';}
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
  return '<div class="notice">'+ic('warn')+'<div>প্রাথমিক নকশা সহায়ক হিসাব। যেখানে “যাচাই করে নিবেন” লেখা, সেই মান চূড়ান্ত ধরে নেবেন না — লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।</div></div>';}
var TRUST={
 load:'সূত্র: BNBC Table 8.1.16 · যাচাই ১৪ ডিসেম্বর ২০২৬',
 cable:'সূত্র: BNBC voltage drop সীমা 2.5% · যাচাই ১৪ ডিসেম্বর ২০২৬',
 protection:'সূত্র: IEC 60898-1 (MCB curve) · যাচাই ১৪ ডিসেম্বর ২০২৬',
 earthing:'সূত্র: rod resistance সূত্র · মাটির মান জায়গায় মেপে যাচাই করে নিবেন',
 bill:'সূত্র: BERC আদেশ জুন ২০২৬ · যাচাই ১৫ ডিসেম্বর ২০২৬',
 pf:'সূত্র: Qc = kW(tanθ₁−tanθ₂) · Electricity Rules 2020: PF 0.95–1.00',
 xfmr:'সূত্র: BNBC substation নির্দেশনা · যাচাই ১৪ ডিসেম্বর ২০২৬',
 basic:'সূত্র: Ohm ও power-এর মৌলিক সূত্র'};
function head(title,sub,pg,opts){
  opts=opts||{};
  if(TRUST[pg])sub=(sub?sub+' ':'')+'<span class="trustline">'+TRUST[pg]+'</span>';
  var crumb='';
  if(TOOLS[pg])crumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/" data-go="home">হোম</a> <span>/</span> <a href="/library" data-go="library">Calculator</a> <span>/</span> <span aria-current="page">'+esc(TOOLS[pg].n)+'</span></nav>';
  else if(pg==='guides'||pg==='guide')crumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/" data-go="home">হোম</a> <span>/</span> <span aria-current="page">Guide ও লেখা</span></nav>';
  return crumb+'<div class="phead">'+(opts.back?'<button class="btn backbtn" data-go="'+(typeof opts.back==='string'?opts.back:'library')+'" aria-label="ফিরে যান">'+ic('back')+'</button>':'')+
  '<div class="tt"><h1>'+title+'</h1>'+(sub?'<p class="sub">'+sub+'</p>':'')+'</div></div>';}
function actionBar(pg){
  if(!TOOLS[pg])return '';
  return '<div class="acts calcacts">'+(EXAMPLES[pg]?'<button class="btn" data-act="example" data-pg="'+pg+'">'+ic('play')+'উদাহরণ বসান</button>':'')+
  '<button class="btn primary bigcalc" data-act="calcnow" data-pg="'+pg+'">হিসাব করুন</button>'+
  '<button class="btn clear" data-act="clear" data-pg="'+pg+'">'+ic('eraser')+'রিসেট (মুছুন)</button></div>';
}
function legend(){
  return '<div class="legend"><span><span class="sw" style="background:var(--select-bg)"></span>Select করুন</span>'+
  '<span><span class="sw" style="background:var(--input-bg)"></span>নিজে লিখুন</span>'+
  '<span><span class="sw" style="background:var(--green-bg)"></span>নিজে হিসাব হবে</span></div>';}


/* ================= EN / বাংলা toggle (V10.0 Alpha phase 1) =================
   Main UI strings (nav, hero, buttons, card titles/categories) translate via
   dictionary over rendered text nodes. Full guide/calculator body translation
   is phase 2. Numbers never change. */
var WW_LANG='bn';
try{if(localStorage.getItem('ww-lang')==='en')WW_LANG='en';}catch(e){}
var WW_I18N=[
 ['বাংলাদেশের Electrical Calculator','Electrical Calculator for Bangladesh'],
 ['ইলেকট্রিক্যাল হিসাব এখন সহজ, নির্ভুল ও অফলাইনে','Electrical calculations — easy, accurate, offline'],
 ['টা calculator, electrician, diploma/BSc engineer আর বাড়ির মালিকের জন্য। সম্পূর্ণ ফ্রি, open source, beta v0.50।',' calculators for electricians, diploma/BSc engineers and homeowners. Completely free, open source, beta v0.50.'],
 ['🧾 বিদ্যুৎ বিল হিসাব (BERC ২০২৬)','🧾 Electricity bill (BERC 2026)'],
 ['সব Calculator','All Calculators'],['বিভাগ ▼','Categories ▼'],['আরো ▼','More ▼'],['আরো','More'],
 ['হোম','Home'],['Guide ও লেখা','Guides & articles'],['হিসাব (','Calculators ('],
 ['বিদ্যুৎ বিল','Electricity Bill'],['বিদ্যুৎ বিল Calculator','Electricity Bill Calculator'],
 ['বাসা ও বিল','Home & Bill'],['Energy ও ব্যাকআপ','Energy & Backup'],['শিল্প ও সেফটি','Industry & Safety'],
 ['Line ও Power System','Line & Power System'],['Study Tools','Study Tools'],['সব (','All ('],
 ['টা ফ্রি calculator',' free calculators'],['ফ্রি calculator','free calculators'],
 ['হিসাব করুন','Calculate'],['উদাহরণ বসান','Load example'],['রিসেট (মুছুন)','Reset (clear)'],
 ['Report-এ যোগ','Add to Report'],['একটার ফল পরেরটার input','One result feeds the next'],
 ['সম্প্রতি ব্যবহৃত','Recently used'],['সাধারণ প্রশ্ন','Common questions'],
 ['calculator — সব চলছে','calculators — all working'],['সব 22 calculator দেখুন','See all 22 calculators'],
 ['কিছু পাওয়া যায়নি। অন্য শব্দ দিয়ে দেখুন।','Nothing found. Try another word.'],
 ['কিছু পাওয়া যায়নি।','Nothing found.'],['Calculator Library','Calculator Library'],
 ['টি calculator — Home-এর সঙ্গে একই নাম, একই ক্রম।',' calculators — same names and order as Home.'],
 ['Guide পড়ুন →','Read the guides →'],['ফিরে যান','Back'],['আগের: ','Previous: '],['পরের: ','Next: '],
 ['সম্পর্কিত Calculator','Related Calculators'],['এই হিসাবের গণিত / Formula দেখুন','See the maths / formula for this calculation'],
 ['যন্ত্রের তালিকা','Your appliances'],['আরেকটা যন্ত্র যোগ করুন','Add another appliance'],
 ['বাসার ধরন অনুযায়ী preset:','Home-type presets:'],['এক রুম / মেস','Single room / mess'],
 ['ছোট ফ্ল্যাট','Small flat'],['ফ্ল্যাট + AC','Flat + AC'],['বড় ফ্ল্যাট','Large flat'],
 ['গ্রামের বাসা','Village home'],['গরমের peak','Summer peak'],
 ['যন্ত্র খুঁজে যোগ করুন','Search & add appliance'],['বন্ধ করুন','Close'],
 ['Formula ও Guide','Formula & Guide'],['উদাহরণ','Example'],['সাধারণ প্রশ্ন','Common questions']
];
function applyLang(){
  if(WW_LANG!=='en')return;
  var roots=['#sidebar','#bottomnav','#page','.sitefoot'];
  roots.forEach(function(sel){
    var root=document.querySelector(sel);if(!root)return;
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false),node;
    while((node=walker.nextNode())){
      var t=node.nodeValue;if(!t||!t.trim())continue;
      var out=t;
      for(var i=0;i<WW_I18N.length;i++){
        if(out.indexOf(WW_I18N[i][0])>-1)out=out.split(WW_I18N[i][0]).join(WW_I18N[i][1]);
      }
      if(out!==t)node.nodeValue=out;
    }
    root.querySelectorAll('input[placeholder]').forEach(function(el){
      el.placeholder=el.placeholder.replace('Calculator খুঁজুন…','Search calculators…')
        .replace('যেকোনো calculator খুঁজুন… যেমন:','Search any calculator… e.g.');
    });
  });
  document.documentElement.setAttribute('lang','en');
}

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
    '<span class="ddmenu mega" id="elecdd" hidden>'+CATS.map(function(c){
      return '<span class="megacol"><button class="megahead" data-homecat="'+c+'">'+CAT_ICON[c]+' '+c+' <b>'+catCount(c)+'</b></button>'+
        TOOL_ORDER.filter(function(k){return catOf(k)===c;}).map(function(k){
          return '<button class="megaitem" data-go="'+k+'"><b>'+TOOLS[k].n+'</b><small>'+TOOLS[k].d+'</small></button>';}).join('')+'</span>';}).join('')+'</span></span>'+
    '<span class="dd"><button class="tnav" data-act="toggledd2" aria-haspopup="true">আরো ▼</button>'+
    '<span class="ddmenu" id="moredd" hidden>'+MAIN_NAV.concat([['guides','Guide ও লেখা','book'],['privacy-policy','Privacy Policy','shield']]).filter(function(m){return ['report','reference','settings','guides','privacy-policy'].indexOf(m[0])>-1;}).map(function(m){
      return '<button data-go="'+m[0]+'">'+m[1]+
        (m[0]==='report'&&report.length?' <b>'+report.length+'</b>':'')+'</button>';}).join('')+
      '<div class="themerow" role="group" aria-label="Theme"><span>Theme</span>'+
      [['auto','Auto'],['light','Light'],['dark','Dark']].map(function(t){
        return '<button data-theme-choice="'+t[0]+'" class="'+(S.settings.theme===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div></span></span>'+
    '</nav>';
  h+='<div class="topsearch">'+ic('search')+'<input type="text" id="navq" placeholder="Calculator খুঁজুন…" aria-label="Calculator খুঁজুন"><kbd>Ctrl K</kbd></div>';
  var _dark=isDarkNow();
  h+='<button class="langbtn" data-act="langtoggle" aria-label="Language / ভাষা">'+(WW_LANG==='en'?'বাংলা':'EN')+'</button>';
  h+='<button class="themebtn" data-act="themetoggle" aria-label="'+(_dark?'হালকা (Light) theme চালু করুন':'গাঢ় (Dark) theme চালু করুন')+'" title="'+(_dark?'Light theme':'Dark theme')+'">'+ic(_dark?'sun':'moon')+'</button></div>';
  $('#sidebar').innerHTML=h;
  var nq=document.getElementById('navq');
  if(nq)nq.addEventListener('input',function(){
    S.home.q=nq.value;clearTimeout(_searchTimer);
    _searchTimer=setTimeout(function(){
      if(page!=='home'){page='home';try{history.replaceState({ww:'home'},'',pathFor('home'));}catch(e){}render();}
      else{WW_SEARCH=true;render();WW_SEARCH=false;}
      var e2=document.getElementById('navq');if(e2){e2.focus();e2.value=S.home.q;
        try{e2.setSelectionRange(e2.value.length,e2.value.length);}catch(e){}}
    },140);});
  var tabs=[['home','হোম','home'],['library','হিসাব ('+TOOL_ORDER.length+')','grid'],['bill','বিদ্যুৎ বিল','receipt']];
  $('#bottomnav').innerHTML=tabs.map(function(m){
    var on=page===m[0]||(m[0]==='library'&&TOOLS[page]&&page!=='bill');
    return '<button class="'+(on?'on':'')+'" data-go="'+m[0]+'">'+ic(m[2])+m[1]+'</button>';
  }).join('')+
  '<button class="'+(['report','reference','settings'].indexOf(page)>-1?'on':'')+'" data-act="togglemore" aria-haspopup="true">'+ic('gear')+'আরো'+
    (report.length?'<span class="dotn">'+report.length+'</span>':'')+'</button>'+
  '<div class="moresheet" id="moresheet" hidden>'+
    MAIN_NAV.concat([['guides','Guide ও লেখা','book'],['privacy-policy','Privacy Policy','shield']]).filter(function(m){return ['report','reference','settings','guides','privacy-policy'].indexOf(m[0])>-1;}).map(function(m){
      return '<button data-go="'+m[0]+'">'+ic(m[2])+m[1]+(m[0]==='report'&&report.length?' <b>'+report.length+'</b>':'')+'</button>';}).join('')+
    '<div class="themerow" role="group" aria-label="Theme"><span>Theme</span>'+
    [['auto','Auto'],['light','Light'],['dark','Dark']].map(function(t){
      return '<button data-theme-choice="'+t[0]+'" class="'+(S.settings.theme===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div></div>';
}
function isValidPage(p){
  return !!PAGES[p]||['about-me','privacy-policy','use-policy','guides'].indexOf(p)>-1||
    (p.indexOf('maths:')===0&&!!TOOLS[p.slice(6)])||(p.indexOf('guide:')===0&&typeof GUIDES!=='undefined'&&GUIDES.some(function(g){return g.slug===p.slice(6);}));
}
function pageFromHash(){
  var p=pageFromLocation();
  return isValidPage(p)?p:'home';
}
/* History: stack-এ সবসময় [Home, বর্তমান page] — calculator থেকে phone/browser
   back দিলে site থেকে বেরিয়ে না গিয়ে Home-এ যাবে। সরাসরি #/bill link-এ
   ঢুকলেও নিচে Home বসিয়ে দেওয়া হয় (seedHistory)। */
function go(p){
  if(!isValidPage(p))p='home';
  if(p==='home'&&page!=='home'&&history.state&&history.state.ww&&history.state.ww!=='home'){
    history.back();return; /* popstate Home render করবে */
  }
  /* Maths page থেকে back = নিজের calculator page, Home নয় */
  if(page.indexOf('maths:')===0&&p===page.slice(6)&&history.state&&history.state.ww===page){
    history.back();return; /* popstate calculator render করবে */
  }
  var fromPage=page;
  page=p;
  try{
    if((history.state&&history.state.ww==='home'&&p!=='home')||(p.indexOf('maths:')===0&&fromPage===p.slice(6)))
      history.pushState({ww:p},'',pathFor(p));
    else
      history.replaceState({ww:p},'',pathFor(p));
  }catch(e){}
  if(TOOLS[p]){recent=[p].concat(recent.filter(function(x){return x!==p;})).slice(0,4);}
  render();window.scrollTo(0,0);
}
function seedHistory(){
  if(!isValidPage(page))page='home';
  try{
    if(page==='home')history.replaceState({ww:'home'},'',pathFor('home'));
    else{
      history.replaceState({ww:'home'},'',pathFor('home'));
      /* সরাসরি maths link-এ ঢুকলেও back যাবে নিজের calculator-এ */
      if(page.indexOf('maths:')===0)history.pushState({ww:page.slice(6)},'',pathFor(page.slice(6)));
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
  return '<a class="tool" href="'+pathFor(k)+'" data-go="'+k+'"><span class="ti" style="background:'+col+'22;color:'+col+'">'+ic(t.i)+'</span><h3 class="tooltitle">'+t.n+'</h3><p>'+t.d+'</p>'+
    '<span class="cfoot"><span class="src">'+esc(TOOL_SRC[k]||catOf(k))+'</span>'+
    '</span></a>';
}
/* ---- View count: Vercel /api (Upstash), fallback abacus. সবসময় idle-এ,
   render কখনো আটকায় না; শেষ জানা সংখ্যা cache থেকে সঙ্গে সঙ্গে দেখায় ---- */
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
  var apkEl=document.getElementById('apkdlcount');
  if(apkEl&&typeof fetch==='function')idleRun(function(){
    fetch('/api/apk-download?count=1').then(function(r){return r.json();}).then(function(d){
      var e=document.getElementById('apkdlcount');
      if(e)e.textContent=(d&&d.configured&&d.downloads!=null)?('এখন পর্যন্ত '+d.downloads+' বার download হয়েছে'):'download count শীঘ্রই দেখা যাবে';
    }).catch(function(){var e=document.getElementById('apkdlcount');if(e)e.textContent='';});
  });
}
function countPageView(p){
  /* V10.0: view count পেজে দেখানো হয় না, backend counting আগের মতোই চলে */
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
    }).catch(function(){});
  });
}

function helplineStrip(){
  var lines=[['DESCO','16120'],['DPDC','16116'],['BREB পল্লী বিদ্যুৎ','16899'],['NESCO','16603'],['BPDB','16200'],['WZPDCL','16117']];
  return '<section class="helpline" aria-label="বিদ্যুৎ হেল্পলাইন"><div class="hltext"><span class="hlicon">☎</span><div><h2>বিদ্যুৎ নেই বা বিলে সমস্যা?</h2><p>আপনার বিতরণ কোম্পানিতে কল করুন — যেকোনো ফোন থেকে ফ্রি, 24/7।</p></div></div>'+
    '<div class="hlgrid">'+lines.map(function(x){
      return '<a class="hlcard" href="tel:'+x[1]+'"><span>'+x[0]+'</span><b>'+x[1]+'</b></a>';}).join('')+
    '<a class="hlcard hlmain" href="tel:16999"><span>☎ বিদ্যুৎ বিভাগ কেন্দ্রীয় সেবা</span><b>16999</b></a></div></section>';
}
/* ================= ১. Home ================= */
function pgHome(){
  var q=S.home.q.trim().toLowerCase();
  var found=TOOL_ORDER.filter(function(k){return !q||(TOOLS[k].n+' '+TOOLS[k].d+' '+catOf(k)).toLowerCase().indexOf(q)>-1;});
  var h='<div class="ticker" role="note"><span class="tickerin">📢 BERC জুন ২০২৬ tariff অনুযায়ী বিল হিসাব · BNBC 2020 voltage drop সীমা 2.5% · Net metering export credit 90% · সব 22 calculator অফলাইনেও চলে · হিসাব চূড়ান্ত নয়, যাচাই করে নিবেন</span></div>';
  h+='<section class="hero"><div class="eyebrow">BANGLADESH ELECTRICAL ENGINEERING SUITE · BNBC · DESCO/DPDC · BERC জুন ২০২৬</div>'+
    '<h1>ইলেকট্রিক্যাল হিসাব এখন সহজ, নির্ভুল ও অফলাইনে</h1>'+
    '<p>'+TOOL_ORDER.length+'টা calculator, electrician, diploma/BSc engineer আর বাড়ির মালিকের জন্য। সম্পূর্ণ ফ্রি, open source, beta v0.50।</p>'+
    '<a class="btn primary herocta" href="/electricity-bill-calculator" data-go="bill">🧾 বিদ্যুৎ বিল হিসাব (BERC ২০২৬)</a>'+
    '<div class="herostats"><div class="hs"><b>'+TOOL_ORDER.length+'</b><span>calculator — সব চলছে</span></div>'+
    '<div class="hs"><b>90%</b><span>net metering export credit</span></div>'+
    '<div class="hs"><b>2.5%</b><span>BNBC voltage drop সীমা</span></div></div></section>';
  h+='<div class="searchbar bigsearch">'+ic('search')+'<input type="text" id="hq" placeholder="যেকোনো calculator খুঁজুন… যেমন: Load, Cable, MCB, Earthing, Bill, Motor, Solar" value="'+esc(S.home.q)+'" aria-label="Calculator খুঁজুন"></div>';
  h+='<div class="chips catchips" role="group" aria-label="বিভাগ">'+
    '<button class="chip'+(S.home.cat==='সব'?' on':'')+'" data-homecat="সব">সব ('+TOOL_ORDER.length+')</button>'+
    CATS.map(function(c){return '<button class="chip'+(S.home.cat===c?' on':'')+'" data-homecat="'+c+'">'+c+' ('+catCount(c)+')</button>';}).join('')+'</div>';
  h+='<p class="countline"><b>'+found.length+'টা</b> ফ্রি calculator — সম্পূর্ণ ফ্রি, রেজিস্ট্রেশন ছাড়াই</p>';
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
    h+='<div style="margin-top:22px"><a class="btn navy" href="/library" data-go="library">'+ic('grid')+'সব '+TOOL_ORDER.length+' calculator দেখুন</a></div>';
    h+=helplineStrip();
    if(!window.WW_APP)h+='<div class="card" style="margin-top:26px"><h2>📱 Android APK — offline-এও চলবে</h2><p class="hint">APK install করে internet ছাড়াই সব 22 calculator আর guide ব্যবহার করুন। Version: <b>beta v0.50</b> · <span id="apkdlcount">download count আসতেছে…</span></p><a class="btn primary" href="/api/apk-download" download>'+ic('download')+'WattWise.apk download করুন</a><p class="hint" style="margin-top:8px">Install-এর সময় “unknown source” allow করতে হতে পারে (Play Store-এর বাইরে বলে)। নতুন update এলে app-এই জানিয়ে দেবে।</p></div>';
    h+='<h2 class="sect">সাধারণ প্রশ্ন</h2><div class="card faqcard">'+FAQ_HOME.map(function(q){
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
  var list=TOOL_ORDER.filter(function(k){return !q||(TOOLS[k].n+' '+TOOLS[k].d+' '+catOf(k)).toLowerCase().indexOf(q)>-1;});
  var h=head('Calculator Library',TOOL_ORDER.length+'টি calculator — Home-এর সঙ্গে একই নাম, একই ক্রম।','library');
  h+='<div class="card"><h2>📖 Guide ও লেখা</h2><p class="hint">বিল, cable, MCB/RCCB, earthing, solar net metering — বাংলায় সহজ ব্যাখ্যা, calculator-এর linkসহ।</p><a class="btn primary" href="/guides" data-go="guides">Guide পড়ুন →</a></div>';
  h+='<div class="searchbar">'+ic('search')+'<input type="text" id="lq" placeholder="Calculator খুঁজুন…" value="'+esc(st.q)+'" aria-label="Calculator খুঁজুন"></div>';
  h+='<div class="chips">'+['সব'].concat(CATS).map(function(c){
    return '<button class="chip'+((st.phase===c||(c==='সব'&&!st.phase))?' on':'')+'" data-phase="'+c+'">'+c+(c==='সব'?' ('+TOOL_ORDER.length+')':' ('+catCount(c)+')')+'</button>';}).join('')+'</div>';
  var shown=list.filter(function(k){return !st.phase||st.phase==='সব'||catOf(k)===st.phase;});
  h+=shown.length?'<div class="toolgrid">'+shown.map(toolCard).join('')+'</div>'
    :'<div class="card"><p style="color:var(--muted)">কিছু পাওয়া যায়নি।</p></div>';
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

/* V10.0 Alpha: home-type presets — existing APPLIANCES data দিয়েই rows বসে */
var HOME_PRESETS={
 room:{n:'এক রুম / মেস',d:'2 light, 1 fan, phone, router',rows:[[0,2],[2,1],[11,1]]},
 smallflat:{n:'ছোট ফ্ল্যাট',d:'2 room, fridge, TV, AC নেই',rows:[[0,6],[1,2],[2,3],[9,1],[11,1],[19,1]]},
 flatac:{n:'ফ্ল্যাট + AC',d:'3 room, রাতে 1.5 ton AC',rows:[[0,8],[2,4],[7,1],[9,1],[11,1],[16,1],[19,1]]},
 largeflat:{n:'বড় ফ্ল্যাট',d:'4 room, inverter AC, geyser',rows:[[0,12],[2,6],[7,2],[6,1],[9,1],[10,1],[11,2],[16,1],[15,1],[17,1]]},
 village:{n:'গ্রামের বাসা',d:'Light, fan, TV, fridge',rows:[[0,4],[2,2],[11,1],[22,1],[9,1]]},
 summer:{n:'গরমের peak',d:'দিনরাত fan, air cooler',rows:[[0,8],[2,5],[7,2],[9,1],[29,1]]}
};
var APP_CATS=[['Lights',[0,1]],['Fans ও Cooling',[2,3,4,5,29]],['AC',[6,7,8]],
 ['Kitchen ও বাসা',[9,10,14,15,16,17,18,19,20,21]],['Electronics',[11,12,13,27,28]],
 ['অন্যান্য',[22,23,24,25,26,30,31,32]]];
function presetChips(){
  return '<section class="card presetcard"><h2>আপনার বাসার মতো একটা থেকে শুরু করুন</h2><div class="presetgrid">'+
    Object.keys(HOME_PRESETS).map(function(k){
      return '<button class="presetcardbtn" data-homepreset="'+k+'"><b>'+HOME_PRESETS[k].n+'</b><span>'+HOME_PRESETS[k].d+'</span></button>';}).join('')+
    '</div></section>'+
    '<div class="appmodal" id="appmodal" hidden><div class="appmodalbox" role="dialog" aria-modal="true" aria-label="যন্ত্র যোগ করুন">'+
    '<div class="appmodalhead"><b>যন্ত্র যোগ করুন</b><button class="iconbtn" data-act="appmodalclose" aria-label="বন্ধ করুন">'+ic('x')+'</button></div>'+
    '<input type="text" id="appq" placeholder="খুঁজুন: fan, AC, fridge…" aria-label="যন্ত্র খুঁজুন">'+
    '<div class="applist" id="applist">'+APP_CATS.map(function(c){
      return '<div class="appcat"><h3>'+c[0]+'</h3><div class="appgrid">'+c[1].map(function(j){
        var ap=APPLIANCES[j];
        return '<button data-addapp="'+j+'"><span>'+esc(ap[0])+'</span><b>'+(ap[1]||'—')+' W</b></button>';}).join('')+'</div></div>';}).join('')+
    '</div><button class="btn primary appdone" data-act="appmodalclose">Done</button></div></div>';
}
function pgLoad(){
  var st=S.load;
  return head('Load Calculator','আগে থেকে কিছু বসানো নেই — আপনার যন্ত্র select করুন, গড় watt নিজে আসবে, চাইলে বদলে নিন।','load',{back:1})+
  legend()+presetChips()+'<div class="workspace"><div class="card"><div class="yourapps"><h2>আপনার যন্ত্র</h2>'+
  '<div class="daysstep"><span>মাসে দিন</span><button data-act="daysminus" aria-label="দিন কমান">−</button><b>'+esc(st.days||30)+'</b><button data-act="daysplus" aria-label="দিন বাড়ান">+</button></div></div>'+
  '<p class="hint">Select করলেই BNBC/DESCO-র গড় watt বসবে। সংখ্যা লিখলেই পাশে মোট। আরেকটা load চাইলে নিচের বোতাম।</p>'+
  '<div class="rowhead"><div>যন্ত্র</div><div>সংখ্যা</div><div>Watt / টি</div><div style="text-align:right">মোট</div><div>x</div></div>'+
  '<div id="rows">'+st.rows.map(appRow).join('')+'</div>'+
  '<div class="appbtns"><button class="btn primary" data-act="appmodal">'+ic('plus')+'যন্ত্র যোগ করুন</button>'+
  '<button class="btn" data-act="customitem">Custom item</button>'+
  '<button class="btn ghost" data-act="clearrows">Clear</button></div>'+
  '<div style="height:18px"></div><div class="frow">'+
    field('তার কত লম্বা হবে','মিটার',num('length',st.length,'যেমন 30'))+
    field('Phase','',sel('phase',st.phase,[['auto','Auto — নিজে ঠিক করবে'],['1','1-phase (230 V)'],['3','3-phase (400 V)']]))+
  '</div><div class="frow">'+
    field('Demand factor','0–1',num('demand',st.demand,'0.8','0.05'))+
    field('Power factor','',num('pf',st.pf,'0.9','0.01'))+
  '</div><p style="font-size:13.5px;color:var(--muted)">Demand factor = একসঙ্গে চলা load ÷ মোট connected load (যেমন 5,000 W-এর মধ্যে 4,000 W একসঙ্গে চললে 0.8)। Diversity factor = 1 ÷ demand factor। তার যত লম্বা, voltage তত বেশি কমে।</p></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcLoad(){
  var st=S.load,rows=st.rows.filter(function(r){return r.item!==''&&has(r.qty)&&has(r.watt)&&n(r.qty)>0&&n(r.watt)>0;});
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
       :stat('এই তারে সর্বোচ্চ',f(vdCalc(ib,1,size,phase,'cu').max,1)+' <small>মিটার (2.5% drop-এ)</small>')+stat('তারের ক্ষমতা (Iz)',iz+' <small>A</small>'))+
    stat('Earth wire',earthWire(size)+' <small>mm²</small>')+
    stat('DB way (আনুমানিক)',ways+' <small>way</small>')+
    stat('Diversity factor',f(1/df)+' <small>· load factor আলাদা হিসাব Basic Tools-এ</small>')+
    stat('Protection', (inA<=63?'MCB':'MCCB')+' <small>'+inA+' A · curve Protection Device-এ</small>')+
    (inA>63?stat('Busbar ভাবুন','MCCB range <small>Busbar calculator-এ size দেখুন</small>',1):'')+'</div>';
  if(vd)h+=gauge(vd.pct);
  h+='<div class="checks">'+
    check(ib<=inA&&inA<=iz?'ok':'bad','Ib ≤ In ≤ Iz — '+f(ib)+' ≤ '+inA+' ≤ '+iz+' A','Load-এর current ≤ breaker ≤ তারের ক্ষমতা')+
    (vd?check(vd.pct<=VD_LIMIT?'ok':'bad','BNBC 2.5% check — '+(vd.pct<=VD_LIMIT?'Pass':'Fail'),
        vd.pct<=VD_LIMIT?f(len,1)+' মিটারে drop '+f(vd.pct)+'%':'এই দৈর্ঘ্যে আরও মোটা তার বা কাছের DB লাগবে'):'')+
    (kw>50?check('warn','50 kW-এর বেশি — BNBC অনুযায়ী নিজস্ব substation লাগবে','Transformer পেজে kVA দেখে নিন'):'')+
    (ib>630?check('bad','Current '+f(ib)+' A — এই calculator-এর breaker তালিকার (630 A) বাইরে','উপরে দেখানো 630 A যথেষ্ট নয়; বড় MCCB/ACB ও busbar design লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন'):'')+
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
    'যন্ত্রের গড় watt BNBC Table 8.1.16 ও DESCO নীতিমালা থেকে; গড় মান লেখা থাকলে nameplate দেখে যাচাই করে নিবেন। ফ্যান/inductive load-এ BNBC-র 1.65 factor প্রযোজ্য হতে পারে। Ampacity IEC 60364-5-52 ভিত্তিক রক্ষণশীল মান।')+noticeBox();
}

/* ================= Cable & VD ================= */
function cableOpts(autoLabel){
  return [['auto',autoLabel]].concat(CABLES.map(function(c){return [String(c[0]),c[0]+' mm² — ক্ষমতা '+c[1]+' A'];}));
}

var CABLE_TYPES={
 bya:{n:'BYA house wiring (PVC single core)',std:'BDS 900 · BS 6004',u0:450,u:750,um:750,temp:70,factor:1},
 frls:{n:'BYA-FR / FRLS skin coated',std:'BDS 900 · BS 6004 · IEC 60332/61034',u0:450,u:750,um:750,temp:70,factor:1},
 lszh:{n:'BHA LSZH-FR',std:'BS 7211 · BS EN 50363-7',u0:450,u:750,um:750,temp:70,factor:1},
 bym:{n:'BYM / BYFY sheathed flat',std:'BDS 900 (300/500V শ্রেণি)',u0:300,u:500,um:500,temp:70,factor:0.95},
 flexible:{n:'Flexible cord / TT flexible',std:'BDS 899 · BS 6500',u0:300,u:500,um:500,temp:70,factor:0.9},
 nyy:{n:'NYY / NAYY PVC power',std:'VDE 0271 · BDS IEC 60502-1',u0:600,u:1000,um:1200,temp:70,factor:1},
 xlpe:{n:'2XY / N2XY XLPE power',std:'IEC 60502-1',u0:600,u:1000,um:1200,temp:90,factor:1.18},
 armoured:{n:'Armoured NYFGbY / 2XRGY',std:'IEC 60502-1 · BS 5467',u0:600,u:1000,um:1200,temp:90,factor:1.1},
 mv:{n:'MV XLPE screened 6/10(12) kV',std:'IEC 60502-2',u0:6000,u:10000,um:12000,temp:90,factor:1.18}
};
function cableAmbientFactor(type,amb){
 var t=(CABLE_TYPES[type]||CABLE_TYPES.bya).temp;
 var table=t>=90?[[20,1.07],[25,1.04],[30,1],[35,0.96],[40,0.91],[45,0.86],[50,0.83]]
   :[[20,1.12],[25,1.06],[30,1],[35,0.94],[40,0.87],[45,0.79],[50,0.71]];
 amb=isFinite(amb)?amb:35;
 if(amb<=table[0][0])return table[0][1];
 for(var i=1;i<table.length;i++){if(amb<=table[i][0]){var a=table[i-1],b=table[i];
   return a[1]+(b[1]-a[1])*(amb-a[0])/(b[0]-a[0]);}}
 return table[table.length-1][1];
}
function cableFactor(st){
 var type=CABLE_TYPES[st.type]||CABLE_TYPES.bya;
 var install={conduit:1,clipped:1.25,tray:1.15,buried:0.9}[st.install]||1;
 var grouping={'1':1,'2':0.8,'3':0.7,'4':0.65}[String(st.grouping||'1')]||1;
 var manual=(has(st.derate)?n(st.derate):100)/100;
 return {type:type,install:install,grouping:grouping,ambient:cableAmbientFactor(st.type,n(st.ambient)),
   manual:manual,total:type.factor*install*grouping*cableAmbientFactor(st.type,n(st.ambient))*manual};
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
  field('তারের ধরন (company standard অনুযায়ী)','',sel('type',st.type,Object.keys(CABLE_TYPES).map(function(k){return [k,CABLE_TYPES[k].n+' — '+CABLE_TYPES[k].u0+'/'+CABLE_TYPES[k].u+'V'];})))+
  '<div class="frow">'+field('বসানোর ধরন','',sel('install',st.install,[['conduit','Conduit-এর ভিতরে'],['clipped','দেয়ালে clipped / খোলা'],['tray','Cable tray'],['buried','মাটির নিচে buried']]))+
  field('আশপাশের তাপমাত্রা','°C',num('ambient',st.ambient,'35'))+'</div>'+
  '<div class="frow">'+field('একসঙ্গে circuit (grouping)','টি',sel('grouping',st.grouping,[['1','1টি'],['2','2টি'],['3','3টি'],['4','4টি বা বেশি']]))+
  field('System voltage যাচাই','V',sel('sysv',st.sysv,[['230','230 V (1-phase)'],['400','400 V (3-phase)'],['11000','11 kV (MV feeder)'],['33000','33 kV (MV feeder)']]))+'</div>'+
  field('তারের size','mm²',sel('size',st.size,cableOpts('Auto — হিসাব করে বাছাই করবে')))+field('অতিরিক্ত derating','%',num('derate',st.derate,'100'))+
  '<p style="font-size:13.5px;color:var(--muted)">BNBC অনুযায়ী voltage drop সর্বোচ্চ 2.5% — তার বেশি হলে মোটা তার লাগবে।</p></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcCable(){
  var st=S.cable;summaries.cable=null;
  if(!has(st.power)||n(st.power)<=0){$('#res').innerHTML=emptyResult('Load (Watt) আর তারের দৈর্ঘ্য মিটারে লিখুন।');$('#extra').innerHTML=noticeBox();return;}
  var pf=n(st.pf);if(pfBad(pf)){$('#res').innerHTML='<div class="checks">'+check('bad','Power factor 0-এর বেশি, 1 বা তার কম হতে হবে।')+'</div>';return;}
  var phase=+st.phase,ib=current(n(st.power),phase,pf),inA=pickBreaker(ib);
  var len=has(st.length)?n(st.length):NaN;
  var cf=cableFactor(st);
  var auto=pickCable(ib,inA,len,phase,st.mat,cf.total);
  var size=st.size==='auto'?auto:+st.size, iz=Math.round(ampOf(size,st.mat)*cf.total);
  var sysv=n(st.sysv)||(phase===3?400:230), phaseV=sysv>1000?sysv/Math.sqrt(3):230;
  var peakV=phaseV*Math.sqrt(2), voltOk=cf.type.u0>=phaseV&&cf.type.u>=sysv;
  var rKm=RHO[st.mat]*1000/size, lossW=(phase===3?3:2)*ib*ib*(rKm/1000)*(isFinite(len)&&len>0?len:0);
  var vd=isFinite(len)&&len>0?vdCalc(ib,len,size,phase,st.mat):null;
  var okAmp=iz>=inA, okVd=!vd||vd.pct<=VD_LIMIT;
  var h='<div class="rlabel">'+(st.size==='auto'?'হিসাব করে বাছাই করা তার':'আপনার select করা তার')+'</div>'+
    '<div class="big"><span class="amber">'+size+' mm²</span> '+(st.mat==='cu'?'তামা':'অ্যালুমিনিয়াম')+'</div>'+
    '<div class="bigsmall">'+(inA<=63?'MCB':'MCCB')+' '+inA+' A'+(vd?' · voltage drop '+f(vd.pct)+'% — '+(okVd&&okAmp?'Pass':'Fail'):'')+'</div>';
  h+='<div class="statgrid">'+stat('Current (Ib)',f(ib)+' <small>A</small>')+
    stat('Breaker (In)',inA+' <small>A</small>')+
    stat('তারের ক্ষমতা (Iz)',iz+' <small>A</small>')+
    stat('Earth wire',earthWire(size)+' <small>mm²</small>')+
    stat('তারের ধরন ও standard','<small>'+esc(cf.type.n)+' · '+esc(cf.type.std)+'</small>')+
    stat('Voltage grade / peak','<small>U0/U(Um) '+cf.type.u0+'/'+cf.type.u+'('+cf.type.um+') V · system peak প্রায় '+fi(peakV)+' V</small>')+
    stat('Resistance','<small>'+f(rKm,3)+' Ω/km · I²R loss '+(isFinite(len)&&len>0?f(lossW,1)+' W':'দৈর্ঘ্য দিলে আসবে')+'</small>')+
    stat('Derating factor','<small>type '+f(cf.type.factor)+' × install '+f(cf.install)+' × ambient '+f(cf.ambient)+' × grouping '+f(cf.grouping)+' × manual '+f(cf.manual)+' = '+f(cf.total,3)+'</small>')+
    (vd?stat('Voltage drop',f(vd.v)+' <small>V</small>',1)+stat('এই তারে সর্বোচ্চ',f(vd.max,1)+' <small>মিটার</small>',1)
       :stat('এই তারে সর্বোচ্চ',f(vdCalc(ib,1,size,phase,st.mat).max,1)+' <small>মিটার (2.5% drop-এ)</small>',1)+stat('BNBC সীমা','2.5 <small>%</small>'))+'</div>';
  if(vd)h+=gauge(vd.pct);
  h+='<div class="checks">'+
    check(okAmp?'ok':'bad','Ampacity — তার '+iz+' A, breaker '+inA+' A',okAmp?'Ib ≤ In ≤ Iz ঠিক আছে':'তার breaker-এর চেয়ে দুর্বল — অন্তত '+auto+' mm² নিন')+
    (vd?check(okVd?'ok':'bad','BNBC 2.5% check — '+(okVd?'Pass':'Fail'),
      okVd?f(len,1)+' মিটারে '+f(vd.v)+' V কমবে':'সর্বোচ্চ '+f(vd.max,1)+' মিটার চলবে — অন্তত '+auto+' mm² নিন'):'')+
    check(voltOk?'ok':'bad','Voltage rating check — '+(voltOk?'Pass':'Fail'),
      voltOk?cf.type.u0+'/'+cf.type.u+'V grade এই system-এর জন্য যথেষ্ট':'এই grade এই system voltage-এর জন্য নয় — বেশি grade-এর তার নিন (MV-তে 6/10(12), 8.7/15, 18/30(36) kV grade দেখুন)')+
    (st.type==='mv'?check('warn','MV cable: ampacity মাটির তাপ, soil resistivity, গভীরতা ও grouping অনুযায়ী বদলায়','BRB catalogue শর্ত: conductor 90°C, মাটি 20°C, soil 100°C·cm/W, গভীরতা 900/1050 mm — manufacturer table যাচাই করে নিবেন'):'')+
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
    'Size বাছাই শুধু ampere/table দিয়ে নয়: load current + তারের ধরন ও company standard ('+esc(cf.type.std)+') + installation/ambient/grouping derating + resistance ও I²R loss + voltage drop 2.5% + voltage grade/peak voltage — সব একসঙ্গে বিবেচনা করে। BNBC ন্যূনতম size-ও ধরা হয়। Catalogue ampacity শর্তসাপেক্ষ, manufacturer table যাচাই করে নিবেন।')+noticeBox();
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
  return head('Protection Device','MCB, MCCB, RCBO, RCCB, overload relay, SPD, fuse — BD-তে পাওয়া size, curve/category, phase অনুযায়ী।','protection',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>Load-এর তথ্য</h2><p class="hint">নিয়ম একটাই: Ib ≤ In ≤ Iz — load ≤ breaker ≤ তার।</p>'+
  field('Load-এর ধরন','',sel('type',st.type,opts))+
  field('Load','Watt',num('power',st.power,'যেমন 3600'))+
  '<div class="frow">'+field('Phase','',sel('phase',st.phase,[['1','1-phase (230 V)'],['3','3-phase (400 V)']]))+
  field('Power factor','',num('pf',st.pf,'0.9','0.01'))+'</div>'+
  field('Device','',sel('device',st.device,[['auto','Auto — load অনুযায়ী'],['mcb','MCB'],['mccb','MCCB'],['rcbo','RCBO'],['rccb','RCCB'],['overload','Overload relay (motor)'],['spd','SPD (surge)'],['fuse','Fuse']]))+
  '<div class="frow">'+field('Fault level (থাকলে)','kA',num('fault',st.fault,'যেমন 10'))+
  field('Earth leakage','mA',sel('rcd',st.rcd,[['30','30 mA — মানুষের সুরক্ষা'],['100','100 mA'],['300','300 mA — fire protection']]))+'</div>'+
  field('বসানো তার','mm²',sel('cable',st.cable,cableOpts('Auto — হিসাবের তার ধরবে')))+
  '<p style="font-size:13.5px;color:var(--muted)">শুধু বাংলাদেশে পাওয়া size-ই সাজেস্ট করা হয়; হিসাবের size বাজারে না থাকলে পরের পাওয়া size দেওয়া হয়।</p></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function calcProtection(){
  var st=S.protection;summaries.protection=null;
  if(!has(st.power)||n(st.power)<=0){$('#res').innerHTML=emptyResult('Load-এর ধরন select করে Watt লিখুন — breaker, curve আর RCBO লাগবে কিনা এখানে আসবে।');$('#extra').innerHTML=noticeBox();return;}
  var pf=n(st.pf);if(pfBad(pf)){$('#res').innerHTML='<div class="checks">'+check('bad','Power factor 0-এর বেশি, 1 বা তার কম হতে হবে।')+'</div>';return;}
  var phase=+st.phase,ib=current(n(st.power),phase,pf),inA=pickBreaker(ib);
  var t=LOAD_TYPES[st.type]||['সাধারণ load','C','ধরন select করলে curve আরও নির্ভুল হবে'];
  var size=st.cable==='auto'?pickCable(ib,inA,NaN,phase,'cu'):+st.cable, iz=ampOf(size,'cu');
  var BD={mcb:[6,10,16,20,25,32,40,50,63],mccb:[16,25,32,40,50,63,80,100,125,160,200,250,320,400,500,630,800,1000,1250,1600],rcbo:[6,10,16,20,25,32,40,50,63],rccb:[25,40,63,80,100],fuse:[16,32,63,100]};
  var devKey=st.device&&st.device!=='auto'?st.device:(st.type==='bath'?'rcbo':(inA<=63?'mcb':'mccb'));
  var dev={mcb:'MCB',mccb:'MCCB',rcbo:'RCBO',rccb:'RCCB',overload:'Overload relay',spd:'SPD Type 2',fuse:'Fuse'}[devKey];
  if(BD[devKey]){var nxt=BD[devKey].filter(function(x){return x>=ib;})[0];if(nxt)inA=nxt;}
  var pole=phase===3?'TPN / 4-pole (3-phase-এ পাওয়া যায়)':'SPN / 2-pole (1-phase-এ পাওয়া যায়)';
  var faultKa=has(st.fault)?n(st.fault):NaN;
  var bc=isFinite(faultKa)?([6,10,16,25,36,50,65,100].filter(function(x){return x>=faultKa;})[0]||100):null;
  var catNote=devKey==='mccb'?'MCCB category: thermal-magnetic সাধারণ, electronic trip বড় frame-এ; breaking capacity fault level-এর উপরে নিন':devKey==='overload'?'Overload relay setting = motor FLC; range FLC অনুযায়ী বাছুন (MCB-র 2 step পরের নিয়ম যাচাই হয়নি, তাই বসানো হয়নি)':devKey==='spd'?'SPD Type 2, Uc 385 V, In 20 kA / Imax 40 kA শ্রেণি BD-তে পাওয়া যায়; LPS-এর সঙ্গে coordination যাচাই করে নিবেন':devKey==='rccb'||devKey==='rcbo'?'Type AC সাধারণ, Type A কিছু model-এ পাওয়া যায়; 30 mA মানুষের সুরক্ষা (IEC), BNBC clause নয়':'Curve B 3–5×, C 5–10×, D 10–20× In (IEC 60898); BD বাজারে C curve সবচেয়ে বেশি, B/D কিনতে গিয়ে যাচাই করে নিবেন';
  var ok=ib<=inA&&inA<=iz;
  var h='<div class="rlabel">Suggestion</div><div class="big"><span class="amber">'+dev+' '+inA+' A</span> · '+t[1]+' curve</div>'+
    '<div class="bigsmall">'+pole+(st.type==='bath'?' · 30 mA':'')+' — '+t[2]+'</div>';
  h+='<div class="statgrid">'+stat('Current (Ib)',f(ib)+' <small>A</small>')+
    stat('Breaker (In)',inA+' <small>A</small>',1)+
    stat('তার',size+' <small>mm² · '+iz+' A</small>')+
    stat('Earth leakage',(st.rcd||30)+' <small>mA</small>')+stat('Breaking capacity',bc?bc+' <small>kA বা বেশি</small>':'<small>fault level লিখুন</small>')+stat('Category / ধরন','<small>'+catNote+'</small>')+
    (st.type==='motor'||st.type==='ac'?stat('Starting current (প্রায়)',f(ib*(st.type==='motor'?6:5),1)+' <small>A</small>')+
      stat('Curve কেন',t[1]+' <small>curve</small>'):'')+'</div>';
  h+='<div class="checks">'+
    check(ok?'ok':'bad','Ib ≤ In ≤ Iz — '+f(ib)+' ≤ '+inA+' ≤ '+iz+' A',ok?'Breaker তারকে রক্ষা করবে':'তার দুর্বল — মোটা তার নিন, breaker বড় করবেন না')+
    check(bc?'ok':'warn',bc?'Breaking capacity '+bc+' kA ≥ fault '+faultKa+' kA':'Fault level লিখলে breaking capacity সাজেস্ট হবে','Earth-loop impedance জায়গায় মেপে যাচাই করে নিবেন')+'</div>';
  h+=racts('protection');
  $('#res').innerHTML=h;
  summaries.protection={t:'Protection Device',lines:[t[0]+' '+fi(n(st.power))+' W, '+phase+'-phase, current '+f(ib)+' A',
    dev+' '+inA+' A, '+t[1]+' curve, '+pole+', তার '+size+' mm²']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র ও ধাপ',
    '<span class="mono">I = '+(phase===3?'P / (√3 × 400 × PF)':'P / (230 × PF)')+' = '+f(ib)+' A → পরের standard rating '+inA+' A</span>'+
    'B curve 3–5 গুণে, C curve 5–10 গুণে, D curve 10–20 গুণে trip করে (IEC 60898)। RCD 30 mA IEC সুপারিশ, BNBC বাধ্যতামূলক বলে দাবি করা হয়নি। BD size: MCB/RCBO 6–63 A, RCCB 25–100 A, MCCB 16–1600 A।')+noticeBox();
}

/* ================= Earthing ================= */
var EARTH_METHODS={rod:'Rod earthing',pipe:'Pipe earthing',plate:'Plate earthing',chemical:'Chemical earthing'};
var EARTH_UNIT={rod:'rod',pipe:'pipe',plate:'plate',chemical:'pit'};
function earthExtraFields(st){
  if(st.method==='pipe')return '<div class="frow">'+
    field('Pipe-এর ধরন','',sel('pipetype',st.pipetype,[['gi','GI pipe (সাধারণ)'],['ci','Cast iron pipe'],['cu','Copper pipe']]))+
    field('Pipe-এর ব্যাস','cm',num('pipedia',st.pipedia,'5','0.1'))+'</div>'+
    '<div class="frow3">'+field('Pipe-এর দৈর্ঘ্য','মিটার',num('length',st.length,'3','0.5'))+
    field('Pipe wall পুরুত্ব','mm',num('pipewall',st.pipewall,'3.2','0.1'))+
    field('গায়ে ছিদ্র (perforated)','',sel('perforated',st.perforated,[['yes','হ্যাঁ — ছিদ্র করা'],['no','না — ছিদ্র ছাড়া']]))+'</div>'+
    field('Pipe-এর চারপাশে backfill','',sel('backfill',st.backfill,[['charcoal','কাঠকয়লা + লবণ (প্রচলিত)'],['bentonite','Bentonite'],['soil','শুধু মাটি']]));
  if(st.method==='plate')return '<div class="frow">'+
    field('Plate-এর ধরন','',sel('platetype',st.platetype,[['cu','Copper plate'],['gi','GI plate']]))+
    field('Plate পুরুত্ব','mm',num('platethick',st.platethick,'3','0.5'))+'</div>'+
    '<div class="frow3">'+field('Plate প্রস্থ','মিটার',num('platew',st.platew,'0.6','0.1'))+
    field('Plate উচ্চতা','মিটার',num('plateh',st.plateh,'0.6','0.1'))+
    field('পোঁতার গভীরতা','মিটার',num('platedepth',st.platedepth,'3','0.5'))+'</div>'+
    field('Plate-এর চারপাশে backfill','',sel('backfill',st.backfill,[['charcoal','কাঠকয়লা + লবণ (প্রচলিত)'],['bentonite','Bentonite'],['soil','শুধু মাটি']]));
  if(st.method==='chemical')return '<div class="frow">'+
    field('Chemical / compound-এর ধরন','',sel('chemtype',st.chemtype,[['compound','Earthing compound (বস্তা)'],['bentonite','Bentonite'],['charcoal','কাঠকয়লা + লবণ (প্রচলিত)']]))+
    field('ভিতরের rod-এর ধরন','',sel('rodtype',st.rodtype,[['cubond','Copper-bonded rod'],['gi','GI rod'],['cu','Copper rod']]))+'</div>'+
    '<div class="frow3">'+field('Rod-এর দৈর্ঘ্য','মিটার',num('length',st.length,'3','0.5'))+
    field('Rod কত মোটা','cm',num('dia',st.dia,'1.6','0.1'))+
    field('Bore / গর্তের ব্যাস','cm',num('bore',st.bore,'20','1'))+'</div>'+
    '<div class="frow">'+field('Compound পরিমাণ (প্রতি pit)','kg',num('compoundkg',st.compoundkg,'25','1'))+
    field('পানি / রক্ষণাবেক্ষণ','',sel('watering',st.watering,[['6m','প্রতি ৬ মাসে মাপ + পানি'],['12m','বছরে একবার মাপ'],['none','নিয়মিত নয়']]))+'</div>';
  return '<div class="frow3">'+field('Rod-এর দৈর্ঘ্য','মিটার',num('length',st.length,'3','0.5'))+
    field('Rod কত মোটা','cm',num('dia',st.dia,'1.6','0.1'))+
    field('Rod-এর ধরন','',sel('rodtype',st.rodtype,[['gi','GI rod'],['cubond','Copper-bonded rod'],['cu','Copper rod']]))+'</div>';
}
function pgEarthing(){
  var st=S.earthing;
  var opts=[['','— মাটির ধরন select করুন —']].concat(SOILS.map(function(s,i){return [String(i),s[0]];}));
  var unit=EARTH_UNIT[st.method]||'rod';
  return head('Earthing','মাটি select করলেই resistivity-র গড় মান আসবে — মাপা মান থাকলে বদলে নিন। ধরন বদলালে সেই ধরনের তথ্যই চাইবে।','earthing',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>মাটি ও '+EARTH_METHODS[st.method]+'</h2><p class="hint">দৈর্ঘ্য মিটারে, মোটা/ব্যাস cm-এ।</p>'+
  field('Earthing-এর ধরন','',sel('method',st.method,[['rod','Rod earthing'],['pipe','Pipe earthing'],['plate','Plate earthing'],['chemical','Chemical earthing']]))+
  field('মাটির ধরন','',sel('soil',st.soil,opts))+
  '<div class="frow">'+field('Soil resistivity','Ω·m',num('rho',st.rho,'select করলেই আসবে'))+
  field(unit.charAt(0).toUpperCase()+unit.slice(1)+' সংখ্যা','',num('rods',st.rods,'যেমন 5'))+'</div>'+
  earthExtraFields(st)+
  field('লক্ষ্য','Ω',num('target',st.target,'10'))+
  '<p style="font-size:13.5px;color:var(--muted)">Electrode-গুলোর মাঝে দূরত্ব অন্তত দৈর্ঘ্যের সমান রাখুন। BNBC অনুযায়ী earth rod অন্তত 1.25 cm মোটা। কাঠকয়লা+লবণে প্রথমে resistance কমলেও লবণ ধুয়ে যায় ও ধাতুতে মরিচা ধরে — নিয়মিত মেপে যাচাই করে নিবেন।</p></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>';
}
function rodR(rho,L,dCm){var d=dCm/100;return rho/(2*Math.PI*L)*(Math.log(8*L/d)-1);}
function calcEarthing(){
  var st=S.earthing;summaries.earthing=null;
  var unit=EARTH_UNIT[st.method]||'rod';
  if(has(st.rho)&&n(st.rho)<=0){$('#res').innerHTML='<div class="checks">'+check('bad','Soil resistivity শূন্যের বেশি হতে হবে (Ω·m) — ঋণাত্মক/শূন্য মান চলবে না।')+'</div>';$('#extra').innerHTML=noticeBox();return;}
  if(!has(st.rho)||!has(st.rods)||n(st.rods)<1){$('#res').innerHTML=emptyResult('মাটির ধরন select করে '+unit+' সংখ্যা লিখুন।');$('#extra').innerHTML=noticeBox();return;}
  var rho=n(st.rho),k=Math.round(n(st.rods)),target=n(st.target)||10;
  var one,spacing,detail='',formula='',warns='';
  var backfillFactor={charcoal:0.85,bentonite:0.9,soil:1}[st.backfill]||1;
  if(st.method==='pipe'){
    var L=n(st.length)||3,d=n(st.pipedia)||5;
    one=rodR(rho,L,d)*(st.perforated==='yes'?1:1.05)*backfillFactor;spacing=L;
    var pipeName={gi:'GI pipe',ci:'Cast iron pipe',cu:'Copper pipe'}[st.pipetype];
    detail=pipeName+' '+f(L,1)+' মিটার × ব্যাস '+d+' cm, wall '+(n(st.pipewall)||3.2)+' mm, '+(st.perforated==='yes'?'ছিদ্র করা':'ছিদ্র ছাড়া');
    formula='Pipe ≈ মোটা rod ধরে: R = ρ/(2πL) × (ln(8L/d) − 1), d = pipe-এর ব্যাস';
    if(st.backfill==='charcoal')warns+=check('warn','কাঠকয়লা+লবণ backfill — resistance সাময়িক কম ধরা হয়েছে (আনুমানিক)','লবণ ধুয়ে গেলে বাড়বে, pipe-এ মরিচাও ধরবে — নিয়মিত মাপুন');
    if(st.perforated!=='yes')warns+=check('warn','ছিদ্র ছাড়া pipe-এ পানি/আর্দ্রতা ভিতরে পৌঁছায় না','প্রচলিত pipe earthing-এ গায়ে ছিদ্র করে পানি দেওয়ার ব্যবস্থা থাকে');
  }else if(st.method==='plate'){
    var w=n(st.platew)||0.6,hh=n(st.plateh)||0.6,A=w*hh,dep=n(st.platedepth)||3;
    one=(rho/4)*Math.sqrt(Math.PI/A)*backfillFactor;spacing=Math.max(2,dep);
    detail=(st.platetype==='cu'?'Copper':'GI')+' plate '+w+'×'+hh+' মিটার ('+f(A)+' m²), পুরুত্ব '+(n(st.platethick)||3)+' mm, গভীরতা '+dep+' মিটার';
    formula='Plate: R ≈ (ρ/4) × √(π/A), A = plate-এর ক্ষেত্রফল (m²)';
    if((n(st.platethick)||3)<3)warns+=check('warn','Plate পাতলা ('+(n(st.platethick)||3)+' mm) — মরিচায় তাড়াতাড়ি ক্ষয় হতে পারে','পুরুত্ব ও উপাদান যাচাই করে নিবেন');
    if(st.backfill==='charcoal')warns+=check('warn','কাঠকয়লা+লবণ backfill — resistance সাময়িক কম ধরা হয়েছে (আনুমানিক)','লবণে plate-এর ক্ষয় বাড়ে — নিয়মিত মাপুন');
  }else if(st.method==='chemical'){
    var L2=n(st.length)||3,d2=n(st.dia)||1.6,bore=Math.max(n(st.bore)||20,d2+2);
    var chemFactor={compound:0.9,bentonite:0.92,charcoal:0.85}[st.chemtype]||0.9;
    one=rodR(rho,L2,bore)*chemFactor;spacing=L2;
    var vol=Math.PI/4*(Math.pow(bore/100,2)-Math.pow(d2/100,2))*L2;
    var needKg=vol*1200,givenKg=n(st.compoundkg)||0;
    var chemName={compound:'Earthing compound',bentonite:'Bentonite',charcoal:'কাঠকয়লা + লবণ'}[st.chemtype];
    detail=chemName+', rod '+f(L2,1)+' মিটার × '+d2+' cm, bore ব্যাস '+bore+' cm, compound '+givenKg+' kg/pit';
    formula='Chemical pit ≈ bore ব্যাসের মোটা electrode ধরে rod সূত্র, compound-এ আনুমানিক কম ধরা';
    if(givenKg<needKg*0.7)warns+=check('warn','Compound কম হতে পারে — bore ভরতে আনুমানিক '+fi(needKg)+' kg লাগতে পারে','বস্তার গায়ের নির্দেশনা যাচাই করে নিবেন');
    if(st.chemtype==='charcoal')warns+=check('warn','কাঠকয়লা+লবণ প্রচলিত পদ্ধতি — লবণ ধুয়ে যায়, rod-এ মরিচা ধরে','compound/bentonite-এ আর্দ্রতা বেশি দিন থাকে');
    if(st.watering==='none')warns+=check('warn','রক্ষণাবেক্ষণ না করলে compound শুকিয়ে resistance বাড়তে পারে','অন্তত বছরে একবার মেপে যাচাই করে নিবেন');
    if(d2<1.25)warns+=check('bad','Rod '+d2+' cm — BNBC-র ন্যূনতম 1.25 cm-এর কম');
  }else{
    var L3=n(st.length)||3,d3=n(st.dia)||1.6;
    one=rodR(rho,L3,d3);spacing=L3;
    var rodName={gi:'GI rod',cubond:'Copper-bonded rod',cu:'Copper rod'}[st.rodtype];
    detail=rodName+' '+f(L3,1)+' মিটার × '+d3+' cm';
    formula='একটা rod: R = ρ/(2πL) × (ln(8L/d) − 1)';
    if(d3<1.25)warns+=check('bad','Rod '+d3+' cm — BNBC-র ন্যূনতম 1.25 cm-এর কম');
    warns+=check('ok','Rod-এর উপাদানে resistance প্রায় বদলায় না — মাটিই মূল','উপাদান বাছাই মরিচা/আয়ুর জন্য: copper-bonded সাধারণত বেশি দিন টেকে');
  }
  function total(m){var eff=m===1?1:Math.max(.55,1-0.07*(m-1));return one/(m*eff);}
  var r=total(k),need=k;while(total(need)>target&&need<60)need++;
  var ok=r<=target;
  var h='<div class="rlabel">'+k+'টি '+unit+'-এ earth resistance ('+EARTH_METHODS[st.method]+')</div><div class="big"><span class="amber">'+f(r)+' Ω</span></div>'+
    '<div class="bigsmall">লক্ষ্য '+target+' Ω — '+(ok?'Pass':'আরও '+unit+' লাগবে')+'</div>';
  h+='<div class="statgrid">'+stat('একটা '+unit,f(one)+' <small>Ω</small>')+
    stat(k+'টি '+unit+' একসঙ্গে',f(r)+' <small>Ω</small>',1)+
    stat('লক্ষ্যে পৌঁছাতে',need+' <small>টি '+unit+'</small>')+
    stat('মাঝে দূরত্ব',f(spacing,1)+' <small>মিটার অন্তত</small>')+'</div>';
  h+='<div class="secttl">'+unit+' বাড়ালে resistance</div>'+[1,2,3,5,8,12].map(function(m){
    return '<div class="bar-row"><span class="nm">'+m+'টি '+unit+(m===k?' — আপনারটা':'')+'</span><b>'+f(total(m))+' Ω</b>'+
    '<span class="tr"><span class="fl" style="width:'+Math.min(100,total(m)/one*100)+'%"></span></span></div>';}).join('');
  h+='<div class="checks">'+check(ok?'ok':'bad',f(r)+' Ω '+(ok?'≤':'>')+' লক্ষ্য '+target+' Ω',
      ok?'মেপে নিশ্চিত হয়ে নিন — হিসাব গড় resistivity-র ওপর':'অন্তত '+need+'টি '+unit+', অথবা বড় electrode / treatment লাগবে')+warns+'</div>';
  h+=racts('earthing');
  $('#res').innerHTML=h;
  summaries.earthing={t:'Earthing',lines:[EARTH_METHODS[st.method]+': '+detail+', '+k+'টি',
    'Resistivity '+rho+' Ω·m, earth resistance প্রায় '+f(r)+' Ω (লক্ষ্য '+target+' Ω)']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র ও ধাপ',
    '<span class="mono">'+formula+' = '+f(one)+' Ω (একটা)</span>'+
    'Backfill/compound-এর কম ধরা আনুমানিক — আইন নয়, জায়গায় মেপে যাচাই করে নিবেন। একসঙ্গে অনেক electrode-এ পারস্পরিক প্রভাবের জন্য কার্যকারিতা কম ধরা হয়েছে। সাধারণ earthing লক্ষ্য প্রায় 1 Ω (বিদ্যুৎ বিধিমালা 2020), LPS earth BNBC অনুযায়ী ≤10/≤2 Ω।')+noticeBox();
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
  field('দেরিতে বিল দেওয়া (late fee)','',sel('late',st.late,[['no','সময়মতো — late fee নেই'],['yes','দেরি হয়েছে — এককালীন 5% late fee']]))+
  '<p style="font-size:13.5px;color:var(--muted)">Meter rent সব সংস্থায় যাচাই করা মান 1-phase ৳40, 3-phase ৳250, নিজের meter ০। BREB ৳80 শোনা গেলেও প্রমাণ মেলেনি — receipt দেখে যাচাই করে নিবেন।</p></div>'+
  '<div class="resultcol"><div class="result" id="res"></div><div id="extra"></div></div></div>'+prepaidCard(st);
}
function prepaidCard(st){
  var chips=[500,1000,2000,5000].map(function(a){
    return '<button class="amtchip'+(String(st.recharge)===String(a)?' on':'')+'" data-recharge="'+a+'">৳'+a.toLocaleString('en-IN')+'</button>';}).join('');
  return '<section class="card prepaidcard" id="prepaid"><h2>Prepaid recharge — meter-এ কত টাকা পৌঁছাবে</h2>'+
  '<p class="hint">Recharge-এর টাকা আর sanctioned load দিলেই দেখা যাবে কত টাকা energy হিসেবে meter-এ যাবে, আর মাসের প্রথম recharge-এ কেন কম যায়।</p>'+
  field('আপনি কত টাকা দেবেন','টাকা',num('recharge',st.recharge,'যেমন 600'))+
  '<div class="amtchips">'+chips+'</div>'+
  '<div class="frow"><div class="field"><label>Meter</label><div class="seg" role="group" aria-label="Phase">'+
    '<button class="'+(st.meter==='1p'?'on':'')+'" data-meter="1p">Single phase</button>'+
    '<button class="'+(st.meter==='3p'?'on':'')+'" data-meter="3p">Three phase</button></div></div>'+
  field('Sanctioned load','kW',num('kw',st.kw,'যেমন 2'))+'</div>'+
  '<div class="field"><label>কোন recharge?</label><div class="seg big" role="group" aria-label="প্রথম না দ্বিতীয় recharge">'+
    '<button class="'+(st.first==='yes'?'on':'')+'" data-first="yes">প্রথম recharge<small>demand + meter rent কাটবে</small></button>'+
    '<button class="'+(st.first==='no'?'on':'')+'" data-first="no">দ্বিতীয় recharge<small>এই মাসে কাটা হয়ে গেছে</small></button></div></div>'+
  '<div class="missedrow"><span>এর আগে বাদ পড়া মাস</span><div class="daysstep"><button data-act="missedminus" aria-label="বাদ পড়া মাস কমান">−</button><b>'+esc(st.missed||0)+'</b><button data-act="missedplus" aria-label="বাদ পড়া মাস বাড়ান">+</button></div></div>'+
  '<div id="prepaidres"></div></section>';
}
function prepaidResult(st,demand,rent){
  var el=document.getElementById('prepaidres');if(!el)return;
  if(st.prepaid!=='yes'){el.innerHTML='<div class="checks">'+check('warn','উপরে মিটারের ধরন “প্রিপেইড” select করুন','তাহলেই recharge-এর হিসাব এখানে আসবে')+'</div>';return;}
  if(!has(st.recharge)||n(st.recharge)<=0){el.innerHTML='<div class="checks">'+check('warn','Recharge-এর টাকা লিখুন','যেমন 600 টাকা — VAT, demand charge, meter rent আর rebate ভাগ করে দেখানো হবে')+'</div>';return;}
  var rec=n(st.recharge),months=(st.first==='yes'?1:0)+Math.max(0,Math.round(n(st.missed)||0));
  var deduct=(demand+rent)*months,vatAmt=rec-rec/1.05;
  var base=rec/1.05-deduct,rebate=base*0.005,toMeter=base*1.005;
  var second=(rec/1.05)*1.005;
  var wE=Math.max(0,toMeter/rec*100),wV=vatAmt/rec*100,wD=Math.max(0,deduct/rec*100);
  el.innerHTML='<div class="prepaidout"><div class="pohead"><div><span class="rlabel">Meter-এ পৌঁছাবে</span><div class="big"><span class="amber">৳'+f(toMeter)+'</span></div></div>'+
    '<div class="popay"><span>আপনি দিলেন</span><b>৳'+f(rec)+'</b></div></div>'+
    '<div class="breakbar" aria-hidden="true"><span class="bb-vat" style="width:'+wV+'%"></span><span class="bb-fix" style="width:'+wD+'%"></span><span class="bb-energy" style="width:'+wE+'%"></span></div>'+
    '<div class="breakrows">'+
    '<div class="brow"><span><i class="dotc c-vat"></i>VAT (5%)</span><b>− ৳'+f(vatAmt)+'</b></div>'+
    '<div class="brow"><span><i class="dotc c-fix"></i>Demand charge'+(months?' ('+months+' মাস)':'')+'</span><b>− ৳'+f(demand*months)+'</b></div>'+
    '<div class="brow"><span><i class="dotc c-fix"></i>Meter rent'+(months?' ('+months+' মাস)':'')+'</span><b>− ৳'+f(rent*months)+'</b></div>'+
    '<div class="brow"><span><i class="dotc c-reb"></i>Prepaid rebate (0.5%)</span><b>+ ৳'+f(rebate)+'</b></div></div>'+
    '<p class="prepaidnote">'+(st.first==='yes'
      ?'একই টাকা এই মাসে <b>দ্বিতীয় recharge</b> হিসেবে দিলে meter-এ যেত <b>৳'+f(second)+'</b> — fixed charge মাসে একবারই কাটে।'
      :'এটা দ্বিতীয় recharge বলে demand charge + meter rent কাটেনি। মাসের প্রথম recharge-এ ওগুলো একসঙ্গে কাটে।')+'</p></div>';
}
function calcBill(){
  var st=S.bill;summaries.bill=null;
  var type=st.type==='res'?'lta':st.type==='com'?'lte':st.type;
  var cat=BILL_CATS[type]||BILL_CATS.lta;
  if(has(st.units)&&n(st.units)<0){summaries.bill=null;
    $('#res').innerHTML='<div class="checks">'+check('bad','Unit ঋণাত্মক হতে পারে না — 0 বা তার বেশি unit লিখুন।','আপনি লিখেছেন: '+esc(st.units)+' unit')+'</div>';
    $('#extra').innerHTML=noticeBox();return;}
  if(has(st.kw)&&n(st.kw)<0){summaries.bill=null;
    $('#res').innerHTML='<div class="checks">'+check('bad','Sanctioned load ঋণাত্মক হতে পারে না — 0 বা তার বেশি kW লিখুন।')+'</div>';
    $('#extra').innerHTML=noticeBox();return;}
  if(!has(st.units)){$('#res').innerHTML=emptyResult('মাসে কত unit ব্যবহার হয়েছে লিখুন।');$('#extra').innerHTML=noticeBox();prepaidResult(st,(has(st.kw)?n(st.kw):0)*cat.demand,st.meter==='1p'?40:st.meter==='3p'?250:0);return;}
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
  prepaidResult(st,demand,rent);
  h+=racts('bill','<button class="btn" data-act="copybill">'+ic('copy')+'সারাংশ কপি</button>');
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
  field('একটা step','kVAr',sel('step',st.step,[['5','5 kVAr'],['10','10 kVAr'],['12.5','12.5 kVAr'],['25','25 kVAr']]))+'</div>'+
  '<div class="frow">'+field('Harmonics / VFD load আছে?','',sel('harmonics',st.harmonics,[['no','না'],['yes','হ্যাঁ — detuned reactor ভাবুন']]))+
  field('মাসিক energy charge (থাকলে)','টাকা',num('monthly',st.monthly,'surcharge টাকায় দেখতে'))+'</div></div>'+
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
    stat('kVA পরে',f(kw/p2,1)+' <small>kVA</small>')+
    stat('Capacitor current',f(bank*1000/(Math.sqrt(3)*400),1)+' <small>A</small>')+
    stat('Capacitor fuse / contactor',pickBreaker(bank*1000/(Math.sqrt(3)*400)*1.35)+' <small>A fuse শ্রেণি · contactor catalogue দেখুন</small>')+
    stat('APFC step ক্রম',steps+' <small>step × '+st.step+' kVAr, relay auto</small>')+
    (st.harmonics==='yes'?stat('Detuned reactor','7% <small>শ্রেণি ভাবুন — harmonics মেপে যাচাই করে নিবেন</small>',1):'')+
    (sur&&has(st.monthly)?stat('Surcharge সাশ্রয়','৳'+f(n(st.monthly)*sur/100,0)+' <small>/মাস আনুমানিক</small>',1):'')+'</div>';
  h+='<div class="checks">'+(sur?check('bad','এখন surcharge প্রায় '+f(sur)+'%','PF 0.95-এর নিচে প্রতি 0.01-এ energy charge-এর 0.75%')
      :check('ok','PF 0.95 বা উপরে — surcharge নেই'))+
    check('warn','হালকা load-এ over-compensation যাচাই করুন','APFC relay দিয়ে step নিজে ওঠানামা করাই নিয়ম')+'</div>';
  h+=racts('pf');
  $('#res').innerHTML=h;
  summaries.pf={t:'PF / PFI',lines:[kw+' kW, PF '+p1+' → '+p2,
    'Capacitor '+f(qc,1)+' kVAr — bank '+f(bank,1)+' kVAr, '+steps+' step; current '+f(i1,1)+' A → '+f(i2,1)+' A']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র',
    '<span class="mono">Qc = kW × (tanθ₁ − tanθ₂) = '+kw+' × ('+f(Math.tan(Math.acos(p1)),3)+' − '+f(Math.tan(Math.acos(Math.min(p2,0.9999))),3)+') = '+f(qc,1)+' kVAr</span>'+
    'আইনি ভিত্তি: বিদ্যুৎ বিধিমালা 2020 অনুযায়ী supply point-এ PF 0.95–1.00; Grid Code 0.90 lagging–0.95 leading। Surcharge PF 0.95-এর নিচে প্রতি 0.01-এ 0.75%। Discharge resistor ও APFC setting manufacturer manual দেখে যাচাই করে নিবেন।')+noticeBox();
}

/* ================= Transformer ================= */
function pgXfmr(){
  var st=S.xfmr;
  return head('Transformer','Load দিলে standard kVA, HT/LT current আর substation লাগবে কিনা।','xfmr',{back:1})+
  legend()+'<div class="workspace"><div class="card"><h2>Load</h2><p class="hint">BNBC: 50 kW-এর বেশি হলে নিজস্ব substation।</p>'+
  field('Demand load','kW',num('kw',st.kw,'যেমন 80'))+
  '<div class="frow3">'+field('Power factor','',num('pf',st.pf,'0.9','0.01'))+
  field('ভবিষ্যৎ margin','%',num('margin',st.margin,'25'))+
  field('HT voltage','kV',sel('ht',st.ht,[['11','11 kV (MT)'],['33','33 kV (HT)']]))+'</div>'+
  '<div class="frow3">'+field('Impedance %Z','%',num('z',st.z,'5','0.1'))+
  field('Tap','%',num('tap',st.tap,'0','0.5'))+
  field('Vector group','',sel('vector',st.vector,[['Dyn11','Dyn11'],['Dyn1','Dyn1'],['Yyn0','Yyn0'],['Dd0','Dd0']]))+'</div>'+
  '<div class="frow">'+field('ধরন','',sel('type',st.type,[['oil','Oil-immersed'],['dry','Dry type']]))+
  field('Cooling','',sel('cooling',st.cooling,[['ONAN','ONAN'],['ONAF','ONAF'],['AN','AN (dry)'],['AF','AF (dry)']]))+'</div></div>'+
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
    stat('খালি ক্ষমতা',f(kva-kw/pf,1)+' <small>kVA</small>')+
    stat('LT fault current (আনুমানিক)',f(iLT/((n(st.z)||5)/100)/1000,1)+' <small>kA · %Z '+(st.z||5)+'</small>',1)+
    stat('Tap-এ LT voltage',f(400*(1+(n(st.tap)||0)/100),0)+' <small>V</small>')+
    stat('Vector / cooling',st.vector+' <small>· '+st.cooling+' · '+(st.type==='dry'?'dry':'oil')+'</small>')+
    stat('Protection (Rules 2020)',kva<=250?'Drop-out fuse':kva<=500?'LBS':'ACB / VCB / SF6 / GIS')+
    (iLT>630?stat('Busbar ভাবুন',fi(iLT)+' <small>A — Busbar calculator</small>',1):'')+'</div>';
  h+='<div class="gauge"><div class="gl"><span>Loading '+f(loading,1)+'%</span><span>BNBC load factor 80%</span></div>'+
    '<div class="track"><div class="fill'+(loading>80?' bad':'')+'" style="width:'+Math.min(100,loading)+'%"></div></div></div>';
  h+='<div class="checks">'+
    (kw>50?check('warn','50 kW-এর বেশি — নিজস্ব substation লাগবে','BNBC 2020 Part 8')
          :check('ok','50 kW বা কম — LT সংযোগেই হতে পারে','3-phase LT সর্বোচ্চ 80 kW'))+
    check(loading<=80?'ok':'bad','Loading '+f(loading,1)+'% '+(loading<=80?'≤':'>')+' 80%')+
    (need>2500?check('bad','দরকার '+f(need,0)+' kVA — এই তালিকার সবচেয়ে বড় 2500 kVA-ও যথেষ্ট নয়','একাধিক transformer / বড় substation design লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন'):'')+'</div>';
  h+=racts('xfmr');
  $('#res').innerHTML=h;
  summaries.xfmr={t:'Transformer',lines:[kw+' kW, PF '+pf+', margin '+st.margin+'%',
    kva+' kVA ('+ht+' kV/400 V), loading '+f(loading,1)+'%, HT '+f(iHT,1)+' A, LT '+fi(iLT)+' A']};
  $('#extra').innerHTML=stepsBox('কেন এই ফল — সূত্র',
    '<span class="mono">kVA = kW/PF × (1+margin) = '+f(need,1)+' → পরের standard '+kva+' kVA</span>'+
    '<span class="mono">I = kVA × 1000 / (√3 × V)</span>Standard kVA: 25, 50, 63, 100, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1500, 2000, 2500 — BD-তে পাওয়া পরের size। Short-circuit বিস্তারিত Short-Circuit calculator-এ।')+noticeBox();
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
   c:function(s){var uf=n(s.a)*0.033;return [f(uf,1)+' µF (প্রায়)','প্রচলিত আন্দাজ — ফ্যানের nameplate দেখে নিন',[['বাজারের কাছের মান',(uf<2.75?'2.5':uf<3.25?'3.0':'3.5')+' µF']]];}},
 rms:{n:'RMS ↔ Peak',f:[['a','RMS voltage','V','যেমন 230'],['b','—','—','1']],
   c:function(s){return [f(n(s.a)*Math.sqrt(2),1)+' V peak','Peak = RMS × √2 · Peak-to-peak = 2 × peak',[['Peak-to-peak',f(n(s.a)*2*Math.sqrt(2),1)+' V']]];}},
 capcode:{n:'Capacitor code (104 ইত্যাদি)',f:[['a','Code','3 digit','যেমন 104'],['b','—','—','1']],
   c:function(s){var mm=String(Math.round(n(s.a))).padStart(3,'0');var pfv=parseInt(mm.slice(0,2),10)*Math.pow(10,+mm[2]);return [f(pfv,0)+' pF = '+f(pfv/1e6,4)+' µF','প্রথম 2 digit × 10^তৃতীয় digit pF',[['nF-এ',f(pfv/1000,1)+' nF']]];}},
 rescolor:{n:'Resistor colour code',f:[['a','1ম ও 2য় band (যেমন 47)','','যেমন 47'],['b','Multiplier band (0-9)','','যেমন 2']],
   c:function(s){var ohm=n(s.a)*Math.pow(10,n(s.b));return [f(ohm,0)+' Ω','(1ম×10+2য়) × 10^multiplier',[['kΩ-এ',f(ohm/1000,2)+' kΩ']]];}},
 runtime:{n:'mAh/Wh runtime',f:[['a','Capacity','mAh','যেমন 10000'],['b','Voltage × load ভাগ — V বসান, load 10W ধরা','V','যেমন 3.7']],
   c:function(s){var wh=n(s.a)*n(s.b)/1000;return [f(wh,1)+' Wh','Wh = mAh × V ÷ 1000',[['10 W load-এ (85%)',f(wh*0.85/10,1)+' ঘণ্টা']]];}},
 star:{n:'Star ↔ Delta resistance',f:[['a','RY','Ω','যেমন 10'],['b','—','—','1']],
   c:function(s){return [f(3*n(s.a),1)+' Ω (RΔ)','RΔ = 3 × RY · RY = RΔ ÷ 3',[['উল্টোটা',f(n(s.a)/3,2)+' Ω']]];}},
 loadfac:{n:'Load / demand / diversity factor',f:[['a','সর্বোচ্চ / connected load','kW','যেমন 5'],['b','গড় / একসঙ্গে চলা load','kW','যেমন 4']],
   c:function(s){var lf=n(s.b)/n(s.a);return [f(lf*100,1)+' %','Load/demand factor = গড় ÷ সর্বোচ্চ',[['Diversity factor',f(1/lf,2)]]];}},
 series:{n:'Series / parallel resistance',f:[['a','R1','Ω','যেমন 10'],['b','R2','Ω','যেমন 10']],
   c:function(s){return [f(n(s.a)*n(s.b)/(n(s.a)+n(s.b)),2)+' Ω parallel','Parallel = R1×R2÷(R1+R2) · Series = R1+R2',[['Series',f(n(s.a)+n(s.b),1)+' Ω']]];}}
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
      '<button class="btn small no-print" data-go="'+esc(r.pg)+'">আবার খুলুন</button>'+
      '<button class="iconbtn no-print" data-act="delrep" data-i="'+i+'" aria-label="Report থেকে বাদ দিন" style="height:38px">'+ic('x')+'</button></h3>'+
      '<ul>'+r.lines.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul></div>';
  }).join('');
  h+=exportCard()+'<div style="margin-top:16px">'+noticeBox()+'</div>';
  return h;
}
function reportText(){
  return 'WattWise — হিসাবের Report\n'+'='.repeat(30)+'\n\n'+report.map(function(r){
    return r.t+'\n'+r.lines.map(function(l){return '  • '+l;}).join('\n');}).join('\n\n')+
    '\n\nপ্রাথমিক নকশা সহায়ক হিসাব। “যাচাই করে নিবেন” মান অফিসিয়াল সূত্রে মেলানো হয়নি — চূড়ান্ত অনুমোদন লাইসেন্সপ্রাপ্ত প্রকৌশলীর।\n';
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
  if(/^[=+\-@\t\r]/.test(v))v="'"+v; /* spreadsheet formula injection guard */
  return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;
}
function exportCSVText(){
  var rows=[['Calculator','বিবরণ']];
  report.forEach(function(r){(r.lines||[]).forEach(function(l){rows.push([r.t,l]);});});
  /* BOM: Excel-এ Bangla ঠিক দেখানোর জন্য */
  return '\uFEFF'+rows.map(function(r){return r.map(csvCell).join(',');}).join('\r\n')+'\r\n';
}
function sanitizeImportValue(v,depth){
  if(depth>4)return undefined;
  if(v==null||typeof v==='boolean'||typeof v==='number')return v;
  if(typeof v==='string')return v.slice(0,1000);
  if(Array.isArray(v))return v.slice(0,100).map(function(x){return sanitizeImportValue(x,depth+1);})
    .filter(function(x){return x!==undefined;});
  if(typeof v==='object'){var o={};
    Object.keys(v).slice(0,100).forEach(function(k){
      if(k==='__proto__'||k==='constructor'||k==='prototype')return;
      var x=sanitizeImportValue(v[k],depth+1);if(x!==undefined)o[k]=x;});
    return o;}
  return undefined;
}
function parseImport(text){
  var d;
  try{d=JSON.parse(text);}catch(e){throw new Error('ফাইলটা পড়া যায়নি — WattWise-এর JSON export ফাইল বেছে নিন।');}
  if(!d||typeof d!=='object'||d.kind!=='wattwise-export'||!d.inputs||typeof d.inputs!=='object'||Array.isArray(d.inputs))
    throw new Error('এটা WattWise export ফাইল নয় — আগের নামানো JSON ফাইলটা বেছে নিন।');
  if(!Array.isArray(d.report))d.report=[];
  d.report=d.report.filter(function(r){return r&&typeof r.t==='string'&&Array.isArray(r.lines);})
    .slice(0,100)
    .map(function(r){var pg=String(r.pg||'');
      return {pg:/^[a-z0-9:-]{1,40}$/.test(pg)?pg:'',t:r.t.slice(0,200),
        lines:r.lines.slice(0,50).map(function(l){return String(l).slice(0,1000);})};});
  d.inputs=sanitizeImportValue(d.inputs,0)||{};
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
  report=deepCopy(d.report);saveReport();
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
  var h=head('Reference','কোন মান কোথা থেকে এসেছে, আর কোনটা এখনো যাচাই করে নিবেন — সব খোলামেলা।','reference');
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
    '<div class="card"><h2>তারের ক্ষমতা (ampacity)</h2><p class="hint">তামা, conduit-এ PVC — <b>table যাচাই করে নিবেন</b>।</p>'+
    '<table class="tbl"><tr><th>Size</th><th class="num">তামা</th><th class="num">অ্যালুমিনিয়াম</th></tr>'+
    CABLES.map(function(c){return '<tr><td>'+c[0]+' mm²</td><td class="num">'+c[1]+' A</td><td class="num">'+ampOf(c[0],'al')+' A</td></tr>';}).join('')+'</table></div>'+
    '<div class="card"><h2>Standard cable table (17 Dec 2026)</h2><p class="hint">এটি standard table, কারো ব্যক্তিগত note নয়। <b>Installation condition লেখা নেই</b> বলে এই মান হিসাবের table-এ বসানো হয়নি — হিসাব উপরের IEC-ভিত্তিক মানেই হয়, যেটা রক্ষণশীল। 25 mm²-এর breaker 86 A standard rating নয় (লেখা যেমন আছে তেমনই রাখা), 128/156 mm² standard size নয়, যাচাই করে নিবেন।</p>'+
    '<table class="tbl"><tr><th>Cable</th><th class="num">Note: max current</th><th class="num">Note: breaker</th><th class="num">WattWise হিসাব</th></tr>'+
    [[0.5,5,'—'],[0.75,7.5,'—'],[1,10,'—'],[1.5,14,10],[2,20,'—'],[2.5,22,20],[6,33,32],[10,58,50],[16,77,63],[25,102,86],[35,125,100],[50,150,125],[70,192,160],[95,230,200],[128,267,250],[156,290,250]]
    .map(function(r){var w=null;for(var i=0;i<CABLES.length;i++)if(CABLES[i][0]===r[0])w=CABLES[i][1];
      return '<tr><td>'+r[0]+' mm²</td><td class="num">'+r[1]+' A</td><td class="num">'+(r[2]==='—'?'—':r[2]+' A')+'</td><td class="num">'+(w?w+' A':'—')+'</td></tr>';}).join('')+
    '</table><p style="font-size:13.5px;color:var(--muted);margin-top:10px">Note-এ 4 mm² নেই; WattWise-এ 4 mm² = 24 A আছে। Condition (conduit/খোলা বাতাস, PVC/XLPE) জানা গেলে এই table যাচাই করে হিসাবের সঙ্গে মেলানো যাবে — ততদিন যাচাই করে নিবেন।</p></div>'+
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
    '<div class="card"><h2>এখনো যাচাই করে নিবেন</h2><div class="pts" style="margin-top:10px">'+
    ['সুইচ-সকেটের উচ্চতা (cm) — প্রচলিত মান','DESCO/NESCO ছাড়া বাকি কোম্পানির load sheet','মাটির resistivity-র গড় মান','আয়রন 1500W-এর BNBC label','Cable catalogue-এর edition ও XLPE 1.5mm² 23/24A দ্বন্দ্ব','BERC মূল আদেশের gazette নম্বর']
    .map(function(x){return '<div class="pt">'+ic('warn')+'<div>'+x+'</div></div>';}).join('')+'</div></div>'+
    '</div></div>';
  return h;
}


/* ================= Settings ================= */
function pgSettings(){
  var st=S.settings;
  return head('Settings','চেহারা আর সংখ্যার ধরন — বদলালেই সঙ্গে সঙ্গে সব পেজে কাজ করবে।','settings')+
   '<div class="card" style="max-width:620px"><h2>পছন্দ</h2><p class="hint">Theme, দশমিক ঘর আর সতর্কতা নোট এখান থেকে বদলান — বদলালেই সঙ্গে সঙ্গে কাজ করবে। নিচের বোতামে এই device-এ রাখা WattWise-এর খসড়া ও পছন্দ মুছে আগের অবস্থায় ফিরবে।</p>'+
  field('Theme','',sel('theme',st.theme,[['auto','Auto — device অনুযায়ী'],['light','Light — হালকা'],['dark','Dark — গাঢ়']]))+
  field('দশমিকের পর কয় ঘর','',sel('dec',st.dec,[['1','1 ঘর — 15.8 A'],['2','2 ঘর — 15.75 A'],['3','3 ঘর — 15.750 A']]))+
  field('সতর্কতা ও যাচাইয়ের নোট','',sel('notice',st.notice,[['yes','দেখাবেন'],['no','লুকিয়ে রাখুন']]))+
  '<button class="btn clear" data-act="resetall" style="margin:6px 0 14px">'+ic('eraser')+'সব খসড়া ও পছন্দ মুছুন (রিসেট)</button>'+'<div class="pts" style="margin-top:6px">'+
  '<div class="pt">'+ic('layout')+'<div><b>একক</b><small>দৈর্ঘ্য মিটারে, উচ্চতা cm-এ — সব পেজে একই</small></div><span class="h">মিটার · cm</span></div>'+
  '<div class="pt">'+ic('bolt')+'<div><b>Voltage</b><small>বাংলাদেশের সরবরাহ</small></div><span class="h">230 / 400 V</span></div>'+
  '<div class="pt">'+ic('book')+'<div><b>নিয়ম</b><small>BNBC 2020 Part 8 · BERC জুন ২০২৬ · বিদ্যুৎ বিধিমালা 2020</small></div></div>'+
  '</div></div>'+
  '<div class="card" style="max-width:620px;margin-top:16px"><h2>Open Source</h2>'+
  '<p class="hint">'+esc((window.WW_CONFIG||{}).credit||'Open Source (MIT) · Built with Muse AI')+
  ' — যে কেউ contribute করতে পারবে: নতুন calculator, যেকোনো দেশের হিসাব, যেকোনো ভাষা।</p>'+
  '<a class="btn navy" href="'+esc((window.WW_CONFIG||{}).repo||'https://github.com/wkazisan/wattwise')+'" target="_blank" rel="noopener">'+ic('grid')+'Contribute on GitHub</a></div>';
}



/* SEO landing content for top calculators: explanation, formula, worked
   example, FAQ. Values verified by Muse; unverified items say যাচাই করে নিবেন. */
var LANDING={
bill:{h:'বাংলাদেশে বিদ্যুৎ বিল হিসাব — DPDC, DESCO, NESCO',
 p:'মাসের বিদ্যুৎ বিল শুধু unit × rate নয়। Slab অনুযায়ী energy charge, sanctioned load অনুযায়ী demand charge, মিটার ভাড়া আর VAT মিলিয়ে মোট বিল হয়। উপরের calculator-এ unit দিলে slab ভাগসহ পুরো হিসাব পাবেন।',
 f:['Energy (kWh) = Load (W) × ঘণ্টা ÷ 1000','Energy charge = Σ (slab-এর unit × slab rate)','মোট বিল = energy charge + demand charge + মিটার ভাড়া + VAT'],
 e:'উদাহরণ (rate শুধু উদাহরণের জন্য, আসল rate যাচাই করে নিবেন): fan 75W×12h×30d = 27 kWh, fridge গড় 150W×24h×30d = 108 kWh, light 5×12W×6h×30d = 10.8 kWh — মোট প্রায় 146 kWh। Slab ভাগ করে হিসাব করলেই বোঝা যাবে কোন slab-এ কত unit পড়ল।',
 q:[['1 unit মানে কত?','1 unit = 1 kWh — 1000W-এর যন্ত্র 1 ঘণ্টা চললে 1 unit।'],
    ['গরমে বিল বেশি আসে কেন?','AC ও fridge বেশি সময় চলে, unit বাড়ে, আর বেশি unit মানে উপরের slab-এর বেশি rate।'],
    ['এই হিসাব কি চূড়ান্ত?','না, প্রাথমিক ধারণা। আসল বিল বিতরণ কোম্পানির meter reading ও চলতি tariff অনুযায়ী হয় — যাচাই করে নিবেন।']]},
cable:{h:'Cable size ও voltage drop হিসাব — কত mm² তার লাগবে',
 p:'শুধু ampere দেখে তার বাছলে হবে না: load current, দৈর্ঘ্য, installation পদ্ধতি আর voltage drop — সব মিলিয়ে size ঠিক হয়। তার ছোট হলে গরম হবে, voltage কমবে, ঝুঁকি বাড়বে।',
 f:['I (1-phase) = P ÷ (V × PF)','I (3-phase) = P ÷ (√3 × V × PF)','Voltage drop ΔV (1-phase) = 2 × I × L × ρ ÷ A (ρ তামা ≈ 0.0172 Ω·mm²/m, L একদিকের দৈর্ঘ্য m, A mm²)','%Drop = ΔV ÷ V × 100'],
 e:'উদাহরণ 1 (cable): 5 kW, 400V 3-phase, PF 0.9 হলে I = 5000 ÷ (1.732 × 400 × 0.9) = 8.02 A। 50m দূরত্বে drop-এর হিসেবে দরকারি area প্রায় 0.69 mm² — অর্থাৎ এখানে drop নয়, ampacity (তার কত ampere নিতে পারে) ও ন্যূনতম size-ই size ঠিক করবে। Manufacturer-এর ampacity table যাচাই করে নিবেন। উদাহরণ 2 (voltage drop): 20 A, 30m (একদিক), 2.5 mm² তামা, 230V হলে ΔV = 2 × 20 × 30 × 0.0172 ÷ 2.5 = 8.26 V, অর্থাৎ 3.59% drop।',
 q:[['AC-র জন্য 2.5 mm² চলবে?','AC-র tonnage, current আর দৈর্ঘ্যের ওপর নির্ভর করে — উপরে হিসাব করে দেখুন, অনুমানে বসাবেন না।'],
    ['Voltage drop বেশি হলে কী হয়?','Motor/AC ঠিকমতো start নাও হতে পারে, light dim হতে পারে, তারে energy নষ্ট হয়। সমাধান বড় size-এর তার বা কম দৈর্ঘ্য।'],
    ['তামা নাকি aluminium?','একই current-এ aluminium-এ বড় size লাগে। কোনটা ব্যবহার করবেন তা installation ও বাজেট দেখে, ampacity table যাচাই করে নিবেন।']]},
battery:{h:'IPS / battery backup হিসাব — কত VA, কত Ah লাগবে',
 p:'Load shedding-এ fan-light চালাতে IPS ছোট হলে trip করবে, বড় হলে টাকা নষ্ট। মোট load (W), backup কত ঘণ্টা চান, battery কত volt — এই তিনটা জানলেই VA আর Ah বের হয়।',
 f:['IPS VA = মোট Load (W) ÷ PF','Battery Ah = Load (W) × backup (ঘণ্টা) ÷ (battery V × DoD × inverter efficiency)'],
 e:'উদাহরণ: 4 fan (75W করে) 300W + 6 LED (12W) 72W + TV 80W + router 10W = 462W। PF 0.8 ধরলে VA = 462 ÷ 0.8 = 578 VA, তাই পরের পাওয়া size 800 VA class। 4 ঘণ্টা backup, 12V battery, DoD 0.5 (lead-acid-এর আয়ুর জন্য), efficiency 0.85 ধরলে Ah = 462 × 4 ÷ (12 × 0.5 × 0.85) = 362 Ah। বাজারে পাওয়া battery size যাচাই করে নিবেন।',
 q:[['Fridge IPS-এ চলবে?','Fridge start-এর সময় surge current অনেক বেশি নেয় — IPS-এর surge VA যাচাই করে নিবেন, শুধু running watt দেখলে হবে না।'],
    ['Ah বাড়ালে কী হয়?','একই load-এ backup ঘণ্টা বাড়ে। তবে charger-এর ক্ষমতা আর charging time-ও মিলিয়ে দেখতে হয়।'],
    ['DoD 50% কেন?','Lead-acid battery প্রতিবার পুরো discharge করলে আয়ু কমে; অর্ধেক ব্যবহার ধরে হিসাব করলে battery বেশিদিন টেকে।']]},
solarpv:{h:'Rooftop solar sizing — কত kW panel লাগবে',
 p:'ছাদে solar বসানোর আগে দৈনিক কত unit (kWh) লাগে সেটা জানতে হয় — বিদ্যুৎ বিল থেকেই পাওয়া যায়। তারপর রোদের ঘণ্টা (peak sun hour) আর system efficiency দিয়ে panel-এর kW বের হয়।',
 f:['Panel kW = দৈনিক kWh ÷ (peak sun hour × system efficiency)','Battery Ah = backup Wh ÷ (V × DoD × efficiency)','Payback (বছর) = মোট খরচ ÷ (বছরে উৎপাদন kWh × tariff)'],
 e:'উদাহরণ: দৈনিক 10 kWh, peak sun hour 4.5 (জায়গা ও মৌসুম অনুযায়ী বদলায় — যাচাই করে নিবেন), efficiency 0.75 ধরলে kW = 10 ÷ (4.5 × 0.75) = 2.96, অর্থাৎ প্রায় 3 kW system। বাংলাদেশে সাধারণত দক্ষিণমুখী ছাদে panel ভালো কাজ করে, ছায়া আছে কিনা দেখে নিবেন।',
 q:[['Net metering-এ কত credit পাওয়া যায়?','WattWise-এর হিসেবে export credit 90% ধরা হয়; চলতি নিয়ম বিতরণ কোম্পানি থেকে যাচাই করে নিবেন।'],
    ['বর্ষায় generation কমে?','হ্যাঁ, মেঘলা দিনে উৎপাদন কমে — sizing-এর সময় মৌসুমের গড় ধরে হিসাব করা ভালো।'],
    ['On-grid নাকি hybrid?','On-grid-এ battery নেই, load shedding-এ backup পাবেন না। Hybrid-এ battery থাকে বলে backup মেলে, খরচও বেশি।']]}
};
function landingHtml(page){
  var L=LANDING[page];if(!L)return '';
  var h='<section class="card" id="formula" style="margin-top:16px"><h2>'+esc(L.h)+'</h2><p>'+esc(L.p)+'</p>';
  h+='<h3>Formula</h3><ol class="mathslist">'+L.f.map(function(x){return '<li><code>'+esc(x)+'</code></li>';}).join('')+'</ol>';
  h+='<h3>উদাহরণ</h3><p>'+esc(L.e)+'</p>';
  h+='<h3>সাধারণ প্রশ্ন</h3>'+L.q.map(function(q){return '<details class="steps"><summary>'+esc(q[0])+'</summary><div class="body"><p>'+esc(q[1])+'</p></div></details>';}).join('');
  h+='<p style="color:var(--muted)">হিসাব প্রাথমিক ধারণার জন্য — বাস্তবে কাজের আগে লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।</p></section>';
  return h;
}


/* V10.0 Alpha: unit-wise bill table (LT-A, 1 kW sanctioned, meter rent বাদ) */
function billUnitTable(){
  var units=[50,75,100,150,200,250,300,400,500,600,800,1000];
  var rows=units.map(function(u){
    var energy;
    if(u<=50)energy=u*4.63;
    else{energy=0;var prev=0;SLABS.forEach(function(s){
      var take=Math.max(0,Math.min(u,s[0])-prev);energy+=take*s[1];prev=s[0];});}
    var total=(energy+42)*1.05; /* demand 1kW=৳42, VAT 5%, meter rent বাদ */
    return '<tr><td>'+u+' unit</td><td class="num">৳'+f(energy)+'</td><td class="num">৳'+f(total)+'</td><td class="num">৳'+f(total/u)+'</td></tr>';
  }).join('');
  return '<section class="card" style="margin-top:16px"><h2>Unit অনুযায়ী বিলের তালিকা (LT-A আবাসিক)</h2>'+
    '<p class="hint">1 kW sanctioned load ধরে — energy charge + demand charge ৳42 + VAT 5%। <b>মিটার ভাড়া বাদ</b> (কোম্পানির 1-phase meter হলে আরও ৳40 + VAT যোগ হবে)। BERC জুন ২০২৬ slab অনুযায়ী; 50 unit পর্যন্ত lifeline ৳4.63/unit।</p>'+
    '<div class="tblwrap"><table class="tbl"><tr><th>ব্যবহার</th><th class="num">Energy charge</th><th class="num">মোট (ভাড়া বাদে)</th><th class="num">প্রতি unit গড়ে</th></tr>'+rows+'</table></div>'+
    '<p style="margin-top:10px">Demand charge কেন আসে, sanctioned load বাড়ালে কত বাড়ে — <a href="/guides/electricity-bill-bangladesh" data-go="guide:electricity-bill-bangladesh" style="color:var(--green);font-weight:700">বিদ্যুৎ বিল guide-এ পড়ুন</a> · <a href="/reference" data-go="reference" style="color:var(--green);font-weight:700">Reference-এ সব রেট</a></p></section>';
}
function calcExtras(page){
  var idx=TOOL_ORDER.indexOf(page);
  var prev=TOOL_ORDER[idx-1],next=TOOL_ORDER[idx+1];
  var h='<nav class="prevnext" aria-label="আগের পরের calculator">'+
    (prev?'<a class="pn" href="'+pathFor(prev)+'" data-go="'+prev+'">← আগের: '+TOOLS[prev].n+'</a>':'<span></span>')+
    (next?'<a class="pn" href="'+pathFor(next)+'" data-go="'+next+'">পরের: '+TOOLS[next].n+' →</a>':'<span></span>')+'</nav>';
  if(LANDING[page])h+=landingHtml(page);
  else{
    var t=TOOLS[page],rows=MATHS[page]||[];
    h+='<section class="card" id="formula" style="margin-top:16px"><h2>'+esc(t.n)+' — Formula ও Guide</h2><p>'+esc(t.d)+'</p>';
    if(rows.length)h+='<h3>Formula</h3><ol class="mathslist">'+rows.map(function(r){
      return '<li><code>'+esc(r)+'</code></li>';}).join('')+'</ol>';
    h+='<h3>উদাহরণ</h3><p>উপরে “উদাহরণ বসান” চাপলেই তৈরি মান বসে ফল দেখা যাবে — তারপর নিজের মান বদলে নিন, ফল সঙ্গে সঙ্গে বদলাবে। সূত্র: '+esc(TOOL_SRC[page]||'BNBC/BERC')+'।</p>'+
      '<h3>সাধারণ প্রশ্ন</h3>'+
      '<details class="steps"><summary>এই হিসাব কি চূড়ান্ত?</summary><div class="body"><p>না, প্রাথমিক ধারণার জন্য। বাস্তবে কাজের আগে লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।</p></div></details>'+
      '<details class="steps"><summary>মান কোথা থেকে এসেছে?</summary><div class="body"><p>সূত্র: '+esc(TOOL_SRC[page]||'BNBC/BERC')+'। যেখানে “যাচাই করে নিবেন” লেখা, সেই মান অফিসিয়াল সূত্রে নিশ্চিত নয়।</p></div></details>'+
      '<details class="steps"><summary>কোন size নেব?</summary><div class="body"><p>হিসাবের মানের পরের BD-তে পাওয়া available size-টাই suggestion-এ আসে — exact size বাজারে না থাকলে ছোটটা নয়, পরের বড়টা নিন।</p></div></details>'+
      '<details class="steps"><summary>উদাহরণ দিয়ে কীভাবে যাচাই করব?</summary><div class="body"><p>“উদাহরণ বসান” চাপলে তৈরি মান বসবে; উপরের formula-তে সেই মান বসিয়ে নিজে হিসাব করে result মিলিয়ে দেখুন।</p></div></details>'+
      '</section>';
  }
  var _g=(typeof GUIDES!=='undefined'?GUIDES:[]).filter(function(g){return g.calc===page;})[0];
  if(_g)h+='<div class="card" style="margin-top:16px"><h2>সম্পর্কিত Guide</h2><a class="rellink" href="/guides/'+_g.slug+'" data-go="guide:'+_g.slug+'"><span>'+esc(_g.t)+'</span><span>›</span></a></div>';
  if(page==='bill')h+=billUnitTable()+prepaidApplianceSection();
  h+='<div class="mathsbar"><a class="btn primary" href="#formula">📐 এই হিসাবের গণিত / Formula দেখুন</a></div>';
  return h;
}
var MATHS={
 load:['Connected load = Σ(watt × সংখ্যা)','Demand load = connected × demand factor','Diversity factor = 1 ÷ demand factor','I (1-phase) = W ÷ (230 × PF)','I (3-phase) = W ÷ (√3 × 400 × PF)'],
 cable:['R (Ω/km) = ρ × 1000 ÷ A; I²R loss = n × I² × R × L','Peak voltage = phase voltage × √2; U0 ≥ phase V ও U ≥ system V হতে হবে','Iz = ampacity × type × installation × ambient × grouping factor','VD (1-phase) = 2 × I × L × ρ ÷ A','VD (3-phase) = √3 × I × L × ρ ÷ A','VD% = VD ÷ V × 100 ≤ 2.5% (BNBC)','সর্বোচ্চ দৈর্ঘ্য = সীমার VD × A ÷ (k × I × ρ)','Iz = ampacity × derating factor'],
 protection:['Ib ≤ In ≤ Iz','MCB curve: B 3–5×, C 5–10×, D 10–20× In','Breaking capacity ≥ fault level (kA)','RCD 30 mA = মানুষের সুরক্ষা (IEC)','Overload relay setting = motor FLC'],
 earthing:['Rod/Pipe: R ≈ ρ/(2πL) × (ln(8L/d) − 1), pipe-এ d = pipe-এর ব্যাস','Plate: R ≈ (ρ/4) × √(π/A), A = ক্ষেত্রফল','Chemical: bore ব্যাসের electrode ধরে rod সূত্র, compound-এ আনুমানিক কম','n electrode সমান্তরে: R ≈ R₁ ÷ (n × ব্যবহার factor)','সাধারণ earthing লক্ষ্য প্রায় 1 Ω; LPS ≤10/≤2 Ω (BNBC)'],
 bill:['Slab ভাগ করে প্রতি unit-এর দাম','Demand charge = sanctioned kW × হার','VAT 5%','Prepaid: meter-এ = (recharge ÷ 1.05 − demand − rent) × 1.005','Late fee এককালীন 5%'],
 pf:['Qc = P × (tanθ₁ − tanθ₂)','θ = cos⁻¹(PF)','kVA = kW ÷ PF','Capacitor current = kVAr × 1000 ÷ (√3 × 400)','কখনোই fixed 60% kVAr নয়'],
 xfmr:['kVA = kW ÷ PF, পরের standard size','LT current = kVA × 1000 ÷ (√3 × 400)','HT current = kVA × 1000 ÷ (√3 × HT voltage)','Fault kA ≈ LT current ÷ (%Z ÷ 100) ÷ 1000'],
 basic:['V = I × R, P = V × I','Energy (kWh) = W × ঘণ্টা ÷ 1000','RMS = peak ÷ √2','Xc = 1 ÷ (2πfC), XL = 2πfL','RΔ = 3 × RY'],
 phasebal:['Imbalance % = (সর্বোচ্চ phase − গড়) ÷ গড় × 100','Neutral current = তিন phase current-এর vector যোগফল','প্রতি phase load কাছাকাছি রাখলে neutral current কমে'],
 motor:['FLC (3-phase) = kW×1000 ÷ (√3 × V × PF × η)','HP × 0.746 = kW (shaft)','Ns = 120f ÷ P, slip s = (Ns − Nr) ÷ Ns','Torque (Nm) = 9550 × kW ÷ rpm','Star-Delta starting current ≈ DOL-এর ⅓, torque-ও ≈ ⅓','VFD affinity: flow ∝ N, pressure ∝ N², power ∝ N³'],
 battery:['VA = W ÷ PF, inverter VA = load VA × surge factor','Battery Wh = V × Ah','Runtime (ঘণ্টা) = V × Ah × DoD × η ÷ W','Series-এ voltage যোগ, Ah একই; parallel-এ Ah যোগ, voltage একই','Charging time ≈ Ah ÷ charger A (taper-এর জন্য বেশি লাগতে পারে)'],
 generator:['Running kVA = kW ÷ PF','Motor starting kVA ≈ running kVA × starter factor (DOL ~6.75, Star-Delta ~2.25, soft ~3, VFD ~1.25 — আনুমানিক)','দরকারি kVA = max(running × (1+margin), অন্য load + starting-এর ধরা অংশ)','Loading % = running kVA ÷ generator kVA × 100','Current (3-phase) = kVA×1000 ÷ (√3 × 400)'],
 solarpv:['kWp = দৈনিক kWh ÷ (peak sun hour × system efficiency ~0.78)','Panel সংখ্যা = ceil(kWp×1000 ÷ panel W)','দৈনিক উৎপাদন = kWp × PSH × efficiency','Battery Ah = W × backup ঘণ্টা ÷ (V × DoD × η)','Net metering: export credit 90%, inverter AC ≤ sanctioned load-এর 100%'],
 irtest:['IR লক্ষ্য (আনুমানিক): প্রতি point-এ প্রায় 50 MΩ-এর বেশি ভালো','DAR = 1 মিনিট (60s) reading ÷ 30s reading','PI = 10 মিনিট reading ÷ 1 মিনিট reading','Reading কম হলে moisture/dirt/insulation damage সন্দেহ — যাচাই করে নিবেন'],
 maintenance:['Due = শেষ service-এর পর running hour ≥ interval','Calendar due = শেষ তারিখ + interval দিন','IR/thermography/torque check নির্দিষ্ট ব্যবধানে — record রাখুন'],
 shortcircuit:['Fault current ≈ full-load current ÷ (%Z ÷ 100)','Isc (kA) = kVA ÷ (√3 × kV × %Z ÷ 100) ÷ 1000','Breaker breaking capacity ≥ fault kA হতে হবে','Cable adiabatic: S ≥ I × √t ÷ k'],
 relay:['PSM = fault current ÷ pickup current','IDMT time = TMS × 0.14 ÷ (PSM^0.02 − 1) (standard inverse, আনুমানিক)','Coordination: downstream আগে trip, upstream backup — grading margin রাখুন'],
 safety:['Shock risk voltage, body resistance, path ও সময়ের ওপর নির্ভর করে','Arc flash PPE fault kA ও clearing time অনুযায়ী — study ছাড়া category ধরে নেবেন না','LOTO: isolate → lock → tag → test dead → earth'],
 electronics:['Diode: V ≈ 0.7V (Si) forward-এ','BJT: Ic = β × Ib, Ie = Ic + Ib','Op-amp inverting gain = −Rf ÷ Rin','Resistor colour code: digit, digit, multiplier, tolerance'],
 lps:['Down conductor সংখ্যা ≈ perimeter ÷ spacing (class অনুযায়ী)','Protection radius rolling sphere / protection angle দিয়ে — class অনুযায়ী','BNBC earth লক্ষ্য: ≤10 তলা 10 Ω, high-rise 2 Ω','SPD Type 2, Uc ও In/Imax nameplate দেখে বাছুন'],
 busbar:['দরকারি mm² = current ÷ current density (Cu ~1.5, Al ~1 A/mm² thumb rule, আনুমানিক)','Marginসহ current = load A × (1 + margin%)','Size = width × thickness ≥ দরকারি mm², পরের available size','Temperature/enclosure/short-circuit withstand যাচাই করে নিবেন'],
 wiringref:['Subcircuit: light/fan ও power circuit আলাদা রাখুন','Service cable load kW অনুযায়ী — Cable calculator-এ VD যাচাই করুন','BNBC height: socket 250 mm, switch board 1220 mm','RCD 30 mA (IEC সুপারিশ), earthing ছাড়া নয়']
};
function pgMaths(id){
  var t=TOOLS[id];if(!t)return pgLibrary();
  var rows=MATHS[id]||['Given → Formula → Step → Recommended — result card-এ প্রতিটা ধাপ দেখানো হয়।','মান চূড়ান্ত ধরে নেবেন না; লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।'];
  var h=head(t.n+' — গণিত ও Formula','Given → Formula → Step → Recommended','maths:'+id,{back:id});
  h+='<div class="card"><h2>'+esc(t.n)+' — এই হিসাব কী করে</h2><p>'+esc(t.d)+'</p><p>নিচে এই calculator-এর formulaগুলো দেওয়া আছে। প্রতিটা ধাপে Given (আপনার দেওয়া মান) formula-তে বসে, Step অনুযায়ী হিসাব এগোয়, আর শেষে Recommended মানে BD-তে পাওয়া পরের available size বাছা হয়। মান চূড়ান্ত ধরে নেবেন না — লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।</p></div>';
  h+='<div class="card"><h2>Formula</h2><ol class="mathslist">'+rows.map(function(r){return '<li><code>'+esc(r)+'</code></li>';}).join('')+'</ol>'+
   '<p style="color:var(--muted)">ধাপ: Given মান বসান, Formula-তে মান বসিয়ে Step অনুযায়ী হিসাব করুন, শেষে Recommended (BD-তে পাওয়া পরের size) বাছুন।</p>'+
   '<a class="btn primary" href="'+pathFor(id)+'" data-go="'+id+'">← '+t.n+'-এ ফিরুন</a></div>';
  return h;
}
function pgPolicy(kind){
  var priv=kind==='privacy';
  var h=head(priv?'Privacy Policy':'Use Policy',priv?'আপনার তথ্য কীভাবে থাকে':'WattWise ব্যবহারের শর্ত',priv?'privacy-policy':'use-policy');
  h+='<div class="card policy">'+(priv?
   '<h2>Privacy Policy</h2><p>WattWise-এ হিসাব আপনার browser-এই হয়। আপনি যা লেখেন তা আমাদের server-এ পাঠানো হয় না; theme আর হিসাবের খসড়া আপনার device-এর localStorage-এ থাকে, Settings থেকে মুছতে পারবেন।</p><p>শুধু anonymous page view count রাখা হয় — নাম, phone বা ব্যক্তিগত তথ্য নয়। কোনো বিজ্ঞাপন বা tracking cookie নেই।</p><p>তথ্যের সূত্র: সরকারি বই ও সরকারি সংস্থার প্রকাশনা — BNBC 2020, বিদ্যুৎ বিধিমালা 2020, BERC tariff order, Net Metering Guideline 2025 (বিদ্যুৎ বিভাগ), Grid Code (BERC)।</p>':
   '<h2>Use Policy</h2><p>WattWise beta v0.50 — শিক্ষা ও প্রাথমিক ধারণার জন্য। <b>এই site-এর হিসাব চূড়ান্ত ধরে নেবেন না।</b> বাস্তবে কাজের আগে লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।</p><p>তথ্যের সূত্র শুধু সরকারি বই ও সরকারি সংস্থার reference: BNBC 2020, বিদ্যুৎ বিধিমালা 2020, BERC tariff order, Net Metering Guideline 2025, Grid Code। যেখানে “যাচাই করে নিবেন” লেখা, সেই মান অফিসিয়াল সূত্রে নিশ্চিত নয়।</p><p>Open source (MIT) — code ব্যবহার করা যাবে, credit রাখবেন।</p>')+
   '<p><a href="/privacy-policy" data-go="privacy-policy">Privacy Policy</a> · <a href="/use-policy" data-go="use-policy">Use Policy</a></p></div>';
  return h;
}
function pgAbout(){
  var h=head('About Me','Waiz Kuruni Ahmed Zisan — WattWise-এর নির্মাতা','about-me');
  h+='<div class="card policy"><h2>Waiz Kuruni Ahmed Zisan</h2>'+
   '<p>Diploma in Electrical Technology, Mymensingh Polytechnic Institute। Automation Pro trainee, Ulterior Engineering Ltd — PLC, VFD, HMI ও control panel নিয়ে কাজ শিখছি। বর্তমানে BSc in EEE, Uttara University, Dhaka।</p>'+
   '<p><b>WattWise</b> আমার তৈরি বাংলাদেশের জন্য electrical calculation website — BERC tariff, BNBC আর সরকারি বিধিমালা অনুযায়ী হিসাব, সম্পূর্ণ ফ্রি ও open source (MIT)।</p>'+
   '<p><a href="/" data-go="home">← WattWise Home</a></p></div>';
  return h;
}



/* v0.40: guide-এর ভিতরে static table (bill slab / MCB / cable) */
function guideTable(slug){
  if(slug==='electricity-bill-bangladesh')
    return '<h2>LT-A slab তালিকা (BERC জুন ২০২৬)</h2><div class="tblwrap"><table class="tbl"><tr><th>Unit</th><th class="num">৳ / unit</th></tr>'+
      '<tr><td>Lifeline — 50 পর্যন্ত</td><td class="num">4.63</td></tr>'+
      SLABS.map(function(s,i){var lo=i===0?0:SLABS[i-1][0]+1;
        return '<tr><td>'+lo+'–'+(s[0]===Infinity?'এর বেশি':s[0])+'</td><td class="num">'+f(s[1])+'</td></tr>';}).join('')+
      '</table></div><p>Demand charge ৳42/kW/মাস, VAT 5%, প্রিপেইডে 0.5% ছাড়। মিটার ভাড়া: 1-phase ৳40, 3-phase ৳250, নিজের মিটার ০।</p>';
  if(slug==='mcb-rccb-selection')
    return '<h2>BD-তে পাওয়া MCB/RCBO size ও curve</h2><div class="tblwrap"><table class="tbl"><tr><th>Device</th><th>Size (A)</th><th>Curve / note</th></tr>'+
      '<tr><td>MCB / RCBO</td><td>6, 10, 16, 20, 25, 32, 40, 50, 63</td><td>B 3–5×, C 5–10×, D 10–20× In (IEC 60898)</td></tr>'+
      '<tr><td>RCCB</td><td>25, 40, 63, 80, 100</td><td>30 mA মানুষের সুরক্ষা (IEC)</td></tr>'+
      '<tr><td>MCCB</td><td>16–1600</td><td>Breaking capacity fault level-এর উপরে নিন</td></tr></table></div>'+
      '<p>নিয়ম: Ib ≤ In ≤ Iz — load ≤ breaker ≤ তারের ক্ষমতা।</p>';
  if(slug==='cable-size-selection')
    return '<h2>তারের ক্ষমতা (ampacity) — তামা, conduit-এ PVC</h2><p class="hint">Table যাচাই করে নিবেন — installation condition অনুযায়ী বদলায়।</p>'+
      '<div class="tblwrap"><table class="tbl"><tr><th>Size</th><th class="num">তামা</th><th class="num">অ্যালুমিনিয়াম</th></tr>'+
      CABLES.map(function(c){return '<tr><td>'+c[0]+' mm²</td><td class="num">'+c[1]+' A</td><td class="num">'+ampOf(c[0],'al')+' A</td></tr>';}).join('')+
      '</table></div><p>BNBC voltage drop সীমা 2.5% — দৈর্ঘ্য বেশি হলে ampacity ঠিক থাকলেও মোটা তার লাগতে পারে।</p>';
  return '';
}
/* v0.40: prepaid recharge + appliance running-cost section (bill page) */
function prepaidApplianceSection(){
  var apps=[['সিলিং ফ্যান',75,12],['LED বাল্ব',15,6],['ফ্রিজ (গড়)',150,24],['AC 1.5 ton',1800,8],['TV',150,6],['রাইস কুকার',700,1]];
  var rows=apps.map(function(x){
    var unit=x[1]*x[2]*30/1000;
    return '<tr><td>'+x[0]+'</td><td class="num">'+x[1]+' W × '+x[2]+' ঘণ্টা</td><td class="num">'+f(unit,1)+' unit</td><td class="num">≈ ৳'+f(unit*8.5,0)+'</td></tr>';
  }).join('');
  return '<section class="card" style="margin-top:16px"><h2>Prepaid recharge ও যন্ত্রের মাসিক খরচ</h2>'+
    '<p>প্রিপেইডে মাসের প্রথম recharge থেকে demand charge + মিটার ভাড়া একসঙ্গে কাটে, তারপর VAT বাদে 0.5% rebateসহ টাকা meter-এ যায়: <span class="mono">meter-এ = (recharge ÷ 1.05 − demand − ভাড়া) × 1.005</span>। উপরের calculator-এ recharge-এর টাকা বসালেই হিসাব আসবে।</p>'+
    '<h3>কোন যন্ত্র মাসে কত unit খায় (আনুমানিক)</h3>'+
    '<div class="tblwrap"><table class="tbl"><tr><th>যন্ত্র</th><th class="num">ব্যবহার</th><th class="num">মাসে</th><th class="num">খরচ (৳8.50/unit ধরে)</th></tr>'+rows+'</table></div>'+
    '<p class="hint">খরচ শুধু ধারণার জন্য — আসল বিল slab, demand charge, ভাড়া ও VATসহ উপরের calculator-এ হিসাব করুন। যন্ত্রের watt nameplate দেখে যাচাই করে নিবেন।</p></section>';
}
function guideBySlug(slug){return (typeof GUIDES!=='undefined'?GUIDES:[]).filter(function(g){return g.slug===slug;})[0];}
function pgGuides(){
 var h=head('Guide ও লেখা','Calculator ব্যবহারের আগে ধারণা পরিষ্কার করুন — প্রতিটা guide-এর শেষে সম্পর্কিত calculator-এর link।','guides',{back:1});
 h+='<div class="toolgrid">'+GUIDES.map(function(g){
  return '<a class="tool" href="/guides/'+g.slug+'" data-go="guide:'+g.slug+'"><span class="src">Guide · '+g.mins+' মিনিট</span><b>'+esc(g.t)+'</b><p>'+esc(g.d)+'</p></a>';}).join('')+'</div>';
 return h+noticeBox();
}
var GUIDE_LINKS=[['demand charge','bill','/electricity-bill-calculator'],
 ['prepaid recharge','bill','/electricity-bill-calculator'],['voltage drop','guide:cable-size-selection','/guides/cable-size-selection'],
 ['sanctioned load','guide:load-calculation-home','/guides/load-calculation-home'],['net metering','guide:solar-net-metering-bangladesh','/guides/solar-net-metering-bangladesh'],
 ['power factor','guide:power-factor-pfi','/guides/power-factor-pfi'],['MCB','guide:mcb-rccb-selection','/guides/mcb-rccb-selection'],
 ['RCCB','guide:mcb-rccb-selection','/guides/mcb-rccb-selection'],['earthing','guide:earthing-system','/guides/earthing-system'],
 ['motor','guide:motor-starter-vfd','/guides/motor-starter-vfd'],['cable size','cable','/cable-voltage-drop-calculator'],
 ['load calculation','load','/load-calculator'],['বিদ্যুৎ বিল','bill','/electricity-bill-calculator'],['slab','guide:electricity-bill-bangladesh','/guides/electricity-bill-bangladesh'],['voltage','cable','/cable-voltage-drop-calculator'],['VFD','guide:motor-starter-vfd','/guides/motor-starter-vfd'],['PFI','guide:power-factor-pfi','/guides/power-factor-pfi'],['solar','guide:solar-net-metering-bangladesh','/guides/solar-net-metering-bangladesh']];
function linkifyGuide(text,slug){
  var out=esc(text),used={};
  GUIDE_LINKS.forEach(function(L){
    if(L[1]==='guide:'+slug||used[L[1]])return;
    var i=out.toLowerCase().indexOf(L[0].toLowerCase());
    if(i<0)return;used[L[1]]=1;
    out=out.slice(0,i)+'<a class="inlink" href="'+L[2]+'" data-go="'+L[1]+'">'+out.slice(i,i+L[0].length)+'</a>'+out.slice(i+L[0].length);
  });
  return out;
}
function pgGuide(slug){
 var g=guideBySlug(slug);if(!g)return pgGuides();
 var h=head(esc(g.t),esc(g.d),'guide',{back:'guides'});
 h+='<article class="card guidebody"><p class="hint">লিখেছেন: <a href="/about-me">Waiz Kuruni Ahmed Zisan</a> · প্রকাশ: 20 December 2026 · হালনাগাদ: 27 December 2026</p><h2>এই guide-এ যা আছে</h2><ul>'+g.body.map(function(sec){return '<li>'+esc(sec[0])+'</li>';}).join('')+'</ul>'+g.body.map(function(sec){
   return '<h2>'+esc(sec[0])+'</h2><p>'+linkifyGuide(sec[1],slug)+'</p>';}).join('')+
  '<h2>সাধারণ প্রশ্ন</h2>'+g.faq.map(function(q){
   return '<h3>'+esc(q[0])+'</h3><p>'+linkifyGuide(q[1],slug)+'</p>';}).join('')+
  guideTable(slug)+
  '<h2>তথ্যের সূত্র</h2><p>সরকারি বই ও সরকারি সংস্থার প্রকাশনা — BNBC 2020, বিদ্যুৎ বিধিমালা 2020, BERC tariff order, Net Metering Guideline 2025 (বিদ্যুৎ বিভাগ), Grid Code (BERC)। হিসাব চূড়ান্ত নয় — লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।</p>'+
  '<p><a class="btn primary" href="'+pathFor(g.calc)+'" data-go="'+g.calc+'">এবার calculator-এ হিসাব করুন →</a></p></article>';
 var rel=GUIDES.filter(function(x){return x.slug!==slug;}).sort(function(a,b){return (catOf(b.calc)===catOf(g.calc)?1:0)-(catOf(a.calc)===catOf(g.calc)?1:0);}).slice(0,3);
 h+='<div class="card"><h2>আরো guide</h2>'+rel.map(function(x){
   return '<a class="rellink" href="/guides/'+x.slug+'" data-go="guide:'+x.slug+'"><span>'+esc(x.t)+'</span><span>›</span></a>';}).join('')+'</div>';
 return h+noticeBox();
}
/* ================= render & events ================= */
var PAGES={home:pgHome,library:pgLibrary,load:pgLoad,cable:pgCable,protection:pgProtection,earthing:pgEarthing,
  bill:pgBill,pf:pgPf,xfmr:pgXfmr,basic:pgBasic,report:pgReport,
  reference:pgReference,settings:pgSettings,guides:pgGuides};
var CALC={load:calcLoad,cable:calcCable,protection:calcProtection,earthing:calcEarthing,bill:calcBill,
  pf:calcPf,xfmr:calcXfmr,basic:calcBasic};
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
 home:{t:'WattWise — Electrical Calculator বাংলাদেশ | বিল, Cable',
       d:'বাংলাদেশের BNBC, DESCO ও BERC জুন ২০২৬ নিয়মে বিদ্যুৎ বিল, load, cable size, MCB, earthing, solarসহ ২২ calculator — ফ্রি, open source, অফলাইনেও চলে।'},
 library:{t:'সব Calculator — WattWise | ২২ Electrical Calculator',
       d:'WattWise-এর সব ২২ electrical calculator এক জায়গায়: বাসা ও বিল, energy ও ব্যাকআপ, শিল্প ও সেফটি, line ও power system, study tools।'},
 report:{t:'Report — WattWise',d:'আপনার করা electrical হিসাবগুলো এক জায়গায় — JSON, CSV, TXT export ও print।'},
 reference:{t:'Reference ও রেট তালিকা — WattWise | BERC Tariff, BNBC মান',
       d:'BERC জুন ২০২৬ tariff, demand charge, মিটার ভাড়া, BNBC cable/MCB মান ও সূত্রের তালিকা।'},
 settings:{t:'Settings — WattWise',d:'WattWise theme (Auto/Light/Dark) ও অন্যান্য সেটিংস।'},
 guides:{t:'Guide ও লেখা — Electrical হিসাব বাংলায় | WattWise',d:'বিদ্যুৎ বিল, cable size, MCB/RCCB, earthing, solar net metering, PF/PFI ও motor starter নিয়ে বাংলায় guide, calculator linkসহ।'},
};
var FAQ_HOME=[
 ['বিদ্যুৎ বিল হিসাব কোন রেটে হয়?','BERC-এর জুন ২০২৬ আদেশের জাতীয় রেটে — DESCO, DPDC, NESCO, BPDB, পল্লী বিদ্যুৎ ও WZPDCL সব সংস্থায় unit-এর রেট একই। Slab, demand charge, মিটার ভাড়া ও VATসহ পুরো বিল আসে।'],
 ['WattWise কি ফ্রি?','হ্যাঁ, সম্পূর্ণ ফ্রি ও open source (MIT)। কোনো রেজিস্ট্রেশন লাগে না, বিজ্ঞাপনও নেই।'],
 ['অফলাইনে চলবে?','হ্যাঁ, একবার খুললে PWA হিসেবে অফলাইনেও সব calculator চলে।'],
 ['হিসাবগুলো কোন নিয়মে করা?','BNBC, BERC ও DESCO-র যাচাই করা মান অনুযায়ী; যেখানে মান যাচাই করে নিবেন, সেখানে পেজেই লেখা থাকে।']
];
function setMeta(sel,attr,val){var el=document.querySelector(sel);if(el)el.setAttribute(attr,val);}
function toolTitle(name){
  var n=String(name||'').trim().replace(/(\bCalculator\b)(\s+\1\b)+/gi,'$1');
  return /\bCalculator\b/i.test(n)?n:n+' Calculator';
}
var GUIDE_SHORT_TITLES={"cable-size-selection": "কত mm² তার লাগবে — voltage drop ও derating | WattWise", "earthing-system": "Earthing — rod, pipe, plate, chemical ও ohm | WattWise", "electricity-bill-bangladesh": "বাংলাদেশে বিদ্যুৎ বিল হিসাব — BERC slab ও VAT | WattWise", "load-calculation-home": "বাসার load calculation — sanctioned load হিসাব | WattWise", "mcb-rccb-selection": "MCB, MCCB, RCCB, RCBO — কোনটা কখন, কত ampere | WattWise", "motor-starter-vfd": "Motor starter ও VFD — DOL, star-delta, overload | WattWise", "power-factor-pfi": "Power factor ও PFI — kVAr capacitor ও step | WattWise", "solar-net-metering-bangladesh": "Rooftop solar net metering — 90% export credit | WattWise"};
function mathsDesc(name,d){var full=name+'-এর গণিত: Given, Formula, Step — ধাপে ধাপে হিসাব। '+d;return full.length<=160?full:full.slice(0,157).replace(/\s+\S*$/,'')+'…';}
function updateMeta(){
  var m=null;
  if(page.indexOf('maths:')===0){var mid=page.slice(6);m={t:(TOOLS[mid]?TOOLS[mid].n:'Calculator')+' — গণিত ও Formula | WattWise',d:TOOLS[mid]?mathsDesc(TOOLS[mid].n,TOOLS[mid].d):'Given, Formula, Step — ধাপে ধাপে হিসাবের গণিত।'};}
  else if(page.indexOf('guide:')===0){var gg=guideBySlug(page.slice(6));if(gg)m={t:GUIDE_SHORT_TITLES[gg.slug]||gg.t+' | WattWise Guide',d:gg.d};}
  else if(page==='about-me')m={t:'About Me — Waiz Kuruni Ahmed Zisan | WattWise',d:'Waiz Kuruni Ahmed Zisan — Diploma Electrical, Mymensingh Polytechnic; Automation Pro, Ulterior Engineering; BSc EEE, Uttara University; WattWise creator.'};
  else if(page==='privacy-policy')m={t:'Privacy Policy | WattWise',d:'WattWise privacy policy — হিসাব browser-এই হয়, ব্যক্তিগত তথ্য সংগ্রহ হয় না।'};
  else if(page==='use-policy')m={t:'Use Policy | WattWise',d:'WattWise use policy — হিসাব চূড়ান্ত নয়, লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।'};
  else m=PAGE_META[page];
  if(!m&&TOOLS[page])m={t:toolTitle(TOOLS[page].n)+' — WattWise | বাংলায় হিসাব',
    d:TOOLS[page].d+' সূত্র: '+(TOOL_SRC[page]||'BNBC/BERC')+'। ফ্রি, রেজিস্ট্রেশন ছাড়াই।'};
  if(!m)m=PAGE_META.home;
  var url=SITE+pathFor(page);
  if(m.d&&m.d.length>160)m.d=m.d.slice(0,157).replace(/\s+\S*$/,'')+'…';
  document.title=m.t;
  var robots=document.querySelector('meta[name="robots"]');
  if(page==='report'||page==='settings'){if(!robots){robots=document.createElement('meta');robots.name='robots';document.head.appendChild(robots);}robots.content='noindex,follow';}
  else if(robots)robots.remove();
  setMeta('meta[name="description"]','content',m.d);
  setMeta('link[rel="canonical"]','href',url);
  setMeta('meta[property="og:title"]','content',m.t);
  setMeta('meta[property="og:description"]','content',m.d);
  setMeta('meta[property="og:url"]','content',url);
  setMeta('meta[name="twitter:title"]','content',m.t);
  setMeta('meta[name="twitter:description"]','content',m.d);
  var person=document.getElementById('ww-person');
  if(page==='about-me'){
    if(!person){person=document.createElement('script');person.type='application/ld+json';person.id='ww-person';document.head.appendChild(person);}
    person.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Person','@id':'https://wkazisan.pro.bd/#person',name:'Waiz Kuruni Ahmed Zisan',alternateName:['Ahmed Zisan','Engineer Zisan','ইঞ্জিনিয়ার জিসান','আহম্মেদ জিসান','ওয়াইজ কুরুনি আহম্মেদ জিসান','wkazisan'],url:'https://wkazisan.pro.bd',jobTitle:'Diploma Electrical Engineer',alumniOf:[{'@type':'CollegeOrUniversity',name:'Mymensingh Polytechnic Institute'},{'@type':'CollegeOrUniversity',name:'Uttara University'}],knowsAbout:['Industrial Automation','PLC','VFD','HMI','Motor Control','Electrical Calculation'],sameAs:['https://wkazisan.pro.bd','https://wkazisan.ami.bd','https://wattwise.asf.sale','https://github.com/wkazisan','https://www.linkedin.com/in/wkazisan','https://www.facebook.com/feo.y.hermoso']});
  }else if(person)person.remove();
  var ld=document.getElementById('ww-jsonld');
  if(ld){
    var graph=[{'@type':'Person','@id':'https://wkazisan.pro.bd/#person',name:'Waiz Kuruni Ahmed Zisan',alternateName:['Ahmed Zisan','Engineer Zisan','ইঞ্জিনিয়ার জিসান','আহম্মেদ জিসান','ওয়াইজ কুরুনি আহম্মেদ জিসান','wkazisan'],url:'https://wkazisan.pro.bd',sameAs:['https://wkazisan.pro.bd','https://wkazisan.ami.bd','https://wattwise.asf.sale','https://github.com/wkazisan','https://www.linkedin.com/in/wkazisan','https://www.facebook.com/feo.y.hermoso']},{'@type':'WebApplication','@id':SITE+'/#app',name:'WattWise',url:SITE+'/',
      applicationCategory:'UtilitiesApplication',operatingSystem:'Any',inLanguage:'bn',
      description:PAGE_META.home.d,offers:{'@type':'Offer',price:'0',priceCurrency:'BDT'},
      author:{'@id':'https://wkazisan.pro.bd/#person'},creator:{'@id':'https://wkazisan.pro.bd/#person'},
      license:'https://opensource.org/licenses/MIT',isAccessibleForFree:true}];
    if(page!=='home'){var crumbs=[{'@type':'ListItem',position:1,name:'হোম',item:SITE+'/'}];
      if(page.indexOf('maths:')===0&&TOOLS[page.slice(6)])crumbs.push({'@type':'ListItem',position:2,name:TOOLS[page.slice(6)].n,item:SITE+pathFor(page.slice(6))});
      if(page.indexOf('guide:')===0)crumbs.push({'@type':'ListItem',position:2,name:'Guide ও লেখা',item:SITE+'/guides'});
      crumbs.push({'@type':'ListItem',position:crumbs.length+1,name:(TOOLS[page]?TOOLS[page].n:page.indexOf('guide:')===0&&guideBySlug(page.slice(6))?guideBySlug(page.slice(6)).t:page.indexOf('maths:')===0&&TOOLS[page.slice(6)]?TOOLS[page.slice(6)].n+' — গণিত ও Formula':(PAGE_META[page]?PAGE_META[page].t.split(' — ')[0].split(' | ')[0]:m.t)),item:url});
      graph.push({'@type':'BreadcrumbList',itemListElement:crumbs});}
    graph.push({'@type':'WebSite','@id':SITE+'/#website',name:'WattWise',url:SITE+'/',inLanguage:'bn',publisher:{'@id':'https://wkazisan.pro.bd/#person'}});
    graph.push({'@type':'Organization','@id':SITE+'/#org',name:'WattWise',url:SITE+'/',logo:SITE+'/assets/og-image.png',founder:{'@id':'https://wkazisan.pro.bd/#person'}});
    if(page.indexOf('maths:')===0&&TOOLS[page.slice(6)])graph.push({'@type':'HowTo',name:TOOLS[page.slice(6)].n+' হিসাবের ধাপ',step:[
      {'@type':'HowToStep',name:'Given',text:'আপনার দেওয়া মান বসান।'},
      {'@type':'HowToStep',name:'Formula',text:'এই পেজের formula-তে মান বসান।'},
      {'@type':'HowToStep',name:'Step',text:'ধাপে ধাপে হিসাব করুন।'},
      {'@type':'HowToStep',name:'Recommended',text:'BD-তে পাওয়া পরের available size বাছুন, যাচাই করে নিবেন।'}]});
    if(page.indexOf('guide:')===0){var g2=guideBySlug(page.slice(6));
      if(g2){graph.push({'@type':'Article',headline:g2.t,description:g2.d,inLanguage:'bn',mainEntityOfPage:url,
        datePublished:'2026-12-20',dateModified:'2026-12-27',image:SITE+'/assets/og-image.png',publisher:{'@type':'Organization',name:'WattWise',url:SITE+'/',logo:{'@type':'ImageObject',url:SITE+'/assets/og-image.png'}},author:{'@id':'https://wkazisan.pro.bd/#person'}});
        graph.push({'@type':'FAQPage',mainEntity:g2.faq.map(function(q){
          return {'@type':'Question',name:q[0],acceptedAnswer:{'@type':'Answer',text:q[1]}};})});}}
    if(TOOLS[page]){graph.push({'@type':'WebApplication','@id':url+'#calculator',name:toolTitle(TOOLS[page].n),url:url,applicationCategory:'UtilitiesApplication',operatingSystem:'Any',inLanguage:'bn',description:m.d,offers:{'@type':'Offer',price:'0',priceCurrency:'BDT'},isPartOf:{'@id':SITE+'/#app'},author:{'@id':'https://wkazisan.pro.bd/#person'}});
      var _fq=(typeof LANDING!=='undefined'&&LANDING[page])?LANDING[page].q:[['এই হিসাব কি চূড়ান্ত?','না, প্রাথমিক ধারণার জন্য। বাস্তবে কাজের আগে লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।'],['মান কোথা থেকে এসেছে?','সূত্র: '+(TOOL_SRC[page]||'BNBC/BERC')+'।'],['কোন size নেব?','হিসাবের পরের BD-তে পাওয়া available size-টাই suggestion-এ আসে।'],['উদাহরণ দিয়ে কীভাবে যাচাই করব?','উদাহরণ বসিয়ে formula-তে মান বসিয়ে নিজে হিসাব করে মিলিয়ে দেখুন।']];
      graph.push({'@type':'FAQPage',mainEntity:_fq.map(function(q){return {'@type':'Question',name:q[0],acceptedAnswer:{'@type':'Answer',text:q[1]}};})});}
    if(page==='home')graph.push({'@type':'FAQPage',mainEntity:FAQ_HOME.map(function(q){
      return {'@type':'Question',name:q[0],acceptedAnswer:{'@type':'Answer',text:q[1]}};})});
    ld.textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph});
  }
}
var WW_SEARCH=false;
function render(){
  if(!isValidPage(page))page='home';
  if(!WW_SEARCH)updateMeta();
  /* Analytics: কোন calculator বেশি চলে — Vercel-এ pageview হিসেবে গোনা হয় */
  if(!WW_SEARCH)renderNav();
  var side='';
  if(TOOLS[page]){
    var rel=TOOL_ORDER.filter(function(k){return k!==page&&catOf(k)===catOf(page);}).slice(0,4);
    side='<aside class="sidepanel"><div class="card"><h2>সম্পর্কিত Calculator</h2>'+rel.map(function(k){
        return '<a class="rellink" href="'+pathFor(k)+'" data-go="'+k+'"><span>'+TOOLS[k].n+'</span><span>›</span></a>';}).join('')+'</div></aside>';
  }
  var mainHtml=page.indexOf('guide:')===0?pgGuide(page.slice(6)):page.indexOf('maths:')===0?pgMaths(page.slice(6)):page==='about-me'?pgAbout():page==='privacy-policy'?pgPolicy('privacy'):page==='use-policy'?pgPolicy('use'):PAGES[page]();
  if(TOOLS[page]&&mainHtml.indexOf('resultcol')>-1)mainHtml=mainHtml.replace('<div class="resultcol">',actionBar(page)+'<div class="resultcol">');
  if(TOOLS[page])mainHtml+=calcExtras(page);
  $('#page').innerHTML='<div class="fade">'+
    (side?'<div class="pagewrap"><div class="pagemain">'+mainHtml+'</div>'+side+'</div>':mainHtml)+'</div>';
  fillCardViews();
  /* দর্শক সংখ্যা: প্রতি page কতবার দেখা হলো (শুধু count, personal data নয়);
     idle-এ চলে, render/load time-এ প্রভাব নেই */
  if(!WW_SEARCH)countPageView(page.indexOf('maths:')===0?'maths':page.indexOf('guide:')===0?'guides':page);
  bind();
  if(CALC[page])CALC[page]();
  applyLang();
}
var _searchTimer=null;
function rerenderKeepFocus(id){
  clearTimeout(_searchTimer);
  _searchTimer=setTimeout(function(){
    var el=document.getElementById(id),pos=el?el.selectionStart:null;
    WW_SEARCH=true;render();WW_SEARCH=false;
    var e2=document.getElementById(id);
    if(e2){e2.focus();if(pos!=null)try{e2.setSelectionRange(pos,pos);}catch(e){}}
  },140);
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
var BASIC_B={kwA3:0.9,kwA1:0.9,hp:0.85,ohm:'',kva:0.9,kwh:6,cap:230,rms:1,capcode:1,rescolor:2,runtime:3.7,star:1,loadfac:'',series:''};
function bind(){
  $$('[data-k]').forEach(function(el){
    el.addEventListener(el.tagName==='SELECT'?'change':'input',function(){
      var k=el.dataset.k;S[page][k]=el.value;
      $$('[data-k="'+k+'"]').forEach(function(o){if(o!==el)o.value=el.value;});
      if(page==='bill'&&k==='recharge'&&has(el.value)&&n(el.value)>0)S.bill.prepaid='yes';
      if(page==='earthing'&&k==='soil'&&el.value!==''){
        S.earthing.rho=SOILS[+el.value][1];
        var r=$('[data-k="rho"]');if(r)r.value=S.earthing.rho;
      }
      if(page==='earthing'&&k==='method'){render();return;}
      if(page==='basic'&&k==='type'){S.basic.a='';S.basic.b=BASIC_B[el.value];render();return;}
      if(page==='layout'&&k==='room'){render();return;}
      if(page==='settings'){applyTheme();toast('বদলে দেওয়া হয়েছে');return;}
      if(CALC[page])CALC[page]();
    });
  });
  if(page==='load'){bindRows();
    var aq=document.getElementById('appq');
    if(aq)aq.addEventListener('input',function(){
      var q=aq.value.trim().toLowerCase();
      $$('#applist [data-addapp]').forEach(function(btn){
        btn.style.display=(!q||btn.textContent.toLowerCase().indexOf(q)>-1)?'':'none';});});}
  [['hq','home'],['lq','library'],['rq','reference']].forEach(function(x){
    var el=document.getElementById(x[0]);
    if(el)el.addEventListener('input',function(){S[x[1]].q=el.value;rerenderKeepFocus(x[0]);});
  });
}
document.addEventListener('keydown',function(e){
  if(e.key!=='Enter')return;
  var t=e.target;
  if(!t.matches||!t.matches('#page input,#page select,#page textarea'))return;
  if(t.id==='lq')return;
  e.preventDefault();
  var fields=Array.prototype.slice.call(document.querySelectorAll('#page input:not([type=hidden]),#page select,#page textarea')).filter(function(x){return !x.disabled&&x.offsetParent!==null;});
  var i=fields.indexOf(t);
  if(i>-1&&i<fields.length-1){fields[i+1].focus();if(fields[i+1].select)fields[i+1].select();}
  else{var b=document.querySelector('[data-act="calcnow"]');if(b)b.click();
    var r=document.querySelector('.resultcol');if(r)r.scrollIntoView({behavior:'smooth',block:'start'});}
});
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
  var hp=e.target.closest('[data-homepreset]');
  if(hp&&HOME_PRESETS[hp.dataset.homepreset]){
    S.load.rows=HOME_PRESETS[hp.dataset.homepreset].rows.map(function(r){
      return {item:String(r[0]),qty:r[1],watt:APPLIANCES[r[0]][1]};});
    render();toast(HOME_PRESETS[hp.dataset.homepreset].n+' preset বসানো হয়েছে — সংখ্যা/watt বদলে নিন');return;}
  var aa=e.target.closest('[data-addapp]');
  if(aa){var ai=+aa.dataset.addapp;
    var empty=S.load.rows.filter(function(r){return r.item==='';})[0];
    if(empty){empty.item=String(ai);empty.qty=1;empty.watt=APPLIANCES[ai][1]||'';}
    else S.load.rows.push({item:String(ai),qty:1,watt:APPLIANCES[ai][1]||''});
    render();var mm=document.getElementById('appmodal');if(mm)mm.hidden=false;toast(APPLIANCES[ai][0]+' যোগ হয়েছে — আরো যোগ করুন বা Done চাপুন');return;}
  var rc=e.target.closest('[data-recharge]');
  if(rc){S.bill.recharge=+rc.dataset.recharge;S.bill.prepaid='yes';render();return;}
  var fm=e.target.closest('[data-first]');
  if(fm){S.bill.first=fm.dataset.first;S.bill.prepaid='yes';render();return;}
  var mt=e.target.closest('[data-meter]');
  if(mt){S.bill.meter=mt.dataset.meter;render();return;}
  var pr=e.target.closest('[data-preset]');
  if(pr){S.bill.units=+pr.dataset.preset;render();return;}
  var ph=e.target.closest('[data-phase]');
  if(ph){S.library.phase=ph.dataset.phase;render();return;}
  var b=e.target.closest('[data-act]');if(!b)return;
  var act=b.dataset.act,pg=b.dataset.pg;
  if(act==='langtoggle'){WW_LANG=WW_LANG==='en'?'bn':'en';
    try{localStorage.setItem('ww-lang',WW_LANG);}catch(e){}
    if(WW_LANG==='bn')document.documentElement.setAttribute('lang','bn');
    render();return;}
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

  if(act==='daysminus'||act==='daysplus'){S.load.days=Math.max(1,Math.min(31,(+S.load.days||30)+(act==='daysplus'?1:-1)));render();return;}
  if(act==='missedminus'||act==='missedplus'){S.bill.missed=Math.max(0,Math.min(12,(+S.bill.missed||0)+(act==='missedplus'?1:-1)));render();return;}
  if(act==='customitem'){S.load.rows.push({item:String(APPLIANCES.length-1),qty:1,watt:''});render();return;}
  if(act==='clearrows'){S.load.rows=[{item:'',qty:'',watt:''}];render();return;}
  if(act==='langset'){WW_LANG=b.dataset.lang==='en'?'en':'bn';try{localStorage.setItem('ww-lang',WW_LANG);}catch(e){}if(WW_LANG==='bn')document.documentElement.setAttribute('lang','bn');render();return;}
  if(act==='appmodal'){var m=document.getElementById('appmodal');if(m){m.hidden=false;
    var q=document.getElementById('appq');if(q)q.focus();}return;}
  if(act==='appmodalclose'){var m2=document.getElementById('appmodal');if(m2)m2.hidden=true;return;}
  if(act==='calcnow'){if(CALC[page])CALC[page]();
    var res=document.querySelector('.result');if(res)res.scrollIntoView({behavior:'smooth',block:'center'});return;}
  else if(act==='resetall'){try{Object.keys(localStorage).filter(function(k){return k.indexOf('ww')===0;}).forEach(function(k){localStorage.removeItem(k);});}catch(e){} S=defaults();summaries={};report=[];recent=[];applyTheme();render();toast('সব খসড়া ও পছন্দ মুছে ফেলা হয়েছে');}
  else if(act==='clear'){S[pg]=defaults()[pg];summaries[pg]=null;render();toast('রিসেট হয়েছে');}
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
    report.push({pg:pg,t:s.t,lines:s.lines});saveReport();
    renderNav();toast('Report-এ যোগ হয়েছে ('+report.length+'টি)');
  }
  else if(act==='delrep'){report.splice(+b.dataset.i,1);saveReport();render();}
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
    var txt2='WattWise বিল হিসাব\n'+s2.lines.join('\n')+'\nwattwise.asf.sale/electricity-bill-calculator';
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
  var ORDER=['load','cable','protection','earthing','bill','pf','xfmr','battery','generator','solarpv','phasebal','motor','irtest','maintenance','relay','safety','busbar','shortcircuit','lps','basic','electronics','wiringref'];
  TOOL_ORDER.sort(function(a,b){return ORDER.indexOf(a)-ORDER.indexOf(b);});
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
document.body.classList.add('ww-ready');

/* Footer author credit (all pages) */
