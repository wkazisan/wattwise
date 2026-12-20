import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import viewHandler from "../api/view.js";
import viewsHandler from "../api/views.js";
import cronHandler from "../api/cron-weekly-views.js";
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

test("PAGES: 33টা page (home + 22 calculator + library/reference/report/settings/maths/policy/about)", () => {
  assert.equal(PAGES.length, 33);
  assert.equal(new Set(PAGES).size, 33);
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
  // card প্রতি abacus get নেই — unconfigured হলে cache/'…' শুধু (PageSpeed: 37 call + 404)
  const fill = a.slice(a.indexOf("function fillCardViews"), a.indexOf("function countPageView"));
  assert.doesNotMatch(fill, /abacusCount/);
  // 'pf' 2-অক্ষর key abacus 400 দিত — pf-page হয়ে যায়
  assert.match(a, /function abacusKey\(p\)\{return p\.length<3\?p\+'-page':p;\}/);
  // billসহ সব page-এ counter placeholder সঙ্গে সঙ্গে + একই countPageView(page)
  assert.match(a, /id="viewcount"[^>]*>👁 … বার দেখা<\/div>/);
  assert.match(a, /countPageView\(/);
  assert.equal((a.match(/\/api\/views/g) || []).length, 1);
});

test("sw.js: cache v14, /api কখনো cache নয়", () => {
  const sw = read("sw.js");
  assert.match(sw, /wattwise-v31/);
  assert.match(sw, /pathname\.startsWith\("\/api\/"\)/);
});

test("cron weekly: env না থাকলে graceful configured:false, crash নয়", async () => {
  const res = mockRes();
  await cronHandler({ method: "GET", url: "/api/cron-weekly-views", headers: {} }, res,
    { env: {}, fetchImpl: async () => { throw new Error("should not fetch"); } });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().configured, false);
});

test("cron weekly: CRON_SECRET থাকলে ভুল/ছাড়া Authorization-এ 401", async () => {
  const env = { CRON_SECRET: "s3cret" };
  let res = mockRes();
  await cronHandler({ method: "GET", headers: {} }, res, { env });
  assert.equal(res.statusCode, 401);
  res = mockRes();
  await cronHandler({ method: "GET", headers: { authorization: "Bearer wrong" } }, res, { env });
  assert.equal(res.statusCode, 401);
  res = mockRes();
  await cronHandler({ method: "POST", headers: { authorization: "Bearer s3cret" } }, res, { env });
  assert.equal(res.statusCode, 405);
});

test("cron weekly: Upstash থেকে count নিয়ে Sheet webhook-এ POST (mock)", async () => {
  const calls = [];
  const fetchImpl = async (url, opts) => {
    calls.push({ url, opts });
    if (String(url).includes("upstash.example")) {
      // MGET result: home=10, load=3, bill(index 6)=5, বাকি null
      const vals = PAGES.map((p) => (p === "home" ? "10" : p === "load" ? "3" : p === "bill" ? "5" : null));
      return { ok: true, status: 200, json: async () => ({ result: vals }) };
    }
    return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true, row: 2 }) };
  };
  const env = {
    KV_REST_API_URL: "https://upstash.example",
    KV_REST_API_TOKEN: "tok",
    SHEET_WEBHOOK_URL: "https://script.google.com/macros/s/XYZ/exec",
    SHEET_WEBHOOK_SECRET: "sheet-secret",
    CRON_SECRET: "cron-secret",
  };
  const res = mockRes();
  await cronHandler(
    { method: "GET", headers: { authorization: "Bearer cron-secret" } }, res,
    { env, fetchImpl, now: () => new Date("2026-12-18T03:00:00Z") });
  assert.equal(res.statusCode, 200);
  const body = res.json();
  assert.equal(body.ok, true);
  assert.equal(body.total, 18);
  assert.equal(body.date, "2026-12-18"); // 03:00 UTC = 09:00 Asia/Dhaka, একই তারিখ
  const hook = calls.find((c) => String(c.url).includes("script.google.com"));
  assert.ok(hook, "webhook call হয়েছে");
  const sent = JSON.parse(hook.opts.body);
  assert.equal(sent.secret, "sheet-secret");
  assert.equal(sent.total, 18);
  assert.equal(sent.views.home, 10);
  assert.equal(sent.views.bill, 5);
  assert.equal(Object.keys(sent.views).length, 33);
});

test("cron weekly: SHEET_WEBHOOK_URL না থাকলে count ফেরত, ok:false (graceful)", async () => {
  const fetchImpl = async () => ({
    ok: true, status: 200,
    json: async () => ({ result: PAGES.map(() => "1") }),
  });
  const res = mockRes();
  await cronHandler({ method: "GET", headers: {} }, res,
    { env: { KV_REST_API_URL: "https://upstash.example", KV_REST_API_TOKEN: "t" }, fetchImpl });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().sheetConfigured, false);
  assert.equal(res.json().total, 33);
});

test("vercel.json crons: শুক্র 03:00 UTC (09:00 Dhaka) weekly views", () => {
  const v = JSON.parse(read("vercel.json"));
  assert.deepEqual(v.crons, [{ path: "/api/cron-weekly-views", schedule: "0 3 * * 5" }]);
  const gs = read("docs/google-sheet-views.gs");
  assert.match(gs, /Weekly Views/);
  assert.match(gs, /data\.secret !== SECRET/);
});

test("APK download system: WattWise.apk, version in section/app, counts, update check", () => {
  const dl = read("api/apk-download.js");
  assert.match(dl, /filename="WattWise\.apk"/);
  assert.doesNotMatch(dl, /WattWise-v/);
  assert.match(dl, /ww:apk:downloads/);
  const open = read("api/app-open.js");
  assert.match(open, /ww:apk:opens/);
  assert.match(open, /Access-Control-Allow-Origin/);
  const app = read("assets/js/app.js");
  assert.match(app, /Android APK/);
  assert.match(app, /beta v0\.30/);
  assert.match(app, /\/api\/apk-download/);
  const ver = JSON.parse(read("app-version.json"));
  assert.equal(ver.version, "0.30.0");
  assert.equal(ver.versionCode, 30);
  const cron = read("api/cron-weekly-views.js");
  assert.match(cron, /apkCounts/);
  const gs = read("docs/google-sheet-views.gs");
  assert.match(gs, /apkDownloadsTotal/);
  assert.match(gs, /apkOpens7d/);
});
