"use strict";
const CACHE="playbox-public-v1.1.5",PREFIX="playbox-public-";
const base=new URL("./",self.location.href);
const files=["index.html","catalog.js?v=1.1.5","history-catalog.js?v=1.1.5","app.js?v=1.1.5","wake.js?v=1.1.5","private-entry.js?v=1.1.5","pwa.js?v=1.1.5","manifest.webmanifest?v=1.1.5","favicon.svg?v=1.1.5","icon-180.png?v=1.1.5","icon-192.png?v=1.1.5","icon-512.png?v=1.1.5","privacy.html","desafio-criativo-hq.webp","quem-sou-eu.webp","que-numero-eu-sou.png","desenhe-o-logo.webp","onde-estou.png","mimica.png"];
const allowed=new Set(files.map(p=>new URL(p,base).href));
const index=new URL("index.html",base).href;
self.addEventListener("install",event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll([...allowed].map(url=>new Request(url,{cache:"reload"})));await self.skipWaiting();})());});
self.addEventListener("activate",event=>{event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim();})());});
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET")return;
 const url=new URL(req.url);
 if(url.origin!==base.origin)return;
 const home=req.mode==="navigate"&&(url.pathname===base.pathname||url.pathname===new URL(index).pathname);
 if(!home&&!allowed.has(url.href))return;
 event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok)return response;const cache=await caches.open(CACHE);return await cache.match(home?index:url.href)||response;}catch{const cache=await caches.open(CACHE);return await cache.match(home?index:url.href)||Response.error();}})());
});