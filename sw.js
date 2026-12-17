const CACHE = "wattwise-v15";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./llms.txt", "./icon.svg", "./assets/og-image.svg",
  "./assets/css/app.css?v=15", "./assets/js/site.config.js", "./assets/js/data.js",
  "./assets/js/modules/registry.js", "./assets/js/modules/phase-balance.js",
  "./assets/js/modules/lighting.js", "./assets/js/modules/motor.js",
  "./assets/js/modules/battery.js", "./assets/js/modules/plc-scaling.js",
  "./assets/js/modules/generator.js",
  "./assets/js/modules/solar-pv.js",
  "./assets/js/modules/ct-pt.js",
  "./assets/js/modules/conduit-boq.js",
  "./assets/js/modules/ir-test.js",
  "./assets/js/modules/load-schedule.js",
  "./assets/js/modules/maintenance.js",
  "./assets/js/modules/abc-viva.js",
  "./assets/js/modules/eee-study.js",
  "./assets/js/modules/short-circuit.js",
  "./assets/js/modules/relay-coordination.js",
  "./assets/js/modules/earthing-grid.js",
  "./assets/js/modules/overhead-line.js",
  "./assets/js/modules/line-vd-loss.js",
  "./assets/js/modules/xfmr-analysis.js",
  "./assets/js/modules/power-quality.js",
  "./assets/js/modules/safety.js",
  "./assets/js/modules/audit-checklist.js",
  "./assets/js/modules/plant-economics.js",
  "./assets/js/modules/electronics-study.js",
  "./assets/js/modules/communication-study.js",
  "./assets/js/modules/lightning-lps.js",
  "./assets/js/modules/busbar.js",
  "./assets/js/modules/wiring-reference.js",
  "./assets/js/rust-engine.js",
  "./assets/js/app.js?v=15", "./docs/module-diagrams.html"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // View-count API কখনো cache নয় — সংখ্যা সবসময় live
  const u = new URL(e.request.url);
  if (u.origin === self.location.origin && u.pathname.startsWith("/api/")) return;
  if (u.hostname === "abacus.jasoncameron.dev") return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (e.request.mode === "navigate" && !res.ok) return caches.match("./index.html");
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html")))
  );
});
