// GET /assets/icon-192.png etc. (rewritten here in vercel.json) -> PNG icon.
import { ICONS } from "./_icon-data.js";
export default function handler(req, res) {
  if (req.method !== "GET") { res.statusCode = 405; return res.end("method not allowed"); }
  const name = new URL(req.url, "http://localhost").searchParams.get("name");
  const b64 = ICONS[name];
  if (!b64) { res.statusCode = 404; return res.end("not found"); }
  const buf = Buffer.from(b64, "base64");
  res.statusCode = 200;
  res.setHeader("Content-Type", "image/png");
  res.setHeader("Content-Length", buf.length);
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.end(buf);
}
