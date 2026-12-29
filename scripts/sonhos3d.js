/* Imagens dos sonhos (assets/img/o3/<tipo>.webp), tiradas do próprio 3D do app (src/comum/sonhos-3d.js) para a foto e o objeto vivo serem iguais.
   Rode de novo ao mudar um objeto, material ou a luz, e troque a linha WD_O3 de src/app/widgets-inicio.js pela que sai no fim.
   Uso: node scripts/sonhos3d.js <pasta do playwright-core> [endereço do site, padrão http://localhost:5173] (precisa do site no ar, da internet e do Chrome). */
const fs = require('fs'), path = require('path'), [, , PW, SITE = 'http://localhost:5173'] = process.argv, { chromium } = require(PW), SAI = path.join(__dirname, '../assets/img/o3');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ bypassCSP: true }); await p.goto(SITE + '/privacidade.html');
  for (const s of ['comum/sonhos-3d', 'mascote/gestos', 'mascote/cifrao']) await p.addScriptTag({ url: `${SITE}/src/${s}.js` }); // o mascote traz o contorno do Cifrão (o3Marca)
  const R = await p.evaluate(async () => {
    const tipos = Object.keys(O3_OBJ), LADO = 720; await o3Biblioteca(); o3Criar(); const { renderer: r, scene, camera } = O3, M = O3.M, sai = {};
    r.setPixelRatio(1); r.setSize(LADO * 2, LADO * 2, false); camera.aspect = 1; camera.zoom = 1; camera.updateProjectionMatrix();
    for (const t of tipos) {
      const o = o3Montar(t, M); if (o.userData.entra) o.userData.entra(1, 0); scene.add(o); r.render(scene, camera);
      const c = Object.assign(document.createElement('canvas'), { width: LADO, height: LADO }), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(r.domElement, 0, 0, LADO, LADO); scene.remove(o);
      const N = 100, m = Object.assign(document.createElement('canvas'), { width: N, height: N }), y = m.getContext('2d'); y.drawImage(c, 0, 0, N, N); const d = y.getImageData(0, 0, N, N).data, L = [], C = [];
      for (let i = 0; i < N; i++) { let l = 0, k = 0; for (let j = 0; j < N; j++) { l += d[(i * N + j) * 4 + 3] > 110; k += d[(j * N + i) * 4 + 3] > 110; } if (l > 2) L.push(i); if (k > 2) C.push(i); }
      sai[t] = [c.toDataURL('image/webp', .9).split(',')[1], [C[0], L[0], C[C.length - 1] + 1, L[L.length - 1] + 1]];
    }
    return sai;
  });
  for (const t in R) fs.writeFileSync(`${SAI}/${t}.webp`, Buffer.from(R[t][0], 'base64'));
  console.log('const WD_O3 = { ' + Object.keys(R).sort().map((t) => `${/-/.test(t) ? `'${t}'` : t}: [${R[t][1].join(', ')}]`).join(', ') + ' };'); await b.close();
})();
