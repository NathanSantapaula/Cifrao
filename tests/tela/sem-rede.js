/* A tela Sem conexão (src/comum/sem-rede.js) no app de verdade: a internet cai e volta, com o app aberto e na abertura.
   Uso: node tests/tela/sem-rede.js <pasta do playwright-core> [caminho de um Chrome]. WK=1 roda no WebKit. Fora do npm test, que é Node puro. Nada vai para o Supabase: o endereço é de mentira. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), RAIZ = path.join(__dirname, '..', '..'), { chromium, webkit } = require(process.argv[2]);
const TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };
const site = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TIPO[path.extname(f)] || 'application/octet-stream' }); r.end(b || ''); }); });
let ruim = 0; const ok = (nome, v, x) => { if (!v) ruim++; console.log(`${v ? '✓' : '✗'} ${nome}${v || x === undefined ? '' : ` (${JSON.stringify(x)})`}`); };
(async () => {
  await new Promise((r) => site.listen(0, r)); const url = `http://localhost:${site.address().port}/`, nav = await (process.env.WK ? webkit : chromium).launch({ headless: true, ...(process.argv[3] ? { executablePath: process.argv[3] } : {}) });
  const nova = async (antes) => { const c = await nav.newContext({ viewport: { width: 393, height: 852 }, serviceWorkers: 'block' }), p = await c.newPage(); p.erros = []; p.on('pageerror', (e) => p.erros.push(e.message)); if (antes) await antes(c, p); await p.goto(url, { waitUntil: 'commit', timeout: 60000 }); return [c, p]; };
  const aberta = (p) => p.evaluate(() => !!document.querySelector('dialog.srd[open]')), some = (p) => p.waitForFunction(() => !document.querySelector('.srd'), null, { timeout: 40000 }).then(() => true, () => false), surge = (p, t) => p.waitForSelector('dialog.srd[open]', { timeout: t || 8000 }).then(() => true, () => false);

  const comApp = async () => { // com o app aberto (modo demonstração)
    const [c, p] = await nova(); await p.waitForFunction(() => typeof S !== 'undefined' && S.screen === 'app', null, { timeout: 45000 }); await p.evaluate(() => fetch('assets/3d/lampada.bin?v=13').then((r) => r.arrayBuffer()).then(() => 1));
    await c.setOffline(true); await p.waitForTimeout(500); await c.setOffline(false); await p.waitForTimeout(1800); ok('queda de meio segundo não apaga a tela', !(await aberta(p)));
    await c.setOffline(true); ok('a internet cai: a cena abre', await surge(p)); ok('com o app aberto dá para continuar', await p.isVisible('.srd-x'));
    await p.waitForTimeout(1500); ok('o Cifrão virou lâmpada', await p.evaluate(() => document.querySelector('.srd .cifrao').cifrao.forma === 'lampada'));
    await p.click('.srd-ok'); ok('tentar sem internet avisa e devolve o botão', await p.waitForFunction(() => document.querySelector('.srd h2').textContent === 'Ainda sem sinal' && !document.querySelector('.srd-ok').disabled, null, { timeout: 8000 }).then(() => true, () => false));
    await p.click('.srd-x'); ok('continuar fecha a cena', await some(p)); await p.evaluate(() => srdDesconfia()); ok('e ela não volta a interromper', !(await aberta(p)));
    await c.setOffline(false); ok('a volta é avisada na pílula', await p.waitForFunction(() => /A internet voltou/.test((document.querySelector('#sync-pill.on') || {}).textContent || ''), null, { timeout: 8000 }).then(() => true, () => false));
    await c.setOffline(true); ok('caiu de novo: a cena abre', await surge(p)); await c.setOffline(false); ok('a internet volta: a cena se abre sozinha', await some(p)); ok('o app segue no lugar', await p.evaluate(() => S.screen === 'app')); ok('sem erros na página', !p.erros.length, p.erros); await c.close(); };

  const naAbertura = async () => { // abre sem internet, no modo com conta
    let rede = false; const [c, p] = await nova(async (ct, pg) => { await pg.addInitScript(() => localStorage.setItem('fp:sbteste', JSON.stringify({ url: 'https://teste.supabase.co', anonKey: 'x' })));
      await ct.route((u) => u.hostname !== 'localhost', (r) => (!rede ? r.abort() : /supabase\.co$/.test(new URL(r.request().url()).hostname) ? r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, contentType: 'application/json', body: '{}' }) : r.continue())); });
    ok('abrir sem internet mostra a cena', await surge(p, 30000)); ok('sem botão de continuar, porque não há dados', !(await p.isVisible('.srd-x')));
    rede = true; ok('a internet volta: a cena sai sozinha', await some(p)); const s = await p.evaluate(() => S.screen); ok('e o app entra', s === 'landing', s); ok('sem erros na página', !p.erros.length, p.erros); await c.close(); };

  await Promise.all([comApp(), naAbertura()]); await nav.close(); site.close(); process.exit(ruim ? 1 : 0);
})().catch((e) => { console.log('✗', e.message.slice(0, 400)); process.exit(1); });
