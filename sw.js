/* HAN: internetsiz açılış. Yeni sürüm yüklersen sayıyı artır. */
/* index.html içindeki SURUM ile aynı olmalı */
var CACHE = 'han-5';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    /* ?v= eski kopyanın tarayıcı önbelleğinden gelmesini önler; okurken ignoreSearch var */
    return c.addAll(['./', 'index.html', 'icon.png'].map(function (u) { return u + '?v=' + CACHE; }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) {
      return k.indexOf('han-') === 0 && k !== CACHE;
    }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  /* Sürüm kontrolü saklanan kopyaya takılmadan ağa gitsin */
  if (e.request.url.indexOf('taze=') > -1) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (r) {
    return r || fetch(e.request);
  }));
});
