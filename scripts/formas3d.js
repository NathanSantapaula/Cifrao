/* Imagens de reserva da tela inicial (assets/img/formas), tiradas da própria pele em massinha (src/mascote/cifrao-3d.js): valem até ela carregar ou sem WebGL.
   - <forma>.webp e <forma>-pisca.webp: as seis que voam em volta do globo, de olhos abertos e fechados.
   - corpo-<forma>-<cor>.webp: só o corpo, nas coordenadas do SVG do mascote; os olhos vivos vêm por cima (data-corpo em cifrao.js).
   Uso: python scripts/cifrao3d.py && node scripts/formas3d.js <pasta temporária> <pasta do playwright-core> (precisa do site em http://localhost:5174 e do Chrome). */
const fs = require('fs'), [, , PASTA, PW] = process.argv, { chromium } = require(PW);
const VOAM = [['moeda', '#FFC31F'], ['coracao', '#FF3D7F'], ['cadeado', '#8B5CF6'], ['estrela', '#00B8D9'], ['balao', '#16C47F'], ['seta', '#FF7A1A']];
const CORPOS = [['cifrao', '#FFFFFF'], ['moeda', '#FFC83D'], ['cifrao', '#FF5C8A'], ['mais', '#FFB86B'], ['seta', '#22D67A'], ['coracao', '#FF8A3D'], ['cifrao', '#19C2E6'], ['balao', '#F9A8D4'], ['cadeado', '#3DDC97'], ['coracao', '#FDE047']];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ bypassCSP: true, deviceScaleFactor: 2.6 }); p.on('pageerror', (e) => console.log(e.message)); await p.goto('http://localhost:5174/privacidade.html');
  const I = [...VOAM.flatMap(([f, c]) => [[f, f, c, 0, 0], [f + '-pisca', f, c, 1, 0]]), ...CORPOS.map(([f, c]) => [`corpo-${f}-${c.slice(1)}`, f, c, 0, 1])];
  await p.evaluate((I) => { document.body.innerHTML = I.map(([n, f, c, , so]) => `<span class="cifrao" id="${n}" data-frente data-sem-aviso data-forma="${f}"${so ? ' data-sem-olhos' : ''} style="display:block;position:relative;width:135px;height:135px;--cif-body:${c};--cif-eyes:#fff"></span>`).join(''); }, I);
  for (const s of ['comum/sonhos-3d.js', 'mascote/gestos.js', 'mascote/cifrao-3d.js', 'mascote/cifrao.js']) await p.addScriptTag({ url: 'http://localhost:5174/src/' + s });
  await p.waitForFunction((n) => document.querySelectorAll('.tres').length === n, I.length, { timeout: 20000 });
  const poe = () => p.evaluate((I) => I.forEach(([n, , , fecha]) => { const h = document.getElementById(n); h.setAttribute('data-scroll-suspended', ''); h.cifrao.visivel = true; h.cifrao.t3 = 0; h.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: { leftWink: fecha, rightWink: fecha } })); }), I); await poe(); await p.waitForTimeout(400); await poe(); await p.waitForTimeout(500);
  // o canvas cobre 1,5 vez a caixa: a imagem é o miolo
  for (const [n] of I) fs.writeFileSync(`${PASTA}/${n}.png`, Buffer.from(await p.evaluate((n) => { const c = document.getElementById(n).cifrao.c3, m = c.width / 6, l = c.width - 2 * m, d = document.createElement('canvas'); d.width = d.height = l; d.getContext('2d').drawImage(c, m, m, l, l, 0, 0, l, l); return d.toDataURL('image/png').split(',')[1]; }, n), 'base64'));
  await b.close(); fs.writeFileSync(`${PASTA}/webp.py`, `from PIL import Image\nfor n in ${JSON.stringify(I.map((x) => x[0]))}:\n    Image.open(r'${PASTA}/'+n+'.png').save(f'assets/img/formas/{n}.webp',quality=90,method=4)\n`); require('child_process').execSync(`python "${PASTA}/webp.py"`, { stdio: 'inherit' });
})();
