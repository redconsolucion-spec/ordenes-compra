// Service worker: permite abrir la app sin internet.
// Al cambiar la app, sube el número de versión para limpiar la caché vieja.
const CACHE = 'oc-v1';
const APP = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-48.png'
];
const LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(APP);
    // La librería de Excel se guarda si se puede; si falla, la app funciona igual
    await Promise.all(LIBS.map(u => c.add(new Request(u, { mode: 'cors' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function guardarEnCache(req, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    const copia = res.clone();
    caches.open(CACHE).then(c => c.put(req, copia));
  }
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // La app: primero internet (para recibir actualizaciones), si no hay, la copia guardada
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => guardarEnCache(req, res))
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || caches.match('./index.html'))
    );
    return;
  }

  // Librería de Excel y tipografías: primero la copia guardada
  if (/(^|\.)cdnjs\.cloudflare\.com$|^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(res => guardarEnCache(req, res))));
  }
});
