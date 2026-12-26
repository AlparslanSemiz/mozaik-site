// mozaik.alparslansemiz.com's worker since 2026-12-26: it only removes itself.
// The installed worker would serve the old program from its cache; this is the
// update its check finds. The origin was this program's alone, so every cache
// goes. localStorage, where the programs are, is not touched.

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys()) await caches.delete(name);
      await self.clients.claim();
      for (const client of await self.clients.matchAll({ type: 'window' })) {
        client.navigate(client.url).catch(() => undefined);
      }
      await self.registration.unregister();
    })(),
  );
});
