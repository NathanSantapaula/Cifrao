/* O cartão de banco, refeito (25/12/2026, pedido do Nathan: o padrão bonito de verdade e só acabamentos que existem).
   A frente inteira é pintada num canvas com luz calculada ponto a ponto (ccrPinta): material, relevo da arte, chip, logo, bandeira e nome;
   vira uma imagem guardada por visual (CCR.img) e usada em todo lugar por data-ccr. Assim o Safari não perde máscara nenhuma quando o cartão gira.
   O que a pessoa escolhe fica em S.profile.cartaoEstilo[banco] = { mt: material, c: cor, a: arte, h: chip, b: bandeira, n: nome gravado, p: as quatro cores do Prisma }.
   O m antigo (black, holo, carbono...) é lido como o visual novo mais parecido (CCR_ANTIGO). */
'use strict';

const CCR_MAT = [['mate', 'Fosco'], ['aco', 'Metal'], ['perola', 'Perolado'], ['cristal', 'Transparente'], ['luz', 'Luz viva']]; // só acabamentos que existem num cartão de verdade
const CCR_CORES = [['#0A46F5', 'Azul-real'], ['#0B7F5A', 'Esmeralda'], ['#5A2FD6', 'Violeta'], ['#BF3A5E', 'Framboesa'], ['#E2582B', 'Laranja'], ['#0F1F4D', 'Azul-noite'], ['#5A1226', 'Vinho'], ['#C9A255', 'Ouro'], ['#101114', 'Preto'], ['#BFC4CB', 'Prata'], ['#ECEEF2', 'Branco'], ['#3B3F47', 'Grafite']]; // as 10 primeiras; as 2 do fim são reserva
const CCR_ARTE = [['simbolo', 'Símbolo do banco'], ['liso', 'Liso'], ['prisma', 'Prisma'], ['curvas', 'Curvas'], ['facetas', 'Lapidado', 'c-facetas']];
const CCR_CHIP = [['prata', 'Prata'], ['ouro', 'Dourado'], ['preto', 'Preto']];
const CCR_ANTIGO = { black: ['mate', '#101114', 'simbolo'], metal: ['aco', '#BFC4CB', 'liso'], carbono: ['mate', '#101114', 'curvas'], vidro: ['cristal'], holo: ['perola', '#ECEEF2', 'curvas'],
  fosco: ['mate', '#101114', 'liso'], ouro: ['aco', '#C9A255', 'liso'], platina: ['aco', '#ECEEF2', 'liso'], aurora: ['perola', '#3B3F47', 'simbolo'] };
// usado também na tela do Open Finance (importar.js)
const CC_CHIP = '<svg class="bas-cr-chip" viewBox="0 0 40 30" aria-hidden="true"><path d="M0 9.5h12M0 20.5h12M28 9.5h12M28 20.5h12M20 0v6M20 24v6M12 6h16v18H12z"/></svg>';
const CCR_GUARDA = 'cifrao-cartoes-11'; // imagens prontas guardadas no aparelho; mudou o desenho, mude o número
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
  const st = { k, mt: tem(CCR_MAT, e.mt || v[0], 'mate'), c, a: tem(CCR_ARTE, e.a || v[2], 'simbolo'), h, b: basBand(k), p: prsLe(e.p), n: String(e.n || '').slice(0, 22), ink, banco: i[2] };
  return st;
}
const ccrChave = (st, tipo) => [tipo, st.k, st.mt, st.c, st.a, st.h, st.b, st.n, st.a === 'prisma' && 'cm'.includes(tipo) ? st.p : ''].join('|'); // as cores do Prisma não estão no fundo nem no impresso: trocá-las não repinta os dois
const ccrNomeY = (st) => st.k === 'xp' ? 196 : 176; // no Prisma, o nome fica embaixo da logo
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
    if (performance.now() < (window.calmaVidro || 0)) { setTimeout(passo, 120); return; } // há um gesto ou uma entrada em curso: a pintura espera
    const it = CCR.fila[0]; if (!it) { CCR.roda = false; return; }
    try { const g = window.caches ? await caches.open(CCR_GUARDA).catch(() => null) : null, end = `/ccr/${encodeURIComponent(it.q)}`, ja = g && await g.match(end); let b = ja && await ja.blob();
      if (!b) { const cv = await ccrPinta(it.st, it.tipo === 'm' ? 300 : 880, await ccrLogo(it.st.k), it.tipo === 'i', it.tipo === 'b'); b = await new Promise((r) => cv.toBlob(r, it.st.mt === 'cristal' || it.tipo === 'i' ? 'image/png' : 'image/jpeg', .93)); if (g && b && it.tipo !== 'm') g.put(end, new Response(b)).catch(() => {}); }
      if (b) CCR.img.set(it.q, URL.createObjectURL(b)); } catch (e) { /* sem canvas: fica a cor do banco, do CSS */ }
    CCR.fila.shift(); const u = CCR.img.get(it.q);
    if (u) document.querySelectorAll('[data-ccr]').forEach((x) => { if (x.dataset.ccr === it.q) x.style.backgroundImage = `url(${u})`; }); if (it.tipo === 'i' || it.tipo === 'b') ccrViva();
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
// as quatro cores do material Luz, da cor cheia à luz: o rosa passa pelo laranja e pelo lilás; as outras clareiam andando um pouco no tom
function ccrPal(h) {
  const [r, g, b] = ccrRgb(h), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, sat = mx ? d / mx : 0; let H = !d ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60;
  const hsl = (H, s, l) => { const a = s * Math.min(l, 1 - l), f = (n) => { const k = (n + ((H + 360) % 360) / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0), f(8), f(4)]; };
  if (sat < .22) { const l = (mx + mn) / 2, s = sat * .5; return [[r, g, b], hsl(H, s, l + (1 - l) * .28), hsl(H, s, l + (1 - l) * .64), hsl(H, s, .985)]; }
  const l0 = (mx + mn) / 2, k = Math.min(1, l0 / .4), sa = (.45 + .5 * k) * Math.min(1, sat * 1.25), lt = .3 + .26 * k, lc = .54 + .1 * k; // cor escura clareia menos, para não virar neon
  const v = H > 300 || H < 14 ? [[H + 24, sa * .9, lt + .06], [H - 42, sa * .7, lc + .12]] : H > 255 ? [[H + 14, sa, lt + .04], [H + 34, sa * .85, lc + .1]] : [[H + (H > 170 ? -10 : 8), sa, lt], [H + (H > 170 ? -23 : 16), sa, lc + .03]];
  return [[r, g, b], hsl(...v[0]), hsl(...v[1]), hsl(v[1][0], .9, .965)];
}
// o reflexo do cartão liso (30/12/2026, vídeo do Nathan): um risco de luz em curva, largo e macio no alto, fino e aceso embaixo, com o rastro para a esquerda.
// Fica separado porque anda: nos cartões grandes ele corre quando o cartão inclina; nos outros vai junto na imagem
function ccrRisco(st, W, H) {
  const k = `${st.c}|${W}`; CCR.risco = CCR.risco || new Map(); if (CCR.risco.has(k)) return CCR.risco.get(k);
  const c = ccrTela(W, H), x = c.getContext('2d'), im = x.createImageData(W, H), D = im.data, R = ccrSorte(977), [r, g, b] = ccrRgb(st.c), P = ccrPal(st.c)[3], frio = Math.max(r, g, b) - Math.min(r, g, b) < .14, cor = (frio ? [.82, .87, 1] : P).map((v) => v * 255), forca = ccrLum(st.c) > .62 ? 1 : .92;
  for (let y = 0; y < H; y++) { const V = y / H, xf = .42 + .1 * V + .22 * V * V, s = .034 * (1 - V) * (1 - V) + .0062, pele = 1 + (R() - .5) * .16 * (1 - V * .6);
    for (let z = 0; z < W; z++) { const d = z / W - xf, n = d / (d < 0 ? s * 1.35 : s), nucleo = Math.exp(-n * n) * (.7 + .3 * V), rastro = d < 0 ? Math.exp(d / .055) * .34 + Math.exp(d / .19) * .15 : Math.exp(-d / .024) * .34 * (1 - V * .5) + Math.exp(-d / .11) * .06;
      const q = (y * W + z) * 4; D[q] = cor[0]; D[q + 1] = cor[1]; D[q + 2] = cor[2]; D[q + 3] = Math.min(1, (nucleo + rastro * (1 - nucleo)) * pele) * forca * 255; } }
  x.putImageData(im, 0, 0); if (CCR.risco.size > 12) CCR.risco.clear(); CCR.risco.set(k, c); return c;
}
const ccrTemRisco = (st) => st.a === 'liso' && st.mt !== 'luz';
// impr = só o que é impresso e o relevo, em transparente (vai por cima da luz viva); base = só o material, sem o risco nem o que é impresso
async function ccrPinta(st, W, logo, impr, base) {
  const H = Math.round(W / 1.586), u = W / 880, i0 = instDe(st.k) || [], sigla = i0[4] || '', c = ccrTela(W, H), x = c.getContext('2d');
  const D = await ccrNoOutro({ W, H, mt: st.mt, cor: ccrRgb(st.c), lum: ccrLum(st.c), a: st.a, pal: ccrPal(st.c), impr, cru: ccrArte(st, W, H, logo, sigla), F: st.a === 'facetas' ? ccrFacetas(W, H) : null });
  const im = x.createImageData(W, H); im.data.set(D);
  if (!(impr && st.mt !== 'luz')) x.putImageData(im, 0, 0);
  if (base) return c; if (!impr && ccrTemRisco(st)) x.drawImage(ccrRisco(st, W, H), 0, 0); if (!impr && st.a === 'prisma') prsPinta(x, W, st, PRS_F0, PRS_I0, PRS_A0);

  const ink = st.ink, esInk = ink === '#FFFFFF' || ccrLum(ink) > .6;
  // o que é impresso ganha 1 px de sombra ou de luz embaixo, como tinta com relevo
  const dupla = (f) => { if (st.mt === 'luz') { x.save(); x.shadowColor = `rgba(${ccrRgb(st.c).map((v) => Math.round(v * (esInk ? 150 : 255))).join()},${esInk ? .75 : .5})`; x.shadowBlur = 15 * u; x.shadowOffsetY = 1.5 * u; f(ink); f(ink); x.restore(); } // sombra macia: a faixa clara passa por baixo das letras
    x.save(); x.globalAlpha = esInk ? .28 : .35; x.translate(0, 1.4 * u); f(esInk ? '#000000' : '#ffffff'); x.restore(); x.save(); x.globalAlpha = .96; f(ink); x.restore(); };
  if (i0[0] && st.k !== 'outra') { const pr = logo ? logo.naturalWidth / logo.naturalHeight : 2, lh = (st.k === 'xp' ? 92 : pr < 1.25 ? 76 : 62) * u, lw = logo ? Math.min(210 * u, lh * pr) : 150 * u; dupla((cor) => ccrMarca(x, logo, sigla, 58 * u + lw / 2, 52 * u + lh / 2, lw, lh, cor)); } // a marca da XP é o quadrado inteiro, com as letras vazadas
  const prisma = st.a === 'prisma'; if (!prisma) ccrChip(x, 58 * u, 208 * u, 104 * u, 78 * u, st.h, u);
  if (!prisma) dupla((cor) => { x.strokeStyle = cor; x.lineCap = 'round'; x.lineWidth = 4.4 * u; [13, 23, 33, 43].forEach((r) => { x.beginPath(); x.arc(178 * u, 247 * u, r * u, -.62, .62); x.stroke(); }); });
  if (st.n) dupla((cor) => { x.fillStyle = cor; x.font = `500 ${27 * u}px Inter, -apple-system, sans-serif`; if ('letterSpacing' in x) x.letterSpacing = `${1.6 * u}px`; x.textBaseline = 'alphabetic'; x.fillText(st.n, 58 * u, prisma ? ccrNomeY(st) * u : H - 56 * u); });
  ccrBandeira(x, st.b, W - 56 * u, prisma ? (st.b === 'master' ? 116 : 104) * u : H - 52 * u, u, ink, dupla);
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

/* ---- a luz viva: no material Luz, o cartão grande à vista (personalizar e tela do cartão) é desenhado em WebGL com a mesma conta de ccrOnda.
   Um contexto só, que muda de cartão; parado, nada roda. O dedo leva a luz; ao soltar, ela segue até sair do cartão, e de tempos em tempos passa sozinha. ---- */
const CCR_GLSL = `precision highp float; uniform vec2 R; uniform float p; uniform vec3 P0, P1, P2, P3;
float ss(float a, float b, float x) { x = clamp((x - a) / (b - a), 0., 1.); return x * x * (3. - 2. * x); }
float h21(vec2 q) { vec3 a = fract(vec3(q.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
void main() {
  float U = gl_FragCoord.x / R.x, V = 1. - gl_FragCoord.y / R.y, X = U * 1.586, sd = X - 1.586 * (.5 + .05 * V + .2 * V * V), w = (X - .915) * .7 - (V - .5) * .71;
  float vivo = ss(0., .14, p), volta = ss(.5, 1.1, p), k = ss(0., .5, p);
  float e = .95 * (1. - ss(-.06, .92, -sd * (.7 + .6 * V))) * (1. - ss(.08, .42, p) * .55 * (1. - volta)), d = ss(.62, 1.44, (X - .8) * .62 + V * .86) * (1. - ss(.2, .55, p) * .7 * (1. - volta));
  float qe = mix(sd * .75, w + .05, k), be = (qe + p * 1.05) / (.19 - .02 * k), bd = (w + .24 - p * 1.12 - .06 * sd) / (.125 + .09 * sd);
  e += (1. - e) * exp(-be * be) * vivo; d += (1. - d) * exp(-bd * bd) * vivo;
  float calma = (1. - V) * (1. - vivo * (1. - ss(.95, 1.3, p))), l = mix(e, d, ss(-.005 - .02 * calma, .005 + .03 * calma, sd));
  float q = 1. - l; vec3 c = clamp(q * q * q * P0 + .5 * q * q * l * (-5. * P0 + 18. * P1 - 9. * P2 + 2. * P3) + .5 * q * l * l * (2. * P0 - 9. * P1 + 18. * P2 - 5. * P3) + l * l * l * P3, 0., 1.);
  gl_FragColor = vec4(c + (h21(gl_FragCoord.xy) - .5) / 255., 1.); }`;
function ccrGl() {
  if (CCR.gl !== undefined) return CCR.gl; CCR.gl = null; // montando: até ficar pronto, vale a imagem parada
  const cv = document.createElement('canvas'); cv.className = 'ccr-viva'; cv.setAttribute('aria-hidden', 'true'); cv.width = 880; cv.height = 555;
  const g = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); if (!g) return null;
  const f = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; }, pr = g.createProgram();
  g.attachShader(pr, f(g.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }')); g.attachShader(pr, f(g.FRAGMENT_SHADER, CCR_GLSL)); g.linkProgram(pr);
  // perguntar se compilou segura a página por segundos no Windows: espera em segundo plano, quando o navegador deixa
  const ex = g.getExtension('KHR_parallel_shader_compile'), pronto = () => { if (ex && !g.getProgramParameter(pr, ex.COMPLETION_STATUS_KHR)) { setTimeout(pronto, 80); return; } if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
  g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(pr, 'a'), 2, g.FLOAT, false, 0, 0);
  const U = {}; ['R', 'p', 'P0', 'P1', 'P2', 'P3'].forEach((n) => { U[n] = g.getUniformLocation(pr, n); });
  cv.addEventListener('webglcontextlost', () => { cancelAnimationFrame(CCR.gl && CCR.gl.raf); cv.remove(); document.querySelectorAll('.ccr-impr').forEach((x) => x.remove()); CCR.gl = undefined; }); // fica a imagem parada, que é igual
  CCR.gl = { cv, g, U, p: CCR_ONDA_P, raf: 0 }; ccrViva(); };
  setTimeout(pronto, 0); return null;
}
const ccrCena = (L) => { const { g, U, cv } = L; g.viewport(0, 0, cv.width, cv.height); g.uniform2f(U.R, cv.width, cv.height); g.uniform1f(U.p, L.p); L.pal.forEach((c, i) => g.uniform3fv(U[`P${i}`], c)); g.drawArrays(g.TRIANGLES, 0, 3); };
// leva a luz até p; com null, ela segue sozinha até sair do cartão
function ccrLeva(alvo) {
  const L = CCR.gl; if (!L || !L.em) return; L.alvo = alvo; L.t = 0; if (L.raf) return;
  const quadro = (ts) => { L.raf = 0; if (!L.em || !L.em.isConnected || document.hidden) { L.p = CCR_ONDA_P; return; } const dt = Math.min(.04, L.t ? (ts - L.t) / 1000 : .016); L.t = ts;
    if (L.alvo !== null) L.p += (L.alvo - L.p) * (1 - Math.exp(-dt * 11)); // no dedo: segue com um nada de atraso
    else { L.p += dt * (.55 + .85 * ccrSs(0, .4, L.p)); if (L.p >= CCR_ONDA_P) { L.p = CCR_ONDA_P; ccrCena(L); return; } } // cresce na dobra e atravessa em pouco mais de 1 segundo, como no vídeo
    ccrCena(L); if (L.alvo === null || Math.abs(L.alvo - L.p) > .002) L.raf = requestAnimationFrame(quadro); };
  L.raf = requestAnimationFrame(quadro);
}
const ccrVolta = () => { const L = CCR.gl; if (!L || !L.em || matchMedia('(prefers-reduced-motion: reduce)').matches) return; if (L.p >= CCR_ONDA_P) L.p = 0; ccrLeva(null); };
// põe a luz no cartão grande da tela, se ele for do material Luz; chamada quando a tela é montada, quando o cartão da frente muda e quando uma pintura fica pronta
function ccrViva() {
  const em = document.querySelector('#modal[open] [data-ccr-palco] .ccr-frente, [data-ccr-palco] .ccr-frente, .bas-ct2-c.on .bas-cr-in'), st = em && basCcEstilo(em.dataset.ccrK), velho = CCR.gl && CCR.gl.em;
  const tira = (x) => { if (x) x.querySelectorAll('.ccr-impr, .ccr-viva, .ccr-base, .ccr-risco').forEach((e) => e.remove()); };
  if (CCR.liso && CCR.liso !== em) { tira(CCR.liso); CCR.liso = null; }
  if (!em || st.mt !== 'luz' || st.a === 'prisma') { if (velho) { tira(velho); CCR.gl.em = null; } if (em) ccrLiso(em, st, tira); return; } if (CCR.liso) { tira(em); CCR.liso = null; }
  const falta = (window.calmaVidro || 0) - performance.now(); if (falta > 0) { clearTimeout(CCR.vt); CCR.vt = setTimeout(ccrViva, falta + 60); return; } // pôr um elemento refaz o estilo da página: espera o gesto acabar
  const q = ccrChave(st, 'i'), u = CCR.img.get(q); if (!u) { ccrPede(q, st, 'i'); return; } // o que vai por cima ainda está sendo pintado; a pintura chama de volta
  const L = ccrGl(); if (!L) return; const novo = L.em !== em; if (novo) tira(velho);
  L.em = em; L.pal = ccrPal(st.c); const w = Math.min(1320, Math.round(em.offsetWidth * Math.min(3, devicePixelRatio || 1))); if (Math.abs(L.cv.width - w) > 8) { L.cv.width = w; L.cv.height = Math.round(w / 1.586); }
  let i = em.querySelector('.ccr-impr'); if (!i) { i = document.createElement('i'); i.className = 'ccr-impr'; } i.style.backgroundImage = `url(${u})`; if (novo) L.p = CCR_ONDA_P; ccrCena(L); if (novo || !i.isConnected || !L.cv.isConnected) em.append(L.cv, i);
  if (novo) { clearTimeout(CCR.va); CCR.va = setTimeout(ccrVolta, 500); }
}
// o cartão liso à vista: base, risco e o que é impresso em três camadas; o risco anda por transform (animação e inclinação ficam no CSS)
function ccrLiso(em, st, tira) {
  const pr = st.a === 'prisma'; if (!pr && !ccrTemRisco(st)) { tira(em); CCR.liso = null; return; }
  const falta = (window.calmaVidro || 0) - performance.now(); if (falta > 0) { clearTimeout(CCR.vt); CCR.vt = setTimeout(ccrViva, falta + 60); return; }
  const qs = ['b', 'i'].map((t) => ccrChave(st, t)), us = qs.map((q) => CCR.img.get(q)); if (us.includes(undefined)) { us.forEach((u, i) => { if (!u) ccrPede(qs[i], st, 'bi'[i]); }); return; }
  const q = qs.join(); if (CCR.liso === em && em.dataset.ccrL === q && em.querySelector('.ccr-risco, .ccr-viva')) { if (pr) prsTroca(st); return; } tira(em); CCR.liso = em; em.dataset.ccrL = q;
  const f = (cl, u) => { const i = document.createElement('i'); i.className = cl; if (u) i.style.backgroundImage = `url(${u})`; return i; }; if (pr) { em.append(f('ccr-base', us[0]), prsCamada(em, st), f('ccr-impr', us[1])); return; } const r = f('ccr-risco'), W = 880, c = ccrTela(W, 555); c.getContext('2d').drawImage(ccrRisco(st, W, 555), 0, 0); r.append(c); em.append(f('ccr-base', us[0]), r, f('ccr-impr', us[1]));
}
setInterval(() => { const L = CCR.gl; if (L && L.em && L.em.isConnected && !L.raf && !document.hidden && performance.now() > (window.calmaVidro || 0) && Date.now() - (L.mexeu || 0) > 3500) ccrVolta(); }, 7000);
// o dedo no cartão de personalizar: as faixas passam por baixo dele
document.addEventListener('pointermove', (e) => { const L = CCR.gl; if (!L || !L.em || !e.target.closest || !e.target.closest('[data-ccr-palco]') || !L.em.closest('[data-ccr-palco]')) return; const r = L.em.getBoundingClientRect(), X = (e.clientX - r.left) / r.width * 1.586, V = (e.clientY - r.top) / r.height, w = (X - .915) * .7 - (V - .5) * .71;
  L.mexeu = Date.now(); if (L.p >= CCR_ONDA_P) L.p = 0; ccrLeva(Math.max(.06, Math.min(1.1, X < 1.586 * (.5 + .05 * V + .2 * V * V) ? -w / 1.05 : (w + .24) / 1.12))); clearTimeout(L.solta); L.solta = setTimeout(ccrVolta, 700); }, { passive: true });

/* ---- personalizar: o cartão inteiro à vista, que inclina com o dedo, e quatro abas embaixo ---- */
const CCR_ABAS = [['prontos', 'Prontos'], ['material', 'Material'], ['arte', 'Relevo'], ['detalhes', 'Detalhes']];
const ccrProntos = (k) => { const c = (instDe(k) || [])[2], esc1 = ccrLum(c) < .12; return [['Original', { mt: 'mate', c, a: 'simbolo' }], ['Prisma', { mt: 'mate', c: '#101114', a: 'prisma' }], ['Luz azul', { mt: 'luz', c: '#0A46F5', a: 'liso' }], ['Luz rosa', { mt: 'luz', c: '#BF3A5E', a: 'liso' }], ['Luz prata', { mt: 'luz', c: '#666877', a: 'liso' }], ['Noite', { mt: 'mate', c: esc1 ? '#0F1F4D' : '#101114', a: 'simbolo' }], ['Aço', { mt: 'aco', c: '#BFC4CB', a: 'simbolo' }], ['Cristal', { mt: 'cristal', c, a: 'simbolo' }],
  ['Pérola', { mt: 'perola', c: '#ECEEF2', a: 'curvas' }], ['Ouro', { mt: 'aco', c: '#C9A255', a: 'simbolo', h: 'ouro' }]]; };
const ccrCom = (st, o) => { const c = o.c || st.c, n = Object.assign({}, st, o); n.ink = c.toLowerCase() === st.banco.toLowerCase() && instDe(st.k) && Math.abs(ccrLum(instDe(st.k)[3].length === 7 ? instDe(st.k)[3] : '#FFFFFF') - ccrLum(c)) > .3 && instDe(st.k)[3].length === 7 ? instDe(st.k)[3] : ccrTinta(c); if (!o.h) n.h = ccrQuente(c) ? 'ouro' : o.c ? 'prata' : st.h; return n; };
const ccrIgual = (st, o) => Object.keys(o).every((x) => String(st[x]).toLowerCase() === String(o[x]).toLowerCase());
const ccrBt = (st, o, nome, on, prem) => `<button type="button" class="ccr-bt${on ? ' on' : ''}${prem && !prem.ok ? ' trava' : ''}" data-act="ccr-usa" data-id="${esc(st.k)}" data-o="${esc(JSON.stringify(o))}"${prem ? ` data-prem="${prem.id}"` : ''} aria-pressed="${on}" aria-label="${esc(nome)}${prem && !prem.ok ? `. ${esc(prem.como)}, ${esc(premFalta(prem))}` : ''}"><i ${ccrAttr(ccrCom(st, o), 'm', 0)}></i><small>${esc(nome)}</small>${prem && !prem.ok ? `<em>${I_CADEADO_CCR}${esc(prem.como)}</em>` : ''}</button>`;
// as cores que se escolhem, sempre em duas linhas (pedido do Nathan): a do banco, dez da lista e a livre. Cor quase igual à do banco dá a vez a uma reserva. Cada amostra mostra a cor no material de agora
const ccrLista = (i) => { const b = ccrRgb(i[2]); return [[i[2], `Cor do ${i[1]}`]].concat(CCR_CORES.filter((x) => ccrRgb(x[0]).reduce((s, v, n) => s + Math.abs(v - b[n]), 0) > .14).slice(0, 10)); };
const ccrCorNome = (st, i) => (ccrLista(i).find((x) => x[0].toLowerCase() === st.c.toLowerCase()) || ['', 'Outra cor'])[1];
const ccrAmostra = (c, mt) => `--c:${c}${mt === 'luz' ? ccrPal(c).map((p, n) => `;--p${n}:rgb(${p.map((v) => Math.round(v * 255))})`).join('') : ''}`;
const I_CADEADO_CCR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2a3 3 0 0 1 2 3v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-5a3 3 0 0 1 2-3Zm2.3 0h5.4V8a2.7 2.7 0 0 0-5.4 0Z"/></svg>';
function ccrAbaHtml(k) {
  const st = basCcEstilo(k), P = premTodos(), i = instDe(k), t = CCR.aba;
  if (t === 'material') return `<div class="ccr-gr">${CCR_MAT.map(([m, n]) => ccrBt(st, { mt: m }, n, st.mt === m)).join('')}</div><h3 class="ccr-ct">Cor <b>${esc(ccrCorNome(st, i))}</b></h3>
    <div class="ccr-cores" data-mt="${st.mt}" role="group" aria-label="Cor do cartão">${ccrLista(i).map(([c, n]) => `<button type="button" style="${ccrAmostra(c, st.mt)}" data-act="ccr-usa" data-id="${esc(k)}" data-o="${esc(JSON.stringify({ c }))}" aria-label="${esc(n)}" title="${esc(n)}" aria-pressed="${c.toLowerCase() === st.c.toLowerCase()}"></button>`).join('')}
      <label class="ccr-livre${ccrCorNome(st, i) === 'Outra cor' ? ' on' : ''}" title="Outra cor"><input type="color" value="${esc(st.c)}" data-ccr-cor="${esc(k)}" aria-label="Outra cor"></label></div>`;
  if (t === 'arte') return `${st.a === 'prisma' ? prsCoresHtml(k, st) + '<h3>Relevo</h3>' : ''}<div class="ccr-gr">${CCR_ARTE.map(([a, n, pr]) => ccrBt(st, { a }, n, st.a === a, pr ? P[pr] : null)).join('')}</div>`;
  if (t === 'detalhes') return `<label class="ccr-nome"><span>Nome gravado</span><input type="text" maxlength="22" value="${esc(st.n)}" placeholder="Ex.: Viagens" data-ccr-n="${esc(k)}" autocomplete="off" enterkeyhint="done"></label>
    ${st.a === 'prisma' ? '' : `<h3>Chip</h3><div class="ccr-op" role="group" aria-label="Cor do chip">${CCR_CHIP.map(([h, n]) => `<button type="button" class="chip-${h}${st.h === h ? ' on' : ''}" data-act="ccr-usa" data-id="${esc(k)}" data-o="${esc(JSON.stringify({ h }))}" aria-pressed="${st.h === h}"><i></i>${n}</button>`).join('')}</div>`}
    <h3>Bandeira</h3><div class="ccr-op band" role="group" aria-label="Bandeira do cartão">${[['visa', 'Visa'], ['master', 'Mastercard'], ['elo', 'Elo']].map(([b, n]) => `<button type="button" class="${b}${st.b === b ? ' on' : ''}" data-act="ccr-usa" data-id="${esc(k)}" data-o="${esc(JSON.stringify({ b }))}" aria-pressed="${st.b === b}" aria-label="${n}">${CC_BAND[b]}</button>`).join('')}</div>`;
  return `<div class="ccr-gr">${ccrProntos(k).map(([n, o]) => ccrBt(st, o, n, ccrIgual(st, o))).join('')}</div>`;
}
const ccrEditorHtml = (k) => `<div class="ccr-ed" data-ccr-ed="${esc(k)}"><div class="ccr-abas" role="tablist" aria-label="Personalizar o cartão">${CCR_ABAS.map(([t, n]) => `<button type="button" role="tab" data-act="ccr-aba" data-v="${t}" aria-selected="${CCR.aba === t}">${n}</button>`).join('')}</div><div class="ccr-pn">${ccrAbaHtml(k)}</div></div>`;
const ccrPalcoHtml = (k) => `<div class="ccr-palco" style="--cb:${basCcEstilo(k).c}" data-ccr-palco><div class="ccr-3d"><span class="ccr-frente" role="img" aria-label="Seu cartão ${esc(instDe(k)[1])}" ${ccrAttr(basCcEstilo(k), 'c')}><i class="ccr-brilho"></i></span></div></div>`;
function basTelaCartaoEstilo(o) {
  if (!instDe(o.id)) return basSumiu();
  return basDet('Personalizar cartão', `<div class="ccr-pg">${ccrPalcoHtml(o.id)}${ccrEditorHtml(o.id)}
    <button class="btn primary lg bas-cta" data-act="bas-voltar">Pronto</button><button class="bas-cce-del" data-act="bas-cc-excluir" data-id="${esc(o.id)}">${I_LIXO}Excluir cartão</button></div>`).replace(olhoHtml(), '');
}
// grava a escolha e troca só as imagens e as marcas, sem redesenhar a tela
function ccrUsa(k, o, calado) {
  if (!instDe(k)) return; const st0 = basCcEstilo(k), est = Object.assign({}, S.profile.cartaoEstilo || {}), v = Object.assign({}, est[k], { mt: st0.mt, c: st0.c, a: st0.a }, o); delete v.m;
  if (o.c && !o.h) delete v.h; est[k] = v; S.profile.cartaoEstilo = est; touch('profile'); const st = basCcEstilo(k);
  document.querySelectorAll('[data-ccr-k]').forEach((x) => { if (x.dataset.ccrK !== k) return; const t = x.dataset.ccrT, q = ccrChave(st, t), u = CCR.img.get(q); x.dataset.ccr = q; x.toggleAttribute('data-cristal', st.mt === 'cristal'); x.style.setProperty('--cb', st.c); x.style.setProperty('--ci', st.ink); if (u) x.style.backgroundImage = `url(${u})`; else ccrPede(q, st, t); });
  const pl = document.querySelector('[data-ccr-palco]'); if (pl) { pl.style.setProperty('--cb', st.c); const c = pl.querySelector('.ccr-3d'); if (!calado) { c.classList.remove('troca'); void c.offsetWidth; c.classList.add('troca'); } }
  ccrViva();
  if (!calado) { const pn = document.querySelector('.ccr-pn'); if (pn) pn.innerHTML = ccrAbaHtml(k); basSom('cor'); }
}
function ccrAcao(a, ds) {
  if (a === 'ccr-aba') { const ed = document.querySelector('.ccr-ed'); if (!ed || !CCR_ABAS.some((x) => x[0] === ds.v)) return true; CCR.aba = ds.v; ed.querySelectorAll('[role="tab"]').forEach((b) => b.setAttribute('aria-selected', b.dataset.v === ds.v)); ed.querySelector('.ccr-pn').innerHTML = ccrAbaHtml(ed.dataset.ccrEd); basSom('toque'); return true; }
  if (a !== 'ccr-usa') return false;
  const p = ds.prem && premTodos()[ds.prem]; if (p && !p.ok) { toast(`${p.como}: ${premFalta(p)}`); return true; } if (ds.prem) premVisto(ds.prem);
  let o = {}; try { o = JSON.parse(ds.o); } catch (e) { return true; } ccrUsa(ds.id, o); return true;
}
document.addEventListener('input', (e) => { const t = e.target; if (!t.dataset) return;
  if (t.dataset.ccrCor) { clearTimeout(CCR.t); CCR.t = setTimeout(() => { const k = t.dataset.ccrCor; ccrUsa(k, { c: t.value }, true); const pn = t.closest('.ccr-pn'); if (!pn) return; // com o seletor aberto a aba não é refeita: só as marcas
    const n = ccrCorNome(basCcEstilo(k), instDe(k)); pn.querySelector('.ccr-ct b').textContent = n; pn.querySelectorAll('.ccr-cores button').forEach((b) => b.setAttribute('aria-pressed', b.title === n)); t.parentNode.classList.toggle('on', n === 'Outra cor'); }, 90); }
  else if (t.dataset.prsCor) { const k = t.dataset.prsCor, pn = t.closest('.ccr-pn'), p = [...pn.querySelectorAll('[data-prs-cor]')].map((x) => x.value); clearTimeout(CCR.t); t.parentNode.style.setProperty('--c', t.value); prsMarca(pn, prsNome(p)); prsTroca(Object.assign(basCcEstilo(k), { p })); CCR.t = setTimeout(() => ccrUsa(k, { p }, true), 220); } // o cartão muda junto com o dedo; gravar e repintar a imagem parada, só quando ele para
  else if (t.dataset.ccrN) { clearTimeout(CCR.t); CCR.t = setTimeout(() => ccrUsa(t.dataset.ccrN, { n: t.value.trim() }, true), 160); } });
document.addEventListener('change', (e) => { const k = e.target.dataset && e.target.dataset.prsCor, pn = k && e.target.closest('.ccr-pn'); if (pn) { clearTimeout(CCR.t); ccrUsa(k, { p: [...pn.querySelectorAll('[data-prs-cor]')].map((x) => x.value) }); } }); // fechou o seletor: a miniatura também muda
// colado no alto ao rolar: só então o véu esconde o que passa por baixo
addEventListener('scroll', () => { const p = document.querySelector('[data-ccr-palco]'); if (p) p.classList.toggle('cola', p.getBoundingClientRect().top < 2); }, { passive: true });
// inclina com o dedo ou o mouse, e o brilho corre junto. Só as peças que se mexem recebem estilo, uma vez por quadro: variáveis no palco refaziam o estilo de tudo e pesavam no iPhone
const ccrTilt = { p: null, x: 0, y: 0, a: 0, b: 0, raf: 0, t: 0 };
function ccrTiltAnda() {
  const T = ccrTilt, p = T.p; T.raf = 0; if (!p || !p.isConnected) { T.p = null; return; } T.a += (T.x - T.a) * .28; T.b += (T.y - T.b) * .28;
  const c = p.querySelector('.ccr-3d'), l = p.querySelector('.ccr-brilho'), r = p.querySelector('.ccr-risco canvas'); if (c) c.style.transform = `rotateX(${(-T.b * 26).toFixed(2)}deg) rotateY(${(T.a * 34).toFixed(2)}deg)`;
  if (l) l.style.transform = `translate(${(T.a * 60).toFixed(1)}%, ${(T.b * 60).toFixed(1)}%)`; if (r) r.style.transform = `translateX(${(T.a * 48).toFixed(1)}%)`;
  if (Math.abs(T.x - T.a) + Math.abs(T.y - T.b) > .004) T.raf = requestAnimationFrame(ccrTiltAnda);
}
document.addEventListener('pointermove', (e) => { const p = e.target.closest && e.target.closest('[data-ccr-palco]'); if (!p) return; const T = ccrTilt, r = p.getBoundingClientRect(); if (T.p !== p) { T.p = p; T.a = T.b = 0; } T.x = (e.clientX - r.left) / r.width - .5; T.y = (e.clientY - r.top) / r.height - .5;
  p.classList.add('mexe'); if (!T.raf) T.raf = requestAnimationFrame(ccrTiltAnda); clearTimeout(T.t); T.t = setTimeout(() => { p.classList.remove('mexe'); p.querySelectorAll('.ccr-3d, .ccr-brilho, .ccr-risco canvas').forEach((x) => { x.style.transform = ''; }); T.p = null; }, 1100); }, { passive: true });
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
/* O gesto. Nada aqui escreve estilo a cada quadro: cada escrita refaz o estilo da página inteira e o arraste ficava pesado no iPhone. O dedo só anda o relógio
   de animações paradas (currentTime), e o que acontece ao soltar são animações do próprio navegador, que seguem lisas mesmo com a tela ocupada. */
const ccrCalma = (ms) => { window.calmaVidro = Math.max(window.calmaVidro || 0, performance.now() + ms); }; // o vidro dos botões e a pintura dos cartões esperam o movimento acabar
const CCR_SOLTA = 'cubic-bezier(.22, 1.12, .36, 1)', CCR_CALMA = 'cubic-bezier(.32, .72, 0, 1)', CCR_ENTRA = 'cubic-bezier(.42, 0, .14, 1)'; // assentar com um nada de mola; a curva das folhas do iPhone; e a das entradas, que começa devagar
function basCtLigar() {
  const b = document.querySelector('.bas-ct2-bar'); if (!b || b.dataset.lig) return; b.dataset.lig = '1';
  const W = b.offsetWidth || 258, X = W * 1.2, FORA = W * 1.05, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, C = [...b.querySelectorAll('.bas-ct2-c')].map((e) => ({ e, k: e.dataset.k, voa: false })), n = C.length;
  const lugar = (i) => Math.min(i, 2), pele = (x, y, ry, r, s) => `perspective(1100px) translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;
  const naMao = (x) => { const r = x / W; return pele(x, -Math.abs(r) * 10, r * 14, -3 + r * 12 * lado, 1); }, naPilha = (q) => pele(q * 11, q * -13, 0, -3, 1 - q * .04); let lado = 1; // lado: pego por baixo, ele inclina ao contrário
  const casa = () => C.forEach((c, i) => { c.e.style.transform = naPilha(lugar(i)); if (!c.voa) c.e.style.zIndex = 20 - i; c.e.style.setProperty('--o', lugar(i)); c.e.classList.toggle('on', !i); });
  const anda = (c, q, op) => c.e.animate(q.map((t) => (typeof t === 'string' ? { transform: t } : t)), { duration: calmo ? 1 : 420, easing: CCR_SOLTA, ...op });
  let dedo = null, am = [], maos = null, x = 0, mexeu = 0;
  // o relógio do arraste: o da frente vai de -X a X, e os de trás avançam um lugar
  const pega = () => { const c = C[0]; b.querySelectorAll('.bas-ct2-c').forEach((e) => { if (e === c.e || !C.find((o) => o.e === e).voa) e.getAnimations().forEach((a) => a.cancel()); }); c.voa = false; c.e.style.zIndex = 25;
    maos = [anda(c, [naMao(-X), naMao(0), naMao(X)], { duration: 2000, easing: 'linear', fill: 'both' }), ...C.slice(1, 3).filter((o) => !o.voa).map((o) => { const i = C.indexOf(o); return anda(o, [naPilha(i), naPilha(i - 1)], { duration: 1000, easing: 'linear', fill: 'both' }); })]; maos.forEach((a) => a.pause()); };
  const avanco = () => (n > 1 ? Math.min(1, Math.abs(x) / (W * .75)) : 0), leva = () => { const q = Math.max(-X, Math.min(X, x)); maos[0].currentTime = 1000 + (q / X) * 1000; const v = avanco() * 1000; for (let i = 1; i < maos.length; i++) maos[i].currentTime = v; };
  const larga = () => { if (maos) maos.forEach((a) => a.cancel()); maos = null; };
  const volta = () => { const q = avanco(); C.slice(1, 3).forEach((o) => { const i = C.indexOf(o); if (!o.voa) anda(o, [naPilha(i - q), naPilha(i)]); }); anda(C[0], [naMao(x), naMao(0)]); larga(); casa(); x = 0; };
  // as informações de cada cartão ficam prontas antes: na troca, só esse bloco muda, nunca a página
  const guarda = new Map(), faz = (k) => { if (guarda.has(k)) return guarda.get(k); const t = document.createElement('template'); t.innerHTML = basTelaCartao({ id: k }); const o = { fo: t.content.querySelector('.bas-ct2-folha'), bt: [...t.content.querySelectorAll('.bas-ct2-lado button')] }; guarda.set(k, o); return o; };
  let espera = 0; const prepara = () => { clearTimeout(espera); if (n > 1) espera = setTimeout(() => { if (b.isConnected && !dedo) faz(C[1].k); }, 650); };
  const conta = (k) => { const pg = b.closest('.bas-ct2'), ja = pg && pg.parentElement.querySelector('.bas-ct2-folha'), o = faz(k); if (!ja || !o.fo || !b.isConnected) return;
    pg.querySelectorAll('.bas-ct2-lado button').forEach((e, i) => { const q = o.bt[i]; if (q) [...q.attributes].forEach((a) => { if (a.name.startsWith('data-') && !a.name.startsWith('data-glass')) e.setAttribute(a.name, a.value); }); });
    ja.replaceWith(o.fo); guarda.delete(k); if (!calmo) o.fo.animate([{ opacity: .2, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' }); prepara(); };
  const joga = (d, v) => { const t = basPilha()[basPilha().length - 1]; if (n < 2 || !t || t.t !== 'cartao') return; ccrCalma(900); const c = C.shift(), q = avanco(), x0 = x; C.push(c); c.voa = true;
    C.slice(0, 2).forEach((o, i) => { if (!o.voa) anda(o, [naPilha(i + 1 - q), naPilha(i)]); }); const fora = naMao(d * FORA), sai = Math.max(130, Math.min(230, (FORA - Math.abs(x0)) / Math.max(1.2, Math.abs(v || 0))));
    const a1 = anda(c, [naMao(x0), fora], { duration: calmo ? 1 : sai, easing: 'cubic-bezier(.3, .4, .6, 1)', fill: 'forwards' }); larga(); c.e.style.zIndex = 25; x = 0; casa();
    a1.onfinish = () => { if (!c.voa) return; c.voa = false; c.e.style.zIndex = 20 - C.indexOf(c); anda(c, [fora, naPilha(lugar(C.indexOf(c)))], { duration: calmo ? 1 : 400, easing: CCR_CALMA }); a1.cancel(); }; // já saiu de cima da pilha: volta por trás dela
    const k = C[0].k; t.id = k; b.dataset.id = k; const ks = basGastoInsts().map((o) => o.k); if (ks.includes(k)) S.basRolAt = ks.indexOf(k); // ao voltar, Seus cartões abre neste
    const h = b.closest('.bas-ct2').parentElement.querySelector('.bas-tit'); if (h) h.textContent = instDe(k)[1]; const px = b.querySelector('.bas-ct2-prox'); if (px) px.setAttribute('aria-label', `Próximo cartão: ${instDe(C[1].k)[1]}`);
    basSom('carta'); basHaptico(); requestAnimationFrame(() => setTimeout(() => { if (C[0].k === k) { conta(k); ccrViva(); } }, 0)); }; // o cartão já está no ar quando os números trocam
  b.addEventListener('pointerdown', (e) => { if (e.button > 0 || dedo) return; const q = b.getBoundingClientRect(); lado = e.clientY < q.top + q.height * .58 ? 1 : -1; dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, ok: false }; am = [[e.clientX, e.timeStamp]]; });
  b.addEventListener('pointermove', (e) => { if (!dedo || e.pointerId !== dedo.id) return; const dx = e.clientX - dedo.x;
    if (!dedo.ok) { if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(e.clientY - dedo.y)) return; dedo.ok = true; dedo.x += Math.sign(dx) * 5; x = 0; pega(); b.classList.add('arrasta'); try { b.setPointerCapture(e.pointerId); } catch (er) { /* ignora */ } }
    x = (e.clientX - dedo.x) * (n > 1 ? 1 : .25); mexeu = Date.now(); ccrCalma(700); leva(); am.push([e.clientX, e.timeStamp]); if (am.length > 6) am.shift(); });
  const solta = (e) => { if (!dedo || e.pointerId !== dedo.id) return; const d = dedo; dedo = null; b.classList.remove('arrasta'); mexeu = Date.now();
    if (!d.ok) { if (e.type === 'pointerup') { const em = document.elementFromPoint(e.clientX, e.clientY), k = em && em.closest('.bas-ct2-c'); if (k && k !== C[0].e) joga(-1); else puxa(); } return; } // tocar na ponta de um de trás passa; no da frente, ele mostra que se move
    const a0 = am[0], a1 = am[am.length - 1], v = a1[1] > a0[1] && e.timeStamp - a1[1] < 90 ? (a1[0] - a0[0]) / (a1[1] - a0[1]) : 0, vai = x + v * 170;
    if (e.type === 'pointerup' && n > 1 && Math.abs(vai) > W * .34 && Math.sign(vai) === Math.sign(x)) joga(Math.sign(vai), v); else volta(); }; // rolagem que rouba o gesto (pointercancel) nunca troca o cartão
  b.addEventListener('pointerup', solta); b.addEventListener('pointercancel', solta);
  b.addEventListener('click', (e) => { if (e.target.closest('.bas-ct2-prox')) joga(-1); });
  // o convite: o da frente desliza para o lado, mostra o de trás e volta; repete sempre que a tela fica parada
  const puxa = () => { if (n < 2 || calmo || dedo || C.some((c) => c.voa)) return; lado = 1; const t = { duration: 1250, easing: 'linear' }, s = 'cubic-bezier(.45, 0, .3, 1)';
    anda(C[0], [{ transform: naMao(0), easing: s }, { transform: naMao(-46), offset: .34, easing: s }, { transform: naMao(0), offset: .66, easing: s }, { transform: naMao(-12), offset: .82, easing: s }, { transform: naMao(0) }], t);
    anda(C[1], [{ transform: naPilha(1), easing: s }, { transform: naPilha(.6), offset: .34, easing: s }, { transform: naPilha(1), offset: .66 }, { transform: naPilha(1) }], t); };
  casa(); prepara(); if (n > 1 && !calmo) { const tic = () => { if (!b.isConnected) return; if (!document.hidden && Date.now() - mexeu > 2500) puxa(); setTimeout(tic, 4200); }; setTimeout(tic, 1500); }
}
/* ---- entrada das telas de cartão, sem View Transitions ---- */
// o que fica da tela anterior: em Gastos, o topo e a folha (só o que está à vista) e o lugar de cada cartão da pilha; em Seus cartões, o da frente e o seguinte; num cartão, ele mesmo
function ccrDe(t) {
  const copia = (e, corta) => { const r = e.getBoundingClientRect(), c = e.cloneNode(!corta); if (corta) for (const q of e.children) { if (q.getBoundingClientRect().top > innerHeight) break; c.appendChild(q.cloneNode(true)); } c.querySelectorAll('[id]').forEach((q) => q.removeAttribute('id')); c.removeAttribute('id'); c.classList.add('ccr-fica'); c.setAttribute('aria-hidden', 'true'); c.inert = true;
    c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${corta ? innerHeight - Math.min(r.top, innerHeight) + 60 : r.height}px;overflow:hidden`; return { c, r }; };
  if (t.t === 'cartoes') { const bg = document.querySelector('.bas-pg-g > .bas-gt-bg'), fo = document.querySelector('.bas-pg-g > .bas-gt-folha'), L = [...document.querySelectorAll('.bas-gt-pilha:not(.bas-gt-vazia) .bas-gt-c')].map((e) => e.getBoundingClientRect());
    if (bg && fo && L.length) return { L, topo: copia(bg), folha: copia(fo, true) }; const c = document.querySelector('.bas-ct2-bar'); return c ? { em: c.getBoundingClientRect() } : {}; }
  const fr = document.querySelector('.bas-rol-i.frente'); if (!fr) return {}; const pr = document.querySelector(`.bas-rol-i[data-i="${(+fr.dataset.i + 1) % document.querySelectorAll('.bas-rol-i').length}"]`);
  return { r: fr.getBoundingClientRect(), r1: pr && pr.style.visibility !== 'hidden' && !pr.querySelector('.bas-rol-novo') ? pr.getBoundingClientRect() : null };
}
function ccrEntra(t, de) {
  ccrCalma(900);
  const v = document.querySelector('#view'), some = (q, atraso, dur = 320) => v.querySelectorAll(q).forEach((e) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur, delay: atraso, easing: 'ease-out', fill: 'backwards' }));
  const meio = (r) => [r.left + r.width / 2, r.top + r.height / 2], calma = { duration: 720, easing: CCR_ENTRA, fill: 'backwards' };
  if (t.t === 'cartoes') { const L = [...v.querySelectorAll('.bas-rol-i')].filter((e) => e.style.visibility !== 'hidden').sort((a, b) => b.style.zIndex - a.style.zIndex).slice(0, 3).map((e) => e.querySelector('.bas-rol-f'));
    some('.bas-nav, .bas-tit', de.L ? 240 : 120); some('.bas-rol-tr, .bas-rol-info', de.L ? 440 : 260, 380);
    if (de.em && L[0]) { const r = L[0].getBoundingClientRect(), a = meio(de.em), b = meio(r); L[0].animate([{ transform: `translate(${a[0] - b[0]}px, ${a[1] - b[1]}px) rotate(90deg) scale(${de.em.height / r.width})` }, { transform: 'none' }], calma); L.slice(1).forEach((f) => f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 260, fill: 'backwards' })); return; }
    if (!de.L) return; const casa = document.querySelector('.bas-tela') || v;
    // a folha de Gastos desce como uma folha do iPhone e descobre os cartões, que já estavam ali: eles só se abrem até o lugar de cada um
    [[de.topo.c, [{ opacity: 1 }, { opacity: 0 }], 460], [de.folha.c, [{ transform: 'none' }, { transform: `translateY(${innerHeight - de.folha.r.top + 60}px)` }], 720]].forEach(([c, q, d], i) => { c.style.zIndex = i ? 40 : 0; casa.appendChild(c); c.animate(q, { duration: d, easing: i ? CCR_ENTRA : 'ease-in-out', fill: 'forwards' }).finished.finally(() => c.remove()); });
    L.forEach((f, i) => { const a = de.L[Math.min(i, de.L.length - 1)], r = f.getBoundingClientRect(), k = a.width / r.width; f.animate([{ transform: `translate(${a.left + a.width / 2 - r.left - r.width / 2}px, ${a.top + (r.height * k) / 2 - r.top - r.height / 2}px) scale(${k})` }, { transform: 'none' }], { ...calma, duration: 780, delay: i * 30 }); f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }); });
    return; }
  some('.bas-nav, .bas-tit', 60); some('.bas-ct2-lado', 220); const fo = v.querySelector('.bas-ct2-folha'); if (fo) fo.animate([{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { ...calma, duration: 620, delay: 160 });
  const b = v.querySelector('.bas-ct2-bar'); if (!b) return; const q = b.getBoundingClientRect(), m = meio(q);
  // o cartão deitado gira até ficar em pé, com o seguinte vindo do lugar dele logo atrás; sem Seus cartões por trás, o baralho só sobe
  [...b.querySelectorAll('.bas-ct2-c')].forEach((e, i) => { const r = i === 1 && de.r1 ? de.r1 : de.r, a = r && meio(r), k = de.r && de.r.width / q.height * (i ? .94 : 1);
    const ini = r ? `perspective(1100px) translate(${(a[0] - m[0]).toFixed(1)}px, ${(a[1] - m[1]).toFixed(1)}px) rotateY(0deg) rotate(-90deg) scale(${k.toFixed(4)})` : 'perspective(1100px) translate(0px, 60px) rotateY(0deg) rotate(-3deg) scale(.96)';
    e.animate([{ transform: ini }, { transform: e.style.transform }], calma); if (!r || i > 1) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: i > 1 && r ? 420 : 0, fill: 'backwards' }); });
}
