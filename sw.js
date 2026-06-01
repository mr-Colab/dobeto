// DOBERTO-FLIX — Service Worker v4.0
// Firebase Cloud Messaging + Cache offline

importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

// ── RANPLASE ak pwòp config Firebase ou ──
firebase.initializeApp({
  apiKey:            "REMPLACE_PAR_TON_API_KEY",
  authDomain:        "doberto-flix.firebaseapp.com",
  projectId:         "doberto-flix",
  storageBucket:     "doberto-flix.appspot.com",
  messagingSenderId: "REMPLACE_PAR_SENDER_ID",
  appId:             "REMPLACE_PAR_APP_ID"
});

const messaging = firebase.messaging();

// ── Resevwa push lè app la FÈMEN (background) ──
messaging.onBackgroundMessage(function(payload) {
  const notif   = payload.notification || {};
  const data    = payload.data         || {};
  const title   = notif.title   || '🎬 DOBERTO-FLIX';
  const body    = notif.body    || 'Nouveau contenu disponible!';
  const image   = notif.image   || data.image || undefined;
  const url     = data.url      || 'https://doberto-flix.vercel.app';

  return self.registration.showNotification(title, {
    body,
    icon:    'https://files.catbox.moe/alg0em.png',
    badge:   'https://files.catbox.moe/alg0em.png',
    image,
    tag:     'doberto-push-' + Date.now(),
    renotify: true,
    vibrate:  [200, 100, 200],
    data:     { url },
    actions: [
      { action: 'watch', title: '▶ Regarder' },
      { action: 'close', title: '✕ Fermer'   }
    ]
  });
});

// ── Klic sou notifikasyon ──
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  if (event.action === 'close') return;
  const url = (event.notification.data && event.notification.data.url)
    ? event.notification.data.url
    : 'https://doberto-flix.vercel.app';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if (client.url.includes('doberto-flix') && 'focus' in client) return client.focus();
      }
      return clients.openWindow(url);
    })
  );
});

self.addEventListener('install',  () => self.skipWaiting());
self.addEventListener('activate', e  => e.waitUntil(clients.claim()));

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('tmdb') || event.request.url.includes('supabase') || event.request.url.includes('firebase')) return;
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
