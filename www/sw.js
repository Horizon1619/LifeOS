
const CACHE_NAME = 'lifeos-cdn-cache-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './lifeos-db.js',
  './hostelkhata/index.html',
  './calories/index.html'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  // Cache CDN requests (Tailwind, Lucide, Fonts)
  if (url.hostname.includes('cdn.tailwindcss.com') || url.hostname.includes('unpkg.com') || url.hostname.includes('fonts.')) {
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        if (cachedResponse) return cachedResponse;
        return fetch(event.request).then(response => {
          const resClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, resClone));
          return response;
        });
      })
    );
  } else {
    // Network first, fallback to cache for local
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
  }
});
