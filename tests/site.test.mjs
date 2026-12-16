import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import vm from "node:vm";

const root = new URL("..", import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), "utf8");
const html = read("index.html");

test("HTML sanity: title, manifest, css, load order", () => {
  assert.match(html, /<title>WattWise/);
  assert.match(html, /rel="manifest"/);
  assert.match(html, /assets\/css\/app\.css/);
  const order = ["js/site.config.js", "js/data.js", "modules/registry.js", "js/app.js"]
    .map((s) => html.indexOf(s));
  assert.ok(order.every((i) => i > -1));
  assert.deepEqual([...order].sort((a, b) => a - b), order, "config→data→registry→app");
  const appIdx = html.indexOf("js/app.js");
  for (const m of ["phase-balance", "lighting", "motor", "battery", "plc-scaling"])
    assert.ok(html.indexOf(m + ".js") > -1 && html.indexOf(m + ".js") < appIdx, m);
});

test("সব JS ফাইলের syntax ঠিক", () => {
  const files = ["sw.js",
    ...readdirSync(join(root, "assets/js")).filter(f => f.endsWith(".js")).map(f => "assets/js/" + f),
    ...readdirSync(join(root, "assets/js/modules")).filter(f => f.endsWith(".js")).map(f => "assets/js/modules/" + f),
    ...readdirSync(join(root, "dist/engine")).filter(f => f.endsWith(".js")).map(f => "dist/engine/" + f)];
  for (const f of files) execFileSync(process.execPath, ["--check", join(root, f)]);
  assert.ok(files.length >= 15, files.length + " files");
});

test("manifest valid JSON + icon আছে", () => {
  const m = JSON.parse(read("manifest.webmanifest"));
  assert.equal(m.short_name, "WattWise");
  assert.ok(existsSync(join(root, m.icons[0].src)));
});

test("service worker: নতুন asset list + cache version", () => {
  const sw = read("sw.js");
  assert.match(sw, /wattwise-v[0-9]+/);
  for (const a of ["assets/css/app.css", "assets/js/app.js", "assets/js/data.js",
    "assets/js/site.config.js", "assets/js/modules/registry.js",
    "assets/js/modules/motor.js", "assets/js/modules/battery.js"])
    assert.ok(sw.includes(a), a);
});

test("registry: ৫টা Phase 2 module register হয়, calculate চলে", () => {
  const sandbox = { window: {}, console };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const f of ["assets/js/site.config.js", "assets/js/modules/registry.js",
    "assets/js/modules/phase-balance.js", "assets/js/modules/lighting.js",
    "assets/js/modules/motor.js", "assets/js/modules/battery.js",
    "assets/js/modules/plc-scaling.js"])
    vm.runInContext(read(f), sandbox);
  assert.equal(sandbox.WW.modules.length, 5);
  assert.deepEqual([...sandbox.WW.modules.map(m => m.moduleNo)].sort((a, b) => a - b),
    [10, 11, 12, 14, 34]);
  const h = { n: Number, has: v => v !== "" && v != null && isFinite(parseFloat(v)),
    f: (x, d = 2) => Number(x).toFixed(d), fi: x => String(Math.round(x)),
    pickBreaker: a => [6,10,16,20,25,32,40,50,63].find(r => r >= a) ?? 63 };
  for (const m of sandbox.WW.modules) {
    const r = m.calculate({ ...Object.fromEntries(m.inputs.map(i => [i.k, i.def ?? ""])), ...m.example }, h);
    assert.ok(r && r.stats && r.stats.length >= 3, m.id + " stats");
    assert.ok(r.summary && r.summary.lines.length, m.id + " summary");
    assert.equal(m.calculate(Object.fromEntries(m.inputs.map(i => [i.k, i.def ?? ""])), h), null,
      m.id + " খালি input-এ ফাঁকা ফল");
  }
  assert.equal(sandbox.WW_CONFIG.name, "WattWise");
});

test("data.js-তে verified tariff আছে", () => {
  const d = read("assets/js/data.js");
  for (const rate of ["5.26", "8.50", "9.10", "9.62", "15.01", "17.35"])
    assert.ok(d.includes(rate), rate);
  assert.match(d, /আয়রন',1500,'গড় মান · যাচাই বাকি'/);
});

let server, base;
before(async () => {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
    ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml" };
  server = createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const file = join(root, p);
    if (!existsSync(file)) { res.writeHead(404); return res.end("nf"); }
    res.writeHead(200, { "content-type": types[extname(file)] || "text/plain" });
    res.end(readFileSync(file));
  });
  await new Promise(r => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test("local HTTP: সব asset 200", async () => {
  const paths = ["/", "/index.html", "/assets/css/app.css", "/assets/js/app.js",
    "/assets/js/data.js", "/assets/js/site.config.js", "/assets/js/modules/registry.js",
    "/assets/js/modules/phase-balance.js", "/assets/js/modules/lighting.js",
    "/assets/js/modules/motor.js", "/assets/js/modules/battery.js",
    "/assets/js/modules/plc-scaling.js", "/manifest.webmanifest", "/sw.js",
    "/icon.svg", "/docs/module-diagrams.html"];
  for (const p of paths) {
    const res = await fetch(base + p);
    assert.equal(res.status, 200, p);
    assert.ok((await res.text()).length > 0, p + " খালি নয়");
  }
});
