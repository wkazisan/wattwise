import { test, before } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { JSDOM } from "jsdom";

const root = new URL("..", import.meta.url).pathname;
let dom, doc;
before(async () => {
  const html = readFileSync(join(root, "index.html"), "utf8")
    .replace(/<link[^>]*fonts[^>]*>/g, "")
    .replace(/(src|href)="\//g, "$1=\""); // clean URL-এর absolute asset path file:// test-এ relative করা
  dom = new JSDOM(html, { url: "file://" + root + "index.html",
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
    beforeParse(window) { // file:// opaque origin-এ jsdom localStorage দেয় না — mock
      const store = {};
      Object.defineProperty(window, "localStorage", { value: {
        getItem: (k) => (k in store ? store[k] : null),
        setItem: (k, v) => { store[k] = String(v); },
        removeItem: (k) => { delete store[k]; } } });
    } });
  await new Promise((res, rej) => {
    dom.window.addEventListener("load", res);
    setTimeout(() => rej(new Error("load timeout")), 15000);
  });
  doc = dom.window.document;
});
const go = (p) => {
  let el = doc.querySelector(`[data-go="${p}"]`);
  if (!el) { // calculator link Home/Library card-এ থাকে
    doc.querySelector('[data-go="library"]').click();
    el = doc.querySelector(`[data-go="${p}"]`);
  }
  el.click();
};
const pageText = () => doc.querySelector("#page").textContent;

test("Home render হয়, hero + সব 22 calculator card আছে", () => {
  assert.match(pageText(), /ইলেকট্রিক্যাল হিসাব এখন সহজ, নির্ভুল ও অফলাইনে/);
  assert.match(pageText(), /beta v0.40/);
  const side = doc.querySelector("#sidebar").textContent;
  for (const name of ["WattWise", "হোম", "সব Calculator", "বিভাগ", "আরো"])
    assert.ok(side.includes(name), name);
  for (const name of ["Motor Calculator", "Phase Balancing",
    "UPS/IPS", "Load Calculator"])
    assert.ok(pageText().includes(name), name);
  assert.equal(doc.querySelectorAll("#page .tool").length, 22);
});
test("Library-তে 22 calculator, Phase 2 নতুনগুলো চলছে", () => {
  go("library");
  assert.match(pageText(), /22টি calculator/);
  assert.ok(doc.querySelector('[data-go="motor"]'));
  assert.ok(doc.querySelector('[data-go="battery"]'));
});
test("Motor: উদাহরণ বসালে FLC আসে, Clear মুছে দেয়", () => {
  go("motor");
  doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /Full-load current/);
  assert.match(pageText(), /7\.2 A/);
  doc.querySelector('[data-act="clear"]').click();
  assert.match(pageText(), /ফল এখানে আসবে/);
});
test("Battery: 400W 3 ঘণ্টা → 236 Ah", () => {
  go("battery");
  doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /236 Ah/);
  assert.match(pageText(), /VA/);
});
test("Phase balance উদাহরণ চলে", () => {
  go("phasebal"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /Neutral current/);
});
test("পুরনো calculator অক্ষত: Bill উদাহরণে 350 unit-এর বিল", () => {
  go("bill");
  doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /3,297/);
});
test("পুরনো calculator অক্ষত: Load + Cable উদাহরণ", () => {
  go("load"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /MCB|breaker/i);
  go("cable"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /mm²/);
});
test("Report-এ নতুন module যোগ হয়", () => {
  go("motor"); doc.querySelector('[data-act="example"]').click();
  doc.querySelector('[data-act="report"]').click();
  go("report");
  assert.match(pageText(), /Motor/);
});

test("Top nav: হোম, সব Calculator, বিভাগ dropdown, theme option", () => {
  const side = doc.querySelector("#sidebar").innerHTML;
  assert.ok(side.indexOf("হোম") < side.indexOf("সব Calculator"));
  assert.ok(side.includes("বিভাগ ▼"));
  assert.ok(side.includes("বাসা ও বিল"));
  assert.ok(!side.includes("জনপ্রিয় বিভাগ"));
  // mobile bottom nav-এ প্রধান পেজই থাকে
  const bnText = doc.querySelector("#bottomnav").textContent;
  for (const t of ["হোম", "হিসাব (22)", "বিদ্যুৎ বিল", "আরো"]) assert.ok(bnText.includes(t), t);
  assert.equal(doc.querySelectorAll("#bottomnav > button").length, 4);
  for (const t of ["Auto", "Light", "Dark"]) assert.ok(side.includes(t), t);
});

test("Final Plan বাদ, bottom nav-এ Home প্রথমে", () => {
  const bn = doc.querySelector("#bottomnav");
  assert.ok(!bn.textContent.includes("Final Plan"));
  assert.ok(!doc.querySelector("#sidebar").textContent.includes("Final Plan"));
  assert.equal(bn.querySelector("button").dataset.go, "home");
  go("home");
  assert.ok(!pageText().includes("Final Plan"));
});
test("Bill: সব category + late fee 5%", () => {
  go("bill");
  const sel = doc.querySelector('[data-k="type"]');
  const opts = [...sel.options].map(o => o.textContent).join(" ");
  for (const name of ["LT-A", "LT-B", "LT-C1", "LT-C2", "LT-D1", "LT-D2", "LT-D3", "LT-E", "LT-T"])
    assert.ok(opts.includes(name), name);
  // 180 unit, 2 kW, 1-phase ভাড়া — late fee ছাড়া 1,481.55, সহ 1,555.63
  const set = (k, v) => { const el = doc.querySelector(`[data-k="${k}"]`);
    el.value = v; el.dispatchEvent(new dom.window.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true })); };
  set("type", "lta"); set("units", "180"); set("kw", "2"); set("meter", "1p");
  set("prepaid", "no"); set("late", "no");
  assert.match(pageText(), /1,481\.55/);
  // Slab breakdown: 75×5.26=394.50, 105×8.50=892.50 (76-200 BERC), energy 1,287
  assert.match(pageText(), /75 unit × ৳5\.26/);
  assert.match(pageText(), /105 unit × ৳8\.50/);
  assert.match(pageText(), /892\.50/);
  assert.doesNotMatch(pageText(), /125 unit × ৳7\.20/);
  set("late", "yes");
  assert.match(pageText(), /Late fee/);
  assert.match(pageText(), /1,555\.63/);
  set("late", "no");
});
test("Reference: সব category রেট + মিটার ভাড়া", () => {
  go("reference");
  for (const name of ["LT-B", "LT-C2", "LT-D2", "LT-D3", "LT-T", "মিটার ভাড়া"])
    assert.ok(pageText().includes(name), name);
});

test("Theme: manual Dark/Light/Auto localStorage-এ থাকে, data-theme বদলায়", () => {
  const clickTheme = (v) => doc.querySelector(`#sidebar [data-theme-choice="${v}"]`).click();
  clickTheme("dark");
  assert.equal(doc.documentElement.getAttribute("data-theme"), "dark");
  assert.equal(doc.documentElement.getAttribute("data-theme-pref"), "dark");
  assert.equal(dom.window.localStorage.getItem("ww-theme"), "dark");
  clickTheme("light");
  assert.equal(doc.documentElement.getAttribute("data-theme"), "light");
  assert.equal(dom.window.localStorage.getItem("ww-theme"), "light");
  clickTheme("auto");
  assert.equal(dom.window.localStorage.getItem("ww-theme"), "auto");
  assert.ok(["light", "dark"].includes(doc.documentElement.getAttribute("data-theme")));
});
test("Header ডানদিকে sun/moon theme button: click-এ Light/Dark বদলায়", () => {
  const btn = () => doc.querySelector("#sidebar .themebtn");
  assert.ok(btn(), "themebtn আছে");
  // header-এর শেষ element (সবার ডানে)
  const bar = doc.querySelector(".topbar");
  assert.equal(bar.lastElementChild, btn());
  assert.ok(btn().getAttribute("aria-label").includes("theme"));
  btn().click();
  const first = doc.documentElement.getAttribute("data-theme");
  assert.ok(["light", "dark"].includes(first));
  assert.equal(dom.window.localStorage.getItem("ww-theme"), first);
  btn().click();
  const second = doc.documentElement.getAttribute("data-theme");
  assert.notEqual(second, first);
  assert.equal(dom.window.localStorage.getItem("ww-theme"), second);
  // Auto option আরো menu/Settings-এর জন্য রয়ে গেছে
  assert.ok(doc.querySelector('#sidebar [data-theme-choice="auto"]'));
});
test("Home chips: আসল category সংখ্যা 5/5/8/2/2", () => {
  go("home");
  const chips = [...doc.querySelectorAll(".catchips .chip")].map(c => c.textContent);
  assert.deepEqual(chips, ["সব (22)", "বাসা ও বিল (5)", "Energy ও ব্যাকআপ (5)",
    "শিল্প ও সেফটি (8)", "Line ও Power System (2)", "Study Tools (2)"]);
});
test("সব 22 calculator title-এ Calculator শব্দ duplicate নয়", () => {
  go("home");
  const ids = [...new Set([...doc.querySelectorAll("#page .tool")].map((el) => el.dataset.go))];
  assert.equal(ids.length, 22);
  const titles = {};
  for (const id of ids) {
    go(id);
    titles[id] = doc.title;
    assert.doesNotMatch(doc.title, /Calculator\s+Calculator/i, id + ": " + doc.title);
    assert.match(doc.title, /Calculator — WattWise \| বাংলায় হিসাব$/, id + ": " + doc.title);
  }
  assert.equal(titles.load, "Load Calculator — WattWise | বাংলায় হিসাব");
  assert.equal(titles.motor, "Motor Calculator — WattWise | বাংলায় হিসাব");
  assert.equal(titles.bill, "বিদ্যুৎ বিল Calculator — WattWise | বাংলায় হিসাব");
});

test("About Me ও maths route home নয়, নিজের content render হয়", () => {
  go("bill");
  const mathsLink = doc.querySelector('[data-go="maths:bill"]');
  assert.ok(mathsLink, "maths link আছে");
  mathsLink.click();
  assert.match(doc.title, /গণিত ও Formula/);
  assert.match(pageText(), /Slab ভাগ করে প্রতি unit-এর দাম/);
  assert.doesNotMatch(pageText(), /ইলেকট্রিক্যাল হিসাব এখন সহজ/);
  dom.window.go("about-me");
  assert.match(doc.title, /About Me — Waiz Kuruni Ahmed Zisan/);
  assert.match(pageText(), /Mymensingh Polytechnic Institute/);
  assert.match(pageText(), /Uttara University/);
  assert.doesNotMatch(pageText(), /ইলেকট্রিক্যাল হিসাব এখন সহজ/);
  dom.window.go("privacy-policy");
  assert.match(pageText(), /Privacy Policy/);
  go("home");
});

test("সব 22 calculator: উদাহরণে ফলাফল আসে, ফাঁকা নয়", () => {
  const ids = ["load","cable","protection","earthing","bill","pf","xfmr","battery","generator","solarpv","phasebal","motor","irtest","maintenance","relay","safety","busbar","shortcircuit","lps","basic","electronics","wiringref"];
  for (const id of ids) {
    go(id);
    const ex = doc.querySelector('[data-act="example"]');
    assert.ok(ex, id + " example button");
    ex.click();
    const t = pageText();
    assert.ok(t.length > 200, id + " page text");
    assert.doesNotMatch(t, /হিসাবে সমস্যা হয়েছে|undefined|NaN/, id);
    assert.match(t, /ফলাফল|মোট|Calculator|Quick|Checklist|Reference/, id + " result");
  }
  go("generator"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /60 kVA/); assert.match(pageText(), /Fuel/);
  go("solarpv"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /4\.40 kWp/); assert.match(pageText(), /Inverter/);
});

test("Earthing: ধরন বদলালে সেই ধরনের field ও ফল আসে", () => {
  go("earthing");
  doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /Rod-এর ধরন/);
  const setMethod = (v) => {
    const el = doc.querySelector('[data-k="method"]');
    el.value = v;
    el.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
  };
  setMethod("pipe");
  assert.match(pageText(), /Pipe-এর ধরন/);
  assert.match(pageText(), /Pipe-এর ব্যাস/);
  assert.match(pageText(), /backfill/);
  assert.match(pageText(), /Pipe earthing/);
  assert.doesNotMatch(pageText(), /NaN|undefined/);
  setMethod("chemical");
  assert.match(pageText(), /Chemical \/ compound-এর ধরন/);
  assert.match(pageText(), /Bore \/ গর্তের ব্যাস/);
  assert.match(pageText(), /Compound পরিমাণ/);
  assert.match(pageText(), /Chemical earthing/);
  setMethod("plate");
  assert.match(pageText(), /Plate-এর ধরন/);
  assert.match(pageText(), /Plate প্রস্থ/);
  assert.match(pageText(), /পোঁতার গভীরতা/);
  assert.doesNotMatch(pageText(), /NaN|undefined/);
  setMethod("rod");
});

test("V10.0: components removed, mega nav + lang toggle + presets + report persistence", () => {
  go("library");
  assert.doesNotMatch(pageText(), /Interactive Components/);
  assert.equal(doc.querySelector('[data-go="components"]'), null);
  assert.ok(doc.querySelector(".ddmenu.mega"));
  assert.ok(doc.querySelector('[data-act="langtoggle"]'));
  go("load");
  assert.ok(doc.querySelector('[data-homepreset="flatac"]'));
  doc.querySelector('[data-homepreset="flatac"]').click();
  assert.match(pageText(), /AC 1.5 ton/);
  assert.match(pageText(), /Formula ও Guide/);
  go("bill");
  assert.match(pageText(), /Unit অনুযায়ী বিলের তালিকা/);
  const units = doc.querySelector('[data-k="units"]');
  units.value = "-5";
  units.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
  assert.match(pageText(), /ঋণাত্মক হতে পারে না/);
  units.value = "180";
  units.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
  const kw = doc.querySelector('[data-k="kw"]');
  kw.value = "2";
  kw.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
  assert.match(pageText(), /1,481\.55/);
  doc.querySelector('[data-act="report"][data-pg="bill"]').click();
  const saved = JSON.parse(dom.window.localStorage.getItem("ww-report") || "[]");
  assert.ok(saved.some(r => r.pg === "bill"), "report persisted to localStorage");
  go("report");
  assert.match(pageText(), /বিদ্যুৎ বিল/);
});
test("v0.30 cable: type, standard, derating, resistance, peak voltage", () => {
  go("cable"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /BYA house wiring/);
  assert.match(pageText(), /BDS 900/);
  assert.match(pageText(), /Voltage grade \/ peak/);
  assert.match(pageText(), /Resistance/);
  assert.match(pageText(), /Derating factor/);
  const set=(k,v)=>{const el=doc.querySelector(`[data-k="${k}"]`);el.value=v;
    el.dispatchEvent(new dom.window.Event(el.tagName==="SELECT"?"change":"input",{bubbles:true}));};
  set("type","xlpe"); assert.match(pageText(), /IEC 60502-1/);
  set("sysv","11000"); assert.match(pageText(), /Voltage rating check — Fail/);
});
test("v0.30 earthing type-specific fields", () => {
  go("earthing");
  const set=(k,v)=>{const el=doc.querySelector(`[data-k="${k}"]`);el.value=v;
    el.dispatchEvent(new dom.window.Event(el.tagName==="SELECT"?"change":"input",{bubbles:true}));};
  set("method","pipe"); assert.match(pageText(), /Pipe-এর ধরন|pipe/i);
  set("method","chemical"); assert.match(pageText(), /compound|Chemical/i);
});

test("guides index + guide page render, calculator link", () => {
  go("guides");
  assert.match(pageText(), /Guide ও লেখা/);
  assert.ok(doc.querySelector('[data-go="guide:earthing-system"]'));
  doc.querySelector('[data-go="guide:earthing-system"]').click();
  assert.match(pageText(), /Earthing system/);
  assert.match(pageText(), /সাধারণ প্রশ্ন/);
  assert.ok(doc.querySelector('[data-go="earthing"]'));
});
