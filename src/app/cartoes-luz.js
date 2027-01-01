/* A luz do cartão, ponto a ponto (chamada por cartoes.js): material, relevo da arte, chanfro da borda e folha metálica das linhas finas.
   Roda num Worker; o mesmo arquivo é carregado na página para quando não há Worker. */
'use strict';
// desfoque de caixa em Float32 (o Safari não tem ctx.filter)
function ccrBorra(a, W, H, r) {
  if (r < 1) return a; const t = new Float32Array(a.length), n = 2 * r + 1;
  for (let y = 0; y < H; y++) { let s = 0; const o = y * W; for (let i = -r; i <= r; i++) s += a[o + Math.min(W - 1, Math.max(0, i))]; for (let x = 0; x < W; x++) { t[o + x] = s / n; s += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
  const b = new Float32Array(a.length);
  for (let x = 0; x < W; x++) { let s = 0; for (let i = -r; i <= r; i++) s += t[Math.min(H - 1, Math.max(0, i)) * W + x]; for (let y = 0; y < H; y++) { b[y * W + x] = s / n; s += t[Math.min(H - 1, y + r + 1) * W + x] - t[Math.max(0, y - r) * W + x]; } }
  return b;
}
/* O material Luz (30/12/2026, vídeo de referência do Nathan): uma dobra em curva divide o cartão e, de tempos em tempos, uma luz passa por cima.
   Ela cresce na dobra, desliza para baixo pela face da esquerda e sobe pela da direita até sair; atrás dela a face escurece e se acende de novo. Lisa: o granulado foi recusado.
   É um campo só, de 0 (a cor cheia) a 1 (a luz), pintado por uma rampa de quatro cores. p = o caminho da luz, de 0 (na dobra) a CCR_ONDA_P (já saiu; é o cartão parado).
   A mesma conta está em GLSL em cartoes.js (CCR_GLSL): mudou aqui, mude lá. */
const CCR_ONDA_P = 1.3;
const ccrSs = (a, b, x) => { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
function ccrOnda(U, V, p) {
  const X = U * 1.586, sd = X - 1.586 * (.5 + .05 * V + .2 * V * V), w = (X - .915) * .7 - (V - .5) * .71, vivo = ccrSs(0, .14, p), volta = ccrSs(.5, 1.1, p), k = ccrSs(0, .5, p);
  const e0 = .95 * (1 - ccrSs(-.06, .92, -sd * (.7 + .6 * V))) * (1 - ccrSs(.08, .42, p) * .55 * (1 - volta));     // a face da esquerda: acesa na dobra, cheia embaixo
  const d0 = ccrSs(.62, 1.44, (X - .8) * .62 + V * .86) * (1 - ccrSs(.2, .55, p) * .7 * (1 - volta));                // a da direita: cheia na dobra, acesa no canto de baixo
  const qe = sd * .75 * (1 - k) + (w + .05) * k, be = (qe + p * 1.05) / (.19 - .02 * k), bd = (w + .24 - p * 1.12 - .06 * sd) / (.125 + .09 * sd);
  const fe = Math.exp(-be * be) * vivo, fd = Math.exp(-bd * bd) * vivo, e = e0 + (1 - e0) * fe, d = d0 + (1 - d0) * fd;
  const calma = (1 - V) * (1 - vivo * (1 - ccrSs(.95, 1.3, p))), m = ccrSs(-.005 - .02 * calma, .005 + .03 * calma, sd); /* parado, a dobra é macia no alto; com a luz passando, nítida */ return e + (d - e) * m;
}
// a rampa: uma curva só que passa pelas quatro cores [fundo, tom, claro, luz], sem degrau entre elas
function ccrRampa(P, l) { const q = 1 - l, a = q * q * q, b = 3 * q * q * l / 6, c = 3 * q * l * l / 6, d = l * l * l;
  return [0, 1, 2].map((i) => Math.max(0, Math.min(1, a * P[0][i] + b * (-5 * P[0][i] + 18 * P[1][i] - 9 * P[2][i] + 2 * P[3][i]) + c * (2 * P[0][i] - 9 * P[1][i] + 18 * P[2][i] - 5 * P[3][i]) + d * P[3][i]))); }
const ccrTabela = (P) => { const t = new Float32Array(3075); for (let i = 0; i <= 1024; i++) t.set(ccrRampa(P, i / 1024), i * 3); return t; };
const ccrSorte = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
function ccrLuz({ W, H, mt, cor: B, lum, a, cru, F, pal, impr }) {
  const u = W / 880, D = new Uint8ClampedArray(W * H * 4), metal = mt === 'aco', cristal = mt === 'cristal', perola = mt === 'perola', escuro = lum < .16, claro = lum > .7, quente = B[0] > .75 && B[1] > .65 && B[2] < .5, onda = mt === 'luz';
  const r6 = Math.round(6 * u), fino = ccrBorra(cru, W, H, Math.max(1, Math.round(1.3 * u))), lg = ccrBorra(ccrBorra(cru, W, H, r6), W, H, r6), R = ccrSorte(4711), alt = new Float32Array(W * H); for (let i = 0; i < alt.length; i++) alt[i] = fino[i] * .55 + lg[i] * .75;
  // riscos do metal escovado: cada linha tem o seu tom, que muda devagar ao longo dela
  const e1 = new Float32Array(H), e2 = new Float32Array(H); for (let y = 0; y < H; y++) { e1[y] = R() - .5; e2[y] = R() * 6.28; } const ruido = new Float32Array(4096); for (let i = 0; i < 4096; i++) ruido[i] = R() - .5;
  const raio = 54.1 * u, bz = 3.4 * u, tab = onda ? ccrTabela(pal) : null, ganho = (metal ? 5.2 : cristal ? 6 : 4.4) * u; let rn = 0; const reto = (a === 'liso' || a === 'prisma') && !onda; // sem relevo: a base é calma e a luz é um risco em curva por cima (ccrRisco, em cartoes.js)
  for (let y = 0, p = 0; y < H; y++) for (let z = 0; z < W; z++, p++) {
    const U = z / W, V = y / H, h = alt[p], hx = z < W - 1 ? alt[p + 1] - h : 0, hy = y < H - 1 ? alt[p + W] - h : 0; if (!(z & 1023)) rn = (R() * 4096) | 0; const gr = ruido[(p * 7 + rn) & 4095];
    let nx = -hx * ganho, ny = -hy * ganho; if (F && !onda) { nx += (F[p * 4] - 128) / 256; ny += (F[p * 4 + 1] - 128) / 256; }
    const qx = Math.abs(z + .5 - W / 2) - (W / 2 - raio), qy = Math.abs(y + .5 - H / 2) - (H / 2 - raio), canto = qx > 0 && qy > 0, q0 = canto ? Math.sqrt(qx * qx + qy * qy) : qx > qy ? qx : qy, dd = raio - q0; // distância até a borda
    if (dd < 9 * u) { const f = ccrSs(1.5 * u, 9 * u, dd); nx *= f; ny *= f; } // o relevo termina antes da quina: a linha que a cortava deixava um ponto branco na borda
    if (dd < bz) { const f = ccrSs(0, 1, 1 - (dd > 0 ? dd : 0) / bz) * .62, ex = canto ? qx / (q0 || 1) : qx > qy ? 1 : 0, ey = canto ? qy / (q0 || 1) : qx > qy ? 0 : 1; nx += (z < W / 2 ? -ex : ex) * f; ny += (y < H / 2 ? -ey : ey) * f; }
    const dif = -(nx * .55 + ny * .83), macro = U * .55 + V * .75; // luz do alto, um pouco à esquerda; macro: 0 no canto aceso, 1,3 na sombra
    let r = B[0], g = B[1], b = B[2], luz, sp;
    if (onda) { // a luz, o relevo por cima e um fio claro na borda; impr = só o relevo e o fio, em transparente, para ficar sobre a luz viva
      const q = p * 4, fio = dd < 2.2 * u ? (1 - Math.max(0, dd) / (2.2 * u)) * .5 : 0, rel = dd < bz ? 0 : dif * .55;
      if (impr) { const al = Math.max(Math.abs(rel), fio), t = rel < 0 && -rel > fio ? 0 : 255; D[q] = D[q + 1] = D[q + 2] = t; D[q + 3] = Math.min(1, al) * 255; continue; }
      const k = Math.round(ccrOnda(U, V, CCR_ONDA_P) * 1024) * 3; for (let i = 0; i < 3; i++) { const c = tab[k + i], v = c + (rel > 0 ? 1 - c : c) * rel; D[q + i] = (v + (1 - v) * fio) * 255 + gr; /* gr: meio tom de ruído, para o degradê não marcar degraus */ } D[q + 3] = 255; continue;
    }
    if (metal && reto) { luz = (.9 - macro * .22 + dif * .5) * (1 + e1[y] * .075 + Math.sin(U * 9 + e2[y]) * .015 + gr * .045); sp = escuro ? .012 : 0; r = r * .92 + .03; g = g * .92 + .03; b = b * .92 + .035; }
    else if (metal) {
      const q = U * 1.05 + V * .42 + nx * .35, fx = .5 + .5 * Math.cos((q - .3) * 5.4), f2 = .5 + .5 * Math.cos((q - .1) * 12.6 + 1.2), x3 = fx * fx * fx;
      luz = (.58 + .42 * fx * fx + .1 * f2 + dif * .5) * (1 + e1[y] * .085 + Math.sin(U * 9 + e2[y]) * .02 + gr * .05); sp = x3 * x3 * fx * .34 * (escuro ? .6 : 1); r = r * .9 + .04; g = g * .9 + .04; b = b * .9 + .04;
    } else {
      luz = (escuro ? 1.32 : claro ? 1.06 : 1.13) - macro * (escuro ? .62 : claro ? .2 : .42) + dif * (claro ? .32 : .5) + h * (claro ? -.05 : .07) + gr * .028;
      const s = (U * .8 + V * .6 - .2 + (nx + ny) * .16) / .34; sp = Math.exp(-s * s) * (perola ? .17 : escuro ? .1 : .085);
      if (perola) { const t = (U * 1.3 - V * .9 + nx * .6 + h * .3) * 6.2, k = claro ? .13 : .12, m = claro ? 0 : .7; r += (m + Math.cos(t)) * k * .6; g += (m + Math.cos(t + 2.1)) * k * .45; b += (m + Math.cos(t + 4.1)) * k * .85; }
      if (escuro) { r += .022; g += .022; b += .026; }
    }
    if (quente && luz < 1) g *= 1 - (1 - luz) * .34; // amarelo na sombra vai para o laranja, não para o verde
    if (dif > 0) sp += dif * dif * (metal ? .5 : .28);
    r = r * luz + sp; g = g * luz + sp; b = b * luz + sp; const q = p * 4; D[q + 3] = 255;
    if (cristal) { const br = Math.exp(-dd / (15 * u)); D[q + 3] = (.5 + br * .3 + Math.abs(dif) * .55 + h * .18 + sp * 1.4 - macro * .07) * 255; r += .1 + br * .22; g += .1 + br * .22; b += .1 + br * .22; }
    D[q] = r * 255; D[q + 1] = g * 255; D[q + 2] = b * 255;
  }
  return D;
}
if (typeof document === 'undefined') self.onmessage = (e) => { const D = ccrLuz(e.data); self.postMessage({ id: e.data.id, D }, [D.buffer]); };
