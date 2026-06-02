const CACHE_NAME = 'bookworm-library-cache-v1';
const STATIC_RESOURCES = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.svg',
  '/icons/icon-192-maskable.svg',
  '/icons/icon-512.svg'
];

// Open and register static caches
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_RESOURCES);
    }).then(() => self.skipWaiting())
  );
});

// Take over client immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch events router with graceful offline fallbacks
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Exclude internal API or other browser extensions
  if (request.method !== 'GET' || url.protocol === 'chrome-extension:' || url.host.includes('formspree.io')) {
    return;
  }

  // Handle local pages
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          // Trigger a silent background update of the network asset for fresh caching (Stale-While-Revalidate)
          fetch(request).then((networkResponse) => {
            if (networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => cache.put(request, networkResponse));
            }
          }).catch(() => {/* Ignore background sync failures when offline */});
          
          return cachedResponse;
        }

        // Fetch from network, cache on-the-fly, and return
        return fetch(request).then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });
          return networkResponse;
        }).catch((err) => {
          // If offline, fallback to the root SPA app shell
          if (request.mode === 'navigate') {
            return caches.match('/');
          }
          throw err;
        });
      })
    );
  }
});
