// Generated at build time by vite.config.ts — caches the whole app so it works offline.
const CACHE = "habit-tracker-b7c4e8a70583"
const PRECACHE = ["./","./apple-touch-icon.png","./assets/DateNav-DOCpnjr7.js","./assets/DayDetailModal-DIRUHTcj.js","./assets/EmojiPicker-KUbgCUDv.js","./assets/HabitManagerModal-BH0zMtFq.js","./assets/HealthPage-Cr72ooZs.js","./assets/QuickAddSheet-ChcybaPa.js","./assets/SettingsModal-DAR46vW9.js","./assets/StatsModal-R_wfCazk.js","./assets/WorkoutsPage-DTbLyEs1.js","./assets/YearView-9K6ES3Q5.js","./assets/date-hTNEWfMj.js","./assets/index-Bmx313JR.css","./assets/index-DsZpkldd.js","./assets/react-dom-BxB_fqpM.js","./assets/sql-wasm-browser-C1D_RJuy.wasm","./assets/x-3z_H76PM.js","./favicon.svg","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('habit-tracker-') && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    // Network first so a new version shows up when online; the cached app when offline
    // or when the connection is too slow to answer within a few seconds.
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 4000))
    event.respondWith(
      Promise.race([fetch(request), timeout]).catch(() =>
        caches.match('./', { cacheName: CACHE }).then((cached) => cached || Response.error()),
      ),
    )
    return
  }
  event.respondWith(caches.match(request, { ignoreSearch: true }).then((cached) => cached || fetch(request)))
})
