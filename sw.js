/**
 * Service Worker — Absensi Puskesmas Way Jepara (v6.0)
 * Lisensi Resmi: Arraihan Academy (SWK) · AA-PKM-WJ-2026
 */
const CACHE_NAME = 'absensi-wj-v6.0';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './logo.png',
  './bupati.jpg',
  './wakil-bupati.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Abaikan seluruh permintaan lintas-domain (Google Apps Script, Google Drive, dll.)
  if (url.origin !== self.location.origin) return;

  // Navigasi halaman (HTML): Network-First agar pembaruan aplikasi langsung aktif
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Aset statis (gambar, manifest): Stale-While-Revalidate agar muat instan
  event.respondWith(
    caches.match(req).then(cached => {
      const fresh = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || fresh;
    })
  );
});