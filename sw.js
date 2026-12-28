/* Minecraft Web Toolbox: ネットにつながる時は最新版、圏外なら保存した版を開く */
const C='mwt-offline';
const PAGE=new URL('./index.html',self.location).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request(PAGE,{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  const path=new URL(e.request.url).pathname;
  if(path!==new URL('./',self.location).pathname&&path!==new URL(PAGE).pathname)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(PAGE,copy)))}
    return res;
  }).catch(()=>caches.match(PAGE)));
});
