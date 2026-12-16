#!/usr/bin/env node
// One-time seed: copy current abacus counts into Upstash so displayed
// numbers do not drop to 0 when Vercel storage is switched on.
// Uses SET NX — existing (higher, live) counters are never overwritten.
//   KV_REST_API_URL=... KV_REST_API_TOKEN=... node scripts/views-seed.mjs
// (or UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN)
import { PAGES, keyFor, redisEnv, redis } from "../api/_lib.js";

const cfg = redisEnv();
if (!cfg) {
  console.error("Env নেই: KV_REST_API_URL/KV_REST_API_TOKEN বা UPSTASH_REDIS_REST_URL/TOKEN বসান।");
  process.exit(1);
}
for (const p of PAGES) {
  let v = 0;
  try {
    const r = await fetch("https://abacus.jasoncameron.dev/get/wattwise-asf-sale/" + (p.length < 3 ? p + "-page" : p));
    const d = await r.json();
    v = d && d.value != null ? d.value : 0;
  } catch {}
  const res = await redis(cfg, ["SET", keyFor(p), String(v), "NX"]);
  console.log(p, v, res === "OK" ? "seeded" : "already exists, skipped");
}
console.log("শেষ। এখন /api/views-এ সংখ্যা দেখা যাবে।");
