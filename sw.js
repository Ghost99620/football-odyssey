// lets the game open without internet. The page itself always comes from the network when there is one, so updates arrive at once.
const V='fo-1798733333',FILES=['./','england.js?v=1798733333','world.js?v=1798733333','cards.js?v=1798733333','moments.js?v=1798733333','roles.js?v=1798733333','life.js?v=1798733333','engine.js?v=1798733333','story.js?v=1798733333','ach.js?v=1798733333','ui.js?v=1798733333','icon.png?v=1798733333','app.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x!='fo-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
 if(r.mode=='navigate'){e.respondWith((async()=>{const c=await caches.open(V);try{const s=new AbortController,t=setTimeout(()=>s.abort(),4000),n=await fetch(r.url,{signal:s.signal,cache:'no-store'});clearTimeout(t);if(n.ok)c.put('./',n.clone());return n}catch(x){return await c.match('./')||Response.error()}})());return}
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!=location.origin&&!font)return;
 e.respondWith((async()=>{const c=await caches.open(font?'fo-fonts':V),h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type=='opaque')c.put(r,n.clone());return n})())});
