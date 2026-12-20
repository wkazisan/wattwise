// GET /api/apk-download -> count + serve WattWise.apk (no version in filename)
// GET /api/apk-download?count=1 -> {configured, downloads, version} no increment
import { redisEnv, redis, sendJson, dhakaDate } from "./_lib.js";
import { APK_BASE64 } from "./_apk-data.js";
export const APK_VERSION = "0.30.0";
export default async function handler(req, res) {
  if (req.method !== "GET") return sendJson(res, 405, { error: "method not allowed" });
  const q = new URL(req.url, "http://localhost").searchParams;
  const cfg = redisEnv();
  if (q.get("count")) {
    if (!cfg) return sendJson(res, 200, { configured: false, downloads: null, version: APK_VERSION });
    const n = await redis(cfg, ["GET", "ww:apk:downloads"]).catch(() => null);
    return sendJson(res, 200, { configured: true, downloads: Number(n) || 0, version: APK_VERSION });
  }
  if (cfg) {
    const d = dhakaDate();
    await redis(cfg, ["INCR", "ww:apk:downloads"]).catch(() => {});
    await redis(cfg, ["INCR", "ww:apk:downloads:" + d]).catch(() => {});
  }
  const buf = Buffer.from(APK_BASE64, "base64");
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/vnd.android.package-archive");
  res.setHeader("Content-Disposition", 'attachment; filename="WattWise.apk"');
  res.setHeader("Content-Length", buf.length);
  res.setHeader("Cache-Control", "no-store");
  res.end(buf);
}
