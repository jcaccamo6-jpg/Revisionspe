// Service Worker — SVT Lab' Spé SVT Terminale
// Incrémenter CACHE_NAME à chaque mise à jour majeure pour forcer le rafraîchissement
const CACHE_NAME = "svt-lab-cache-v4";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json"
];

const OPTIONAL_ASSETS = [
  "./icon-192.png",
  "./icon-512.png",
  "./avatar-prof.webp"
];

// Installation : mise en cache des fichiers essentiels + activation immédiate
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      // Mise en cache tolérante des assets optionnels (ne bloque pas l'installation si un fichier manque)
      await Promise.allSettled(
        OPTIONAL_ASSETS.map((url) =>
          fetch(url).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      );
    })
  );
  self.skipWaiting();
});

// Activation : suppression des anciens caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Stratégie de récupération :
// - Pages HTML / navigation : Network-First (récupère la dernière version en ligne, sinon cache hors-ligne)
// - Autres ressources (icônes, images, Tailwind, polices) : Stale-While-Revalidate
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  const isNavigation =
    event.request.mode === "navigate" ||
    (event.request.headers.get("accept") || "").includes("text/html") ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/");

  if (isNavigation) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && (response.ok || response.type === "opaque")) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
