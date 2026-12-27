/* Road trip planner: offline app shell. Trip data lives in the page's localStorage. */
const VER = 'tp-v1';
const HOME = self.registration.scope;
const INDEX = new URL('index.html', HOME).href;
const ASSETS = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'].map(p => new URL(p, HOME).href);
const LIBS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com'];   /* fonts and the Leaflet map library */

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll([HOME, ...ASSETS])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^tp-v\d+$/.test(k) && k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const networkFirstHome = async req => {
  const cache = await caches.open(VER);
  try {
    const res = await fetch(req);
    if (res.ok) await cache.put(HOME, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const saved = await cache.match(HOME);
    if (saved) return saved;
    throw err;
  }
};
const cacheFirst = async req => {
  const cache = await caches.open(VER);
  const saved = await cache.match(req);
  if (saved) return saved;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') await cache.put(req, res.clone()).catch(() => {});
  return res;
};
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' && [HOME, INDEX].includes(url.origin + url.pathname)) e.respondWith(networkFirstHome(req));
  else if (ASSETS.includes(url.href) || LIBS.includes(url.hostname)) e.respondWith(cacheFirst(req));
});
