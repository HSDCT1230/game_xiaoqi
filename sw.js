const BUILD_VERSION = "20260710-home-color-v67";
const CACHE_NAME = `xiaoqi-star-home-${BUILD_VERSION}`;
const ASSETS = [
  `./?v=${BUILD_VERSION}`,
  `./index.html?v=${BUILD_VERSION}`,
  `./styles.css?v=${BUILD_VERSION}`,
  `./app.js?v=${BUILD_VERSION}`,
  "./manifest.json",
  "./clear-cache.html",
  "./assets/avatars/xiaoqi-standard.webp",
  "./assets/avatars/xiaoqi-quiet-clean.webp",
  "./assets/avatars/xiaoqi-outdoor.webp",
  "./assets/ui/wardrobe-display.png",
  "./assets/icons/icon-190.png",
  "./assets/icons/icon-510.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS.map((asset) => new Request(asset, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (new URL(event.request.url).pathname.endsWith("/clear-cache.html")) {
    event.respondWith(fetch(event.request, { cache: "reload" }));
    return;
  }
  event.respondWith(
    fetch(event.request, { cache: "reload" })
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request)),
  );
});
