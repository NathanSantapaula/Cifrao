/* As imagens da marca que só aparece nos prints (marcaNoPrint, no app das lojas): o Cifrão em massinha dentro de uma pílula também de massinha, no azul da marca, na pose do ícone do app (pose-icone.js): tombado para a direita, na direção do nome, para ler da esquerda para a direita (pedido do Nathan).
   Um desenho para cada forma de câmera, no tamanho exato dela: ilha (14 Pro ao 17), ilhacurta (18 Pro), recortelargo (X ao 12), recorte (13, 14 e os "e") e rosto (furo redondo do Android).
   Cada forma tem dois arquivos: o azul oficial, inteiro, e o "Cor", sem o fundo: só a luz, a sombra, o Cifrão e o nome, para o celular pôr embaixo a cor do tema da pessoa (o corpo deixa passar um pouco dela na sombra: é o reflexo).
   Os cantos quem arredonda é quem mostra. Uso: node scripts/marca-print.js <pasta do playwright-core> (precisa do Chrome e do Python com Pillow) */
const fs = require('fs'), path = require('path'), pose = require('./pose-icone.js'), { execFileSync } = require('child_process'), { chromium } = require(process.argv[2]);
const NOME = fs.readFileSync('src/comum/ui.js', 'utf8').match(/<svg class="marca-w"[^>]*>([\s\S]*?)<\/svg>/)[1];
const IOS = 'ios/App/App/Assets.xcassets/Marca', AND = 'android/app/src/main/res/drawable-nodpi/marca_print_';
// largura, altura; cantos; o ícone do app dentro da marca: x, y e tamanho; nome: x, y e largura; onde gravar
const P = {
  ilha: { l: 371 / 3, a: 106 / 3, r: '99px', i: [6.5, -1, 38], n: [53, 8.4, 57], em: [IOS + 'Ilha', AND + 'ilha'] },
  ilhacurta: { l: 280 / 3, a: 106 / 3, r: '99px', i: [1.8, -.7, 37], n: [44.5, 10, 41.5], em: [IOS + 'IlhaCurta', AND + 'ilhacurta'] },
  recortelargo: { l: 199, a: 27, r: '0 0 18px 18px', i: [54.5, -1.2, 29], n: [89, 4.6, 48], em: [IOS + 'RecorteLargo', AND + 'recorte'] },
  recorte: { l: 150, a: 29, r: '0 0 18px 18px', i: [27.8, -1.2, 31], n: [64, 5.2, 51], em: [IOS + 'Recorte'] },
  rosto: { l: 40, a: 40, r: '99px', i: [-.6, 3.6, 34], em: [AND + 'rosto'] },
};
const massa = (r) => `<i style="inset:0;border-radius:${r};box-shadow:${r[0] === '0' ? '' : 'inset 0 2.2px 3px -.6px rgba(190,205,255,.75),'}inset 0 -3.4px 5px -1px rgba(5,10,95,.75),inset 2px 0 4px -1px rgba(160,180,255,.4),inset -2px 0 4px -1px rgba(5,10,95,.5)"></i>`;
// onde ele fica num quadrado de 1000 por 1000: x, y e lado do desenho
const LUGAR = [-441, -377, 2010];
// os dois traços da piscada, no mesmo quadrado, antes de girar com ele: cápsulas mais grossas na ponta de fora, de (x1, y1) com raio r1 a (x2, y2) com raio r2
const TRACOS = [[786, 96, 22, 773, 151, 14], [893, 144, 25, 841, 182, 17]].map(([x1, y1, r1, x2, y2, r2]) => { const a = Math.atan2(y2 - y1, x2 - x1), b = Math.acos((r1 - r2) / Math.hypot(x2 - x1, y2 - y1)), p = (x, y, r, t) => `${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}`;
  return `<path d="M${p(x1, y1, r1, a + b)}A${r1} ${r1} 0 1 1 ${p(x1, y1, r1, a - b)}L${p(x2, y2, r2, a - b)}A${r2} ${r2} 0 0 1 ${p(x2, y2, r2, a + b)}Z"/>`; }).join('');
const noIcone = (x, y, k) => `left:${x + LUGAR[0] * k / 1000}px;top:${y + LUGAR[1] * k / 1000}px;width:${LUGAR[2] * k / 1000}px;`;
const tracos = (x, y, k, cor) => `<svg viewBox="0 0 1000 1000" style="left:${x}px;top:${y}px;width:${k}px;height:${k}px;overflow:visible"><g transform="rotate(24 564 628)" fill="${cor}">${TRACOS}</g></svg>`;
const peca = (i, { l, a, r, i: [ix, iy, k], n }, cif, x = ix + .532 * k) => `<div style="top:${i * 60}px;width:${l}px;height:${a}px;background:radial-gradient(${a * 1.5}px ${a}px at ${x + 1}px ${a * .55}px,#6f8dff 0,rgba(70,104,255,.75) 40%,transparent 100%),linear-gradient(90deg,transparent 45%,rgba(8,16,130,.5)),linear-gradient(180deg,#3a5cff 0,#2440fb 34%,#1428f5 62%,#0f1cc4 100%)">${massa(r)}`
  + `<img src="${cif}" style="${noIcone(ix, iy, k)}filter:drop-shadow(0 1.4px 1.8px rgba(3,8,90,.5)) drop-shadow(0 0 5px rgba(120,150,255,.35))">` + tracos(ix, iy, k, '#c3d0ff')
  + (n ? `<svg viewBox="546 293 901 302" style="left:${n[0]}px;top:${n[1]}px;width:${n[2]}px;color:#fff;filter:drop-shadow(0 .5px .7px rgba(2,6,80,.55))">${NOME}</svg>` : '') + '</div>';
// sem a cor: luz branca e sombra preta por cima do degradê que o celular pinta
const pecaCor = (i, { l, a, r, i: [ix, iy, k], n }, cif, x = ix + .532 * k) => `<div style="top:${i * 60}px;width:${l}px;height:${a}px;background:radial-gradient(${a * 1.5}px ${a}px at ${x + 1}px ${a * .55}px,rgba(255,255,255,.26) 0,rgba(255,255,255,.1) 40%,transparent 100%),linear-gradient(90deg,transparent 45%,rgba(0,0,0,.24))"><i style="inset:0;border-radius:${r};box-shadow:${r[0] === '0' ? '' : 'inset 0 2.2px 3px -.6px rgba(255,255,255,.55),'}inset 0 -3.4px 5px -1px rgba(0,0,0,.42),inset 2px 0 4px -1px rgba(255,255,255,.25),inset -2px 0 4px -1px rgba(0,0,0,.28)"></i>`
  + `<img src="${cif}" style="${noIcone(ix, iy, k)}filter:drop-shadow(0 1.4px 1.8px rgba(0,0,0,.36))">` + tracos(ix, iy, k, 'rgba(255,255,255,.82)')
  + (n ? `<svg viewBox="546 293 901 302" style="left:${n[0]}px;top:${n[1]}px;width:${n[2]}px;color:#fff;filter:drop-shadow(0 .5px .7px rgba(0,0,0,.4))">${NOME}</svg>` : '') + '</div>';
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist'] }), cif = await pose(b), p = await b.newPage();
  // o mesmo Cifrão, no mesmo instante, com a sombra virando transparência: cinza do corpo = quanto da cor de trás aparece (os olhos ficam)
  const cifCor = await p.evaluate(async (u) => { const c = new Image(); c.src = u; await c.decode(); const k = Object.assign(document.createElement('canvas'), { width: c.width, height: c.height }), x = k.getContext('2d'); x.drawImage(c, 0, 0); const d = x.getImageData(0, 0, k.width, k.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) { const l = p[i] / 255; if (l > .34) { p[i + 3] *= 1 - (1 - l) * .62; p[i] = p[i + 1] = p[i + 2] = 255; } } x.putImageData(d, 0, 0); return k.toDataURL('image/png'); }, cif); await p.close();
  const q = await b.newPage({ deviceScaleFactor: 6 }); await q.setContent('<style>body{margin:0}div{overflow:hidden}div,img,svg,i{position:absolute}</style>' + Object.values(P).map((o, i) => peca(i, o, cif)).join('')); await q.waitForTimeout(300);
  const feitas = [], CSS = '<style>body{margin:0}div{overflow:hidden}div,img,svg,i{position:absolute}</style>';
  for (const cor of [false, true]) { let i = 0; if (cor) { await q.setContent(CSS + Object.values(P).map((o, j) => pecaCor(j, o, cifCor)).join('')); await q.waitForTimeout(300); }
  for (const [k, o] of Object.entries(P)) { const f = await q.screenshot({ omitBackground: cor, clip: { x: 0, y: 60 * i++, width: o.l, height: o.a } }); for (const e0 of o.em) {
    const ios = e0.startsWith(IOS), e = e0 + (cor ? (ios ? 'Cor' : '_cor') : ''), arq = ios ? `${e}.imageset/${k}.png` : e + '.png'; fs.mkdirSync(path.dirname(arq), { recursive: true }); fs.writeFileSync(arq, f); feitas.push(arq);
    if (ios) fs.writeFileSync(path.dirname(arq) + '/Contents.json', JSON.stringify({ images: [{ filename: k + '.png', idiom: 'universal', scale: '3x' }], info: { author: 'xcode', version: 1 } }, null, 2) + '\n');
  } } }
  // desenhadas no dobro e reduzidas ao tamanho de um iPhone 3x: o traço do nome sai mais liso
  await b.close(); execFileSync('python', ['-c', 'import sys\nfrom PIL import Image\nfor f in sys.argv[1:]:\n i=Image.open(f); i=i.convert("RGBA" if "Cor." in f or "_cor." in f else "RGB"); i.resize((round(i.width/2),round(i.height/2)),Image.LANCZOS).save(f,optimize=True)', ...feitas]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
