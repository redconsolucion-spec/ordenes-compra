// La app de cobranza se mudó a /cobranza/. Este service worker solo limpia el anterior:
// borra su caché, se da de baja y recarga las pestañas abiertas para que tomen la nueva dirección.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('cxc-')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const tabs = await self.clients.matchAll({ type: 'window' });
    tabs.forEach(t => t.navigate(t.url));
  })());
});
