/* As imagens da marca que só aparece nos prints (marcaNoPrint, no app das lojas): o Cifrão em massinha dentro de uma pílula também de massinha, no azul da marca.
   Um desenho para cada forma de câmera, no tamanho exato dela: ilha (14 Pro ao 17), ilhacurta (18 Pro), recortelargo (X ao 12), recorte (13, 14 e os "e") e rosto (furo redondo do Android).
   Cada forma tem dois arquivos: o azul oficial, inteiro, e o "Cor", sem o fundo: só a luz, a sombra, o Cifrão e o nome, para o celular pôr embaixo a cor do tema da pessoa (o corpo deixa passar um pouco dela na sombra: é o reflexo).
   Os cantos quem arredonda é quem mostra. Uso: node scripts/marca-print.js <pasta do playwright-core> (precisa do Chrome e do Python com Pillow) */
const fs = require('fs'), http = require('http'), path = require('path'), { execFileSync } = require('child_process'), { chromium } = require(process.argv[2]);
const NOME = fs.readFileSync('src/comum/ui.js', 'utf8').match(/<svg class="marca-w"[^>]*>([\s\S]*?)<\/svg>/)[1];
const TIPO = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css' }, POSE = { yaw: .15, rotation: .3, gazeX: .7, gazeY: -.2 };
const IOS = 'ios/App/App/Assets.xcassets/Marca', AND = 'android/app/src/main/res/drawable-nodpi/marca_print_';
// largura, altura; cantos; Cifrão: x e y do meio e tamanho (o canvas da pele; o corpo é metade); nome: x, y e largura; onde gravar
const P = {
  ilha: { l: 371 / 3, a: 106 / 3, r: '99px', c: [27, 23.8, 84], n: [53, 8.4, 57], em: [IOS + 'Ilha', AND + 'ilha'] },
  ilhacurta: { l: 280 / 3, a: 106 / 3, r: '99px', c: [22.6, 23.6, 78], n: [44.5, 10, 41.5], em: [IOS + 'IlhaCurta', AND + 'ilhacurta'] },
  recortelargo: { l: 199, a: 27, r: '0 0 18px 18px', c: [70, 16.9, 62], n: [89, 4.6, 48], em: [IOS + 'RecorteLargo', AND + 'recorte'] },
  recorte: { l: 150, a: 29, r: '0 0 18px 18px', c: [44, 18.2, 66], n: [64, 5.2, 51], em: [IOS + 'Recorte'] },
  rosto: { l: 40, a: 40, r: '99px', c: [19.4, 25, 74], em: [AND + 'rosto'] },
};
const massa = (r) => `<i style="inset:0;border-radius:${r};box-shadow:${r[0] === '0' ? '' : 'inset 0 2.2px 3px -.6px rgba(190,205,255,.75),'}inset 0 -3.4px 5px -1px rgba(5,10,95,.75),inset 2px 0 4px -1px rgba(160,180,255,.4),inset -2px 0 4px -1px rgba(5,10,95,.5)"></i>`;
const peca = (i, { l, a, r, c: [x, y, t], n }, cif) => `<div style="top:${i * 60}px;width:${l}px;height:${a}px;background:radial-gradient(${a * 1.5}px ${a}px at ${x + 1}px ${a * .55}px,#6f8dff 0,rgba(70,104,255,.75) 40%,transparent 100%),linear-gradient(90deg,transparent 45%,rgba(8,16,130,.5)),linear-gradient(180deg,#3a5cff 0,#2440fb 34%,#1428f5 62%,#0f1cc4 100%)">${massa(r)}`
  + `<img src="${cif}" style="left:${x - t / 2}px;top:${y - t / 2}px;width:${t}px;filter:drop-shadow(0 1.4px 1.8px rgba(3,8,90,.5)) drop-shadow(0 0 5px rgba(120,150,255,.35))">`
  + (n ? `<svg viewBox="546 293 901 302" style="left:${n[0]}px;top:${n[1]}px;width:${n[2]}px;color:#fff;filter:drop-shadow(0 .5px .7px rgba(2,6,80,.55))">${NOME}</svg>` : '') + '</div>';
// sem a cor: luz branca e sombra preta por cima do degradê que o celular pinta
const pecaCor = (i, { l, a, r, c: [x, y, t], n }, cif) => `<div style="top:${i * 60}px;width:${l}px;height:${a}px;background:radial-gradient(${a * 1.5}px ${a}px at ${x + 1}px ${a * .55}px,rgba(255,255,255,.26) 0,rgba(255,255,255,.1) 40%,transparent 100%),linear-gradient(90deg,transparent 45%,rgba(0,0,0,.24))"><i style="inset:0;border-radius:${r};box-shadow:${r[0] === '0' ? '' : 'inset 0 2.2px 3px -.6px rgba(255,255,255,.55),'}inset 0 -3.4px 5px -1px rgba(0,0,0,.42),inset 2px 0 4px -1px rgba(255,255,255,.25),inset -2px 0 4px -1px rgba(0,0,0,.28)"></i>`
  + `<img src="${cif}" style="left:${x - t / 2}px;top:${y - t / 2}px;width:${t}px;filter:drop-shadow(0 1.4px 1.8px rgba(0,0,0,.36))">`
  + (n ? `<svg viewBox="546 293 901 302" style="left:${n[0]}px;top:${n[1]}px;width:${n[2]}px;color:#fff;filter:drop-shadow(0 .5px .7px rgba(0,0,0,.4))">${NOME}</svg>` : '') + '</div>';
const servidor = http.createServer((q, r) => fs.readFile(path.join('.', decodeURIComponent(q.url.split('?')[0])), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TIPO[path.extname(q.url)] || 'application/octet-stream' }); r.end(d); })).listen(0, async () => {
  const U = 'http://localhost:' + servidor.address().port, b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ bypassCSP: true, deviceScaleFactor: 3 });
  await p.goto(U + '/privacidade.html');
  await p.evaluate(() => { document.body.innerHTML = '<span class="cifrao" id="c" data-frente data-sem-aviso data-forma="cifrao" style="display:block;position:relative;width:260px;height:260px;--cif-body:#fff;--cif-eyes:#0b1033"></span>'; });
  for (const s of ['comum/sonhos-3d.js', 'mascote/gestos.js', 'mascote/cifrao-3d.js', 'mascote/cifrao.js']) await p.addScriptTag({ url: U + '/src/' + s });
  await p.waitForSelector('.tres', { state: 'attached', timeout: 20000 });
  for (let i = 0; i < 3; i++) { await p.evaluate((d) => { const h = document.getElementById('c'); h.setAttribute('data-scroll-suspended', ''); h.cifrao.visivel = true; h.cifrao.t3 = 0; h.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: d })); }, POSE); await p.waitForTimeout(450); }
  const cif = await p.evaluate(() => document.getElementById('c').cifrao.c3.toDataURL('image/png'));
  // o mesmo Cifrão, no mesmo instante, com a sombra virando transparência: cinza do corpo = quanto da cor de trás aparece (os olhos ficam)
  const cifCor = await p.evaluate(() => { const c = document.getElementById('c').cifrao.c3, k = Object.assign(document.createElement('canvas'), { width: c.width, height: c.height }), x = k.getContext('2d'); x.drawImage(c, 0, 0); const d = x.getImageData(0, 0, k.width, k.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) { const l = p[i] / 255; if (l > .34) { p[i + 3] *= 1 - (1 - l) * .62; p[i] = p[i + 1] = p[i + 2] = 255; } } x.putImageData(d, 0, 0); return k.toDataURL('image/png'); }); await p.close();
  const q = await b.newPage({ deviceScaleFactor: 6 }); await q.setContent('<style>body{margin:0}div{overflow:hidden}div,img,svg,i{position:absolute}</style>' + Object.values(P).map((o, i) => peca(i, o, cif)).join('')); await q.waitForTimeout(300);
  const feitas = [], CSS = '<style>body{margin:0}div{overflow:hidden}div,img,svg,i{position:absolute}</style>';
  for (const cor of [false, true]) { let i = 0; if (cor) { await q.setContent(CSS + Object.values(P).map((o, j) => pecaCor(j, o, cifCor)).join('')); await q.waitForTimeout(300); }
  for (const [k, o] of Object.entries(P)) { const f = await q.screenshot({ omitBackground: cor, clip: { x: 0, y: 60 * i++, width: o.l, height: o.a } }); for (const e0 of o.em) {
    const ios = e0.startsWith(IOS), e = e0 + (cor ? (ios ? 'Cor' : '_cor') : ''), arq = ios ? `${e}.imageset/${k}.png` : e + '.png'; fs.mkdirSync(path.dirname(arq), { recursive: true }); fs.writeFileSync(arq, f); feitas.push(arq);
    if (ios) fs.writeFileSync(path.dirname(arq) + '/Contents.json', JSON.stringify({ images: [{ filename: k + '.png', idiom: 'universal', scale: '3x' }], info: { author: 'xcode', version: 1 } }, null, 2) + '\n');
  } } }
  // desenhadas no dobro e reduzidas ao tamanho de um iPhone 3x: o traço do nome sai mais liso
  await b.close(); servidor.close(); execFileSync('python', ['-c', 'import sys\nfrom PIL import Image\nfor f in sys.argv[1:]:\n i=Image.open(f); i=i.convert("RGBA" if "Cor." in f or "_cor." in f else "RGB"); i.resize((round(i.width/2),round(i.height/2)),Image.LANCZOS).save(f,optimize=True)', ...feitas]); process.exit(0);
});
