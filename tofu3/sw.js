const CACHE_NAME = 'tofu-v1.0.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/ogrenci-dashboard.html',
  '/ogrenci-profil.html',
  '/ogrenci-giris.html',
  '/ogrenci-kayit.html',
  '/ogretmen-dashboard.html',
  '/ogretmen-giris.html',
  '/ogretmen-kayit.html',
  '/veli-dashboard.html',
  '/veli-giris.html',
  '/veli-kayit.html',
  '/dersler/matematik/matematik-1-sinif.html',
  '/dersler/turkce/turkce-1-sinif.html',
  '/dersler/fen-bilgisi/fen-bilgisi-1-sinif.html',
  '/dersler/sosyal-bilgiler/sosyal-bilgiler-1-sinif.html',
  '/static/js/api.js',
  '/static/js/notifications.js',
  '/static/css/notifications.css',
  '/supabase-config.js',
  '/logo/tofutr.jpeg'
];

// Service Worker Kurulumu
self.addEventListener('install', (event) => {
  console.log('Service Worker kuruluyor...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache açıldı');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log('Tüm dosyalar cache\'lendi');
        return self.skipWaiting();
      })
  );
});

// Service Worker Aktivasyonu
self.addEventListener('activate', (event) => {
  console.log('Service Worker aktif ediliyor...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Eski cache siliniyor:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('Service Worker aktif');
      return self.clients.claim();
    })
  );
});

// Fetch Event - Offline Çalışma
self.addEventListener('fetch', (event) => {
  // Sadece GET isteklerini işle
  if (event.request.method !== 'GET') {
    return;
  }

  // CDN isteklerini atla
  if (event.request.url.includes('cdn.tailwindcss.com') || 
      event.request.url.includes('unpkg.com') || 
      event.request.url.includes('cdn.jsdelivr.net')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache'de varsa cache'den döndür
        if (response) {
          return response;
        }

        // Cache'de yoksa network'ten al
        return fetch(event.request)
          .then((response) => {
            // Sadece başarılı GET isteklerini cache'le
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Response'u klonla (stream olduğu için)
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });

            return response;
          })
          .catch(() => {
            // Network hatası durumunda offline sayfa göster
            if (event.request.destination === 'document') {
              return caches.match('/index.html');
            }
          });
      })
  );
});

// Push Notification
self.addEventListener('push', (event) => {
  console.log('Push notification alındı:', event);
  
  const options = {
    body: event.data ? event.data.text() : 'Yeni bir bildirim var!',
    icon: '/logo/tofutr.jpeg',
    badge: '/logo/tofutr.jpeg',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Aç',
        icon: '/logo/tofutr.jpeg'
      },
      {
        action: 'close',
        title: 'Kapat',
        icon: '/logo/tofutr.jpeg'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('Tofu Eğitim', options)
  );
});

// Notification Click
self.addEventListener('notificationclick', (event) => {
  console.log('Notification tıklandı:', event);
  
  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/ogrenci-dashboard.html')
    );
  }
}); 