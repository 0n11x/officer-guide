const CACHE_NAME = 'officer-guide-v2';
const ASSETS = [
  './',
  './index.html',
  './maritime-data.js',
  './calculators.js',
  './manifest.json',
  './icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
const CACHE_NAME = 'seafarer-log-v46';
const ASSETS = [
  './',
  './index.html',
  './sw.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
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

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      return cachedResponse || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});

// Show system lock-screen banner + device sound when triggered
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SHOW_BRIDGE_ALERT') {
    self.registration.showNotification(event.data.title, {
      body: event.data.body,
      tag: 'officer-guide-bell',
      renotify: true,
      requireInteraction: true,
      vibrate:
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
