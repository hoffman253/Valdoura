/* Guarda o jogo no aparelho, para abrir sem internet. Cada versão tem a sua caixa. */
const N='valdoura-7b82f21062',L=["a/mar.a306067e83.bin","a/brasoes.935a9c99f9.webp","a/trajes.5c28610569.webp","a/cortes.011682c011.webp","a/saque.9e770c5fbb.webp", "a/saque.24dc581ed8.webp", "a/saque.924394a65f.webp","a/gravura.7723e19f02.webp", "a/gravura.c76104614c.webp", "a/gravura.1dbfd89a48.webp","./","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","a/dados.03cd08b214.bin","a/jogo.0eb8f99b05.js","a/zona.ac644590a8.webp","a/gente.a77889a662.webp","a/reboco.2d1afa478a.webp","a/muro.0ae6c735dc.webp","a/tabua.f2a1472e0a.webp","a/telha.8ae57fa903.webp","a/canudo.28f9dddff9.webp","a/palha.5e39c28352.webp","a/mato.ff81974629.webp","a/longe.f022cb728a.webp","a/grama.42ef0371ea.webp","a/terra.152ee5fe91.webp","a/pedra.624812c811.webp","a/rocha.6d70f87639.webp","a/mapa.2f18bebc86.webp","a/miniaturas.0c51944e5d.webp","a/plantas.06ac8d562e.webp","a/relevo.ab750cf1dd.webp","a/altosx.0eee8cb4fa.webp","a/icones.b0a85ea648.webp"];
const inicio = new URL('./', location.href).href;
const script = L.find(f=>f.startsWith('a/jogo.'));
async function baixa(f,u){
 let erro;
 for(let t=0;t<3;t++){
  if(t)await new Promise(res=>setTimeout(res,t===1?600:2200));
  try{
   // O endereço canônico pode ficar atrás da página inicial por uma janela de cache.
   const alvo=f==='./'?inicio+(t?'index.html':'')+'?build='+N+(t?'&r='+t:''):u;
   const r=await fetch(alvo,{cache:t?'reload':'no-cache'});
   if(!r.ok||r.status===206)throw new Error('Arquivo incompleto '+f);
   if(f==='./'){
    const h=await r.clone().text();
    if(!h.includes('"jogo":"'+script+'"')||!h.includes('"v":"v29.45.2"'))throw new Error('A página e o jogo ainda têm versões diferentes');
   }
   if(f===script){
    if((r.headers.get('content-type')||'').includes('text/html')||(await r.clone().arrayBuffer()).byteLength!==6267739)throw new Error('Jogo incompleto');
   }
   return r
  }catch(e){erro=e}
 }
 throw erro
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const C=await caches.open(N);
 // Reaproveitar os arquivos com nome por conteúdo. Um download parcial não substitui a cópia ativa.
 const lote=L.filter(f=>f!=='./'&&f!==script);
 for(let i=0;i<lote.length;i+=4)await Promise.all(lote.slice(i,i+4).map(async f=>{
  const u=new URL(f,location.href).href;
  if(await C.match(u))return;
  const r=f.startsWith('a/')?await caches.match(u):null;
  await C.put(u,r&&r.ok?r:await baixa(f,u));
 }));
 const html=await baixa('./',inicio),js=new URL(script,location.href).href,anterior=await C.match(js);
 if(!anterior||!anterior.ok||(await anterior.arrayBuffer()).byteLength!==6267739)await C.put(js,await baixa(script,js));
 await C.put(inicio,html);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const K=(await caches.keys()).filter(k=>k.startsWith('valdoura-')&&k!==N);for(const k of K.slice(0,-1))await caches.delete(k);await self.clients.claim();for(const c of await self.clients.matchAll())c.postMessage('guardado')})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith((async()=>{const C=await caches.open(N),inicio=e.request.mode==='navigate',alvo=inicio?new URL('./',location.href).href:e.request.url;return await C.match(alvo)||await caches.match(alvo)||fetch(e.request)})())});
