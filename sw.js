// Bewaart de app zelf op het toestel, zodat ze ook zonder internet opent.
// Partituren en tracks worden apart bewaard (IndexedDB) door de app.
const V = 'gitaarles-v2';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'vendor/pdf.min.js', 'vendor/pdf.worker.min.js', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Google-login en Drive nooit cachen
  if (/googleapis\.com$|accounts\.google\.com$/.test(u.hostname) && !u.hostname.startsWith('fonts.')) return;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !isFont) return;
  const page = e.request.mode === 'navigate' || /\/(index\.html|config\.js)?$/.test(u.pathname);
  if (page) {
    // eerst netwerk (nieuwste versie), anders de bewaarde
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => {
      const c = n.clone(); caches.open(V).then(x => x.put(e.request, c)); return n; })));
  }
});
