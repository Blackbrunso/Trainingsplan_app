/* Service Worker – App-Shell offline. Speichert NUR Programmdateien, niemals Trainings- oder Ernährungsdaten
   (die liegen ausschließlich in localStorage und werden hier nie gelesen oder geschrieben). */
const VERSION = 'tp-2026-12-11b';
const SHELL = 'shell-' + VERSION, RUNTIME = 'runtime-v1';
const CORE = ['./', './index.html', './manifest.json', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png',
  './icons/maskable-192.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png',
  './config.js', './i18n/en.js', './i18n/it.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('shell-') && k !== SHELL) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

const isFont = u => u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
const isModel = u => /huggingface\.co|hf\.co|cdn\.jsdelivr\.net/.test(u.hostname);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  // App-Seite: zuerst Netz (immer aktuelle Version), offline aus dem Cache.
  if (req.mode === 'navigate') {
    // App-Seite: Netz zuerst (immer die aktuelle Version). Bei schlechtem Netz nach 3,5 s oder offline aus dem Cache.
    e.respondWith((async () => {
      const cache = await caches.open(SHELL);
      const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res.ok) cache.put('./index.html', res.clone()); return res; });
      const cached = () => cache.match('./index.html').then(r => r || caches.match('./'));
      try {
        const slow = new Promise(r => setTimeout(r, 3500)).then(async () => (await cached()) || net);
        return await Promise.race([net, slow]);
      } catch (_) {
        return (await cached()) || Response.error();
      }
    })());
    return;
  }
  // Eigene statische Dateien (Icons, Manifest, Startbilder): Cache zuerst, im Hintergrund auffrischen.
  if (u.origin === location.origin) {
    e.respondWith((async () => {
      const hit = await caches.match(req, { ignoreSearch: true });
      const net = fetch(req).then(async res => { if (res.ok) (await caches.open(RUNTIME)).put(req, res.clone()); return res; }).catch(() => null);
      return hit || (await net) || Response.error();
    })());
    return;
  }
  // Schriften und KI-Modelle (Essens-Erkennung): einmal laden, danach offline verfügbar.
  if (isFont(u) || isModel(u)) {
    e.respondWith((async () => {
      const hit = await caches.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res.ok || res.type === 'opaque') (await caches.open(RUNTIME)).put(req, res.clone());
        return res;
      } catch (_) { return Response.error(); }
    })());
  }
  // Alles andere (GitHub-Gist-Sync, Claude-API …) geht unverändert ans Netz – Daten werden nie gecacht.
});
