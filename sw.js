// Network first, cache as fallback, so the app opens with no internet and updates when online.
// The Firebase library files are versioned and never change, so they're kept cache-first.
// One worker serves all three apps: Home (./), JC (jc/) and Calendar (calendar/).
const C = "home-v4";
const SHELL = ["./", "index.html", "app.js", "app.css", "figs.js", "firebase-config.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "img/oldyoung.jpg",
  "jc/", "jc/index.html", "jc/manifest.webmanifest", "jc/icon-192.png",
  "calendar/", "calendar/index.html", "cal-shim.js", "calendar/manifest.webmanifest", "calendar/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin === "https://www.gstatic.com" && u.pathname.startsWith("/firebasejs/")) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const copy = res.clone(); caches.open(C).then(c => c.put(e.request, copy)); return res; })));
    return;
  }
  if (u.origin !== location.origin || u.pathname.endsWith("seed.json")) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match(e.request.mode === "navigate" ? new URL("index.html", e.request.url).href : "index.html"))));
});
