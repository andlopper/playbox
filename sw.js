"use strict";
const CACHE="playbox-public-v1.0.3",PREFIX="playbox-public-";
const base=new URL("./",self.location.href);
const files=["index.html","catalog.js?v=1.0.3","app.js?v=1.0.3","wake.js?v=1.0.3","private-entry.js?v=1.0.3","pwa.js?v=1.0.3","manifest.webmanifest","favicon.svg?v=1.0.3","icon-180.png","icon-192.png","icon-512.png","privacy.html"];
const allowed=new Set(files.map(p=>new URL(p,base).href));
const index=new URL("index.html",base).href;
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll([...allowed])));});
self.addEventListener("activate",event=>{event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim();})());});
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET")return;
 const url=new URL(req.url);
 if(url.origin!==base.origin)return;
 const home=req.mode==="navigate"&&(url.pathname===base.pathname||url.pathname===new URL(index).pathname);
 if(!home&&!allowed.has(url.href))return;
 event.respondWith((async()=>{try{const response=await fetch(req);return response;}catch{const cache=await caches.open(CACHE);return await cache.match(home?index:url.href)||Response.error();}})());
});