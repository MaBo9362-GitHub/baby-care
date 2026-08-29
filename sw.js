/* 宝宝喂养助手 Service Worker：网络优先，离线兜底 */
self.addEventListener('install', function(e){
  self.skipWaiting();
});
self.addEventListener('activate', function(e){
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function(e){
  if(e.request.mode !== 'navigate') return;
  e.respondWith(
    fetch(e.request).then(function(r){
      var cp = r.clone();
      caches.open('babycare-html').then(function(c){ c.put(e.request, cp); });
      return r;
    }).catch(function(){
      return caches.match(e.request);
    })
  );
});
