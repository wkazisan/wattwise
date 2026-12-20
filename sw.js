const CACHE = "wattwise-v31";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./llms.txt", "./icon.svg", "./assets/og-image.svg",
  "./assets/css/app.css?v=31", "./assets/js/site.config.js", "./assets/js/data.js",
  "./assets/js/modules/registry.js?v=31", "./assets/js/modules/phase-balance.js?v=31",
"./assets/js/modules/motor.js?v=31", "./assets/js/modules/battery.js?v=31",
  "./assets/js/modules/generator.js?v=31",
  "./assets/js/modules/solar-pv.js?v=31",
  "./assets/js/modules/ir-test.js?v=31",
  "./assets/js/modules/maintenance.js?v=31",
  "./assets/js/modules/short-circuit.js?v=31",
  "./assets/js/modules/relay-coordination.js?v=31",
  "./assets/js/modules/safety.js?v=31",
  "./assets/js/modules/electronics-study.js?v=31",
  "./assets/js/modules/lightning-lps.js?v=31",
  "./assets/js/modules/busbar.js?v=31",
  "./assets/js/modules/wiring-reference.js?v=31",
  "./assets/js/rust-engine.js",
  "./assets/js/guides.js?v=31", "./assets/js/app.js?v=31", "./docs/module-diagrams.html"];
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
