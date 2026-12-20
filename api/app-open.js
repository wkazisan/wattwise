// POST /api/app-open {date, version} -> daily app-open count (no ID/personal data)
// Called from APK (file:// origin) once per day per install if online.
import { redisEnv, redis, sendJson, dhakaDate } from "./_lib.js";
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") { res.statusCode = 204; return res.end(); }
  if (req.method !== "POST") return sendJson(res, 405, { error: "method not allowed" });
  const cfg = redisEnv();
  if (!cfg) return sendJson(res, 200, { configured: false });
  const d = dhakaDate();
  const total = await redis(cfg, ["INCR", "ww:apk:opens"]).catch(() => null);
  await redis(cfg, ["INCR", "ww:apk:opens:" + d]).catch(() => {});
  return sendJson(res, 200, { configured: true, date: d, opens: Number(total) || 0 });
}
