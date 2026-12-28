const CACHE = "wattwise-v34";
const ASSETS = ["./", "./404.html", "./manifest.webmanifest", "./llms.txt", "./icon.svg",
  "./assets/js/site.config.js?v=34", "./assets/js/data.js?v=34",
  "./assets/js/modules/registry.js?v=34", "./assets/js/modules/phase-balance.js?v=34",
  "./assets/js/modules/motor.js?v=34", "./assets/js/modules/battery.js?v=34",
  "./assets/js/modules/generator.js?v=34", "./assets/js/modules/solar-pv.js?v=34",
  "./assets/js/modules/ir-test.js?v=34", "./assets/js/modules/maintenance.js?v=34",
  "./assets/js/modules/short-circuit.js?v=34", "./assets/js/modules/relay-coordination.js?v=34",
  "./assets/js/modules/safety.js?v=34", "./assets/js/modules/electronics-study.js?v=34",
  "./assets/js/modules/lightning-lps.js?v=34", "./assets/js/modules/busbar.js?v=34",
  "./assets/js/modules/wiring-reference.js?v=34", "./assets/js/rust-engine.js?v=34",
  "./assets/js/guides.js?v=34", "./assets/js/app.js?v=34"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) =>
    Promise.all(ASSETS.map((a) => c.add(a).catch(() => {})))
  ).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  const sameOrigin = u.origin === self.location.origin;
  const isFont = u.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return;
  if (sameOrigin && u.pathname.startsWith("/api/")) return;
  // Versioned assets are immutable: cache-first.
  if (u.searchParams.has("v") || isFont) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res;
    })));
    return;
  }
  e.respondWith(
    fetch(e.request).then((res) => {
      if (e.request.mode === "navigate" && !res.ok) return caches.match("./404.html").then((r) => r || res);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request).then((r) => r ||
      (e.request.mode === "navigate" ? caches.match("./404.html") : Response.error())))
  );
});
