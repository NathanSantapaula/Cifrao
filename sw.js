/* Abre o site sem internet: busca na rede primeiro (o cliente sempre recebe a versão nova) e, sem conexão, usa a última cópia guardada.
   Só arquivos do próprio site; Supabase, fontes e CDN passam direto. Os dados do cliente continuam vindo do banco. */
const CACHE = 'cifrao-v1';
self.addEventListener('install', () => self.skipWaiting());
// ao ativar, apaga caches de versões anteriores (inclusive o antigo aven-v1)
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // a página (index) sempre confere com o servidor: o cache do navegador (10 min no GitHub Pages) segurava a versão antiga
  e.respondWith((r.mode === 'navigate' ? fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(r)).then((res) => {
    // shortcut: cópias de versões antigas (?v=) ficam no cache até o navegador limpar; trocar CACHE se o espaço virar problema
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then((k) => k.put(r, c)); }
    return res;
  }).catch(() => caches.match(r).then((m) => m || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
