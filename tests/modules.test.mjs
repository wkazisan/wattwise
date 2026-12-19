import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const root = new URL("..", import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), "utf8");
const sandbox = { console };
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(read("assets/js/modules/registry.js"), sandbox);
const kept = ["phase-balance","motor","battery","generator","solar-pv","ir-test","maintenance","short-circuit","relay-coordination","safety","electronics-study","lightning-lps","busbar","wiring-reference"];
const files = kept.map(f => f + ".js");
for (const f of files) vm.runInContext(read("assets/js/modules/" + f), sandbox);
const mods = sandbox.WW.modules;
const h = { n: Number, has: v => v !== "" && v != null && isFinite(parseFloat(v)),
  f: (x, d = 2) => Number(x).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d}),
  fi: x => Math.round(x).toLocaleString("en-US"),
  pickBreaker: a => [6,10,16,20,25,32,40,50,63,80,100,125,160,200,250,320,400,630].find(r => r >= a) ?? 630,
  esc: s => String(s) };
const run = (m, vals) => m.calculate({ ...Object.fromEntries(m.inputs.map(i => [i.k, i.def ?? ""])), ...vals }, h);
const byId = Object.fromEntries(mods.map(m => [m.id, m]));

test("registry: v0.27-তে 14 module load হয়, moduleNo ঠিক", () => {
  assert.equal(mods.length, 14);
  assert.deepEqual([...mods.map(m => m.moduleNo)].sort((a,b)=>a-b),
    [10,12,13,14,18,20,23,24,29,31,35,37,38,39]);
});

test("সব module: example-এ ফল আসে, খালি input-এ ফাঁকা", () => {
  for (const m of mods) {
    const r = run(m, m.example || {});
    assert.ok(r && r.stats && r.stats.length >= 2, m.id + " stats");
    for (const st of r.stats) assert.ok(Array.isArray(st) && st.length >= 2 && st[0] && st[1], m.id + " stat row " + JSON.stringify(st));
    for (const c of r.checks || []) assert.ok(Array.isArray(c) && c.length >= 2, m.id + " check row");
    assert.ok(r.summary && r.summary.lines.length, m.id + " summary");
    assert.equal(run(m, {}), null, m.id + " খালি input");
  }
});

test("Generator: 40kW + 15HP Star-Delta → 60 kVA", () => {
  const r = run(byId.generator, byId.generator.example);
  assert.match(r.stats[0][1], /60 kVA/);
});
test("Solar PV: 15 unit/day → 4.4 kWp, 8 panel", () => {
  const r = run(byId.solarpv, byId.solarpv.example);
  assert.match(r.stats[0][1], /4\.40 kWp/);
  assert.match(r.stats[1][1], /8 টি/);
});
test("Short-circuit: 500kVA %Z5 → 14.4 kA", () => {
  const r = run(byId.shortcircuit, byId.shortcircuit.example);
  assert.match(r.stats[0][1], /14\.4 kA/);
});

test("LPS: 25×15m Class III → 6 down conductor, radius 16.2m, earth ≤10Ω", () => {
  const r = run(byId.lps, byId.lps.example);
  assert.match(r.stats[0][1], /6 টি/);
  assert.match(JSON.stringify(r.stats), /16\.2 মিটার/);
  assert.match(JSON.stringify(r.stats), /≤ 10 Ω/);
});
test("Busbar: 630A +25% তামা → 80×8mm", () => {
  const r = run(byId.busbar, byId.busbar.example);
  assert.match(r.stats[0][1], /80 × 8 mm/);
});
test("Motor contactor: note-এর standard list থেকে বাছে", () => {
  const r = run(byId.motor, byId.motor.example);
  assert.match(JSON.stringify(r.stats), /Magnetic Contactor/);
  assert.match(JSON.stringify(r.stats), /9 A/);
});
test("IR 50/point", () => {
  assert.match(JSON.stringify(run(byId.irtest, byId.irtest.example).stats), /50\/point/);
});

test("Generator/Solar: সব stat row দেখায় (missing comma regression)", () => {
  assert.match(JSON.stringify(run(byId.generator, byId.generator.example).stats), /Fuel/);
  assert.match(JSON.stringify(run(byId.solarpv, byId.solarpv.example).stats), /Inverter/);
});
test("সব 22 calculator-এর maths formula আছে, generic নয়", () => {
  const a = read("assets/js/app.js");
  for (const id of ["load","cable","protection","earthing","bill","pf","xfmr","basic","phasebal","motor","battery","generator","solarpv","irtest","maintenance","shortcircuit","relay","safety","electronics","lps","busbar","wiringref"])
    assert.match(a, new RegExp("\\b" + id + ":\\["));
});
test("/privacy → /privacy-policy redirect + Settings reset", () => {
  assert.match(read("vercel.json"), /"source": "\/privacy"[\s\S]*?"destination": "\/privacy-policy"/);
  assert.match(read("_redirects"), /^\/privacy \/privacy-policy 301/m);
  const a = read("assets/js/app.js");
  assert.ok(a.includes('data-act="resetall"'));
  assert.doesNotMatch(a, /মুছুন চাপলে সব আগের অবস্থায় ফিরবে/);
});
