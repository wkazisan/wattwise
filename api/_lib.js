// WattWise view counter — shared helper (not a route: leading underscore).
// Storage: Upstash Redis REST (Vercel Marketplace "Upstash for Redis").
// Env names accepted (integration naming varies):
//   KV_REST_API_URL / KV_REST_API_TOKEN            (Vercel KV-style)
//   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN
// No personal data is stored — only one integer counter per page id.

export const PAGES = [
  "home",
  // 39 calculators
  "load", "cable", "protection", "earthing", "bill", "pf", "xfmr", "desco",
  "layout", "basic", "abcviva", "audit", "battery", "communication", "conduit",
  "ctpt", "earthgrid", "eeestudy", "electronics", "generator", "irtest",
  "lighting", "linevd", "loadschedule", "maintenance", "motor", "overhead",
  "phasebal", "plantecon", "plcscale", "powerquality", "relay", "safety",
  "shortcircuit", "solarpv", "xfmrana", "lps", "busbar", "wiringref",
  // main pages
  "library", "reference", "report", "settings",
];

export const isPage = (p) => typeof p === "string" && PAGES.includes(p);
export const keyFor = (p) => "ww:views:" + p;

export function redisEnv(env = process.env) {
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL || "";
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN || "";
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

// One Redis command over REST. Returns the `result` field.
export async function redis(cfg, command, fetchImpl = fetch) {
  const r = await fetchImpl(cfg.url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + cfg.token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });
  if (!r.ok) throw new Error("redis http " + r.status);
  const d = await r.json();
  if (d && d.error) throw new Error("redis: " + d.error);
  return d ? d.result : null;
}

export function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  // Same-origin only: no Access-Control-Allow-Origin header is emitted.
  res.end(JSON.stringify(body));
}

export async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body) {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  // Raw stream (sendBeacon / fetch keepalive with text/plain, etc.)
  let raw = "";
  for await (const chunk of req) raw += chunk;
  if (!raw) return {};
  try { return JSON.parse(raw); } catch { return {}; }
}
