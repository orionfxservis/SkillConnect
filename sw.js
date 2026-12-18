const CACHE_VERSION = 'skillconnect-pwa-v1';

const APP_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/assets/css/landing.css',
  '/assets/js/landing.js',
  '/assets/images/mobile/icon-192.png',
  '/assets/images/mobile/skillconnect_logo.png',
  '/assets/images/mobile/icon-512-maskable.png'
];

const OFFLINE_HTML =
  '<!DOCTYPE html><html lang="en" dir="ltr"><head><meta charset="UTF-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1.0">' +
  '<title>Offline – SkillConnect</title>' +
  '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#0f172a;text-align:center;padding:24px}.card{max-width:420px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:28px;box-shadow:0 8px 24px rgba(15,23,42,.06)}h1{margin:0 0 10px;font-size:20px;color:#0B3D2E}p{margin:0 0 18px;color:#475569;font-size:14px;line-height:1.6}button{border:0;border-radius:10px;background:#0B3D2E;color:#fff;padding:10px 18px;font-weight:700;font-size:14px;cursor:pointer}</style>' +
  '</head><body><div class="card"><h1>You are offline</h1><p>SkillConnect needs an internet connection to load live service listings and updates. Please reconnect and try again.</p><button onclick="window.location.reload()">Retry</button></div></body></html>';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) =>
        Promise.all(
          APP_SHELL_ASSETS.map((asset) => cache.add(asset).catch(() => null))
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_VERSION)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (/\.github\.io$/i.test(url.hostname)) return;
  if (url.origin !== self.location.origin) return;
  if (
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/assets/Android_APK') ||
    url.pathname.endsWith('.apk')
  ) {
    return;
  }

  const isNavigation = request.mode === 'navigate';
  const isCodeOrManifest =
    url.pathname === '/manifest.webmanifest' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js');

  if (isNavigation || isCodeOrManifest) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          if (isNavigation) {
            return (
              (await caches.match('/index.html')) ||
              (await caches.match('/')) ||
              new Response(OFFLINE_HTML, {
                status: 503,
                headers: { 'Content-Type': 'text/html; charset=utf-8' }
              })
            );
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        })
    );
    return;
  }

  const isStaticAsset =
    request.destination === 'image' ||
    url.pathname.startsWith('/assets/images/') ||
    url.pathname.startsWith('/assets/icons/');

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok && response.type === 'basic') {
              const copy = response.clone();
              caches
                .open(CACHE_VERSION)
                .then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkFetch;
      })
    );
    return;
  }

  event.respondWith(
    fetch(request).catch(() => caches.match(request))
  );
});
