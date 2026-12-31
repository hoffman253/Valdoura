/* Guarda o jogo no aparelho, para abrir sem internet. Cada versão tem a sua caixa. */
const N='valdoura-38585a4834',L=["a/brasoes.935a9c99f9.webp","a/trajes.5c28610569.webp","a/cortes.011682c011.webp","a/saque.9e770c5fbb.webp", "a/saque.24dc581ed8.webp", "a/saque.924394a65f.webp","a/gravura.7723e19f02.webp", "a/gravura.c76104614c.webp", "a/gravura.1dbfd89a48.webp","./","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","a/dados.03cd08b214.bin","a/jogo.084c26c188.js","a/zona.ac644590a8.webp","a/gente.a77889a662.webp","a/reboco.2d1afa478a.webp","a/muro.0ae6c735dc.webp","a/tabua.f2a1472e0a.webp","a/telha.8ae57fa903.webp","a/canudo.28f9dddff9.webp","a/palha.5e39c28352.webp","a/mato.ff81974629.webp","a/longe.f022cb728a.webp","a/grama.42ef0371ea.webp","a/terra.152ee5fe91.webp","a/pedra.624812c811.webp","a/rocha.6d70f87639.webp","a/mapa.373effc2b3.webp","a/miniaturas.0c51944e5d.webp","a/plantas.06ac8d562e.webp","a/relevo.cb663e74fa.webp","a/altosx.0eee8cb4fa.webp","a/icones.b0a85ea648.webp"];
self.addEventListener('install',e=>e.waitUntil((async()=>{const C=await caches.open(N);for(let i=0;i<L.length;i+=4)await Promise.all(L.slice(i,i+4).map(async f=>{const u=new URL(f,location.href).href;if(await C.match(u))return;let r=f.startsWith('a/')?await caches.match(u):null;
if(!r){
 const fonte=f==='./'?u+'?build='+N:u;
 r=await fetch(fonte,f.startsWith('a/')?{}:{cache:'no-cache'});
 if(!r.ok)throw new Error(f);
 if(f==='./'){
  const html=await r.clone().text(),js=L.find(x=>x.startsWith('a/jogo.'));
  if(!html.includes('"jogo":"'+js+'"')||!html.includes('"v":"v29.22.0"'))throw new Error('Publicação ainda incompleta');
 }
}
await C.put(u,r)}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const K=(await caches.keys()).filter(k=>k.startsWith('valdoura-')&&k!==N);for(const k of K.slice(0,-1))await caches.delete(k);await self.clients.claim();for(const c of await self.clients.matchAll())c.postMessage('guardado')})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith((async()=>{const C=await caches.open(N),inicio=e.request.mode==='navigate',alvo=inicio?new URL('./',location.href).href:e.request.url;return await C.match(alvo)||await caches.match(alvo)||fetch(e.request)})())});
