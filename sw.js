// Network first, cache as fallback, so the app opens with no internet and updates when online.
// The Firebase library files are versioned and never change, so they're kept cache-first.
// Online, each app (Juliyan HQ /Home/, JC /JC/, Calendar /Calendar/) gets its own copy of this worker:
// publish_home.py swaps the two lines below. All three share one site, so each one only ever
// deletes its OWN old caches (same name before the "-"), never another app's.
const C = "home-v10";
const SHELL = ["./", "index.html", "app.js", "app.css", "figs.js", "firebase-config.js", "manifest.webmanifest", "icon-192.png", "img/oldyoung.jpg"];
const KIND = C.split("-")[0] + "-";
self.addEventListener("install", e => {
  // One by one, so a single missing file can't stop everything else from being saved for offline.
  e.waitUntil(caches.open(C).then(c => Promise.all(SHELL.map(f => c.add(new Request(f, { cache: "reload" })).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(KIND) && k !== C).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin === "https://www.gstatic.com" && u.pathname.startsWith("/firebasejs/")) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const copy = res.clone(); caches.open(C).then(c => c.put(e.request, copy)); return res; })));
    return;
  }
  if (u.origin !== location.origin || u.pathname.endsWith("seed.json")) return;
  // cache: "no-cache" = always ask the server if there's a newer file (GitHub would otherwise let the phone reuse an old one for 10 min).
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true, cacheName: C }).then(r => r || caches.match(new URL("index.html", self.registration.scope).href, { cacheName: C }))));
});
