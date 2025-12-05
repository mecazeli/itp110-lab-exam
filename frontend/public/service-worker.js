const CACHE_NAME = "arena-cache-v1";
const urlsToCache = ["/", "/index.html", "/manifest.json", "/favicon.ico"];

// Install: cache static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Activate
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Fetch: serve cached content or fetch from network
self.addEventListener("fetch", (event) => {
  if (event.request.url.includes("/api/")) {
    // API requests: try network first, fallback to cache
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, response.clone());
            return response;
          });
        })
        .catch(() =>
          caches.match(event.request).then((res) => {
            return (
              res ||
              new Response(
                JSON.stringify({ error: "Offline, no cached data" }),
                {
                  headers: { "Content-Type": "application/json" },
                }
              )
            );
          })
        )
    );
  } else {
    // Static files: cache first
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  }
});
