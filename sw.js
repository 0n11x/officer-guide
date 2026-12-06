const CACHE_NAME = 'officer-guide-auto';
const ASSETS = [
  './',
  './index.html',
  './maritime-data.js',
  './calculators.js',
  './checklist.js',
  './manifest.json',
  './icon.png'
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

// Network-First: Always fetch latest updates from GitHub when online, fallback to cache offline
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(networkResponse => {
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone));
        return networkResponse;
      })
      .catch(() => caches.match(event.request).then(res => res || caches.match('./index.html')))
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
