/* service-worker.js — improved caching with navigation fallback */
self.addEventListener('activate', event => {
event.waitUntil(
caches.keys().then(keys => Promise.all(
keys.filter(key => key !== PRECACHE && key !== RUNTIME).map(key => caches.delete(key))
)).then(() => self.clients.claim())
);
});


// Fetch — Cache-first for same-origin requests, navigation fallback
self.addEventListener('fetch', event => {
// Only handle GET requests
if (event.request.method !== 'GET') return;


const requestURL = new URL(event.request.url);


// Navigation requests -> serve cached page or fallback to offline.html
if (event.request.mode === 'navigate') {
event.respondWith(
fetch(event.request).catch(() => caches.match('./offline.html'))
);
return;
}


// For other requests, try cache first then network
event.respondWith(
caches.match(event.request).then(cachedResponse => {
if (cachedResponse) return cachedResponse;


return caches.open(RUNTIME).then(cache =>
fetch(event.request).then(response => {
// Protect against opaque responses
if (response && response.status === 200 && response.type !== 'opaque') {
cache.put(event.request, response.clone());
}
return response;
}).catch(() => {
// If request is for an image, return a tiny SVG placeholder
if (event.request.destination === 'image') {
return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#eee"/></svg>', { headers: { 'Content-Type': 'image/svg+xml' }});
}
})
);
})
);
});