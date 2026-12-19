const CACHE_NAME = 'officer-guide-offline-v7';
const ASSETS = [
  './',
  './index.html',
  './maritime-data.js',
  './ports.js',
  './calculators.js',
  './inventory.js',
  './checklist.js',
  './study-notes.js',
  './bonded-history.js',
  './books.js',
  './resizer.js',
  './pdf.min.js',
  './pdf.worker.min.js',
  './manifest.json',
  './icon.png',
  './Reference books/1. STCW 2010 - Regulations.pdf',
  './Reference books/2. solas 2009.pdf',
  './Reference books/3. ISM-Code-2018.pdf',
  './Reference books/4. MARPOL.pdf',
  './Reference books/5 Load Lone Convention.pdf',
  './Reference books/6. IMSBC-Code.pdf',
  './Reference books/7. LSA-Code-2017.pdf',
  './Reference books/8.1 IAMSAR Manual Volume 1, Organisation.pdf',
  './Reference books/8.2 IAMSAR Manual Volume 2, Mission Co-o.pdf',
  './Reference books/COLREG-Consolidated-2018.pdf'
];

// Cache each asset individually so one missing file never breaks offline mode
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return Promise.allSettled(
        ASSETS.map(url => {
          const encodedUrl = encodeURI(url);
          return fetch(encodedUrl, { cache: 'reload' })
            .then(res => {
              if (res.ok) return cache.put(encodedUrl, res);
            })
            .catch(() => {});
        })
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

  // Ignore blob: URLs (used for offline Port Docs attachments)
  if (event.request.url.startsWith('blob:')) return;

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
          if (cached) return cached;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html', { ignoreSearch: true });
          }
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
