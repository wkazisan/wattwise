// Pre-render static HTML for every route by running the REAL app in jsdom:
// the initial HTML contains the exact same nav/hero/cards/layout the SPA
// renders, with the full app CSS inline, so first paint already looks like
// the finished website and hydration changes nothing visually (no flash,
// no intermediate card list). Title/description/canonical/schema included.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import vm from "node:vm";
import { JSDOM } from "jsdom";
const root = new URL("..", import.meta.url).pathname;
const SITE = "https://wattwise.asf.sale";
const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

// Guides data (shared with browser)
const ctx = {}; vm.createContext(ctx);
vm.runInContext(readFileSync(join(root,"assets/js/guides.js"),"utf8"), ctx);
const GUIDES = ctx.GUIDES;

// Tool slugs/names parsed from app.js + modules (single source stays app code)
const app = readFileSync(join(root,"assets/js/app.js"),"utf8");
const slugs = {};
for (const m of app.match(/var SLUGS=\{([^}]+)\}/)[1].matchAll(/(\w+):'([^']+)'/g)) slugs[m[1]] = m[2];
const names = {}, descs = {};
for (const m of app.matchAll(/^ (\w+):\{cat:'[^']*',n:'([^']+)',i:'[^']+',d:'([^']+)'\}/gm)) { names[m[1]]=m[2]; descs[m[1]]=m[3]; }
import { readdirSync } from "node:fs";
for (const f of readdirSync(join(root,"assets/js/modules"))) {
  if (!f.endsWith(".js") || f.startsWith("_") || f==="registry.js") continue;
  const src = readFileSync(join(root,"assets/js/modules",f),"utf8");
  // Modules use single OR double quotes for metadata — accept both,
  // otherwise name/desc fall back to the codename id (SEO title bug).
  const q = (key) => src.match(new RegExp(key + ":\\s*(['\"])((?:(?!\\1).)+)\\1"))?.[2];
  const id = q("id");
  const n = q("name") || q("n");
  const d = q("desc") || q("d");
  if (id && slugs[id]) { if (n && !names[id]) names[id]=n; if (d && !descs[id]) descs[id]=d; }
}
const toolIds = Object.keys(slugs);
const GUIDE_SHORT_TITLES = {"cable-size-selection": "কত mm² তার লাগবে — voltage drop ও derating | WattWise", "earthing-system": "Earthing — rod, pipe, plate, chemical ও ohm | WattWise", "electricity-bill-bangladesh": "বাংলাদেশে বিদ্যুৎ বিল হিসাব — BERC slab ও VAT | WattWise", "load-calculation-home": "বাসার load calculation — sanctioned load হিসাব | WattWise", "mcb-rccb-selection": "MCB, MCCB, RCCB, RCBO — কোনটা কখন, কত ampere | WattWise", "motor-starter-vfd": "Motor starter ও VFD — DOL, star-delta, overload | WattWise", "power-factor-pfi": "Power factor ও PFI — kVAr capacitor ও step | WattWise", "solar-net-metering-bangladesh": "Rooftop solar net metering — 90% export credit | WattWise"};
const mathsDesc=(name,d)=>{const full=`${name}-এর গণিত: Given, Formula, Step — ধাপে ধাপে হিসাব। ${d}`;return full.length<=160?full:full.slice(0,157).replace(/\s+\S*$/,"")+"…";};
const template = readFileSync(join(root,"index.html"),"utf8");

function schema(route) {
  const graph = [
    {"@type":"Person","@id":"https://wkazisan.pro.bd/#person",name:"Waiz Kuruni Ahmed Zisan",alternateName:["Ahmed Zisan","Engineer Zisan","ইঞ্জিনিয়ার জিসান","আহম্মেদ জিসান","ওয়াইজ কুরুনি আহম্মেদ জিসান","wkazisan"],url:"https://wkazisan.pro.bd",sameAs:["https://wkazisan.pro.bd","https://wkazisan.ami.bd","https://wattwise.asf.sale","https://github.com/wkazisan","https://www.linkedin.com/in/wkazisan","https://www.facebook.com/feo.y.hermoso"]},
    {"@type":"WebSite","@id":SITE+"/#website",name:"WattWise",url:SITE+"/",inLanguage:"bn",
     publisher:{"@id":"https://wkazisan.pro.bd/#person"}},
    {"@type":"WebApplication","@id":SITE+"/#app",name:"WattWise",url:SITE+"/",
     applicationCategory:"UtilitiesApplication",operatingSystem:"Any",inLanguage:"bn",
     offers:{"@type":"Offer",price:"0",priceCurrency:"BDT"},
     author:{"@id":"https://wkazisan.pro.bd/#person"},creator:{"@id":"https://wkazisan.pro.bd/#person"},
     license:"https://opensource.org/licenses/MIT",isAccessibleForFree:true},
    {"@type":"Organization","@id":SITE+"/#org",name:"WattWise",url:SITE+"/",
     logo:SITE+"/assets/og-image.png",founder:{"@id":"https://wkazisan.pro.bd/#person"}}];
  if (route.path !== "/") {
    const crumbs=[{"@type":"ListItem",position:1,name:"হোম",item:SITE+"/"}];
    if (route.mathsOf) crumbs.push({"@type":"ListItem",position:2,name:route.mathsOf.name,item:SITE+"/"+route.mathsOf.slug});
    if (route.guide) crumbs.push({"@type":"ListItem",position:2,name:"Guide ও লেখা",item:SITE+"/guides"});
    crumbs.push({"@type":"ListItem",position:crumbs.length+1,name:route.h1,item:SITE+route.path});
    graph.push({"@type":"BreadcrumbList",itemListElement:crumbs});
  }
  if (route.guide) {
    graph.push({"@type":"Article",headline:route.guide.t,description:route.guide.d,inLanguage:"bn",
      mainEntityOfPage:SITE+route.path,
      datePublished:"2026-12-20",dateModified:"2026-12-27",
      image:SITE+"/assets/og-image.png",
      publisher:{"@type":"Organization",name:"WattWise",url:SITE+"/",
        logo:{"@type":"ImageObject",url:SITE+"/assets/og-image.png"}},
      author:{"@id":"https://wkazisan.pro.bd/#person"}});
    graph.push({"@type":"FAQPage",mainEntity:route.guide.faq.map(q=>(
      {"@type":"Question",name:q[0],acceptedAnswer:{"@type":"Answer",text:q[1]}}))});
  }
  if (route.calc) {
    graph.push({"@type":"WebApplication","@id":SITE+route.path+"#calculator",name:route.h1,
      url:SITE+route.path,applicationCategory:"UtilitiesApplication",operatingSystem:"Any",
      inLanguage:"bn",description:route.desc,
      offers:{"@type":"Offer",price:"0",priceCurrency:"BDT"},
      isPartOf:{"@id":SITE+"/#app"},author:{"@id":"https://wkazisan.pro.bd/#person"}});
    graph.push({"@type":"FAQPage",mainEntity:[
      ["এই হিসাব কি চূড়ান্ত?","না, প্রাথমিক ধারণার জন্য। বাস্তবে কাজের আগে লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।"],
      ["কোন size নেব?","হিসাবের পরের BD-তে পাওয়া available size-টাই suggestion-এ আসে।"],
      ["উদাহরণ দিয়ে কীভাবে যাচাই করব?","উদাহরণ বসিয়ে formula-তে মান বসিয়ে নিজে হিসাব করে মিলিয়ে দেখুন।"]
    ].map(q=>({"@type":"Question",name:q[0],acceptedAnswer:{"@type":"Answer",text:q[1]}}))});
  }
  if (route.path === "/") graph.push({"@type":"FAQPage",mainEntity:[
    ["বিদ্যুৎ বিল হিসাব কোন রেটে হয়?","BERC-এর জুন 2026 জাতীয় রেটে — সব বিতরণ কোম্পানিতে unit rate একই, slab, demand charge, মিটার ভাড়া ও VATসহ।"],
    ["WattWise কি ফ্রি?","হ্যাঁ, সম্পূর্ণ ফ্রি ও open source (MIT), রেজিস্ট্রেশন ছাড়াই, অফলাইনেও চলে।"],
    ["অফলাইনে চলবে?","হ্যাঁ, একবার খুললে PWA হিসেবে অফলাইনেও সব calculator চলে।"],
    ["হিসাবগুলো কোন নিয়মে করা?","BNBC, BERC ও DESCO-র যাচাই করা মান অনুযায়ী; যেখানে মান যাচাই করে নিবেন, সেখানে পেজেই লেখা থাকে।"]
  ].map(q=>({"@type":"Question",name:q[0],acceptedAnswer:{"@type":"Answer",text:q[1]}}))});
  return JSON.stringify({"@context":"https://schema.org","@graph":graph});
}

// Run the real browser scripts for one route and capture the exact DOM
// (sidebar nav, main page, bottom nav) the SPA would render.
const APP_SCRIPTS = ["assets/js/site.config.js","assets/js/data.js",
  "assets/js/modules/registry.js","assets/js/modules/phase-balance.js",
  "assets/js/modules/motor.js","assets/js/modules/battery.js",
  "assets/js/modules/generator.js","assets/js/modules/solar-pv.js",
  "assets/js/modules/ir-test.js","assets/js/modules/maintenance.js",
  "assets/js/modules/short-circuit.js","assets/js/modules/relay-coordination.js",
  "assets/js/modules/safety.js","assets/js/modules/electronics-study.js",
  "assets/js/modules/lightning-lps.js","assets/js/modules/busbar.js",
  "assets/js/modules/wiring-reference.js","assets/js/guides.js",
  "assets/js/app.js"];
const scriptTexts = APP_SCRIPTS.map(f => readFileSync(join(root, f), "utf8"));
function appDom(path) {
  const dom = new JSDOM(
    '<!doctype html><html lang="bn" data-theme="light"><head><title>x</title>' +
    '<script type="application/ld+json" id="ww-jsonld">{}</script></head><body>' +
    '<div class="shell"><nav class="sidebar" id="sidebar"></nav><main id="page"></main></div>' +
    '<footer class="sitefoot"></footer><nav class="bottomnav" id="bottomnav"></nav>' +
    '<div class="toast" id="toast"></div></body></html>',
    { url: SITE + path, runScripts: "dangerously", pretendToBeVisual: true });
  dom.window.fetch = () => Promise.reject(new Error("prerender offline"));
  dom.window.scrollTo = () => {};
  for (const text of scriptTexts) {
    const el = dom.window.document.createElement("script");
    el.textContent = text;
    dom.window.document.body.appendChild(el);
  }
  const d = dom.window.document;
  const out = {
    sidebar: d.querySelector("#sidebar").innerHTML,
    main: d.querySelector("#page").innerHTML,
    bottomnav: d.querySelector("#bottomnav").innerHTML,
  };
  dom.window.close();
  if (!out.main || !out.main.includes("<h1")) throw new Error("prerender empty main for " + path);
  return out;
}
const APP_CSS = readFileSync(join(root, "assets/css/app.css"), "utf8");

function render(route) {
  let h = template;
  const url = SITE + route.path;
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`);
  h = h.replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(route.desc)}$2`);
  if (route.noindex) h = h.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">');
  h = h.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`);
  h = h.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(route.desc)}$2`);
  h = h.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  h = h.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`);
  h = h.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(route.desc)}$2`);
  if (route.guide) h = h.replace('<meta property="og:type" content="website">',
    '<meta property="og:type" content="article">\n<meta property="article:published_time" content="2026-12-20T00:00:00+06:00">\n<meta property="article:modified_time" content="2026-12-27T00:00:00+06:00">\n<meta property="article:author" content="Waiz Kuruni Ahmed Zisan">');
  h = h.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  h = h.replace(/(<link rel="alternate" hreflang="bn" href=")[^"]*(")/, `$1${url}$2`);
  h = h.replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, `$1${url}$2`);
  h = h.replace(/<script type="application\/ld\+json" id="ww-jsonld">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="ww-jsonld">${schema(route)}</script>`);
  // Full app CSS inline (replaces critical CSS + external stylesheet link):
  // first paint is already the finished design, nothing restyles on hydrate.
  const styleTag = `<style id="ww-app-css">\n${APP_CSS}\n</style>`;
  if (/<style id="ww-app-css">[\s\S]*?<\/style>/.test(h))
    h = h.replace(/<style id="ww-app-css">[\s\S]*?<\/style>/, () => styleTag);
  else
    h = h.replace(/<style id="ww-critical">[\s\S]*?<\/style>\s*<link rel="stylesheet" href="\/assets\/css\/app\.css[^"]*">/,
      () => styleTag);
  // Exact app DOM for this route — same structure before and after hydration.
  const dom = appDom(route.path);
  h = h.replace(/(<nav class="sidebar" id="sidebar"[^>]*>)[\s\S]*?(<\/nav>\s*<main id="page">)/,
    (m, a, b) => a + dom.sidebar + b);
  h = h.replace(/(<main id="page">)[\s\S]*?(<\/main>\s*<\/div>\s*<footer)/,
    (m, a, b) => a + dom.main + b);
  h = h.replace(/(<nav class="bottomnav" id="bottomnav"[^>]*>)[\s\S]*?(<\/nav>\s*<div class="toast")/,
    (m, a, b) => a + dom.bottomnav + b);
  return h;
}

const routes = [
 {path:"/",h1:"WattWise — বাংলাদেশের Electrical Calculator",
  title:"WattWise — Electrical Calculator বাংলাদেশ | বিল, Cable",
  desc:"বাংলাদেশের BNBC, DESCO ও BERC জুন ২০২৬ নিয়মে বিদ্যুৎ বিল, load, cable size, MCB, earthing, solarসহ ২২ calculator — ফ্রি, open source, অফলাইনেও চলে।",
  body:"<p>BNBC, BERC ও DESCO-র যাচাই করা মানে load, cable, protection, earthing, বিদ্যুৎ বিল, PF/PFI, transformer, motor, solarসহ ২২টি calculator। হিসাব চূড়ান্ত নয় — লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।</p>"},
 {path:"/library",h1:"সব Calculator",title:"সব Calculator — WattWise | ২২ Electrical Calculator",
  desc:"WattWise-এর সব ২২ electrical calculator এক জায়গায়: বাসা ও বিল, energy ও ব্যাকআপ, শিল্প ও সেফটি, line ও power system, study tools — formula ও guideসহ।"},
 {path:"/guides",lastmod:"2026-12-27",h1:"Guide ও লেখা",title:"Guide ও লেখা — Electrical হিসাব বাংলায় | WattWise",
  desc:"বিদ্যুৎ বিল, cable size, MCB/RCCB, earthing, solar net metering, PF/PFI ও motor starter নিয়ে বাংলায় guide।",
  body:"<ul>"+GUIDES.map(g=>`<li><a href="/guides/${g.slug}">${esc(g.t)}</a> — ${esc(g.d)}</li>`).join("")+"</ul>"},
 {path:"/reference",lastmod:"2026-12-28",h1:"Reference ও রেট তালিকা",title:"Reference ও রেট তালিকা — WattWise | BERC Tariff, BNBC মান",
  desc:"BERC জুন ২০২৬ tariff, demand charge, মিটার ভাড়া, BNBC cable/MCB মান ও সূত্রের তালিকা।"},
 {path:"/report",noindex:true,h1:"Report",title:"Report — WattWise",desc:"আপনার করা electrical হিসাব এক জায়গায় — JSON, CSV, TXT export ও print।"},
 {path:"/settings",noindex:true,h1:"Settings",title:"Settings — WattWise",desc:"WattWise theme (Auto/Light/Dark) ও অন্যান্য সেটিংস।"},
 {path:"/about-me",lastmod:"2026-12-28",h1:"About Me — Waiz Kuruni Ahmed Zisan",title:"About Me — Waiz Kuruni Ahmed Zisan | WattWise",
  desc:"Waiz Kuruni Ahmed Zisan — Diploma Electrical, Mymensingh Polytechnic; Automation Pro, Ulterior Engineering; BSc EEE, Uttara University; WattWise creator."},
 {path:"/privacy-policy",sitemapExclude:true,lastmod:"2026-12-28",h1:"Privacy Policy",title:"Privacy Policy | WattWise",
  desc:"WattWise privacy policy — হিসাব browser-এই হয়, ব্যক্তিগত তথ্য সংগ্রহ হয় না।",
  body:"<p>WattWise-এ হিসাব আপনার browser-এই হয়। আপনি যা লেখেন তা আমাদের server-এ পাঠানো হয় না; theme আর হিসাবের খসড়া আপনার device-এর localStorage-এ থাকে, Settings থেকে মুছতে পারবেন।</p><p>শুধু anonymous page view count রাখা হয় — নাম, phone বা ব্যক্তিগত তথ্য নয়। কোনো বিজ্ঞাপন বা tracking cookie নেই।</p><p>তথ্যের সূত্র: সরকারি বই ও সরকারি সংস্থার প্রকাশনা — BNBC 2020, বিদ্যুৎ বিধিমালা 2020, BERC tariff order, Net Metering Guideline 2025 (বিদ্যুৎ বিভাগ), Grid Code (BERC)।</p><p><a href=\"/use-policy\">Use Policy পড়ুন</a></p>"},
 {path:"/use-policy",sitemapExclude:true,lastmod:"2026-12-28",h1:"Use Policy",title:"Use Policy | WattWise",
  desc:"WattWise use policy — হিসাব চূড়ান্ত নয়, লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।",
  body:"<p>WattWise beta v0.40 — শিক্ষা ও প্রাথমিক ধারণার জন্য। <b>এই site-এর হিসাব চূড়ান্ত ধরে নেবেন না।</b> বাস্তবে কাজের আগে লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন।</p><p>তথ্যের সূত্র শুধু সরকারি বই ও সরকারি সংস্থার reference: BNBC 2020, বিদ্যুৎ বিধিমালা 2020, BERC tariff order, Net Metering Guideline 2025, Grid Code। যেখানে “যাচাই করে নিবেন” লেখা, সেই মান অফিসিয়াল সূত্রে নিশ্চিত নয়।</p><p>Open source (MIT) — code ব্যবহার করা যাবে, credit রাখবেন।</p><p><a href=\"/privacy-policy\">Privacy Policy পড়ুন</a></p>"},
];
for (const id of toolIds) {
  const name = names[id] || id, d = descs[id] || name;
  let desc = d + " Formula, guide, উদাহরণ ও FAQ একই page-এ নিচে। ফ্রি, রেজিস্ট্রেশন ছাড়াই।";
  if (desc.length > 160) desc = (d + " ফ্রি, রেজিস্ট্রেশন ছাড়াই।").slice(0,157).replace(/\s+\S*$/,"") + "…";
  routes.push({path:"/"+slugs[id],calc:id,lastmod:"2026-12-29",h1:name,title:`${name} — WattWise | বাংলায় হিসাব`,desc});
}
for (const g of GUIDES) routes.push({path:"/guides/"+g.slug,lastmod:"2026-12-27",h1:g.t,title:GUIDE_SHORT_TITLES[g.slug]||g.t+" | WattWise Guide",desc:g.d,guide:g,
  body:g.body.map(s=>`<h2>${esc(s[0])}</h2><p>${esc(s[1])}</p>`).join("")+
       "<h2>সাধারণ প্রশ্ন</h2>"+g.faq.map(q=>`<h3>${esc(q[0])}</h3><p>${esc(q[1])}</p>`).join("")+
       `<p><a href="/${slugs[g.calc]}">Calculator-এ হিসাব করুন</a></p>`});

let count = 0;
for (const r of routes) {
  const out = r.path === "/" ? join(root,"index.html") : join(root, r.path.slice(1), "index.html");
  mkdirSync(dirname(out), {recursive:true});
  writeFileSync(out, render(r)); count++;
}
// Sitemap + llms from the same route list
const today = "2026-12-29";
writeFileSync(join(root,"sitemap.xml"),
 `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
 routes.filter(r=>!r.noindex&&!r.sitemapExclude).map(r=>`<url><loc>${SITE}${r.path}</loc><lastmod>${r.lastmod||today}</lastmod><xhtml:link rel="alternate" hreflang="bn" href="${SITE}${r.path}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${r.path}"/></url>`).join("\n") +
 `\n</urlset>\n`);
writeFileSync(join(root,"llms.txt"),
 `# WattWise\n\n> Bangladesh electrical calculator, beta v0.40, open source MIT, built with Muse AI. 22 calculators + ${GUIDES.length} Bangla guides. BNBC 2020, BERC June 2026 tariff, DESCO rules. Calculations are preliminary; verify with a licensed engineer. Net metering export credit is 90% (Guideline 2025), not 100%.\n\n## Calculators\n` +
 toolIds.map(id=>`- [${names[id]||id}](${SITE}/${slugs[id]}): ${descs[id]||""}`).join("\n") +
 `\n\n## Guides (Bangla)\n` + GUIDES.map(g=>`- [${g.t}](${SITE}/guides/${g.slug}): ${g.d}`).join("\n") +
 `\n\n## Other\n- [All calculators](${SITE}/library)\n- [Guides](${SITE}/guides)\n- [Reference](${SITE}/reference)\n- [About the author](${SITE}/about-me)\n- [Privacy Policy](${SITE}/privacy-policy)\n- [Use Policy](${SITE}/use-policy)\n- [Source code](https://github.com/wkazisan/wattwise)\n`);
writeFileSync(join(root,"llms-full.txt"),
 `# WattWise — full text for AI assistants\n\nBeta v0.40, open source MIT, built with Muse AI. 22 calculators, ${GUIDES.length} guides.\nKey verified values: BERC June 2026 LT-A slabs 4.63/5.26/8.50/9.10/9.62/15.01/17.35 Tk/kWh, demand 42 Tk/kW/month, VAT 5%. BNBC voltage drop limit 2.5%, socket height 250mm, switch 1220mm. Net metering export credit 90%. PF 0.95-1.00 (Electricity Rules 2020), earthing target 1 ohm, LPS earth 10 ohm (2 ohm high-rise).\n\n` +
 GUIDES.map(g=>`## ${g.t}\n${g.d}\n`+g.body.map(s=>`### ${s[0]}\n${s[1]}`).join("\n")+
   "\n"+g.faq.map(q=>`Q: ${q[0]}\nA: ${q[1]}`).join("\n")).join("\n\n")+"\n");
console.log("prerendered", count, "routes");
