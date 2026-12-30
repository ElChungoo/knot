// Keeps a copy of the app itself on the device so it opens without internet. Boards are not handled here.
// Change VERSION with every release: that is what makes devices fetch the new files.
const VERSION = 'knot-app-8';
const FILES = ['./', 'app.css', 'lock.css', 'fonts.css', 'config.js', 'manifest.webmanifest', 'js/theme.js', 'js/main.js', 'js/auth.js', 'js/cloud.js', 'js/app.js', 'vendor/firebase.js',
  'img/blank.svg', 'img/knot-by-nicolaescu-light.svg', 'img/knot-by-nicolaescu-dark.svg', 'img/knot-by-nicolaescu-stacked-light.svg', 'img/knot-by-nicolaescu-stacked-dark.svg',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-rounded-192.png', 'icons/icon-rounded-512.png', 'icons/icon-maskable-512.png',
  ...['latin', 'latin-ext'].flatMap(l => [400, 500, 700].map(w => `fonts/outfit-${l}-${w}-normal.woff2`))];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSION);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))); // all or nothing, never half a version
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  // other apps on the same address keep their own copies, so only Knot's old ones go
  for (const k of await caches.keys()) if (k.startsWith('knot-app-') && k !== VERSION) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION), want = e.request.mode === 'navigate' ? './' : e.request;
    const kept = await c.match(want, { ignoreSearch: true });
    if (kept) return kept;
    const got = await fetch(e.request);
    if (got.ok && FILES.some(f => new URL(f, location).href === u.href)) c.put(want, got.clone()); // refill if something emptied the copy
    return got;
  })());
});
