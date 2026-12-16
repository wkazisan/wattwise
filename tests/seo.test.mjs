import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (f) => readFileSync(join(root, f), "utf8");

test("Clean URL: vercel.json rewrite + Netlify _redirects", () => {
  const v = JSON.parse(read("vercel.json"));
  assert.deepEqual(v.rewrites, [{ source: "/(.*)", destination: "/index.html" }]);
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

test("sitemap.xml: home + 36 calculator + main page, কোনো # নয়", () => {
  const x = read("sitemap.xml");
  const locs = [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 41);
  assert.equal(locs[0], "https://wattwise.asf.sale/");
  for (const p of ["bill", "load", "library", "reference", "report", "settings", "solarpv", "plcscale"])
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
  assert.match(h, /src="\/assets\/js\/app\.js"/);
  assert.match(h, /href="\/bill"/); // noscript crawlable link
});

test("app.js: hash routing নেই, clean path + per-page meta", () => {
  const a = read("assets/js/app.js");
  assert.doesNotMatch(a, /pushState\([^)]*'#\//);
  assert.doesNotMatch(a, /replaceState\([^)]*'#\//);
  assert.match(a, /function pathFor\(p\)\{return p==='home'\?'\/':'\/'\+p;\}/);
  assert.match(a, /function updateMeta\(\)/);
  assert.match(a, /BreadcrumbList/);
  assert.match(a, /FAQPage/);
  assert.doesNotMatch(a, /aggregateRating/i);
  assert.match(a, /href=\\?"'\+pathFor\(k\)/); // crawlable card link
});
