// GET /api/views -> {configured:true,total,views:{home:12,bill:34,...}}
// One MGET for all 41 pages. Storage not set up -> {configured:false}.
import { PAGES, keyFor, redisEnv, redis, sendJson } from "./_lib.js";

export default async function handler(req, res) {
  try {
    if (req.method !== "GET")
      return sendJson(res, 405, { error: "method not allowed" });
    const cfg = redisEnv();
    if (!cfg) return sendJson(res, 200, { configured: false });

    const values = await redis(cfg, ["MGET", ...PAGES.map(keyFor)]);
    const views = {};
    let total = 0;
    PAGES.forEach((p, i) => {
      const n = Number(values && values[i]) || 0;
      views[p] = n;
      total += n;
    });
    return sendJson(res, 200, { configured: true, total, views });
  } catch (e) {
    return sendJson(res, 200, { configured: false, error: "counter unavailable" });
  }
}
