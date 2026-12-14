const CACHE_NAME = 'smart-coder-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('googleapis.com')) return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
