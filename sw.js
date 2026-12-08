const CACHE_NAME = 'sakura-v1';

// Save these files on the player's first visit
const FILES_TO_SAVE = [
  './',
  './index.html',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  'https://cdn.tailwindcss.com/3.4.17'
];

// Save files when installed
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_SAVE))
  );
});

// Serve saved files when offline (or fetch new ones if online)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((savedFile) => {
      return savedFile || fetch(event.request);
    })
  );
});
