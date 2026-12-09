// WIN SAFE v12.16.8 서비스 워커 (기능을 바꾸면 APP_VERSION과 이 캐시 이름을 함께 올립니다)
const CACHE = 'winsafe-v114';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './data/risk-library.js',
  './data/forms-data.js'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      Promise.all(ASSETS.map(url => cache.add(url).catch(() => {})))
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function isIndex(req) {
  const p = new URL(req.url).pathname;
  return req.mode === 'navigate' || p.endsWith('/') || p.endsWith('/index.html');
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  if (/\/video\//.test(new URL(req.url).pathname)) return; // 데모 영상은 캐시하지 않고 바로 스트리밍

  if (isIndex(req)) {
    event.respondWith(
      fetch(req.url, { cache: 'no-store', credentials: 'same-origin' }).then(res => {
        if (!res || !res.ok) throw new Error('bad');
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      });
    })
  );
});
