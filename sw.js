/**
 * BodyChisp — Service Worker para Modo Offline en Teléfono (PWA v4)
 */

const CACHE_NAME = 'bodychisp-codex-v4';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './descargar.html',
  './manifest.webmanifest',
  './styles/main.css',
  './js/app.js',
  './js/exercise-illustrations.js',
  './js/qr.js',
  './js/data/index.js',
  './js/data/monetization.js',
  './js/data/symptom-assistant.js',
  './js/data/anatomy-upper.js',
  './js/data/anatomy-core.js',
  './js/data/anatomy-lower.js',
  './js/data/anatomy-deep.js',
  './assets/vitruvian-cover.jpg',
  './assets/vitruvian-frontal.jpg',
  './assets/vitruvian-posterior.jpg',
  './assets/lamina-ejercicios-espalda.jpg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (request.url.includes('/api/info')) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
