import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import viewHandler from "../api/view.js";
import viewsHandler from "../api/views.js";
import { PAGES, isPage, redisEnv } from "../api/_lib.js";

const root = new URL("..", import.meta.url).pathname;
const read = (f) => readFileSync(join(root, f), "utf8");

const ENV_KEYS = ["KV_REST_API_URL", "KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"];
let saved = {};
beforeEach(() => {
  saved = {};
  for (const k of ENV_KEYS) { saved[k] = process.env[k]; delete process.env[k]; }
});
afterEach(() => {
  for (const k of ENV_KEYS) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
});

function mockRes() {
  return {
    statusCode: null, headers: {}, body: null,
    setHeader(k, v) { this.headers[k] = v; },
    end(b) { this.body = b; },
    json() { return JSON.parse(this.body); },
  };
}

test("PAGES: 41টা page (home + 36 calculator + library/reference/report/settings)", () => {
  assert.equal(PAGES.length, 41);
  assert.equal(new Set(PAGES).size, 41);
  for (const p of ["home", "bill", "load", "solarpv", "library", "settings"]) assert.ok(isPage(p), p);
  assert.equal(isPage("../../etc/passwd"), false);
  assert.equal(isPage(""), false);
  assert.equal(isPage(null), false);
});

test("env না থাকলে /api/view configured:false (client abacus fallback নেবে)", async () => {
  const res = mockRes();
  await viewHandler({ method: "POST", url: "/api/view", body: { page: "bill" } }, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.json(), { configured: false, page: "bill" });
  assert.equal(res.headers["Cache-Control"], "no-store");
  assert.equal(res.headers["Access-Control-Allow-Origin"], undefined);
});

test("env না থাকলে /api/views configured:false", async () => {
  const res = mockRes();
  await viewsHandler({ method: "GET", url: "/api/views" }, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.json(), { configured: false });
});

test("অজানা page হলে 400, ভুল method হলে 405", async () => {
  let res = mockRes();
  await viewHandler({ method: "POST", url: "/api/view", body: { page: "hack" } }, res);
  assert.equal(res.statusCode, 400);
  res = mockRes();
  await viewHandler({ method: "GET", url: "/api/view?page=nope" }, res);
  assert.equal(res.statusCode, 400);
  res = mockRes();
  await viewHandler({ method: "DELETE", url: "/api/view" }, res);
  assert.equal(res.statusCode, 405);
  res = mockRes();
  await viewsHandler({ method: "POST", url: "/api/views" }, res);
  assert.equal(res.statusCode, 405);
});

test("redisEnv: দুই naming-ই চলে, অর্ধেক থাকলে null", () => {
  assert.equal(redisEnv({}), null);
  assert.equal(redisEnv({ KV_REST_API_URL: "https://x" }), null);
  assert.deepEqual(
    redisEnv({ KV_REST_API_URL: "https://x/", KV_REST_API_TOKEN: "t" }),
    { url: "https://x", token: "t" });
  assert.deepEqual(
    redisEnv({ UPSTASH_REDIS_REST_URL: "https://y", UPSTASH_REDIS_REST_TOKEN: "u" }),
    { url: "https://y", token: "u" });
});

test("vercel.json rewrite /api গিলবে না, clean URL অক্ষত", () => {
  const v = JSON.parse(read("vercel.json"));
  assert.equal(v.rewrites[0].source, "/((?!api/).*)");
  assert.equal(v.rewrites[0].destination, "/index.html");
  const apiHeader = v.headers.find((h) => h.source === "/api/(.*)");
  assert.ok(apiHeader.headers.some((h) => h.key === "Cache-Control" && h.value === "no-store"));
});

test("client: idle-এ count, batched /api/views, abacus fallback, cache display", () => {
  const a = read("assets/js/app.js");
  assert.match(a, /requestIdleCallback/);
  assert.match(a, /fetch\('\/api\/views'/);
  assert.match(a, /fetch\('\/api\/view'/);
  assert.match(a, /abacus\.jasoncameron\.dev/);
  assert.match(a, /ww_seen_/);
  assert.match(a, /ww_views/);
  // card প্রতি আলাদা abacus get শুধু fallback-এ; মূল পথ একটাই batched call
  assert.equal((a.match(/\/api\/views/g) || []).length, 1);
});

test("sw.js: cache v13, /api কখনো cache নয়", () => {
  const sw = read("sw.js");
  assert.match(sw, /wattwise-v13/);
  assert.match(sw, /pathname\.startsWith\("\/api\/"\)/);
});
