const BUILD_VERSION = "20260716-v3-space-ui-v167";
const PRECACHE_NAME = `xiaoqi-star-home-precache-${BUILD_VERSION}`;
const RUNTIME_NAME = `xiaoqi-star-home-runtime-${BUILD_VERSION}`;
const CACHE_PREFIX = "xiaoqi-star-home-";

const PRECACHE_ASSETS = [
  `./?v=${BUILD_VERSION}`,
  `./index.html?v=${BUILD_VERSION}`,
  `./styles.css?v=${BUILD_VERSION}`,
  `./app.js?v=${BUILD_VERSION}`,
  "./manifest.json",
  "./clear-cache.html",
  "./assets/avatars/xiaoqi-standard.webp",
  "./assets/ui/stickers/planet-weather.webp",
  "./assets/ui/stickers/planet-wish.webp",
  "./assets/ui/star-snail-jar.webp",
  "./assets/icons/icon-192.png",
];

const STATIC_ASSET_RE = /\.(?:css|js|json|png|jpg|jpeg|webp|gif|svg|mp3|ogg|wav|m4a|woff2?)$/i;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PRECACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS.map((asset) => new Request(asset, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== PRECACHE_NAME && key !== RUNTIME_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response?.ok) {
    const cache = await caches.open(RUNTIME_NAME);
    cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response?.ok) {
      const cache = await caches.open(PRECACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return (
      (await caches.match(request)) ||
      (await caches.match(`./index.html?v=${BUILD_VERSION}`)) ||
      (await caches.match(`./?v=${BUILD_VERSION}`))
    );
  }
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith("/clear-cache.html")) {
    event.respondWith(fetch(event.request, { cache: "reload" }));
    return;
  }

  if (event.request.mode === "navigate" || url.pathname === "/" || url.pathname.endsWith("/index.html")) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  if (STATIC_ASSET_RE.test(url.pathname)) {
    event.respondWith(cacheFirst(event.request));
  }
});
