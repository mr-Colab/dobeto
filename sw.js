// DOBERTO-FLIX — Service Worker v5.0
// Web Push VAPID — San Firebase, 100% gratis

const CACHE = 'doberto-v5';

// ── INSTALL ──
self.addEventListener('install', () => self.skipWaiting());

// ── ACTIVATE ──
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

// ── RESEVWA PUSH (app la ka fèmen) ──
self.addEventListener('push', function(event) {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch(e) {
    data = { title: '🎬 DOBERTO-FLIX', body: event.data?.text() || 'Nouveau contenu!' };
  }

  const title   = data.title || '🎬 DOBERTO-FLIX';
  const options = {
    body:     data.body    || 'Nouveau film disponible sur DOBERTO-FLIX!',
    icon:     data.icon    || 'https://files.catbox.moe/alg0em.png',
    badge:    'https://files.catbox.moe/alg0em.png',
    image:    data.image   || undefined,
    tag:      data.tag     || 'doberto-push',
    renotify: true,
    vibrate:  [200, 100, 200],
    data:     { url: data.url || 'https://doberto-flix.vercel.app' },
    actions: [
      { action: 'watch', title: '▶ Regarder maintenant' },
      { action: 'close', title: '✕ Fermer' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// ── KLIK SOU NOTIFIKASYON ──
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  if (event.action === 'close') return;

  const url = (event.notification.data && event.notification.data.url)
    ? event.notification.data.url
    : 'https://doberto-flix.vercel.app';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if (client.url.includes('doberto-flix') && 'focus' in client) {
          return client.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});

// ── FETCH (offline cache basik) ──
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (
    event.request.url.includes('tmdb') ||
    event.request.url.includes('supabase') ||
    event.request.url.includes('catbox')
  ) return;

  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
