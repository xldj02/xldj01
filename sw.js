/* v3.3.3 版本保鲜：导航请求加「分钟级新鲜地址 + 不走缓存」，域名一打开就是仓库里最新那份 */
var XL_SW = '333';
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.mode === 'navigate'){
    try{
      var u = new URL(req.url);
      u.searchParams.set('_xl', String(Math.floor(Date.now() / 60000)));
      e.respondWith(
        fetch(u.toString(), {cache: 'no-store'}).catch(function(){ return fetch(req); })
      );
      return;
    }catch(err){}
  }
});
