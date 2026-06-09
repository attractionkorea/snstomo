// 🔥 Service Worker - 모바일 성능 최적화
// 캐싱 전략으로 반복 방문 시 로딩 속도 극대화

const CACHE_VERSION = 'v1-2025-10-26';
const CACHE_NAME = `snstomo-${CACHE_VERSION}`;

// 캐시할 정적 자산 목록
const STATIC_ASSETS = [
  '/',
  '/styles/globals.css',
  '/logo-optimized.svg',
  '/site.webmanifest',
  '/favicon.ico'
];

// 설치 이벤트 - 캐시 생성
self.addEventListener('install', (event) => {
  console.log('🔧 Service Worker: Installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('📦 Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('✅ Service Worker: Installation complete');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('❌ Service Worker: Installation failed', error);
      })
  );
});

// 활성화 이벤트 - 이전 캐시 정리
self.addEventListener('activate', (event) => {
  console.log('🔄 Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((cacheName) => cacheName !== CACHE_NAME)
            .map((cacheName) => {
              console.log('🗑️ Service Worker: Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            })
        );
      })
      .then(() => {
        console.log('✅ Service Worker: Activation complete');
        return self.clients.claim();
      })
  );
});

// Fetch 이벤트 - 네트워크 요청 인터셉트
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // 같은 origin의 요청만 처리
  if (url.origin !== location.origin) {
    return;
  }
  
  // 🎯 캐시 우선 전략 (Cache First, falling back to Network)
  // 정적 자산은 캐시에서 빠르게 제공
  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          console.log('📦 Service Worker: Serving from cache:', request.url);
          return cachedResponse;
        }
        
        // 캐시에 없으면 네트워크에서 가져오기
        console.log('🌐 Service Worker: Fetching from network:', request.url);
        return fetch(request)
          .then((networkResponse) => {
            // 성공적인 응답이면 캐시에 저장
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              
              caches.open(CACHE_NAME)
                .then((cache) => {
                  // 정적 자산만 캐시 (HTML, CSS, JS, 이미지)
                  if (
                    request.method === 'GET' &&
                    (request.url.endsWith('.html') ||
                     request.url.endsWith('.css') ||
                     request.url.endsWith('.js') ||
                     request.url.endsWith('.svg') ||
                     request.url.endsWith('.png') ||
                     request.url.endsWith('.jpg') ||
                     request.url.endsWith('.webp') ||
                     request.url === url.origin + '/')
                  ) {
                    cache.put(request, responseToCache);
                    console.log('💾 Service Worker: Cached:', request.url);
                  }
                });
            }
            
            return networkResponse;
          })
          .catch((error) => {
            console.error('❌ Service Worker: Fetch failed:', error);
            
            // 오프라인 시 캐시된 페이지 제공
            return caches.match('/')
              .then((fallbackResponse) => {
                if (fallbackResponse) {
                  console.log('📦 Service Worker: Serving fallback from cache');
                  return fallbackResponse;
                }
                
                // 기본 오프라인 응답
                return new Response(
                  '<html><body><h1>オフラインです</h1><p>インターネット接続を確認してください。</p></body></html>',
                  {
                    headers: { 'Content-Type': 'text/html; charset=utf-8' }
                  }
                );
              });
          });
      })
  );
});

// 메시지 이벤트 - 클라이언트와 통신
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    console.log('⏭️ Service Worker: Skipping waiting');
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    console.log('🗑️ Service Worker: Clearing all caches');
    event.waitUntil(
      caches.keys()
        .then((cacheNames) => {
          return Promise.all(
            cacheNames.map((cacheName) => caches.delete(cacheName))
          );
        })
    );
  }
});

console.log('🚀 Service Worker: Script loaded');
