/* O Cifrão da barra de abas nunca fica parado. Abre o app de verdade (modo demonstração) num navegador, força cada situação que já o congelou
   (ou poderia) e mede no desenho dele, ponto a ponto, o maior tempo sem mexer.
   Uso: node tests/tela/cifrao-barra.js <pasta do playwright-core> [endereço de um Chrome já aberto] [só os casos com este texto (regex)]. Fora do npm test, que é Node puro. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), RAIZ = process.env.RAIZ || path.join(__dirname, '..', '..');
const { chromium, webkit } = require(process.argv[2]), WS = process.argv[3], SO = process.argv[4], LIMITE = 1700; // ms: passou disso sem mudar um ponto, travou
const TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };
const site = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TIPO[path.extname(f)] || 'application/octet-stream' }); r.end(b || ''); }); });

// cada caso: [nome, o que fazer na página (pode esperar), quanto medir depois]
const CASOS = [
  ['parado em Gastos', () => {}, 22000],
  ['Início rolado', async () => { document.querySelector('#tabbar [data-v="inicio"]').click(); await espera(700); scrollTo(0, 500); await espera(500); }, 5000],
  ['trocando de aba', async () => { for (const v of ['gastos', 'investir', 'perfil', 'gastos']) { const b = document.querySelector(`#tabbar [data-v="${v}"]`); if (b) b.click(); await espera(500); } }, 4000],
  ['rolando a página', async () => { for (let i = 0; i < 12; i++) { scrollTo(0, i % 2 ? 900 : 0); await espera(90); } }, 3000],
  ['abrindo e fechando uma tela', async () => { basAbrir('config'); await espera(700); history.back(); await espera(900); }, 3000],
  ['WebGL perdido com o app aberto', () => perde(), 6000],
  ['WebGL perdido em segundo plano', async () => { some(true); perde(); await espera(400); some(false); }, 6000],
  ['WebGL perdido sem aviso', () => perde(true), 6000],
  ['volta do segundo plano', async () => { some(true); await espera(1500); some(false); }, 3000],
  ['saiu e voltou à página', async () => { const h = cif(), pai = h.parentNode; h.remove(); await espera(300); pai.append(h); }, 9000],
  ['barra refeita', async () => { const t = document.querySelector('#tabbar'); t._m = ''; render(); await espera(300); }, 9000],
  ['visibilidade presa', () => { cif().cifrao.visivel = false; }, 4000],
  ['pose que dá erro', () => { cif().cifrao.junta = () => { throw 0; }; }, 5000],
  ['relógio parado', async () => { const f = window.requestAnimationFrame; window.requestAnimationFrame = () => 0; await espera(400); window.requestAnimationFrame = f; }, 5000],
  ['forma que não carrega', async () => { Cifrao.forma(cif(), 'balao'); }, 4000],
  ['troca de forma no meio do caminho', async () => { Cifrao.forma(cif(), 'moeda'); await espera(200); Cifrao.forma(cif(), 'estrela'); await espera(200); Cifrao.forma(cif(), 'cifrao'); }, 4000],
  ['passeio que terminou', async () => { solta(); await espera(1500); S.basCifVolta(); await espera(900); }, 4000],
  ['passeio que sumiu no meio', async () => { solta(); await espera(900); document.querySelector('.bas-cif-solto').remove(); await espera(300); }, 6000],
  ['muitos Cifrões na tela', () => { const d = document.createElement('div'); d.id = 'monte'; d.style.cssText = 'position:fixed;inset:120px 0 auto;z-index:1'; d.innerHTML = '<span class="cifrao" style="display:inline-block;width:90px;height:90px"></span>'.repeat(9); document.body.append(d); }, 4000],
];
function preparo() { // roda antes do site: guarda os contextos WebGL, para poder derrubá-los
  const g = HTMLCanvasElement.prototype.getContext; window.__gl = [];
  HTMLCanvasElement.prototype.getContext = function (t, ...r) { const c = g.call(this, t, ...r); if (c && /^webgl/.test(t) && !window.__gl.includes(c)) window.__gl.push(c); return c; };
}
function ajuda() { // peças que os casos usam
  window.espera = (t) => new Promise((r) => setTimeout(r, t)); window.cif = () => document.querySelector('.bas-ia-fab .cifrao');
  window.perde = (mudo) => { const L = __gl.filter((c) => !c.isContextLost()); if (!L.length) throw Error('nenhum WebGL para derrubar'); L.forEach((c) => { if (mudo) c.canvas.addEventListener('webglcontextlost', (e) => e.stopImmediatePropagation(), true); const x = c.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }); };
  window.some = (v) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); };
  window.solta = () => { const b = document.querySelector('.bas-ia-fab'), r = b.getBoundingClientRect(); basCifSolta(b, r.x + 20, r.y + 20, b); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); };
  // o maior tempo com o desenho idêntico, em ms, enquanto ele está à vista
  window.mede = async (ms) => { const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x = c2.getContext('2d', { willReadFrequently: true }); let ant = '', desde = performance.now(), pior = 0; const fim = desde + ms, porque = new Set();
    while (performance.now() < fim) { const h = cif(), c = h && h.querySelector('canvas.cif-3d'), svg = h && h.querySelector('svg'); let s = 'sem desenho';
      if (c && c.width) { x.clearRect(0, 0, 64, 64); x.drawImage(c, 0, 0, 64, 64); const d = x.getImageData(0, 0, 64, 64).data; let k = 0; for (let i = 0; i < d.length; i++) k = (k * 31 + d[i]) | 0; s = 'c' + k; } else if (svg) s = svg.innerHTML;
      const t = performance.now(); if (h && h.closest('.vazia') && document.querySelector('.bas-cif-solto, .bas-noite > .bas-fr-cif')) desde = t; // está em outro lugar da tela: a bolinha fica mesmo vazia
      if (s !== ant) { ant = s; desde = t; } else if (t - desde > pior) { pior = t - desde; if (pior > 1700) { const a = h && h.cifrao; porque.add([h.hasAttribute('data-scroll-suspended') && 'suspenso', a && !a.visivel && 'visivel=falso', h.closest('.vazia') && 'bolinha vazia', !a && 'sem ator'].filter(Boolean).join('+') || '?'); } }
      await espera(60); }
    return { pior: Math.round(pior), porque: [...porque].join(' / ') }; };
}
(async () => {
  await new Promise((r) => site.listen(0, r)); const url = `http://localhost:${site.address().port}/`, nav = WS ? await chromium.connect(WS) : await (process.env.WK ? webkit : chromium).launch({ headless: true }); let ruim = 0;
  const c = await nav.newContext({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: !process.env.WK, serviceWorkers: 'block' }), p = await c.newPage(); await p.addInitScript(preparo); await p.route('**/3d/balao.bin*', (r) => r.abort()); const abre = async () => {
    await p.goto(url, { waitUntil: 'commit', timeout: 60000 }); await p.waitForFunction(() => typeof S !== 'undefined' && S.screen === 'app', null, { timeout: 60000 }); await p.evaluate(ajuda);
    await p.evaluate(() => { S.profile.tourPendente = false; S.profile.trilhaOculta = true; S.profile.novaVista = 'x'; S.profile.abertura = { ...S.profile.abertura, ligada: false }; tourTalvez = aberturaTalvez = chegaSync = chegaNova = () => {}; S.basPilha = []; S.basAba = 'gastos'; render(); document.querySelectorAll('.ab, .chega, .bas-gp, .bas-gp-veu').forEach((e) => e.remove()); });
    await p.waitForFunction(() => window.cif && cif() && cif().querySelector('canvas.cif-3d'), null, { timeout: 30000 }); await p.waitForTimeout(1200); }; await abre();
  for (const [nome, faz, ms] of CASOS) { if (SO && !new RegExp(SO).test(nome)) continue; const t0 = Date.now();
    try { await p.evaluate(`(${faz})()`); const r = await p.evaluate((t) => mede(t), ms), ok = r.pior <= LIMITE; if (!ok) ruim++; console.log(`${ok ? '✓' : '✗'} ${nome}: no máximo ${r.pior} ms parado${r.porque ? ` (${r.porque})` : ''}`); } catch (e) { ruim++; console.log(`✗ ${nome}: ${e.message.slice(0, 160)}`); }
    if (Date.now() - t0 && /WebGL|passeio|muitos|presa|erro|rel|carrega|saiu|rolado/.test(nome)) await abre(); }
  await c.close(); if (!WS) await nav.close(); site.close(); process.exit(ruim ? 1 : 0);
})().catch((e) => { console.log('✗', e.message.slice(0, 400)); process.exit(1); });
