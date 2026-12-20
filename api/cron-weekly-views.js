// GET /api/cron-weekly-views — Vercel Cron (weekly, Fri 03:00 UTC = 09:00 Asia/Dhaka).
// Reads all page view counts from Upstash and POSTs them to a Google Apps
// Script web app (env SHEET_WEBHOOK_URL) which appends a row to a Google
// Sheet. Runs entirely on Vercel + Google — no Muse / no manual step.
//
// Env:
//   KV_REST_API_URL/TOKEN or UPSTASH_REDIS_REST_URL/TOKEN  (Upstash storage)
//   SHEET_WEBHOOK_URL     Apps Script web app URL (.../exec)
//   SHEET_WEBHOOK_SECRET  shared secret, checked by the Apps Script
//   CRON_SECRET           if set, Vercel Cron sends it as
//                         "Authorization: Bearer <CRON_SECRET>"; anything
//                         else is rejected with 401.
import { PAGES, keyFor, redisEnv, redis, sendJson, apkCounts } from "./_lib.js";

function dhakaDate(now = new Date()) {
  // YYYY-MM-DD in Asia/Dhaka, regardless of the server timezone (UTC).
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export default async function handler(req, res, deps = {}) {
  const env = deps.env || process.env;
  const fetchImpl = deps.fetchImpl || fetch;
  try {
    if (req.method !== "GET")
      return sendJson(res, 405, { ok: false, error: "method not allowed" });

    // Vercel Cron authentication (only enforced when CRON_SECRET is set).
    if (env.CRON_SECRET) {
      const auth =
        (req.headers && (req.headers.authorization || req.headers.Authorization)) || "";
      if (auth !== "Bearer " + env.CRON_SECRET)
        return sendJson(res, 401, { ok: false, error: "unauthorized" });
    }

    const cfg = redisEnv(env);
    if (!cfg)
      return sendJson(res, 200, {
        ok: false,
        configured: false,
        reason: "storage not configured (Upstash env missing)",
      });

    const values = await redis(cfg, ["MGET", ...PAGES.map(keyFor)], fetchImpl);
    const views = {};
    let total = 0;
    PAGES.forEach((p, i) => {
      const n = Number(values && values[i]) || 0;
      views[p] = n;
      total += n;
    });
    const date = dhakaDate(deps.now ? deps.now() : new Date());

    if (!env.SHEET_WEBHOOK_URL)
      return sendJson(res, 200, {
        ok: false,
        configured: true,
        sheetConfigured: false,
        reason: "SHEET_WEBHOOK_URL not set",
        date,
        total,
        views,
      });

    const apk = await apkCounts(cfg, fetchImpl, deps.now ? deps.now() : new Date());
    const payload = {
      date,
      total,
      views,
      ...apk,
      secret: env.SHEET_WEBHOOK_SECRET || "",
    };
    const r = await fetchImpl(env.SHEET_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-WattWise-Secret": env.SHEET_WEBHOOK_SECRET || "",
      },
      body: JSON.stringify(payload),
      redirect: "follow", // Apps Script /exec answers via a 302 to googleusercontent
    });
    const text = await r.text();
    let sheet = null;
    try { sheet = JSON.parse(text); } catch { /* non-JSON reply kept as text below */ }
    if (!r.ok || (sheet && sheet.ok === false))
      return sendJson(res, 502, {
        ok: false,
        configured: true,
        sheetConfigured: true,
        date,
        total,
        error: "sheet webhook failed (http " + r.status + ")",
        sheet: sheet || text.slice(0, 200),
      });

    return sendJson(res, 200, {
      ok: true,
      configured: true,
      sheetConfigured: true,
      date,
      total,
      pages: PAGES.length,
      ...apk,
      sheet,
    });
  } catch (e) {
    return sendJson(res, 502, { ok: false, error: "weekly views cron failed" });
  }
}
