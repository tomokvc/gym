// Offline-Cache für die Gym-App. Bei jeder Änderung an den Dateien VERSION erhöhen.
const VERSION = "gym-v5";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "foods.json",
  "exercises.json",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "fonts/BarlowCondensed-SemiBold.woff2",
  "fonts/BarlowCondensed-Bold.woff2",
  "fonts/IBMPlexSans-Variable.ttf",
  "fonts/IBMPlexMono-Regular.ttf",
  "fonts/IBMPlexMono-Medium.ttf",
  "vendor/zxing.min.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Seite: erst Netz (damit Updates ankommen), sonst Cache. Daten, Schriften, Bilder: erst Cache.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put("index.html", copy));
          return res;
        })
        .catch(() => caches.match("index.html"))
    );
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
