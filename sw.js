// Nom du cache (change v1 en v2 si tu fais une grosse mise à jour de structure)
const CACHE_NAME = "svt-lab-v1";

// Fichiers indispensables mis en cache dès l'installation
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json"
];

// Fichiers optionnels (mis en cache s'ils existent sur ton dépôt GitHub)
const OPTIONAL_ASSETS = [
  "./avatar-prof.webp",
  "./icon-192.png",
  "./icon-512.png"
];

// 1. Installation : mise en cache des ressources locales
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      for (const asset of OPTIONAL_ASSETS) {
        try {
          await cache.add(asset);
        } catch (err) {
          // Ignore si une image n'a pas encore été déposée sur GitHub
        }
      }
    })
  );
  self.skipWaiting();
});

// 2. Activation : nettoyage des anciens caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 3. Interception réseau : réseau prioritaire pour le HTML (mises à jour automatiques), cache en secours hors-ligne
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const isHtmlRequest =
    event.request.mode === "navigate" ||
    (event.request.headers.get("accept") || "").includes("text/html");

  if (isHtmlRequest) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request).then((res) => res || caches.match("./index.html")))
    );
    return;
  }

  // Pour les images, polices et scripts : cache en priorité, puis mise en cache dynamique
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});