const C='rama-sandhya-test-v1',F=['mobile.css','./','index.html','sun.js','astronomy.min.js','panchanga.js','scripts.js','reminders.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rama-sandhya-test-v')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!u.href.startsWith(self.registration.scope)||e.request.method!=='GET')return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)return r;const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{d={title:'Sandhyā Kāla',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Sandhyā Kāla',{body:d.body||'',tag:d.tag,icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>w.find(c=>c.url.startsWith(self.registration.scope))?.focus()||clients.openWindow(self.registration.scope)))});
