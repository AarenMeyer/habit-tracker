// Generated at build time by vite.config.ts — caches the whole app so it works offline.
const CACHE = "habit-tracker-50550d08ea59"
const PRECACHE = ["./","./apple-touch-icon.png","./assets/DateNav-aqxmgz0s.js","./assets/DayDetailModal-C7j50EsN.js","./assets/EmojiPicker-KUbgCUDv.js","./assets/HabitManagerModal-BWGYB1bY.js","./assets/HealthPage-Bzdj3dbm.js","./assets/QuickAddSheet-DHAol8_R.js","./assets/SettingsModal-DBJ4tSoA.js","./assets/StatsModal-86NZ_uwd.js","./assets/WorkoutsPage-ZlzOV7wr.js","./assets/YearView-BPnkgU5t.js","./assets/date-hTNEWfMj.js","./assets/exercises-BFku3yii.js","./assets/foods-DWqwuYVO.js","./assets/index-D4qro16m.css","./assets/index-UnYymB4H.js","./assets/react-dom-BxB_fqpM.js","./assets/search-DpBBultn.js","./assets/sql-wasm-browser-C1D_RJuy.wasm","./assets/x-3z_H76PM.js","./favicon.svg","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest"]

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
