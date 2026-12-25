/* Miniaturas dos itens do Seu Cifrão (assets/img/cif/<item>.webp), tiradas da própria pele em massinha (src/mascote/cifrao-3d.js). Rode de novo ao mudar uma peça.
   Uso: node scripts/itens-cifrao.js <pasta temporária> <pasta do playwright-core> (precisa do site em http://localhost:5173 e do Chrome). */
const fs = require('fs'), [, , PASTA, PW] = process.argv, { chromium } = require(PW);
// recorte em coordenadas do SVG do mascote: x, y, lado
const LUGAR = { olhos: [215, 95, 520], chapeu: [170, -170, 680], gravata: [330, 420, 520], orbita: [-60, -40, 1100] };
const ITENS = { olhos: ['classico', 'liso', 'pilula', 'fofo', 'brilho', 'calmo', 'sorriso', 'cor'], chapeu: ['boina', 'cartola', 'bone', 'gorro', 'capelo', 'coroa'], gravata: ['borboleta', 'gravata', 'laco', 'medalha'], orbita: ['lua', 'estrelas', 'moedas', 'coracoes'] };
(async () => {
  const L = Object.entries(ITENS).flatMap(([k, v]) => v.map((id) => [k, id])), b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ bypassCSP: true, deviceScaleFactor: 2 }); await p.goto('http://localhost:5173/privacidade.html');
  await p.evaluate((L) => { document.body.innerHTML = L.map(([k, id]) => `<span class="cifrao" id="${id}" data-frente data-sem-aviso data-forma="cifrao" data-${k}="${id === 'classico' ? '' : id}" style="display:block;position:relative;width:200px;height:200px;--cif-body:#fff;--cif-eyes:#0B1230"></span>`).join(''); }, L);
  for (const s of ['comum/sonhos-3d.js', 'mascote/gestos.js', 'mascote/cifrao-3d.js', 'mascote/cifrao.js']) await p.addScriptTag({ url: 'http://localhost:5173/src/' + s });
  await p.waitForFunction((n) => document.querySelectorAll('.tres').length === n, L.length, { timeout: 25000 });
  const poe = () => p.evaluate((L) => L.forEach(([k, id]) => { const h = document.getElementById(id); h.setAttribute('data-scroll-suspended', ''); h.cifrao.visivel = true; h.cifrao.t3 = 0; h.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: { leftWink: 0, rightWink: 0, yaw: k === 'chapeu' ? .22 : 0 } })); }), L); await poe(); await p.waitForTimeout(700); await poe(); await p.waitForTimeout(700);
  for (const [k, id] of L) fs.writeFileSync(`${PASTA}/${id}.png`, Buffer.from(await p.evaluate(([id, [x, y, l]]) => { const c = document.getElementById(id).cifrao.c3, e = c.width / 1500, d = document.createElement('canvas'); d.width = d.height = 220; d.getContext('2d').drawImage(c, (x + 250) * e, (y + 250) * e, l * e, l * e, 0, 0, 220, 220); return d.toDataURL('image/png').split(',')[1]; }, [id, LUGAR[k]]), 'base64'));
  await b.close(); fs.mkdirSync('assets/img/cif', { recursive: true });
  fs.writeFileSync(`${PASTA}/webp.py`, `from PIL import Image\nfor n in ${JSON.stringify(L.map((x) => x[1]))}:\n    Image.open(r'${PASTA}/'+n+'.png').save(f'assets/img/cif/{n}.webp',quality=88,method=4)\n`); require('child_process').execSync(`python "${PASTA}/webp.py"`, { stdio: 'inherit' });
})();
