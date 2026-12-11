// 오프라인 캐시: 저장된 걸 바로 보여주고 뒤에서 새 버전 받아둠 (다음 실행 때 반영)
// → 사이트 파일 새로 올려도 여기 고칠 필요 없음
const CACHE = 'hb-v1';
const FILES = ['./', 'index.html', 'converter.js', 'icon.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // 구글 음성·폰트는 그냥 네트워크로
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || fresh;
  }));
});
