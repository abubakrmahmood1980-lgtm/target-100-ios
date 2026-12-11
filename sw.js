const CACHE_NAME = 'target100-ios-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './src/styles.css',
  './src/audio-engine.js',
  './src/fx-engine.js',
  './src/app.js',
  './data/dataset.json',
  './assets/teacher_dilshad.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/fonts/Tajawal-Regular.ttf',
  './assets/fonts/Tajawal-Medium.ttf',
  './assets/fonts/Tajawal-Bold.ttf',
  './assets/fonts/Tajawal-ExtraBold.ttf',
  './assets/fonts/Vazir-Regular.ttf',
  './assets/fonts/Vazir-Bold.ttf',
  './assets/fonts/NRT-Kurdish.ttf',
  './assets/sonic/sonic_movie.png',
  './assets/sonic/sonic_classic.png',
  './assets/sonic/super_sonic.png',
  './assets/sonic/hyper_sonic.png',
  './assets/sonic/sonic_motivation.jpg',
  './assets/sonic/tails.png',
  './assets/sonic/knuckles.png',
  './assets/sonic/amy_rose.png',
  './assets/sonic/silver.png',
  './assets/sonic/shadow.png',
  './assets/sonic/blaze.png',
  './assets/sonic/eggman.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === 'basic') {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        })
        .catch(() => cached);
    })
  );
});
