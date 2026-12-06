const CACHE_NAME = 'officer-guide-offline-v2';
const ASSETS = [
  './',
  './index.html',
  './maritime-data.js',
  './calculators.js',
  './checklist.js',
  './bonded-history.js',
  './manifest.json',
  './icon.png'
];

// Cache each asset individually so one missing file never breaks offline mode
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return Promise.allSettled(
        ASSETS.map(url =>
          fetch(url, { cache: 'reload' })
            .then(res => {
              if (res.ok) return cache.put(url, res);
            })
            .catch(() => {})
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-First when online, instant Offline Cache fallback (ignoring URL params) when at sea
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then(networkResponse => {
        if (networkResponse && networkResponse.ok) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return networkResponse;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then(cached => {
          return cached || caches.match('./index.html', { ignoreSearch: true });
        })
      )
  );
});

// Show system lock-screen banner + device sound when triggered
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SHOW_BRIDGE_ALERT') {
    self.registration.showNotification(event.data.title, {
      body: event.data.body,
      tag: 'officer-guide-bell',
      renotify: true,
      requireInteraction: true
    });
  }
});

// Focus or open app when tapping the lock-screen banner
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      if (clientList.length > 0) return clientList.focus();
      return clients.openWindow('./index.html');
    })
  );
});
