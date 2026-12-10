const CACHE='traning-v7';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./img/armhavningar.webp", "./img/axelpress.webp", "./img/bulgariska_utfall.webp", "./img/chins.webp", "./img/dead_bug.webp", "./img/diagonal_vedhuggning.webp", "./img/enarmsrodd_bank.webp", "./img/enbensmarklyft.webp", "./img/fagelhund.webp", "./img/goblet_squat.webp", "./img/hantelbank.webp", "./img/hantelrodd.webp", "./img/hoftlyft.webp", "./img/kettlebellswings.webp", "./img/lutande_hantelbank.webp", "./img/omvanda_flyes.webp", "./img/omvanda_utfall.webp", "./img/rumansk_marklyft_hantel.webp", "./img/sidoplanka.webp", "./img/staende_axelpress.webp", "./img/utatrotation.webp", "./img/vaggsittning.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});
