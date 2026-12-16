// POST /api/view {page}  -> increment + return {configured:true,page,count}
// GET  /api/view?page=x  -> return current count without incrementing
// Storage not set up yet -> {configured:false} (HTTP 200) so the client
// falls back to the abacus counter and no views are lost.
import { isPage, keyFor, redisEnv, redis, sendJson, readBody } from "./_lib.js";

export default async function handler(req, res) {
  try {
    let page = null;
    if (req.method === "POST") {
      const body = await readBody(req);
      page = body && body.page;
    } else if (req.method === "GET") {
      page = new URL(req.url, "http://localhost").searchParams.get("page");
    } else {
      return sendJson(res, 405, { error: "method not allowed" });
    }
    if (!isPage(page)) return sendJson(res, 400, { error: "unknown page" });

    const cfg = redisEnv();
    if (!cfg) return sendJson(res, 200, { configured: false, page });

    const result =
      req.method === "POST"
        ? await redis(cfg, ["INCR", keyFor(page)])
        : await redis(cfg, ["GET", keyFor(page)]);
    return sendJson(res, 200, {
      configured: true,
      page,
      count: Number(result) || 0,
    });
  } catch (e) {
    // Never break the page over a counter: client falls back to abacus.
    return sendJson(res, 200, { configured: false, error: "counter unavailable" });
  }
}
