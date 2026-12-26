
const CACHE = 'pit-scorekeeper-v7';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key =>
            key.startsWith('pit-scorekeeper-') &&
            key !== CACHE
          )
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Do not intercept requests to external websites.
  if (url.origin !== self.location.origin) return;

  // Always try the network first for page navigation.
  // This prevents an old cached index.html being served
  // when GitHub Pages is available.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();

            caches.open(CACHE)
              .then(cache => cache.put('./index.html', copy))
              .catch(() => {});

          }

          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);

          if (cachedPage) return cachedPage;

          const fallback = await caches.match('./index.html');

          if (fallback) return fallback;

          return new Response(
            'Pit Scorekeeper is unavailable offline. Please reconnect and try again.',
            {
              status: 503,
              headers: {
                'Content-Type': 'text/plain; charset=utf-8'
              }
            }
          );
        })
    );

    return;
  }

  // Static local assets are served from cache first.
  // Missing assets are fetched and added to the current cache.
  event.respondWith(
    caches.match(request)
      .then(cached => {
        if (cached) return cached;

        return fetch(request)
          .then(response => {
            if (response && response.ok) {
              const copy = response.clone();

              caches.open(CACHE)
                .then(cache => cache.put(request, copy))
                .catch(() => {});
            }

            return response;
          });
      })
  );
});
