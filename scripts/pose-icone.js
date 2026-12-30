/* O Cifrão em massinha na pose do ícone do app (30/12/2026, escolha do Nathan): tombado para a direita, o olho esquerdo aberto e o direito piscando num sorriso.
   Usada pelo ícone (icone-cifrao.js) e pela marca dos prints (marca-print.js). O corpo é o nosso, sem deformar nada (pedido dele): muda só a inclinação e o rosto. Devolve um PNG (data URL) quadrado, transparente. */
const fs = require('fs'), http = require('http'), path = require('path');
const TIPO = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css' };
const POSE = { rotation: .23, eyeTilt: -.05, rightWink: 1, gazeX: .032, gazeY: -.028, leftEyeScaleY: 1.03 };
module.exports = (navegador, lado = 2400) => new Promise((ok, erro) => {
  const servidor = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); fs.readFile(path.join('.', u), (e, d) => {
    r.writeHead(e ? 404 : 200, { 'content-type': TIPO[path.extname(u)] || 'application/octet-stream' });
    r.end(u.endsWith('cifrao-3d.js') ? d.toString().replace(/\b1200\b/g, String(lado)).replace('R1 = 44 *', 'R1 = 57 *').replace('e.so ? .5 :', 'e.so ? .58 :').replace('Math.PI * .84 * R1', 'Math.PI * .7 * R1').replace('Math.PI * .92 -', 'Math.PI * .85 -') : d); // o app para em 1200 pontos; aqui o desenho sai no tamanho pedido. O arco da piscada fica mais aberto: ampliado, o do app faz um calombo em cada ponta
  }); }).listen(0, async () => {
    try {
      const U = 'http://localhost:' + servidor.address().port, p = await navegador.newPage({ bypassCSP: true, deviceScaleFactor: 1 });
      await p.goto(U + '/privacidade.html');
      await p.evaluate((s) => { document.body.innerHTML = `<span class="cifrao" id="c" data-frente data-sem-aviso data-forma="cifrao" style="display:block;position:relative;width:${s}px;height:${s}px;--cif-body:#fff;--cif-eyes:#0b1033"></span>`; }, lado / 1.5);
      for (const s of ['comum/sonhos-3d.js', 'mascote/gestos.js', 'mascote/cifrao-3d.js', 'mascote/cifrao.js']) await p.addScriptTag({ url: U + '/src/' + s });
      await p.waitForSelector('.tres', { state: 'attached', timeout: 30000 });
      for (let i = 0; i < 3; i++) {
        await p.evaluate((d) => {
          const h = document.getElementById('c'), a = h.cifrao; h.setAttribute('data-scroll-suspended', ''); a.visivel = true; a.t3 = 0; h.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: d }));
          const e = a.olho3.right; e.cx += 12; e.oy -= 30; e.k *= 1.07; e.rot -= .12; // a piscada do ícone é um pouco maior e mais alta no rosto
        }, POSE); await p.waitForTimeout(500);
      }
      const r = await p.evaluate(() => document.getElementById('c').cifrao.c3.toDataURL('image/png'));
      await p.close(); servidor.close(); ok(r);
    } catch (e) { servidor.close(); erro(e); }
  });
});
