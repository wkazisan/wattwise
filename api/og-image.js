// GET /assets/og-image.png (rewritten here in vercel.json) -> PNG og image.
// Social crawlers do not render SVG og:image, so this serves a real PNG.
import { OG_PNG_BASE64 } from "./_og-image-data.js";
export default function handler(req, res) {
  if (req.method !== "GET") { res.statusCode = 405; return res.end("method not allowed"); }
  const buf = Buffer.from(OG_PNG_BASE64, "base64");
  res.statusCode = 200;
  res.setHeader("Content-Type", "image/png");
  res.setHeader("Content-Length", buf.length);
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.end(buf);
}
