const CACHE = "wattwise-v4";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg",
  "./assets/css/app.css", "./assets/js/site.config.js", "./assets/js/data.js",
  "./assets/js/modules/registry.js", "./assets/js/modules/phase-balance.js",
  "./assets/js/modules/lighting.js", "./assets/js/modules/motor.js",
  "./assets/js/modules/battery.js", "./assets/js/modules/plc-scaling.js",
  "./assets/js/app.js", "./docs/module-diagrams.html"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html")))
  );
});
