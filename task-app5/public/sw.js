// public/sw.js

// --- FROM LAB 5: Caching ---
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("task-cache-v1").then((cache) => {
      // match the manifest path casing in index.html
      return cache.addAll(["/", "/index.html", "/Manifest.json"]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

// --- NEW FOR LAB 6: Push Notifications ---
self.addEventListener("push", function (event) {
  console.log("[Service Worker] Push Message Received.");

  let pushData = {
    title: "⚡ New Task Alert!",
    body: "You have a new update in your Task App.",
    image: "https://cdn-icons-png.flaticon.com/512/1163/1163337.png",
  };

  if (event.data) {
    try {
      pushData = event.data.json();
    } catch {
      // if data is not JSON, use plain text
      pushData.body = event.data.text();
    }
  }

  const options = {
    body: pushData.body,
    icon: pushData.image,
    badge: "https://cdn-icons-png.flaticon.com/512/1163/1163337.png",
    data: { url: "http://localhost:5173" },
  };

  event.waitUntil(
    self.registration.showNotification(pushData.title, options)
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(event.notification.data.url));
});