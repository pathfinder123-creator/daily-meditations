const CACHE = 'quiet-place-edition-20261129-quiet-mode-1';
const FILES = ["index.html", "manifest.webmanifest", "edition-20261129/analytics.js", "edition-20261129/meditations.json", "edition-20261129/scenes/000.jpg", "edition-20261129/scenes/001.jpg", "edition-20261129/scenes/002.jpg", "edition-20261129/scenes/003.jpg", "edition-20261129/scenes/004.jpg", "edition-20261129/scenes/005.jpg", "edition-20261129/scenes/006.jpg", "edition-20261129/scenes/007.jpg", "edition-20261129/scenes/008.jpg", "edition-20261129/scenes/009.jpg", "edition-20261129/scenes/010.jpg", "edition-20261129/scenes/011.jpg", "edition-20261129/scenes/012.jpg", "edition-20261129/scenes/013.jpg", "edition-20261129/scenes/014.jpg", "edition-20261129/scenes/015.jpg", "edition-20261129/scenes/016.jpg", "edition-20261129/scenes/017.jpg", "edition-20261129/scenes/018.jpg", "edition-20261129/scenes/019.jpg", "edition-20261129/scenes/020.jpg", "edition-20261129/scenes/021.jpg", "edition-20261129/scenes/022.jpg", "edition-20261129/scenes/023.jpg", "edition-20261129/scenes/024.jpg", "edition-20261129/scenes/025.jpg", "edition-20261129/scenes/026.jpg", "edition-20261129/scenes/027.jpg", "edition-20261129/scenes/028.jpg", "edition-20261129/scenes/029.jpg", "edition-20261129/scenes/030.jpg", "edition-20261129/scenes/031.jpg", "edition-20261129/scenes/032.jpg", "edition-20261129/scenes/033.jpg", "edition-20261129/scenes/034.jpg", "edition-20261129/scenes/035.jpg", "edition-20261129/scenes/036.jpg", "edition-20261129/scenes/037.jpg", "edition-20261129/scenes/038.jpg", "edition-20261129/scenes/039.jpg", "edition-20261129/scenes/040.jpg", "edition-20261129/scenes/041.jpg", "edition-20261129/scenes/042.jpg", "edition-20261129/scenes/043.jpg", "edition-20261129/scenes/044.jpg", "edition-20261129/scenes/045.jpg", "edition-20261129/scenes/046.jpg", "edition-20261129/scenes/047.jpg", "edition-20261129/scenes/048.jpg", "edition-20261129/scenes/049.jpg", "edition-20261129/scenes/050.jpg", "edition-20261129/scenes/051.jpg", "edition-20261129/scenes/052.jpg", "edition-20261129/scenes/053.jpg", "edition-20261129/scenes/054.jpg", "edition-20261129/scenes/055.jpg", "edition-20261129/scenes/056.jpg", "edition-20261129/scenes/057.jpg", "edition-20261129/scenes/058.jpg", "edition-20261129/scenes/059.jpg", "edition-20261129/scenes/060.jpg", "edition-20261129/scenes/061.jpg", "edition-20261129/scenes/062.jpg", "edition-20261129/scenes/063.jpg", "edition-20261129/scenes/064.jpg", "edition-20261129/scenes/065.jpg", "edition-20261129/scenes/066.jpg", "edition-20261129/scenes/067.jpg", "edition-20261129/scenes/068.jpg", "edition-20261129/scenes/069.jpg", "edition-20261129/scenes/070.jpg", "edition-20261129/scenes/071.jpg", "edition-20261129/scenes/072.jpg", "edition-20261129/scenes/073.jpg", "edition-20261129/scenes/074.jpg", "edition-20261129/scenes/075.jpg", "edition-20261129/scenes/076.jpg", "edition-20261129/scenes/077.jpg", "edition-20261129/scenes/078.jpg", "edition-20261129/scenes/079.jpg", "edition-20261129/scenes/080.jpg", "edition-20261129/scenes/081.jpg", "edition-20261129/scenes/082.jpg", "edition-20261129/scenes/083.jpg", "edition-20261129/scenes/084.jpg", "edition-20261129/scenes/085.jpg", "edition-20261129/scenes/086.jpg", "edition-20261129/scenes/087.jpg", "edition-20261129/scenes/088.jpg", "edition-20261129/scenes/089.jpg", "edition-20261129/scenes/090.jpg", "edition-20261129/scenes/091.jpg", "edition-20261129/scenes/092.jpg", "edition-20261129/scenes/093.jpg", "edition-20261129/scenes/094.jpg", "edition-20261129/scenes/095.jpg", "edition-20261129/scenes/096.jpg", "edition-20261129/scenes/097.jpg", "edition-20261129/scenes/098.jpg", "edition-20261129/scenes/099.jpg", "edition-20261129/scenes/100.jpg", "edition-20261129/scenes/101.jpg", "edition-20261129/scenes/102.jpg", "edition-20261129/scenes/103.jpg", "edition-20261129/scenes/104.jpg", "edition-20261129/scenes/105.jpg", "edition-20261129/scenes/106.jpg", "edition-20261129/scenes/107.jpg", "edition-20261129/scenes/108.jpg", "edition-20261129/scenes/109.jpg", "edition-20261129/scenes/110.jpg", "edition-20261129/scenes/111.jpg", "edition-20261129/scenes/112.jpg", "edition-20261129/scenes/113.jpg", "edition-20261129/scenes/114.jpg", "edition-20261129/scenes/115.jpg", "edition-20261129/scenes/116.jpg", "edition-20261129/scenes/117.jpg", "edition-20261129/scenes/118.jpg", "edition-20261129/scenes/119.jpg", "edition-20261129/scenes/120.jpg", "edition-20261129/updates.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png"];
const scoped = path => new URL(path, self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(path => new Request(scoped(path), {cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (event.request.mode === 'navigate' &&
        (url.pathname === new URL(scoped('./')).pathname || url.pathname === new URL(scoped('index.html')).pathname)) {
      return await cache.match(scoped('index.html')) || fetch(event.request);
    }
    return await cache.match(event.request) || fetch(event.request);
  })());
});
