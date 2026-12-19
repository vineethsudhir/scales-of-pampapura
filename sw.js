// Auto-generated offline Service Worker for Scales of Pampapura (GitHub Pages compatible)
const CACHE = "pampapura-f00cecd5570f";
const ASSETS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/index-BFgzUj5V.js",
  "./assets/index-C6IEdaBl.css",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg",
  "./index.html",
  "./manifest.webmanifest",
  "./three-license.txt"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS.map((p) => new URL(p, self.registration.scope).href)))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pampapura-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const scope = self.registration.scope;
  if (!req.url.startsWith(scope)) return;

  if (req.mode === 'navigate') {
    const indexUrl = new URL('./index.html', scope).href;
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(indexUrl);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(indexUrl, res.clone());
        return res;
      }),
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req, { ignoreSearch: false });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    }),
  );
});
