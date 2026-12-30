/* O cartão de banco, refeito (25/12/2026, pedido do Nathan: o padrão bonito de verdade e só acabamentos que existem).
   A frente inteira é pintada num canvas com luz calculada ponto a ponto (ccrPinta): material, relevo da arte, chip, logo, bandeira e nome;
   vira uma imagem guardada por visual (CCR.img) e usada em todo lugar por data-ccr. Assim o Safari não perde máscara nenhuma quando o cartão gira.
   O que a pessoa escolhe fica em S.profile.cartaoEstilo[banco] = { mt: material, c: cor, a: arte, h: chip, b: bandeira, n: nome gravado }.
   O m antigo (black, holo, carbono...) é lido como o visual novo mais parecido (CCR_ANTIGO). */
'use strict';

const CCR_MAT = [['mate', 'Fosco'], ['aco', 'Metal'], ['perola', 'Perolado'], ['cristal', 'Transparente']]; // só acabamentos que existem num cartão de verdade
const CCR_CORES = [['#101114', 'Preto'], ['#3B3F47', 'Grafite'], ['#0F1F4D', 'Azul-noite'], ['#0E3B2E', 'Verde-garrafa'], ['#5A1226', 'Vinho'], ['#C9A255', 'Ouro'], ['#D3A08F', 'Rosé'], ['#CBBB9F', 'Areia'], ['#BFC4CB', 'Prata'], ['#ECEEF2', 'Branco']];
const CCR_ARTE = [['simbolo', 'Símbolo do banco'], ['liso', 'Liso'], ['curvas', 'Curvas'], ['cedula', 'Cédula'], ['cifrao', 'Cifrão'], ['ceu', 'Órion', 'c-ceu'], ['facetas', 'Lapidado', 'c-facetas']];
const CCR_CHIP = [['prata', 'Prata'], ['ouro', 'Dourado'], ['preto', 'Preto']];
const CCR_ANTIGO = { black: ['mate', '#101114', 'simbolo'], metal: ['aco', '#BFC4CB', 'liso'], carbono: ['mate', '#101114', 'curvas'], vidro: ['cristal'], holo: ['perola', '#ECEEF2', 'curvas'],
  fosco: ['mate', '#101114', 'liso'], ouro: ['aco', '#C9A255', 'liso'], platina: ['aco', '#ECEEF2', 'liso'], aurora: ['perola', '#3B3F47', 'simbolo'] };
// usado também na tela do Open Finance (importar.js)
const CC_CHIP = '<svg class="bas-cr-chip" viewBox="0 0 40 30" aria-hidden="true"><path d="M0 9.5h12M0 20.5h12M28 9.5h12M28 20.5h12M20 0v6M20 24v6M12 6h16v18H12z"/></svg>';
const CCR_GUARDA = 'cifrao-cartoes-9'; // imagens prontas guardadas no aparelho; mudou o desenho, mude o número
const CCR = { img: new Map(), logo: new Map(), fila: [], roda: false, aba: 'prontos' };

const ccrRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const ccrLum = (h) => { const [r, g, b] = ccrRgb(h); return .299 * r + .587 * g + .114 * b; };
const ccrTinta = (h) => ccrLum(h) > .62 ? '#14161B' : '#FFFFFF'; // logo e letras: escuras só no cartão claro
const ccrQuente = (h) => { const [r, , b] = ccrRgb(h); return r - b > .18 && ccrLum(h) > .45; };

function basCcEstilo(k) {
  const e = ((S.profile && S.profile.cartaoEstilo) || {})[k] || {}, i = instDe(k) || [k, k, '#333333', '#fff'], hex = (v) => /^#[0-9a-f]{6}$/i.test(v || '');
  const v = !e.mt && CCR_ANTIGO[e.m] || [], tem = (L, x, p) => L.some((y) => y[0] === x) ? x : p;
  const c = hex(e.c) && (e.mt || !v[1]) ? e.c : v[1] || i[2], h = tem(CCR_CHIP, e.h, ccrQuente(c) ? 'ouro' : 'prata');
  // na cor do próprio banco, a logo usa a cor dela (o BB é azul no amarelo); em outra cor, branca ou escura, a que dá leitura
  const ink = c.toLowerCase() === i[2].toLowerCase() && hex(i[3]) && Math.abs(ccrLum(i[3]) - ccrLum(c)) > .3 ? i[3] : ccrTinta(c);
  const st = { k, mt: tem(CCR_MAT, e.mt || v[0], 'mate'), c, a: tem(CCR_ARTE, e.a || v[2], 'simbolo'), h, b: basBand(k), n: String(e.n || '').slice(0, 22), ink, banco: i[2] };
  return st;
}
const ccrChave = (st, tipo) => [tipo, st.k, st.mt, st.c, st.a, st.h, st.b, st.n].join('|');
// atributos de quem mostra o cartão: tipo 'c' = completo, 'm' = miniatura
function ccrAttr(st, tipo, vivo = 1) {
  const q = ccrChave(st, tipo), u = CCR.img.get(q); if (!u) ccrPede(q, st, tipo);
  return `data-ccr="${esc(q)}"${vivo ? ` data-ccr-k="${esc(st.k)}" data-ccr-t="${tipo}"` : ''}${st.mt === 'cristal' ? ' data-cristal' : ''} style="--cb:${st.c};--cf:${st.ink};--ci:${st.ink}${u ? `;background-image:url(${u})` : ''}"`;
}
// o cartão em pé: é o deitado girado 90°, como na mão
const basCartaoFace = (k) => { const st = basCcEstilo(k); return `<span class="bas-cc-c bas-cc-mini bas-cr ccr" style="--cb:${st.c}" aria-hidden="true"><span class="bas-cr-in" ${ccrAttr(st, 'c')}></span></span>`; };

/* ---- fila: um cartão por quadro, para a tela não parar ---- */
function ccrPede(q, st, tipo) {
  if (CCR.fila.some((x) => x.q === q)) return; CCR.fila[tipo === 'm' ? 'push' : 'splice'](...(tipo === 'm' ? [{ q, st, tipo }] : [Math.min(1, CCR.fila.length), 0, { q, st, tipo }])); // o cartão grande passa na frente das miniaturas
  if (CCR.roda) return; CCR.roda = true;
  const passo = async () => {
    const it = CCR.fila[0]; if (!it) { CCR.roda = false; return; }
    try { const g = window.caches ? await caches.open(CCR_GUARDA).catch(() => null) : null, end = `/ccr/${encodeURIComponent(it.q)}`, ja = g && await g.match(end); let b = ja && await ja.blob();
      if (!b) { const cv = await ccrPinta(it.st, it.tipo === 'm' ? 300 : 880, await ccrLogo(it.st.k)); b = await new Promise((r) => cv.toBlob(r, it.st.mt === 'cristal' ? 'image/png' : 'image/jpeg', .93)); if (g && b && it.tipo !== 'm') g.put(end, new Response(b)).catch(() => {}); }
      if (b) CCR.img.set(it.q, URL.createObjectURL(b)); } catch (e) { /* sem canvas: fica a cor do banco, do CSS */ }
    CCR.fila.shift(); const u = CCR.img.get(it.q);
    if (u) document.querySelectorAll('[data-ccr]').forEach((x) => { if (x.dataset.ccr === it.q) x.style.backgroundImage = `url(${u})`; });
    if (CCR.img.size > 90) { const usados = new Set([...document.querySelectorAll('[data-ccr]')].map((x) => x.dataset.ccr)); for (const [kk, uu] of CCR.img) if (!usados.has(kk) && CCR.img.size > 60) { URL.revokeObjectURL(uu); CCR.img.delete(kk); } }
    setTimeout(passo, 0);
  };
  setTimeout(passo, 0);
}
function ccrLogo(k) {
  if (!CCR.logo.has(k)) CCR.logo.set(k, new Promise((ok) => { const m = new Image(); m.onload = () => ok(m); m.onerror = () => ok(null); m.src = `assets/img/inst/relevo/${k}.webp?v=${CCR_GUARDA.split('-')[2]}`; }));
  return CCR.logo.get(k);
}

/* ---- a pintura: a conta da luz (cartoes-luz.js) roda num Worker, para a tela não parar; sem Worker, aqui mesmo ---- */
function ccrNoOutro(d) {
  if (CCR.wk === undefined) try { const w = CCR.wk = new Worker(document.querySelector('script[src*="cartoes-luz"]').src); CCR.esp = new Map(); w.onmessage = (e) => { const f = CCR.esp.get(e.data.id); CCR.esp.delete(e.data.id); if (f) f.ok(e.data.D); }; w.onerror = () => { CCR.wk = null; CCR.esp.forEach((f) => f.ok(ccrLuz(f.d))); CCR.esp.clear(); }; } catch (e) { CCR.wk = null; }
  if (!CCR.wk) return Promise.resolve(ccrLuz(d));
  return new Promise((ok) => { const id = CCR.n = (CCR.n || 0) + 1; CCR.esp.set(id, { ok, d }); CCR.wk.postMessage(Object.assign({ id }, d)); });
}
const ccrTela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// logo do banco numa caixa (cx, cy, w, h), na cor pedida; sem imagem, a sigla
function ccrMarca(x, m, sigla, cx, cy, w, h, cor) {
  if (!m) { x.save(); x.fillStyle = cor; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${h}px Inter, -apple-system, sans-serif`; const lw = x.measureText(sigla).width; if (lw > w) x.font = `800 ${h * w / lw}px Inter, -apple-system, sans-serif`; x.fillText(sigla, cx, cy); x.restore(); return; }
  const e = Math.min(w / m.naturalWidth, h / m.naturalHeight), lw = Math.max(1, Math.round(m.naturalWidth * e)), lh = Math.max(1, Math.round(m.naturalHeight * e));
  const t = ccrTela(lw, lh), y = t.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(m, 0, 0, lw, lh); y.globalCompositeOperation = 'source-in'; y.fillStyle = cor; y.fillRect(0, 0, lw, lh); x.drawImage(t, cx - lw / 2, cy - lh / 2);
}
// (o símbolo do banco em relevo foi escolhido pelo Nathan em 25/12/2026: não trocar por verniz nem por letra gigante)
// a arte em alturas: branco = para cima, preto = gravado; cinza médio = a superfície
function ccrArte(st, W, H, logo, sigla) {
  const c = ccrTela(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#808080'; x.fillRect(0, 0, W, H); const u = W / 880;
  if (st.a === 'simbolo') { x.save(); if (st.k === 'xp') ccrMarca(x, logo, sigla, W - 56 * u - H * .35, H * .44, H * .7, H * .7, '#c4c4c4'); else { x.translate(W * .735, H * .5); x.rotate(-.12); ccrMarca(x, logo, sigla, 0, 0, W * .74, H * 1.12, '#c4c4c4'); } /* o quadrado da XP aparece inteiro, acima da bandeira e alinhado com ela */ x.restore(); }
  else if (st.a === 'curvas') { // curvas de nível, como num mapa
    x.lineWidth = 1.7 * u; x.strokeStyle = '#4a4a4a'; x.lineJoin = 'round';
    for (let i = 0; i < 26; i++) { x.beginPath(); for (let k = 0; k <= 120; k++) { const t = k / 120 * Math.PI * 2, r = (24 + i * 27) * u, g = 12 * (1 - Math.exp(-i / 12)) /* o giro diminui para fora: com ele constante, as linhas de fora se cruzavam */; const f = r * (1 + .17 * Math.sin(t * 2 + g * .13 + .6) + .1 * Math.sin(t * 3 - g * .17) + .05 * Math.sin(t * 5 + g * .3)); x[k ? 'lineTo' : 'moveTo'](W * .78 + Math.cos(t) * f * 1.25, H * .36 + Math.sin(t) * f); } x.closePath(); x.stroke(); } }
  else if (st.a === 'cedula') { // rosácea de papel-moeda
    x.lineWidth = 1.15 * u; x.strokeStyle = '#505050';
    [[.8, .5, 250, 34, 9, .2], [.8, .5, 128, 22, 12, .24]].forEach(([cx, cy, R, n, p, amp]) => { for (let j = 0; j < n; j++) { x.beginPath(); for (let k = 0; k <= 240; k++) { const t = k / 240 * Math.PI * 2, r = R * u * (.74 + amp * Math.cos(p * t + j / n * Math.PI * 2)); x[k ? 'lineTo' : 'moveTo'](W * cx + Math.cos(t) * r, H * cy + Math.sin(t) * r); } x.stroke(); } });
    x.strokeStyle = '#606060'; for (let j = 0; j < 9; j++) { x.beginPath(); for (let k = 0; k <= 200; k++) { const z = W * (.3 + k / 200 * .7); x[k ? 'lineTo' : 'moveTo'](z, H * .5 + Math.sin(z / W * Math.PI * 7 + j * .35) * (34 + j * 5) * u); } x.stroke(); } }
  else if (st.a === 'cifrao') { x.save(); const e = H * 1.02 / 1000; x.translate(W * .735 - 500 * e, H * .53 - 510 * e); x.scale(e, e); const F = window.Cifrao && Cifrao.contorno; if (F) { x.fillStyle = '#c8c8c8'; x.fill(new Path2D(F.d)); const o = F.olho; x.fillStyle = '#585858'; [[o[0], o[1]], [o[2], o[3]]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 27, 47, (o[4] || 0) * Math.PI / 180, 0, 7); x.fill(); }); } x.restore(); }
  else if (st.a === 'ceu') { const C = BAS_CEU[2], px = (p) => [W * .5 + p[0] / 100 * W * .44, H * .06 + p[1] / 100 * H * .88], R = ccrSorte(71);
    for (let i = 0; i < 150; i++) { x.fillStyle = `rgba(230,230,230,${.25 + R() * .5})`; x.beginPath(); x.arc(R() * W, R() * H, (.7 + R() * 1.5) * u, 0, 7); x.fill(); }
    x.strokeStyle = '#a8a8a8'; x.lineWidth = 1.8 * u; C.l.forEach(([a, b]) => { x.beginPath(); x.moveTo(...px(C.e[a])); x.lineTo(...px(C.e[b])); x.stroke(); });
    C.e.forEach((p) => { const [a, b] = px(p), r = p[2] * 5.2 * u; x.fillStyle = '#ffffff'; x.beginPath(); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? r * .36 : r; x[i ? 'lineTo' : 'moveTo'](a + Math.cos(t) * q, b + Math.sin(t) * q); } x.fill(); }); }
  const d = x.getImageData(0, 0, W, H).data, a = new Float32Array(W * H); for (let i = 0; i < a.length; i++) a[i] = (d[i * 4] - 128) / 127; return a;
}
// lapidado: triângulos planos, cada um com a sua inclinação
function ccrFacetas(W, H) {
  const nx = 7, ny = 5, R = ccrSorte(29), P = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) P.push([(i + (i > 0 && i < nx ? (R() - .5) * .78 : 0)) / nx * W, (j + (j > 0 && j < ny ? (R() - .5) * .78 : 0)) / ny * H]);
  const c = ccrTela(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#808080'; x.fillRect(0, 0, W, H);
  const tri = (a, b, d) => { x.fillStyle = `rgb(${Math.round(60 + R() * 136)},${Math.round(60 + R() * 136)},0)`; x.strokeStyle = x.fillStyle; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.lineTo(...d); x.closePath(); x.fill(); x.lineWidth = 1; x.stroke(); };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = P[j * (nx + 1) + i], b = P[j * (nx + 1) + i + 1], d = P[(j + 1) * (nx + 1) + i], e = P[(j + 1) * (nx + 1) + i + 1]; if ((i + j) % 2) { tri(a, b, d); tri(b, e, d); } else { tri(a, b, e); tri(a, e, d); } }
  return x.getImageData(0, 0, W, H).data;
}
async function ccrPinta(st, W, logo) {
  const H = Math.round(W / 1.586), u = W / 880, i0 = instDe(st.k) || [], sigla = i0[4] || '', c = ccrTela(W, H), x = c.getContext('2d');
  const D = await ccrNoOutro({ W, H, mt: st.mt, cor: ccrRgb(st.c), lum: ccrLum(st.c), a: st.a, folha: { prata: [.9, .92, .95], ouro: [.95, .78, .44], preto: [.03, .03, .04] }[st.h], cru: ccrArte(st, W, H, logo, sigla), F: st.a === 'facetas' ? ccrFacetas(W, H) : null });
  const im = x.createImageData(W, H); im.data.set(D);
  x.putImageData(im, 0, 0);

  const ink = st.ink, esInk = ink === '#FFFFFF' || ccrLum(ink) > .6;
  // o que é impresso ganha 1 px de sombra ou de luz embaixo, como tinta com relevo
  const dupla = (f) => { x.save(); x.globalAlpha = esInk ? .28 : .35; x.translate(0, 1.4 * u); f(esInk ? '#000000' : '#ffffff'); x.restore(); x.save(); x.globalAlpha = .96; f(ink); x.restore(); };
  if (i0[0] && st.k !== 'outra') { const pr = logo ? logo.naturalWidth / logo.naturalHeight : 2, lh = (st.k === 'xp' ? 92 : pr < 1.25 ? 76 : 62) * u, lw = logo ? Math.min(210 * u, lh * pr) : 150 * u; dupla((cor) => ccrMarca(x, logo, sigla, 58 * u + lw / 2, 52 * u + lh / 2, lw, lh, cor)); } // a marca da XP é o quadrado inteiro, com as letras vazadas
  ccrChip(x, 58 * u, 208 * u, 104 * u, 78 * u, st.h, u);
  dupla((cor) => { x.strokeStyle = cor; x.lineCap = 'round'; x.lineWidth = 4.4 * u; [13, 23, 33, 43].forEach((r) => { x.beginPath(); x.arc(178 * u, 247 * u, r * u, -.62, .62); x.stroke(); }); });
  if (st.n) dupla((cor) => { x.fillStyle = cor; x.font = `500 ${27 * u}px Inter, -apple-system, sans-serif`; if ('letterSpacing' in x) x.letterSpacing = `${1.6 * u}px`; x.textBaseline = 'alphabetic'; x.fillText(st.n, 58 * u, H - 56 * u); });
  ccrBandeira(x, st.b, W - 56 * u, H - 52 * u, u, ink, dupla);
  return c;
}
// chip com os contatos: metal liso, chanfro e ranhuras de verdade (uma linha escura e uma clara)
function ccrChip(x, X, Y, w, h, cor, u) {
  const T = { prata: ['#F4F6F9', '#B3B9C2', '#DDE1E7', '#8F96A1'], ouro: ['#FBEEC4', '#D3AC5B', '#F0D99A', '#A97F33'], preto: ['#5A5E67', '#26282E', '#43464E', '#131418'] }[cor] || [], r = 15 * u;
  const forma = (d) => { x.beginPath(); if (x.roundRect) x.roundRect(X + d, Y + d, w - 2 * d, h - 2 * d, r - d); else x.rect(X + d, Y + d, w - 2 * d, h - 2 * d); };
  x.save(); x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 5 * u; x.shadowOffsetY = 2 * u; const g = x.createLinearGradient(X, Y, X + w, Y + h); T.forEach((t, i) => g.addColorStop(i / 3, t)); x.fillStyle = g; forma(0); x.fill(); x.restore();
  x.save(); forma(0); x.clip(); const cx = X + w / 2, cy = Y + h / 2, a = 17 * u, b = 25 * u;
  const L = () => { x.beginPath(); x.roundRect ? x.roundRect(cx - a, cy - b, 2 * a, 2 * b, 9 * u) : x.rect(cx - a, cy - b, 2 * a, 2 * b);
    [-1, 1].forEach((s) => { x.moveTo(cx + s * a, cy - 11 * u); x.lineTo(cx + s * w, cy - 11 * u); x.moveTo(cx + s * a, cy + 11 * u); x.lineTo(cx + s * w, cy + 11 * u); }); x.moveTo(cx, cy - b); x.lineTo(cx, Y); x.moveTo(cx, cy + b); x.lineTo(cx, Y + h); };
  x.lineWidth = 2.1 * u; x.save(); x.translate(1.3 * u, 1.5 * u); x.strokeStyle = cor === 'preto' ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.75)'; L(); x.stroke(); x.restore(); x.strokeStyle = cor === 'preto' ? 'rgba(0,0,0,.75)' : cor === 'ouro' ? 'rgba(96,66,16,.62)' : 'rgba(58,64,76,.6)'; L(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2 * u; forma(1 * u); x.stroke(); x.restore();
}
function ccrBandeira(x, b, dir, base, u, ink, dupla) {
  if (b === 'master') { const r = 33 * u, cy = base - r, x2 = dir - r, x1 = x2 - r * 1.24; x.save(); x.fillStyle = ink; x.globalAlpha = .62; x.beginPath(); x.arc(x1, cy, r, 0, 7); x.fill(); x.globalAlpha = .5; x.beginPath(); x.arc(x2, cy, r, 0, 7); x.fill(); x.restore(); return; }
  const m = CC_BAND[b].match(/viewBox="([^"]+)"/)[1].split(' ').map(Number), ps = [...CC_BAND[b].matchAll(/<path[^>]* d="([^"]+)"/g)].map((k) => k[1]), w = (b === 'visa' ? 132 : 112) * u, e = w / m[2], hh = m[3] * e;
  dupla((cor) => { x.translate(dir - w, base - hh); x.scale(e, e); x.translate(-m[0], -m[1]); x.fillStyle = cor;
    ps.forEach((d) => x.fill(new Path2D(d), 'evenodd')); [...CC_BAND[b].matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g)].forEach((k) => x.fillRect(+k[1], +k[2], +k[3], +k[4])); });
}

/* ---- personalizar: o cartão inteiro à vista, que inclina com o dedo, e quatro abas embaixo ---- */
const CCR_ABAS = [['prontos', 'Prontos'], ['material', 'Material'], ['arte', 'Relevo'], ['detalhes', 'Detalhes']];
const ccrProntos = (k) => { const c = (instDe(k) || [])[2], esc1 = ccrLum(c) < .12; return [['Original', { mt: 'mate', c, a: 'simbolo' }], ['Noite', { mt: 'mate', c: esc1 ? '#0F1F4D' : '#101114', a: 'simbolo' }], ['Aço', { mt: 'aco', c: '#BFC4CB', a: 'simbolo' }], ['Cristal', { mt: 'cristal', c, a: 'simbolo' }],
  ['Pérola', { mt: 'perola', c: '#ECEEF2', a: 'curvas' }], ['Cédula', { mt: 'mate', c: '#0E3B2E', a: 'cedula', h: 'ouro' }], ['Cifrão', { mt: 'mate', c: '#1428F5', a: 'cifrao' }], ['Ouro', { mt: 'aco', c: '#C9A255', a: 'cedula', h: 'ouro' }]]; };
const ccrCom = (st, o) => { const c = o.c || st.c, n = Object.assign({}, st, o); n.ink = c.toLowerCase() === st.banco.toLowerCase() && instDe(st.k) && Math.abs(ccrLum(instDe(st.k)[3].length === 7 ? instDe(st.k)[3] : '#FFFFFF') - ccrLum(c)) > .3 && instDe(st.k)[3].length === 7 ? instDe(st.k)[3] : ccrTinta(c); if (!o.h) n.h = ccrQuente(c) ? 'ouro' : o.c ? 'prata' : st.h; return n; };
const ccrIgual = (st, o) => Object.keys(o).every((x) => String(st[x]).toLowerCase() === String(o[x]).toLowerCase());
const ccrBt = (st, o, nome, on, prem) => `<button type="button" class="ccr-bt${on ? ' on' : ''}${prem && !prem.ok ? ' trava' : ''}" data-act="ccr-usa" data-id="${esc(st.k)}" data-o="${esc(JSON.stringify(o))}"${prem ? ` data-prem="${prem.id}"` : ''} aria-pressed="${on}" aria-label="${esc(nome)}${prem && !prem.ok ? `. ${esc(prem.como)}, ${esc(premFalta(prem))}` : ''}"><i ${ccrAttr(ccrCom(st, o), 'm', 0)}></i><small>${esc(nome)}</small>${prem && !prem.ok ? `<em>${I_CADEADO_CCR}${esc(prem.como)}</em>` : ''}</button>`;
const I_CADEADO_CCR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2a3 3 0 0 1 2 3v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-5a3 3 0 0 1 2-3Zm2.3 0h5.4V8a2.7 2.7 0 0 0-5.4 0Z"/></svg>';
function ccrAbaHtml(k) {
  const st = basCcEstilo(k), P = premTodos(), i = instDe(k), t = CCR.aba;
  if (t === 'material') return `<div class="ccr-gr">${CCR_MAT.map(([m, n]) => ccrBt(st, { mt: m }, n, st.mt === m)).join('')}</div><h3>Cor</h3>
    <div class="ccr-cores" role="group" aria-label="Cor do cartão">${[[i[2], `Cor do ${i[1]}`]].concat(CCR_CORES.filter((x) => x[0].toLowerCase() !== i[2].toLowerCase())).map(([c, n]) => `<button type="button" style="--c:${c}" data-act="ccr-usa" data-id="${esc(k)}" data-o="${esc(JSON.stringify({ c }))}" aria-label="${esc(n)}" title="${esc(n)}" aria-pressed="${c.toLowerCase() === st.c.toLowerCase()}"></button>`).join('')}
      <label class="ccr-livre${[i[2]].concat(CCR_CORES.map((x) => x[0])).some((c) => c.toLowerCase() === st.c.toLowerCase()) ? '' : ' on'}" title="Outra cor"><input type="color" value="${esc(st.c)}" data-ccr-cor="${esc(k)}" aria-label="Outra cor"></label></div>`;
  if (t === 'arte') return `<div class="ccr-gr">${CCR_ARTE.map(([a, n, pr]) => ccrBt(st, { a }, n, st.a === a, pr ? P[pr] : null)).join('')}</div>`;
  if (t === 'detalhes') return `<label class="ccr-nome"><span>Nome gravado</span><input type="text" maxlength="22" value="${esc(st.n)}" placeholder="Ex.: Viagens" data-ccr-n="${esc(k)}" autocomplete="off" enterkeyhint="done"></label>
    <h3>Chip</h3><div class="ccr-op" role="group" aria-label="Cor do chip">${CCR_CHIP.map(([h, n]) => `<button type="button" class="chip-${h}${st.h === h ? ' on' : ''}" data-act="ccr-usa" data-id="${esc(k)}" data-o="${esc(JSON.stringify({ h }))}" aria-pressed="${st.h === h}"><i></i>${n}</button>`).join('')}</div>
    <h3>Bandeira</h3><div class="ccr-op band" role="group" aria-label="Bandeira do cartão">${[['visa', 'Visa'], ['master', 'Mastercard'], ['elo', 'Elo']].map(([b, n]) => `<button type="button" class="${b}${st.b === b ? ' on' : ''}" data-act="ccr-usa" data-id="${esc(k)}" data-o="${esc(JSON.stringify({ b }))}" aria-pressed="${st.b === b}" aria-label="${n}">${CC_BAND[b]}</button>`).join('')}</div>`;
  return `<div class="ccr-gr">${ccrProntos(k).map(([n, o]) => ccrBt(st, o, n, ccrIgual(st, o))).join('')}</div>`;
}
const ccrEditorHtml = (k) => `<div class="ccr-ed" data-ccr-ed="${esc(k)}"><div class="ccr-abas" role="tablist" aria-label="Personalizar o cartão">${CCR_ABAS.map(([t, n]) => `<button type="button" role="tab" data-act="ccr-aba" data-v="${t}" aria-selected="${CCR.aba === t}">${n}</button>`).join('')}</div><div class="ccr-pn">${ccrAbaHtml(k)}</div></div>`;
const ccrPalcoHtml = (k) => `<div class="ccr-palco" style="--cb:${basCcEstilo(k).c}" data-ccr-palco><div class="ccr-3d"><span class="ccr-frente" role="img" aria-label="Seu cartão ${esc(instDe(k)[1])}" ${ccrAttr(basCcEstilo(k), 'c')}></span></div></div>`;
function basTelaCartaoEstilo(o) {
  if (!instDe(o.id)) return basSumiu();
  return basDet(o.novo ? 'Novo cartão' : 'Personalizar cartão', `<div class="ccr-pg">${o.novo || ''}${ccrPalcoHtml(o.id)}${ccrEditorHtml(o.id)}
    ${o.novo ? `<button class="btn primary lg bas-cta" data-act="bas-ccn-ok" data-id="${esc(o.id)}">Adicionar cartão</button>` : `<button class="btn primary lg bas-cta" data-act="bas-voltar">Pronto</button><button class="bas-cce-del" data-act="bas-cc-excluir" data-id="${esc(o.id)}">${I_LIXO}Excluir cartão</button>`}</div>`).replace(olhoHtml(), '');
}
// grava a escolha e troca só as imagens e as marcas, sem redesenhar a tela
function ccrUsa(k, o, calado) {
  if (!instDe(k)) return; const st0 = basCcEstilo(k), est = Object.assign({}, S.profile.cartaoEstilo || {}), v = Object.assign({}, est[k], { mt: st0.mt, c: st0.c, a: st0.a }, o); delete v.m;
  if (o.c && !o.h) delete v.h; est[k] = v; S.profile.cartaoEstilo = est; touch('profile'); const st = basCcEstilo(k);
  document.querySelectorAll('[data-ccr-k]').forEach((x) => { if (x.dataset.ccrK !== k) return; const t = x.dataset.ccrT, q = ccrChave(st, t), u = CCR.img.get(q); x.dataset.ccr = q; x.toggleAttribute('data-cristal', st.mt === 'cristal'); x.style.setProperty('--cb', st.c); x.style.setProperty('--ci', st.ink); if (u) x.style.backgroundImage = `url(${u})`; else ccrPede(q, st, t); });
  const pl = document.querySelector('[data-ccr-palco]'); if (pl) { pl.style.setProperty('--cb', st.c); const c = pl.querySelector('.ccr-3d'); if (!calado) { c.classList.remove('troca'); void c.offsetWidth; c.classList.add('troca'); } }
  if (!calado) { const pn = document.querySelector('.ccr-pn'); if (pn) pn.innerHTML = ccrAbaHtml(k); basSom('cor'); }
}
function ccrAcao(a, ds) {
  if (a === 'ccr-aba') { const ed = document.querySelector('.ccr-ed'); if (!ed || !CCR_ABAS.some((x) => x[0] === ds.v)) return true; CCR.aba = ds.v; ed.querySelectorAll('[role="tab"]').forEach((b) => b.setAttribute('aria-selected', b.dataset.v === ds.v)); ed.querySelector('.ccr-pn').innerHTML = ccrAbaHtml(ed.dataset.ccrEd); basSom('toque'); return true; }
  if (a !== 'ccr-usa') return false;
  const p = ds.prem && premTodos()[ds.prem]; if (p && !p.ok) { toast(`${p.como}: ${premFalta(p)}`); return true; } if (ds.prem) premVisto(ds.prem);
  let o = {}; try { o = JSON.parse(ds.o); } catch (e) { return true; } ccrUsa(ds.id, o); return true;
}
document.addEventListener('input', (e) => { const t = e.target; if (!t.dataset) return;
  if (t.dataset.ccrCor) { clearTimeout(CCR.t); CCR.t = setTimeout(() => ccrUsa(t.dataset.ccrCor, { c: t.value }, true), 90); }
  else if (t.dataset.ccrN) { clearTimeout(CCR.t); CCR.t = setTimeout(() => ccrUsa(t.dataset.ccrN, { n: t.value.trim() }, true), 160); } });
// colado no alto ao rolar: só então o véu esconde o que passa por baixo
addEventListener('scroll', () => { const p = document.querySelector('[data-ccr-palco]'); if (p) p.classList.toggle('cola', p.getBoundingClientRect().top < 2); }, { passive: true });
// inclina com o dedo ou o mouse, e o brilho corre junto
document.addEventListener('pointermove', (e) => { const p = e.target.closest && e.target.closest('[data-ccr-palco]'); if (!p) return; const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  p.classList.add('mexe'); p.style.setProperty('--ry', `${(x * 34).toFixed(1)}deg`); p.style.setProperty('--rx', `${(-y * 26).toFixed(1)}deg`); p.style.setProperty('--gx', `${(50 + x * 90).toFixed(0)}%`); p.style.setProperty('--gy', `${(50 + y * 90).toFixed(0)}%`); clearTimeout(p._t); p._t = setTimeout(() => { p.classList.remove('mexe'); ['--rx', '--ry', '--gx', '--gy'].forEach((k) => p.style.removeProperty(k)); }, 1100); }, { passive: true });
// Meus cartões no computador: passar ou focar um banco da lista traz o cartão dele para a frente; os outros descem um lugar
function cwFrente(b) {
  const w = b.closest('.cw'), n = +b.dataset.cwI; if (!w || b.classList.contains('on')) return; w.querySelectorAll('[data-cw-i]').forEach((x) => x.classList.toggle('on', x === b));
  let k = 1; w.querySelectorAll('.cw-c').forEach((c, i) => c.style.setProperty('--k', i === n ? 0 : k++));
}
['pointerover', 'focusin'].forEach((ev) => document.addEventListener(ev, (e) => { const b = e.target.closest && e.target.closest('[data-cw-i]'); if (b) cwFrente(b); }, { passive: true }));

/* ---- a tela de um cartão: todos os cartões num baralho, o escolhido na frente, na ordem de Seus cartões ---- */
function ccrBaralho(id) {
  const ks = basGastoInsts().map((x) => x.k), i = ks.indexOf(id), L = i < 0 ? [id, ...ks] : [...ks.slice(i), ...ks.slice(0, i)];
  const f = L.slice().reverse().map(basCartaoFace).reverse(); // o último pedido é pintado primeiro: o da frente fica por último
  return `<div class="bas-ct2-bar" data-id="${esc(id)}">${L.map((k, j) => `<span class="bas-ct2-c${j ? '' : ' on'}" data-k="${esc(k)}" style="--j:${j};--o:${Math.min(j, 2)};z-index:${20 - j}">${f[j]}</span>`).join('')}${L.length > 1 ? `<button type="button" class="bas-ct2-prox" aria-label="Próximo cartão: ${esc(instDe(L[1])[1])}"></button>` : ''}</div>`;
}
/* O gesto: cada cartão tem mola própria. O da frente segue o dedo, inclina conforme onde foi pego e, jogado para um lado ou para o outro,
   sai, passa para trás e entra no fim da pilha, enquanto os de trás avançam. Parado, ele dá um puxãozinho para mostrar que se move. */
function basCtLigar() {
  const b = document.querySelector('.bas-ct2-bar'); if (!b || b.dataset.lig) return; b.dataset.lig = '1';
  const W = b.offsetWidth || 258, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, C = [...b.querySelectorAll('.bas-ct2-c')].map((e, i) => ({ e, k: e.dataset.k, s: Math.min(i, 2), x: 0, v: 0, g: 1, ida: 0 })), n = C.length;
  if (n < 2 && !C[0]) return; let raf = 0, tAnt = 0, dedo = null, troca = false, pr = 0; // pr: quanto os de trás já avançaram (0 a 1)
  const poe = () => C.forEach((c, i) => { const s = Math.max(0, c.s - (i && !c.ida ? pr : 0)), r = c.x / W;
    const tr = `perspective(1100px) translate(${(c.x + s * 11).toFixed(2)}px, ${(-s * 13 - Math.abs(r) * 12).toFixed(2)}px) rotateY(${(Math.max(-1, Math.min(1, r)) * 16).toFixed(2)}deg) rotate(${(-3 + r * 13 * c.g).toFixed(2)}deg) scale(${(1 - s * .04).toFixed(4)})`, z = c.ida ? 25 : 20 - i;
    if (tr !== c.tr) { c.tr = tr; c.e.style.transform = tr; c.e.style.setProperty('--o', s.toFixed(3)); c.e.style.setProperty('--l', r.toFixed(3)); } if (z !== c.z) { c.z = z; c.e.style.zIndex = z; } });
  const passo = (ts) => { raf = 0; if (!b.isConnected) return; const dt = Math.min(.032, (ts - (tAnt || ts)) / 1000 || .016); tAnt = ts; let mexe = !!dedo;
    C.forEach((c, i) => { const mao = dedo && dedo.ok && !i;
      if (!mao) { const alvo = c.ida * W * 1.12, k = c.ida ? 110 : i ? 150 : 210, a = c.ida ? 14 : i ? 23 : 19; c.v += (k * (alvo - c.x) - a * c.v) * dt; c.x += c.v * dt;
        if (c.ida && Math.abs(c.x) > W * .97) { c.ida = 0; c.v *= .2; } // já saiu de cima da pilha: volta por trás dela
        if (Math.abs(c.x) > .3 || Math.abs(c.v) > 4 || c.ida) mexe = true; else c.x = c.v = 0; }
      const as = c.ida ? 0 : Math.min(i, 2); c.s += (as - c.s) * (1 - Math.exp(-dt * 11)); if (Math.abs(as - c.s) < .004) c.s = as; else mexe = true; });
    const ap = n > 1 && !C[0].ida ? Math.min(1, Math.abs(C[0].x) / (W * .75)) : 0; pr += (ap - pr) * (1 - Math.exp(-dt * 26)); if (Math.abs(ap - pr) > .004) mexe = true; else pr = ap;
    poe(); if (mexe) raf = requestAnimationFrame(passo); else tAnt = 0;
    if (!mexe || C.every((c) => !c.ida && Math.abs(c.x) < 4) && C[0].s < .03) assenta(); };
  const roda = () => { if (!raf) { tAnt = 0; raf = requestAnimationFrame(passo); } };
  // parou: a página é redesenhada com os números do cartão novo, e o baralho continua sendo o mesmo (nada pisca)
  const assenta = () => { if (!troca || dedo) return; troca = false; render(); const nv = document.querySelector('.bas-ct2-bar'); if (!nv || nv === b) return; nv.replaceWith(b);
    const fo = document.querySelector('.bas-ct2-folha'); if (fo && !calmo) fo.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2, .8, .2, 1)' }); };
  const joga = (d, v) => { const t = basPilha()[basPilha().length - 1]; if (n < 2 || !t || t.t !== 'cartao') return; const c = C.shift(); C.forEach((o) => { o.s = Math.max(0, o.s - pr); }); pr = 0;
    c.ida = d; c.v = d * Math.max(850, Math.min(2200, Math.abs(v || 0))); C.push(c); troca = true;
    const k = C[0].k, nome = (q) => instDe(q)[1]; t.id = k; b.dataset.id = k; C.forEach((o, i) => o.e.classList.toggle('on', !i)); const ks = basGastoInsts().map((x) => x.k); if (ks.includes(k)) S.basRolAt = ks.indexOf(k); // ao voltar, Seus cartões abre neste
    const px = b.querySelector('.bas-ct2-prox'); if (px) px.setAttribute('aria-label', `Próximo cartão: ${nome(C[1].k)}`);
    const pg = b.closest('.bas-ct2'); pg.classList.add('troca'); const h = pg.parentElement.querySelector('.bas-tit'); if (h) h.textContent = nome(k); basSom('carta'); basHaptico();
    if (calmo) { C.forEach((o, i) => { o.ida = o.x = o.v = 0; o.s = Math.min(i, 2); }); poe(); assenta(); } else roda(); };
  let am = [];
  b.addEventListener('pointerdown', (e) => { if (e.button > 0 || dedo) return; const c = C[0], q = b.getBoundingClientRect(); c.ida = 0; if (Math.abs(c.x) < 2) c.g = e.clientY < q.top + q.height * .58 ? 1 : -1; dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, p: c.x, ok: false }; am = [[e.clientX, e.timeStamp]]; });
  b.addEventListener('pointermove', (e) => { if (!dedo || e.pointerId !== dedo.id) return; const dx = e.clientX - dedo.x;
    if (!dedo.ok) { if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - dedo.y)) return; dedo.ok = true; dedo.x += Math.sign(dx) * 6; dedo.p = C[0].x; C[0].v = 0; S.basCtJa = true; b.classList.add('arrasta'); try { b.setPointerCapture(e.pointerId); } catch (x) { /* ignora */ } }
    C[0].x = dedo.p + (e.clientX - dedo.x) * (n > 1 ? 1 : .25); am.push([e.clientX, e.timeStamp]); if (am.length > 6) am.shift(); roda(); });
  const solta = (e) => { if (!dedo || e.pointerId !== dedo.id) return; const d = dedo; dedo = null; b.classList.remove('arrasta'); const c = C[0];
    if (!d.ok) { if (e.type === 'pointerup' && !troca) { const em = document.elementFromPoint(e.clientX, e.clientY), k = em && em.closest('.bas-ct2-c'); if (k && k !== c.e) joga(-1); else puxa(); } roda(); return; } // tocar na ponta de um de trás passa; no da frente, ele mostra que se move
    const a0 = am[0], a1 = am[am.length - 1], v = a1[1] > a0[1] && e.timeStamp - a1[1] < 90 ? (a1[0] - a0[0]) / (a1[1] - a0[1]) : 0, vai = c.x + v * 170; c.v = v * 1000;
    if (e.type === 'pointerup' && Math.abs(vai) > W * .36 && Math.sign(vai) === Math.sign(c.x)) joga(Math.sign(vai), c.v); roda(); }; // rolagem que rouba o gesto (pointercancel) nunca troca o cartão
  b.addEventListener('pointerup', solta); b.addEventListener('pointercancel', solta);
  b.addEventListener('click', (e) => { if (e.target.closest('.bas-ct2-prox')) joga(-1); });
  let lado = 1; const puxa = () => { if (n < 2 || calmo || dedo || troca || raf) return; lado = -lado; C[0].g = 1; C[0].v = lado * 1200; roda(); };
  if (n > 1 && !calmo) { const tic = () => { if (!b.isConnected || S.basCtJa) return; if (!document.hidden) puxa(); setTimeout(tic, 4200); }; setTimeout(tic, 1300); } // até a pessoa arrastar pela primeira vez
}
/* ---- entrada das telas de cartão, sem View Transitions ---- */
// onde os cartões estão antes de a tela trocar: a pilha de Gastos (e o topo colorido, que sai aos poucos) ou o da frente em Seus cartões
function ccrDe(t) {
  if (t.t === 'cartoes') { const bg = document.querySelector('.bas-gt-bg'), L = [...document.querySelectorAll('.bas-gt-pilha:not(.bas-gt-vazia) .bas-gt-c')].map((e) => e.getBoundingClientRect()); if (!bg || !L.length) return {};
    const r = bg.getBoundingClientRect(), c = bg.cloneNode(true); c.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id')); c.classList.add('ccr-fica'); c.setAttribute('aria-hidden', 'true'); c.inert = true; c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; return { L, c, fim: r.bottom }; }
  const f = document.querySelector('.bas-rol-i.frente .bas-rol-f'); return f ? { r: f.getBoundingClientRect() } : {};
}
function ccrEntra(t, de) {
  const v = document.querySelector('#view'), some = (q, atraso) => v.querySelectorAll(q).forEach((e) => e.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 360, delay: atraso, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' }));
  some('.bas-nav, .bas-tit', 60); const mola = 'cubic-bezier(.22, 1.18, .36, 1)';
  if (t.t === 'cartoes') { some('.bas-rol-tr', 420); some('.bas-rol-info', 320); if (!de.L) return;
    const casa = document.querySelector('.bas-tela') || v; casa.appendChild(de.c); de.c.animate([{ opacity: 1 }, { opacity: 0, translate: '0 -46px' }], { duration: 420, easing: 'cubic-bezier(.4, 0, .3, 1)', fill: 'forwards' }).finished.finally(() => de.c.remove());
    const pa = v.querySelector('.bas-rol-palco'); if (pa) pa.animate([{ opacity: 0 }, {}], { duration: 420, delay: 300, fill: 'backwards', pseudoElement: '::after' });
    // da frente para trás, cada cartão sai do bolso, sobe girando e assenta no lugar dele no tambor
    [...v.querySelectorAll('.bas-rol-i')].filter((e) => e.style.visibility !== 'hidden').sort((a, b) => b.style.zIndex - a.style.zIndex).slice(0, 3).forEach((e, i) => {
      const f = e.querySelector('.bas-rol-f'), a = de.L[Math.min(i, de.L.length - 1)], r = f.getBoundingClientRect(), k = a.width / r.width, x = a.left + a.width / 2 - r.left - r.width / 2, y = a.top + (r.height * k) / 2 - r.top - r.height / 2, bolso = Math.max(0, 100 - (de.fim - a.top) / (r.height * k) * 100).toFixed(1); // o que a folha ainda esconde
      f.animate([{ transform: `translate(${x}px, ${y}px) scale(${k})`, clipPath: `inset(-40px -40px ${bolso}% -40px)`, opacity: 0 }, { opacity: 1, offset: .14 },
        { transform: `translate(${x}px, ${y - r.height * k * bolso / 100 * .9}px) rotate(${[-3, 2, -2][i]}deg) scale(${k})`, clipPath: 'inset(-40px -40px 0% -40px)', offset: .4, easing: mola }, { transform: 'none', clipPath: 'inset(-40px -40px -90px -40px)' }], { duration: 820, delay: i * 70, easing: 'cubic-bezier(.3, .6, .3, 1)', fill: 'backwards' }); });
    return; }
  some('.bas-ct2-lado, .bas-ct2-folha', 160); const b = v.querySelector('.bas-ct2-bar'); if (!b) return;
  // o cartão deitado de Seus cartões fica em pé; sem ele, o baralho sobe
  [...b.querySelectorAll('.bas-ct2-c')].slice(0, 3).forEach((e, i) => { const q = b.getBoundingClientRect(), fim = getComputedStyle(e).transform, r = de.r;
    const ini = r && !i ? `translate(${r.left + r.width / 2 - q.left - q.width / 2}px, ${r.top + r.height / 2 - q.top - q.height / 2}px) rotate(-90deg) scale(${r.height / q.width})` : `translate(${i * 8}px, 90px) rotate(${-10 + i * 9}deg) scale(.9)`;
    e.animate([{ transform: ini, opacity: r && !i ? 1 : 0 }, { opacity: 1, offset: .4 }, { transform: fim }], { duration: 620, delay: i * 80, easing: mola, fill: 'backwards' }); });
}
