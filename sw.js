/* Šis failas tik išvalo per klaidą čia įkeltos „FPV komanda“ programos likučius naršyklėje.
   Simuliatoriui jo nereikia: jis ištrina senus /fpv-sim/ failus iš talpyklos ir pats save išregistruoja.
   Kitų programų (kitų repo) talpyklos neliečiamos. Po kelių savaičių šį failą galima ištrinti. */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    for (const name of names) {
      const cache = await caches.open(name);
      for (const req of await cache.keys()) {
        if (new URL(req.url).pathname.startsWith('/fpv-sim/')) await cache.delete(req);
      }
    }
    await self.registration.unregister();
    const wins = await self.clients.matchAll({ type: 'window' });
    wins.forEach((w) => w.navigate(w.url));   // perkrauti atidarytus langus jau be senos programos
  })());
});
