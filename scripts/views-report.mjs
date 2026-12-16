#!/usr/bin/env node
// WattWise view-count report.
//   node scripts/views-report.mjs [--out ~/workspace/wattwise-views] [--base https://wattwise.asf.sale]
// Fetches /api/views (Vercel + Upstash). If storage is not configured yet,
// falls back to the abacus counter per page. Writes dated CSV (opens in
// Excel), Markdown table and a JSON snapshot; delta is computed against
// the previous JSON snapshot in the output folder.
import { mkdirSync, writeFileSync, readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { PAGES } from "../api/_lib.js";

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i > -1 && args[i + 1] ? args[i + 1] : dflt;
};
const base = opt("--base", "https://wattwise.asf.sale").replace(/\/$/, "");
const outDir = opt("--out", join(homedir(), "workspace", "wattwise-views"));

async function getViews() {
  try {
    const r = await fetch(base + "/api/views");
    const d = await r.json();
    if (d && d.configured && d.views) return { source: "vercel-upstash", views: d.views };
    console.log("/api/views configured:false — abacus fallback ব্যবহার হচ্ছে");
  } catch (e) {
    console.log("/api/views পাওয়া যায়নি (" + e.message + ") — abacus fallback");
  }
  const views = {};
  for (const p of PAGES) {
    try {
      const r = await fetch("https://abacus.jasoncameron.dev/get/wattwise-asf-sale/" + (p.length < 3 ? p + "-page" : p));
      const d = await r.json();
      views[p] = d && d.value != null ? d.value : 0;
    } catch {
      views[p] = 0;
    }
  }
  return { source: "abacus-fallback", views };
}

const now = new Date();
const stamp = now.toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
mkdirSync(outDir, { recursive: true });

// Previous snapshot (latest dated JSON that is not today's)
let prev = null;
if (existsSync(outDir)) {
  const snaps = readdirSync(outDir)
    .filter((f) => /^views-\d{4}-\d{2}-\d{2}\.json$/.test(f) && !f.includes(stamp))
    .sort();
  if (snaps.length) {
    try { prev = JSON.parse(readFileSync(join(outDir, snaps[snaps.length - 1]), "utf8")); } catch {}
  }
}

const { source, views } = await getViews();
const rows = PAGES.map((p) => ({
  page: p,
  url: base + (p === "home" ? "/" : "/" + p),
  views: Number(views[p]) || 0,
  delta: prev && prev.views && prev.views[p] != null ? (Number(views[p]) || 0) - prev.views[p] : null,
})).sort((a, b) => b.views - a.views);
const total = rows.reduce((s, r) => s + r.views, 0);
const totalDelta = prev ? total - (prev.total || 0) : null;

const csv = [
  "date,page,url,views,delta_since_previous",
  ...rows.map((r) => [stamp, r.page, r.url, r.views, r.delta == null ? "" : r.delta].join(",")),
  [stamp, "TOTAL", base + "/", total, totalDelta == null ? "" : totalDelta].join(","),
].join("\n") + "\n";

const md = [
  "# WattWise View Report — " + stamp,
  "",
  "Source: " + source + " · মোট view: **" + total + "**" +
    (totalDelta != null ? " (আগের report থেকে +" + totalDelta + ")" : " (প্রথম report, delta নেই)"),
  "",
  "| Page | URL | Views | আগের থেকে বাড়তি |",
  "|---|---|---:|---:|",
  ...rows.map((r) => "| " + r.page + " | " + r.url + " | " + r.views + " | " +
    (r.delta == null ? "—" : "+" + r.delta) + " |"),
  "",
].join("\n");

const files = {
  csv: join(outDir, "views-" + stamp + ".csv"),
  md: join(outDir, "views-" + stamp + ".md"),
  json: join(outDir, "views-" + stamp + ".json"),
};
writeFileSync(files.csv, csv);
writeFileSync(files.md, md);
writeFileSync(files.json, JSON.stringify({ date: stamp, source, total, views }, null, 2) + "\n");

console.log(md);
console.log("লেখা হলো:\n  " + files.csv + "\n  " + files.md + "\n  " + files.json);
