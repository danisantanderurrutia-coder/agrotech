const CACHE_NAME = 'rewild-field-suite-v2';
const ASSETS_TO_CACHE = [
  './',
  './shell.html',
  './index.html',
  './rewilding-field-suite.html',
  './gowild-survey.html',
  './index.css',
  './app.js',
  './app_icon.png',
  './favicon.png',
  './manifest.webmanifest',
  './vendor/jspdf.umd.min.js',
  './vendor/xlsx.full.min.js',
  './assets/ui/incursion_landing_bg.jpg',
  './assets/ui/sprite_incursion_1.png',
  './assets/ui/sprite_incursion_2.png',
  './assets/ui/sprite_incursion_3.png',
  './assets/ui/sprite_incursion_4.png',
  './assets/ui/sprite_incursion_5.png',
  './assets/ui/sprite_incursion_6.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Rewild PWA] Pre-caching local assets for offline access');
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[Rewild PWA] Removing legacy cache', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse));
          }
        }).catch(() => {});
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });
        return networkResponse;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./shell.html');
        }
      });
    })
  );
});
