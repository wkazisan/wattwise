import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;

test("Rust WASM engine: embedded, জানা-উত্তর মেলে", async () => {
  assert.ok(existsSync(join(root, "rust-engine/src/lib.rs")), "rust source");
  const loader = readFileSync(join(root, "assets/js/rust-engine.js"), "utf8");
  // WASM binary repo-তে নেই (snapshot push text-only) — loader-এ base64 embedded,
  // CI-তেও ওই embedded bytes-ই যাচাই হয়, আলাদা .wasm ফাইল লাগে না।
  const b64 = loader.match(/var B64 = "([A-Za-z0-9+/=]+)";/)?.[1];
  assert.ok(b64, "embedded wasm base64");
  const { instance } = await WebAssembly.instantiate(Buffer.from(b64, "base64"), {});
  const e = instance.exports;
  // Bill vectors (BERC June 2026): 180u/2kW, 350u/6kW — JS-এর সঙ্গে হুবহু
  assert.equal(e.ww_bill_total(180, 2, 40, 0, 0, 42), 1481.55);
  assert.equal(e.ww_bill_total(350, 6, 40, 0, 0, 42), 3297);
  assert.equal(e.ww_bill_energy(40, 0), 40 * 4.63); // lifeline
  assert.equal(e.ww_load_total(4, 100, 1, 1300), 1700); // fan x4 + AC x1
  assert.ok(Math.abs(e.ww_current(1700, 1, 0.9) - 1700 / (230 * 0.9)) < 1e-9);
  assert.equal(e.ww_pick_breaker(6.57), 10);
  assert.equal(e.ww_min_cable(10), 2.5);
  assert.ok(Math.abs(e.ww_analog_scale(12, 4, 20, 0, 27648) - 13824) < 1e-9);
});

test("নতুন design: top nav, hero, dropdown, share icon নেই", () => {
  const app = readFileSync(join(root, "assets/js/app.js"), "utf8");
  const html = readFileSync(join(root, "index.html"), "utf8");
  for (const t of ["সব Calculator", "বিভাগ ▼", "Ctrl K", "ইলেকট্রিক্যাল হিসাব এখন সহজ",
    "beta v0.30", "সম্পর্কিত Calculator", "গণিত / Formula", "data-theme-choice", "prefers-color-scheme"])
    assert.ok(app.includes(t), t);
  for (const bad of ["wa.me", "WhatsApp", "জনপ্রিয় বিভাগ", "বিভাগসমূহ"])
    assert.ok(!app.includes(bad), "বাদ: " + bad);
  assert.ok(html.includes("rust-engine.js"));
  assert.ok(html.indexOf("rust-engine.js") < html.indexOf("js/app.js"));
  assert.ok(html.includes("Open Source (MIT)"));
  assert.ok(html.includes("ww-theme")); // paint-এর আগে theme
  assert.ok(html.indexOf("ww-theme") < html.indexOf('id="ww-app-css"')) // theme before inline CSS paint;
});
