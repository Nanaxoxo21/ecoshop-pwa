const CACHE_NOME = 'ecoshop-v1';

const ARQUIVOS = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NOME).then(cache => {
      return cache.addAll(ARQUIVOS);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(resp => {
      return resp || fetch(e.request);
    })
  );
});