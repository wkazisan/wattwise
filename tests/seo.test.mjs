import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (f) => readFileSync(join(root, f), "utf8");

test("Clean URL: vercel.json rewrite + Netlify _redirects", () => {
  const v = JSON.parse(read("vercel.json"));
  assert.ok(v.rewrites.some(r=>r.source==="/((?!api/).*)"&&r.destination==="/index.html"));
  assert.equal(v.trailingSlash, false);
  assert.match(read("_redirects"), /\/\*.*\/index\.html.*200/);
});

test("robots.txt: সব allow, sitemap link, JS/CSS block নয়", () => {
  const r = read("robots.txt");
  assert.match(r, /User-agent: \*/);
  assert.match(r, /Allow: \//);
  assert.match(r, /Sitemap: https:\/\/wattwise\.asf\.sale\/sitemap\.xml/);
  assert.doesNotMatch(r, /Disallow: \/(assets|.*\.js)/);
});

test("sitemap.xml: home + 22 calculator + guides + main page, maths/policy বাদ, কোনো # নয়", () => {
  const x = read("sitemap.xml");
  const locs = [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 35); // 22 calc + home/library/guides/reference/about + 8 guides; maths consolidated, policy excluded
  assert.equal(locs[0], "https://wattwise.asf.sale/");
  for (const p of ["electricity-bill-calculator", "load-calculator", "library", "reference", "solar-pv-calculator", "lightning-lps-calculator", "busbar-calculator", "wiring-quick-reference-calculator", "about-me", "guides", "guides/electricity-bill-bangladesh"])
    assert.ok(locs.includes("https://wattwise.asf.sale/" + p), p);
  assert.ok(locs.every((u) => !u.includes("#")));
  assert.equal(new Set(locs).size, locs.length);
});

test("index.html: canonical, hreflang bn, lang, JSON-LD, absolute asset", () => {
  const h = read("index.html");
  assert.match(h, /<html lang="bn">/);
  assert.match(h, /rel="canonical" href="https:\/\/wattwise\.asf\.sale\/"/);
  assert.match(h, /hreflang="bn"/);
  assert.match(h, /hreflang="x-default"/);
  assert.match(h, /id="ww-jsonld"/);
  assert.match(h, /src="\/assets\/js\/app\.js\?v=\d+"/); // cache-bust (any version)
  assert.match(h, /href="\/electricity-bill-calculator"/); // noscript crawlable link
});

test("app.js: hash routing নেই, clean path + per-page meta", () => {
  const a = read("assets/js/app.js");
  assert.doesNotMatch(a, /pushState\([^)]*'#\//);
  assert.doesNotMatch(a, /replaceState\([^)]*'#\//);
  assert.match(a, /function pathFor\(p\)/); assert.match(a, /SLUGS/);
  assert.match(a, /function updateMeta\(\)/);
  assert.match(a, /BreadcrumbList/);
  assert.match(a, /FAQPage/);
  assert.doesNotMatch(a, /aggregateRating/i);
  assert.match(a, /href=\\?"'\+pathFor\(k\)/); // crawlable card link
});

test("og:image + twitter large card + PNG share image", () => {
  const h = read("index.html");
  assert.match(h, /property="og:image" content="https:\/\/wattwise\.asf\.sale\/assets\/og-image\.png"/);
  assert.match(h, /property="og:image:width" content="1200"/);
  assert.match(h, /property="og:image:height" content="630"/);
  assert.match(h, /property="og:image:alt" content="[^"]*WattWise[^"]*"/);
  assert.match(h, /name="twitter:card" content="summary_large_image"/);
  assert.match(h, /name="twitter:image" content="https:\/\/wattwise\.asf\.sale\/assets\/og-image\.png"/);
  const sw = read("sw.js");
  assert.match(sw, /wattwise-v\d+/);
  assert.doesNotMatch(sw, /og-image/); // not precached
});

test("underline কোথাও নয় + asset cache-bust ?v=<version>", () => {
  const css = read("assets/css/app.css");
  assert.match(css, /\.tool,\.tool \*/);
  assert.match(css, /\.rellink,\.rellink \*/);
  assert.match(css, /text-decoration:none!important/);
  const h = read("index.html");
  assert.doesNotMatch(h, /<link rel="stylesheet" href="\/assets\/css\/app\.css/); // full CSS inline
  assert.match(h, /src="\/assets\/js\/app\.js\?v=\d+"/);
  assert.match(h, /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/);
  assert.match(h, /display=optional/);
  const sw = read("sw.js");
  assert.equal(sw.match(/wattwise-v(\d+)/)[1], h.match(/app\.js\?v=(\d+)/)[1], "index/sw version mismatch");
  assert.doesNotMatch(sw, /app\.css/); // CSS inline, not precached
  assert.match(sw, /app\.js\?v=\d+/);
});

test("llms.txt: summary + 22 calculator clean link", () => {
  const l = read("llms.txt");
  assert.match(l, /^# WattWise/);
  assert.match(l, /22 calculators/);
  const links = [...l.matchAll(/\]\(https:\/\/wattwise\.asf\.sale\/([a-z-]+)\)/g)].map((m) => m[1]);
  for (const p of ["electricity-bill-calculator", "load-calculator", "pf-pfi-calculator", "solar-pv-calculator", "library", "reference", "about-me"])
    assert.ok(links.includes(p), p);
  assert.ok(!l.includes("#/"), "hash URL নয়");
  const calc = links.filter((p) => !["library", "reference", "privacy-policy", "use-policy", "about-me", "guides"].includes(p));
  assert.equal(new Set(calc).size, 22);
});

test("load appliance row wraps, fields never truncated", () => {
  const css = read("assets/css/app.css");
  assert.match(css, /grid-template-areas:"sel sel sel del" "qty watt tot tot"/);
  assert.match(css, /@media\(max-width:640px\)\{\s*\.frow\{grid-template-columns:minmax\(0,1fr\)\}/);
  assert.match(css, /\.field,\.frow>\*,\.frow3>\*\{min-width:0\}/);
});

test("guides + prerender static HTML + AI SEO", () => {
  const g = read("assets/js/guides.js");
  assert.equal((g.match(/slug:'/g) || []).length, 8);
  for (const f of ["guides/index.html", "guides/earthing-system/index.html",
                   "electricity-bill-calculator/index.html",
                   "electricity-bill-calculator/maths/index.html"]) {
    const h = read(f);
    assert.match(h, /<h1>/, f);
    assert.match(h, /rel="canonical" href="https:\/\/wattwise\.asf\.sale\//, f);
    assert.match(h, /application\/ld\+json/, f);
  }
  assert.match(read("guides/earthing-system/index.html"), /"@type":"Article"/);
  assert.match(read("guides/earthing-system/index.html"), /"@type":"FAQPage"/);
  const r = read("robots.txt");
  for (const bot of ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) assert.ok(r.includes(bot), bot);
  assert.match(r, /Disallow: \/api\//);
  assert.match(read("llms-full.txt"), /90%/);
  assert.match(read("README.md"), /guides\/electricity-bill-bangladesh/);
  assert.ok(read("docs/BACKLINKS.md").includes("no spam"));
});

test("components labels use defined theme vars, no black-on-black/white-on-white", () => {
  const css = read("assets/css/app.css");
  assert.ok(!/var\(--(text|surface|surface-muted|border)\)/.test(css), "undefined CSS vars");
  assert.match(css, /\.compsvg text\{fill:var\(--ink\)/);
  assert.match(css, /\.comppart rect\{fill:var\(--card\)/);
  assert.match(css, /\.plcbox\{[^}]*background:var\(--card2\);color:var\(--ink\)/);
  assert.match(css, /\.wirechip,\.terminal\{[^}]*background:var\(--card\);color:var\(--ink\)/);
  assert.match(css, /\.compbtns \.btn[^{]*\{[^}]*min-width:0/);
});

test("policy pages: footer link from main + readable prerendered text", () => {
  const h = read("index.html");
  assert.match(h, /<footer class="sitefoot">[\s\S]*href="\/privacy-policy" data-go="privacy-policy">Privacy Policy<\/a>/);
  assert.match(h, /<footer class="sitefoot">[\s\S]*href="\/use-policy" data-go="use-policy">Use Policy<\/a>/);
  assert.match(h, /<footer class="sitefoot">[\s\S]*href="https:\/\/github\.com\/wkazisan\/wattwise"[^>]*>Contribute<\/a>/);
  assert.match(read("privacy-policy/index.html"), /localStorage/);
  assert.match(read("privacy-policy/index.html"), /tracking cookie নেই/);
  assert.match(read("use-policy/index.html"), /লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করে নিবেন/);
  assert.match(read("llms.txt"), /privacy-policy/);
  assert.match(read("llms.txt"), /use-policy/);
});

test("no load flash: prerender is the exact app structure + full CSS inline", () => {
  const h = read("index.html");
  // full app CSS inline in head: first paint is the finished design
  assert.match(h, /<style id="ww-app-css">/);
  assert.ok(h.indexOf('id="ww-app-css"') < h.indexOf("</head>"));
  assert.match(h, /\.hero\{/); assert.match(h, /\.toolgrid\{/); assert.match(h, /\.topnav/);
  // exact website structure in initial HTML: nav, hero, search, chips, 22 cards
  assert.match(h, /class="topbar"/); assert.match(h, /class="topnav"/);
  assert.match(h, /<section class="hero">/);
  assert.match(h, /ইলেকট্রিক্যাল হিসাব এখন সহজ, নির্ভুল ও অফলাইনে/);
  assert.match(h, /class="searchbar bigsearch"/);
  assert.match(h, /class="chips catchips"/);
  assert.equal((h.match(/class="tool"/g) || []).length, 22);
  assert.match(h, /Phase Balancing/); // real names, no raw module ids
  // no intermediate prerender card list, no loading bar, no fade dimming
  assert.doesNotMatch(h, /ww-prerender/);
  assert.doesNotMatch(h, /wwload|ww-critical/);
  const css = read("assets/css/app.css");
  assert.match(css, /\.fade\{animation:none\}/);
  assert.doesNotMatch(css, /@keyframes fade/);
  // calculator + guide routes also carry their real structure
  const load = read("load-calculator/index.html");
  assert.match(load, /<h1>Load Calculator<\/h1>/);
  assert.match(load, /class="topnav"/);
  assert.doesNotMatch(load, /ww-prerender/);
  const guide = read("guides/earthing-system/index.html");
  assert.match(guide, /<h1>Earthing system/);
  assert.doesNotMatch(guide, /ww-prerender/);
  assert.match(read("assets/js/app.js"), /classList\.add\('ww-ready'\)/);
});

test("load stability: font preload + optional, reserved count width, scrollbar gutter", () => {
  const h = read("index.html");
  assert.match(h, /display=optional/);
  assert.doesNotMatch(h, /display=swap/);
  assert.equal((h.match(/rel="preload" as="font"/g) || []).length, 4);
  const css = read("assets/css/app.css");
  assert.match(css, /scrollbar-gutter:stable/);
  // V10.0: view counts hidden on pages
  assert.doesNotMatch(read("index.html"), /viewcount|বার দেখা/);
});

test("Old short slugs redirect to real calculator pages (vercel.json + _redirects)", () => {
  const map = {
    bill: "electricity-bill-calculator", load: "load-calculator",
    cable: "cable-voltage-drop-calculator", protection: "protection-device-calculator",
    motor: "motor-calculator", earthing: "earthing-calculator",
    xfmr: "transformer-calculator", phasebal: "phase-balancing-calculator",
    wiringref: "wiring-quick-reference-calculator", basic: "basic-tools-calculator",
    maintenance: "maintenance-checklist-calculator", shortcircuit: "short-circuit-calculator",
    safety: "safety-calculator", pf: "pf-pfi-calculator",
    battery: "ups-ips-battery-calculator", generator: "generator-calculator",
    solarpv: "solar-pv-calculator", irtest: "ir-test-calculator",
    relay: "protection-coordination-relay-calculator",
    electronics: "electronics-study-tools-calculator", lps: "lightning-lps-calculator",
    busbar: "busbar-calculator", maths: "library",
  };
  const v = JSON.parse(read("vercel.json"));
  const bySource = Object.fromEntries(v.redirects.map((r) => [r.source, r.destination]));
  const netlify = read("_redirects");
  for (const [slug, dest] of Object.entries(map)) {
    assert.equal(bySource["/" + slug], "/" + dest, slug);
    assert.match(netlify, new RegExp("^/" + slug + " /" + dest + " 30[12]$", "m"), slug);
    assert.ok(existsSync(join(root, dest, "index.html")), dest + " page exists");
  }
  assert.equal(bySource["/home"], "/");
  assert.match(netlify, /^\/home \/ 301$/m);
});

test("guide titles <=60, maths descriptions <=160, report/settings noindex", () => {
  for (const slug of ["cable-size-selection","earthing-system","electricity-bill-bangladesh","load-calculation-home","mcb-rccb-selection","motor-starter-vfd","power-factor-pfi","solar-net-metering-bangladesh"]) {
    const h = read(`guides/${slug}/index.html`);
    const t = h.match(/<title>([^<]+)<\/title>/)[1];
    assert.ok(t.length <= 60, slug + " title " + t.length);
  }
  assert.ok(!read("sitemap.xml").includes("/maths<"), "maths in sitemap");
  assert.ok(!read("sitemap.xml").includes("privacy-policy<"), "privacy in sitemap");
  for (const slug of ["busbar-calculator","ir-test-calculator","lightning-lps-calculator","motor-calculator","phase-balancing-calculator","protection-device-calculator","safety-calculator","short-circuit-calculator","solar-pv-calculator","ups-ips-battery-calculator","wiring-quick-reference-calculator"]) {
    const h = read(`${slug}/index.html`);
    const d = h.match(/name="description" content="([^"]+)"/)[1];
    assert.ok(d.length <= 160, slug + " desc " + d.length);
  }
  for (const p of ["report","settings"]) {
    assert.match(read(`${p}/index.html`), /name="robots" content="noindex,follow"/, p);
    assert.ok(!read("sitemap.xml").includes(`wattwise.asf.sale/${p}<`), p + " in sitemap");
  }
});

test("V10.0 Alpha phase 1: components gone, bill table, mega nav, lang toggle", () => {
  const h = read("index.html");
  assert.doesNotMatch(h, /Interactive Components|data-go="components"/);
  assert.match(h, /class="ticker"/);
  assert.match(h, /class="herostats"/);
  assert.match(h, /ddmenu mega/);
  assert.match(h, /data-act="langtoggle"/);
  const bill = read("electricity-bill-calculator/index.html");
  assert.match(bill, /Unit অনুযায়ী বিলের তালিকা/);
  assert.match(bill, /1000 unit/);
  assert.match(bill, /মিটার ভাড়া বাদ/);
  assert.ok(!read("sitemap.xml").includes("/components<"));
  const v = JSON.parse(read("vercel.json"));
  assert.ok(v.redirects.some(r => r.source === "/components" && r.destination === "/library" && r.permanent === true));
  assert.ok(v.redirects.some(r => r.source === "/pf-pfi-calculator/maths" && r.destination === "/pf-pfi-calculator#formula" && r.permanent === true));
});
