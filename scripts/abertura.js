/* Fotografa o primeiro quadro da abertura (o Cifrão em massinha no quadrado azul) em assets/img/abertura.png: é a imagem parada do começo e a da tela de carregamento dos dois apps.
   Uso: npx serve . -l 5173, node scripts/abertura.js <pasta do playwright-core> <chrome.exe>, e depois python scripts/icone-cifrao.py, que põe a imagem nas telas do iPhone e do Android. */
const pw = require(process.argv[2]);
(async () => {
  const b = await pw.chromium.launch({ executablePath: process.argv[3], args: ['--headless=new'], ignoreDefaultArgs: ['--headless=old'] }), p = await b.newPage({ viewport: { width: 640, height: 1366 }, deviceScaleFactor: 3, isMobile: true });
  await p.addInitScript(() => sessionStorage.setItem('fp:abertura', '1')); await p.goto('http://localhost:5173/index.html'); await p.waitForFunction(() => window.Cifrao && document.body.dataset.screen === 'app');
  await p.evaluate(async () => {
    abAbrir(true); const c = AB.cena; c.t0 = true; for (let i = 0; i < 200 && !c.cif.classList.contains('tres'); i++) await new Promise((f) => setTimeout(f, 50));
    window.abCifQuadro = () => true; await new Promise((f) => setTimeout(f, 300)); c.anda = true; if (c.im) c.im.remove(); c.janela.style.opacity = ''; abCifFundo(0, AB.cy - AB.R); const s = abCifPose(0, AB.cy - AB.R), k = s.tam / c.B; c.t = 0;
    c.corpo.style.transform = `translate(${s.x - c.B / 2}px, ${s.y - c.B * ABC_PE}px) rotate(${s.rot}deg) scale(${k})`; for (let i = 0; i < 4; i++) { c.cif.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: s.pose })); await new Promise((f) => setTimeout(f, 200)); } });
  const l = 180, png = await p.screenshot({ clip: { x: (640 - l) / 2, y: (1366 - l) / 2, width: l, height: l } });
  // só os cantos saem: o quadrado é o desta cena
  const url = await p.evaluate(async (d) => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const n = i.width, v = document.createElement('canvas'); v.width = v.height = n; const c = v.getContext('2d'); abcCaixa(c, 0, 0, n, n * .23); c.clip(); c.drawImage(i, 0, 0); return v.toDataURL('image/png'); }, png.toString('base64'));
  require('fs').writeFileSync('assets/img/abertura.png', Buffer.from(url.split(',')[1], 'base64')); await b.close();
})();
