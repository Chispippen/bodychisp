/**
 * BodyChisp — Service Worker para Modo Offline en iPhone y Android (PWA v5 Network-First)
 */

const CACHE_NAME = 'bodychisp-codex-v15';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './descargar.html',
  './manifest.webmanifest',
  './styles/main.css',
  './js/app.js',
  './js/telemetry.js',
  './js/exercise-illustrations.js',
  './js/qr.js',
  './js/data/index.js',
  './js/data/monetization.js',
  './js/data/symptom-assistant.js',
  './js/data/anatomy-circulation.js',
  './js/data/anatomy-upper.js',
  './js/data/anatomy-core.js',
  './js/data/anatomy-lower.js',
  './js/data/anatomy-deep.js',
  './assets/vitruvian-cover.jpg',
  './assets/vitruvian-frontal.jpg',
  './assets/vitruvian-posterior.jpg',
  './assets/lamina-ejercicios-espalda.jpg',
  './assets/qr-iphone.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        PRECACHE_ASSETS.map((asset) =>
          fetch(asset, { cache: 'reload', credentials: 'same-origin' })
            .then((res) => (res && res.ok ? cache.put(asset, res) : null))
            .catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (
    request.url.includes('/api/info') ||
    request.url.includes('/api/telemetry') ||
    request.url.includes('analytics-vault.json') ||
    request.url.includes('ntfy.sh') ||
    request.url.includes('formsubmit.co')
  ) {
    return;
  }

  const reqUrl = new URL(request.url);
  const isSameOrigin = reqUrl.origin === self.location.origin;
  // Importante para iPhone / Safari (WebKit): nunca pasar un Request con mode==='navigate'
  // junto con RequestInit, porque WebKit lanza TypeError y cae siempre al caché viejo.
  const networkPromise = isSameOrigin
    ? fetch(request.url, { cache: 'no-store', credentials: 'same-origin' })
    : fetch(request);

  event.respondWith(
    networkPromise
      .then((response) => {
        if (response && response.status === 200 && (response.type === 'basic' || response.type === 'cors')) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, clone);
            if (isSameOrigin && (request.mode === 'navigate' || reqUrl.pathname.endsWith('/'))) {
              cache.put('./index.html', response.clone());
            }
          });
        }
        return response;
      })
      .catch(() =>
        caches.match(request, { ignoreSearch: true }).then((cached) => cached || caches.match('./index.html'))
      )
  );
});
