const V='novox-core-2',AUDIO='novox-audio',FONTS='novox-fonts';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>![V,AUDIO,FONTS].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const swr=(cache,req,e)=>caches.open(cache).then(c=>c.match(req).then(m=>{const net=fetch(req).then(r=>{if(r.ok||r.type==='opaque')c.put(req,r.clone());return r}).catch(()=>m);if(m){e.waitUntil(net.catch(()=>{}));return m}return net}));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin===location.origin){
 if(u.pathname.includes('/audio/')){e.respondWith(swr(AUDIO,r,e));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));return}
if(/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(swr(FONTS,r,e))});
