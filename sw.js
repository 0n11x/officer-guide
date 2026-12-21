const CACHE_NAME = 'officer-guide-offline-v8';

const FLAG_CODES = [
  'ad','ae','af','ag','ai','al','am','ao','aq','ar','as','at','au','aw','ax','az',
  'ba','bb','bd','be','bf','bg','bh','bi','bj','bl','bm','bn','bo','bq','br','bs','bt','bv','bw','by','bz',
  'ca','cc','cd','cf','cg','ch','ci','ck','cl','cm','cn','co','cp','cr','cu','cv','cw','cx','cy','cz',
  'de','dg','dj','dk','dm','do','dz',
  'ea','ec','ee','eg','eh','er','es','es-ct','es-ga','es-pv','et','eu',
  'fi','fj','fk','fm','fo','fr',
  'ga','gb','gb-eng','gb-nir','gb-sct','gb-wls','gd','ge','gf','gg','gh','gi','gl','gm','gn','gp','gq','gr','gs','gt','gu','gw','gy',
  'hk','hm','hn','hr','ht','hu',
  'ic','id','ie','il','im','in','io','iq','ir','is','it',
  'je','jm','jo','jp',
  'ke','kg','kh','ki','km','kn','kp','kr','kw','ky','kz',
  'la','lb','lc','li','lk','lr','ls','lt','lu','lv','ly',
  'ma','mc','md','me','mf','mg','mh','mk','ml','mm','mn','mo','mp','mq','mr','ms','mt','mu','mv','mw','mx','my','mz',
  'na','nc','ne','nf','ng','ni','nl','no','np','nr','nu','nz',
  'om',
  'pa','pc','pe','pf','pg','ph','pk','pl','pm','pn','pr','ps','pt','pw','py',
  'qa',
  're','ro','rs','ru','rw',
  'sa','sb','sc','sd','se','sg','sh','sh-ac','sh-hl','sh-ta','si','sj','sk','sl','sm','sn','so','sr','ss','st','sv','sx','sy','sz',
  'tc','td','tf','tg','th','tj','tk','tl','tm','tn','to','tr','tt','tv','tw','tz',
  'ua','ug','um','un','us','uy','uz',
  'va','vc','ve','vg','vi','vn','vu',
  'wf','ws',
  'xk','xx',
  'ye','yt',
  'za','zm','zw',
  'arab','asean','cefta','eac','naf','un'
];

const CORE_ASSETS = [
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

const ASSETS = [
  ...CORE_ASSETS,
  ...FLAG_CODES.map(code => `./flags/${code}.svg`)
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

// Fetch handling: Cache-First for static SVG flags, Network-First for app files & books
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  // Ignore blob: URLs (used for offline Port Docs attachments)
  if (event.request.url.startsWith('blob:')) return;

  const url = new URL(event.request.url);

  // Instant Cache-First for ./flags/*.svg (fast on weak shipboard VSAT/Starlink)
  if (url.pathname.includes('/flags/') && url.pathname.endsWith('.svg')) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(networkResponse => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // Network-First when online, instant Offline Cache fallback when at sea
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
