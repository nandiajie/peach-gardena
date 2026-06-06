const CACHE_NAME = 'peach-garden-v2';
const ASSETS = [ './index.html' ];
self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE_NAME).then(function(cache) { return cache.addAll(ASSETS); }));
  self.skipWaiting();
});
self.addEventListener('activate', function(e) {
  e.waitUntil(caches.keys().then(function(keys) { return Promise.all(keys.filter(function(k) { return k !== CACHE_NAME; }).map(function(k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function(e) {
  if (!e.request.url.startsWith('http')) return;
  e.respondWith(caches.match(e.request).then(function(cached) { return cached || fetch(e.request).then(function(response) { if (response && response.status === 200 && e.request.method === 'GET') { var cloned = response.clone();
  caches.open(CACHE_NAME).then(function(cache) { cache.put(e.request, cloned); }); } return response; }).catch(function() { return new Response('📡 网络不可用~', { status: 503 }); }); }));
});