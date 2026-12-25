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
const ccrSorte = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
function ccrLuz({ W, H, mt, cor: B, lum, a, folha, cru, F }) {
  const u = W / 880, D = new Uint8ClampedArray(W * H * 4), metal = mt === 'aco', cristal = mt === 'cristal', perola = mt === 'perola', escuro = lum < .16, claro = lum > .7, verniz = (a === 'simbolo' || a === 'cifrao') && !metal && !cristal, quente = B[0] > .75 && B[1] > .65 && B[2] < .5, estampa = a === 'cedula' || a === 'ceu' ? (metal ? .45 : .8) : 0;
  const r6 = Math.round(6 * u), fino = ccrBorra(cru, W, H, estampa ? Math.round(.9 * u) : Math.max(1, Math.round(1.3 * u))), lg = ccrBorra(ccrBorra(cru, W, H, r6), W, H, r6), R = ccrSorte(4711), alt = new Float32Array(W * H); for (let i = 0; i < alt.length; i++) alt[i] = fino[i] * .55 + lg[i] * .75;
  // riscos do metal escovado: cada linha tem o seu tom, que muda devagar ao longo dela
  const e1 = new Float32Array(H), e2 = new Float32Array(H); for (let y = 0; y < H; y++) { e1[y] = R() - .5; e2[y] = R() * 6.28; } const ruido = new Float32Array(4096); for (let i = 0; i < 4096; i++) ruido[i] = R() - .5;
  const raio = 32.7 * u, bz = 2.4 * u, ganho = (metal ? 5.2 : cristal ? 6 : verniz ? 1.5 : 4.4) * u; let rn = 0;
  for (let y = 0, p = 0; y < H; y++) for (let z = 0; z < W; z++, p++) {
    const U = z / W, V = y / H, h = alt[p], hx = z < W - 1 ? alt[p + 1] - h : 0, hy = y < H - 1 ? alt[p + W] - h : 0; if (!(z & 1023)) rn = (R() * 4096) | 0; const gr = ruido[(p * 7 + rn) & 4095];
    let nx = -hx * ganho, ny = -hy * ganho; if (F) { nx += (F[p * 4] - 128) / 256; ny += (F[p * 4 + 1] - 128) / 256; }
    const qx = Math.abs(z + .5 - W / 2) - (W / 2 - raio), qy = Math.abs(y + .5 - H / 2) - (H / 2 - raio), canto = qx > 0 && qy > 0, q0 = canto ? Math.sqrt(qx * qx + qy * qy) : qx > qy ? qx : qy, dd = raio - q0; // distância até a borda
    if (dd < bz) { const f = (1 - (dd > 0 ? dd : 0) / bz) * .9, ex = canto ? qx / (q0 || 1) : qx > qy ? 1 : 0, ey = canto ? qy / (q0 || 1) : qx > qy ? 0 : 1; nx += (z < W / 2 ? -ex : ex) * f; ny += (y < H / 2 ? -ey : ey) * f; }
    const dif = -(nx * .55 + ny * .83), macro = U * .55 + V * .75; // luz do alto, um pouco à esquerda; macro: 0 no canto aceso, 1,3 na sombra
    let r = B[0], g = B[1], b = B[2], luz, sp;
    if (estampa) { const f = Math.min(1, Math.abs(fino[p]) * (a === 'ceu' ? 1.5 : 1.9)) * estampa * (a === 'ceu' ? .95 : .68 + .32 * Math.cos((U * 1.3 + V * .8 - .55) * 4.2)); r += (folha[0] - r) * f; g += (folha[1] - g) * f; b += (folha[2] - b) * f; }
    if (metal) {
      const q = U * 1.05 + V * .42 + nx * .35, fx = .5 + .5 * Math.cos((q - .3) * 5.4), f2 = .5 + .5 * Math.cos((q - .1) * 12.6 + 1.2), x3 = fx * fx * fx;
      luz = (.58 + .42 * fx * fx + .1 * f2 + dif * .5) * (1 + e1[y] * .085 + Math.sin(U * 9 + e2[y]) * .02 + gr * .05); sp = x3 * x3 * fx * .34 * (escuro ? .6 : 1); r = r * .9 + .04; g = g * .9 + .04; b = b * .9 + .04;
    } else {
      luz = (escuro ? 1.32 : claro ? 1.06 : 1.13) - macro * (escuro ? .62 : claro ? .2 : .42) + dif * (claro ? .32 : .5) + h * (claro ? -.05 : .07) + gr * .028;
      const s = (U * .8 + V * .6 - .2 + (nx + ny) * .16) / .34; sp = Math.exp(-s * s) * (perola ? .17 : escuro ? .1 : .085);
      if (verniz) { const k = fino[p] / .535, v = k < 0 ? 0 : k > 1 ? 1 : k, z1 = (U * .92 + V * .5 - .86) / .3, bri = Math.exp(-z1 * z1); luz += v * (claro ? -.045 : .05); sp += v * (escuro ? .05 : claro ? .14 : .1) * bri; } // verniz localizado: liso sobre o fosco, só o brilho muda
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
