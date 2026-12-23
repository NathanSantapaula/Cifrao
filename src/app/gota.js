// Saída e volta da caixa de inserir (Inserir gasto, Investir...): o líquido nasce da barra de abas no mesmo material dela, estica preso por um
// pescoço no centro, solta e assenta (em volta do Cifrão, quando ele fica no meio). Barra e caixa são uma forma só, unida por distância
// (SDF) e pintada num canvas pequeno com o fundo, o fio de luz e o halo da barra (--nb-fundo, --nb-luz e --nb-aro em app.css: mudou lá, mude GT_MAT).
// No fim o canvas dá lugar à caixa de verdade, que já é igual. `tb._ins` e `tb._nb` são as medidas (basNbForma).
const GT_MAT = {
  oled: { f: [28, 28, 30], luz: .05, luzAte: .55, aro: [255, [[0, .42], [.26, .13], [.58, .11], [.78, .22], [1, .55]]], aroBarra: .12 },
  light: { f: [250, 250, 250], luz: 1, luzAte: .6, aro: [0, [[0, .07], [.4, .12], [.6, .1], [1, .2]]], aroBarra: .11 },
};
const gtMola = (ms, w, z) => { if (ms <= 0) return 0; const t = ms / 1000, d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t)); };
const gtSuave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const gtMix = (a, b, t) => a + (b - a) * t;
// a forma no instante `ms`: altura do centro (y), largura, altura, força do pescoço (k) e recorte do Cifrão (q)
const gtPousa = (ms, w, z) => gtMix(gtMola(ms, w, z), 1, gtSuave(430, 720, ms)); // a mola chega inteira ao fim antes de a caixa de verdade entrar
function gtPasso(ms, sai, de, fim, base) {
  if (sai) return { y: gtMix(de.y, fim.y, gtPousa(ms, 12.5, .6)), w: gtMix(de.w, fim.w, gtMix(gtMola(ms - 65, 12.5, .72), 1, gtSuave(430, 720, ms))),
    h: gtMix(de.h, fim.h, gtPousa(ms, 14, .8)) * (1 + .16 * gtSuave(0, 120, ms) * (1 - gtSuave(150, 330, ms))), k: 38 * (1 - gtSuave(230, 390, ms)), q: gtSuave(200, 430, ms) };
  return { y: gtMix(de.y, base.y, gtSuave(50, 340, ms)), w: gtMix(de.w, base.w, gtSuave(0, 260, ms)), h: gtMix(de.h, base.h, gtSuave(80, 320, ms)), k: 34 * gtSuave(40, 180, ms), q: 1 - gtSuave(0, 150, ms) };
}
// roda a cada quadro: raiz em vez de Math.hypot (lento) e atalho para o que está todo dentro ou todo fora da forma
function gtPinta(img, esc, X0, Y0, p, nb, cx, M) {
  const { width: W, height: H, data: D } = img; const rad = Math.min(p.w, p.h) / 2, bx = p.w / 2 - rad, by = p.h / 2 - rad, sq = Math.sqrt, F = M.f;
  const [tom, st] = M.aro, compr = .866 * p.w + .5 * p.h, topo = p.y - p.h / 2, R2 = nb ? nb.r + gtMix(-14, 6, p.q) : 0;
  const aro = (t) => { for (let i = 1; i < st.length; i++) if (t <= st[i][0]) return gtMix(st[i - 1][1], st[i][1], Math.max(0, t - st[i - 1][0]) / (st[i][0] - st[i - 1][0])); return st[st.length - 1][1]; };
  // cantos arredondados onde o círculo do Cifrão encontra a reta: os mesmos arcos de basNbForma (raio 9 na barra, 11 na caixa). Dentro do leque do canto, devolve a distância ao centro dele
  const arco = (R, fy, k) => { const dy = nb.cy - fy, q = (R + k) ** 2 - dy * dy; return q > 0 ? [sq(q), fy, dy] : null; }, B1 = nb && arco(nb.r, -9, 9), B2 = nb && R2 > 0 && arco(R2, p.y + p.h / 2 - 11, 11);
  const canto = (ax, y, a) => { const vx = ax - a[0], vy = y - a[1]; return vx <= 0 && vx * a[2] + vy * a[0] >= 0 ? sq(vx * vx + vy * vy) || .001 : 0; };
  const KX = new Float32Array(W); for (let i = 0; i < W; i++) { const x = X0 + (i + .5) / esc - cx; KX[i] = p.k * Math.exp(-x * x / 900); }
  D.fill(0);
  for (let j = 0; j < H; j++) { const y = Y0 + (j + .5) / esc, some = 1 - gtSuave(4, 8, y); if (!some) continue;
    const ay = y - p.y, dy = Math.abs(ay) - by, luzC = M.luz * Math.max(0, 1 - Math.max(0, y - topo) / p.h / M.luzAte), ny = nb ? (y - nb.cy) * (y - nb.cy) : 0;
    for (let i = 0, o = j * W * 4; i < W; i++, o += 4) { const x = X0 + (i + .5) / esc - cx, K = KX[i];
      const dx = Math.abs(x) - bx; let c = (dx > 0 && dy > 0 ? sq(dx * dx + dy * dy) : dx > dy ? dx : dy) - rad, b = -y;
      if (nb && x < 70 && x > -70) { const n = sq(x * x + ny), a = n - nb.r, r = R2 - n, ax = x < 0 ? -x : x; let v = canto(ax, y, B1);
        b = v ? 9 - v : b < a ? b : a; v = B2 && canto(ax, y, B2); c = v ? v - 11 : c > r ? c : r; } // a barra com a elevação do Cifrão e a caixa com o recorte paralelo
      const men = c < b ? c : b; if (men > K * .25 + 1) continue;
      const df = c > b ? c - b : b - c, e = K > df ? (K - df) / K : 0, d = men - e * e * K * .25; if (d > 1) continue;
      const vis = Math.min(1, Math.max(0, .5 - d * esc)) * gtSuave(0, .5, b - d) * some; if (!vis) continue; // só o que não é a barra parada
      const naCaixa = gtSuave(-6, 6, b - c), l = gtMix(M.luz, luzC, naCaixa); let ar = 0;
      if (d > -7) { const fio = Math.min(1, Math.max(0, (1.3 + d) * esc + .5)); ar = (1 - (1 - fio) * (d > -4 ? .86 : 1) * .9) * gtMix(M.aroBarra, aro((x * .866 + ay * .5) / compr + .5), naCaixa); }
      for (let q = 0; q < 3; q++) { const f = F[q] + (255 - F[q]) * l; D[o + q] = f + (tom - f) * ar; } D[o + 3] = vis * 255; } }
}
function basGota(tb, sai) {
  const fim = () => { tb.classList.remove('gota'); tb._gt = null; };
  if (tb._gt) { cancelAnimationFrame(tb._gt.raf); tb._gt.cv.remove(); }
  const antes = tb._gt && tb._gt.p; if (matchMedia('(prefers-reduced-motion: reduce)').matches) { fim(); return; }
  const cv = document.createElement('canvas'); cv.className = 'bas-gota'; cv.setAttribute('aria-hidden', 'true'); tb.classList.toggle('gota', sai); // com a classe, a caixa mostra só o texto: o corpo é o do canvas
  const g = tb._gt = { cv, raf: 0, p: antes }; let t0 = 0, img, x2, esc, X0, Y0, cx, nb, alvo, base, de; const dur = sai ? 820 : 380;
  const quadro = (t) => {
    if (tb._gt !== g) return; if (t0 && !cv.isConnected) { fim(); return; }
    if (!t0) { // medir só agora: a barra acabou de ser montada
      const c = tb.querySelector(':scope > .bas-ins'); if (c && c.offsetWidth) { const e = getComputedStyle(c), h = parseFloat(e.height); tb._ins = { w: parseFloat(e.width), h, y: c.offsetTop + 1 + h / 2 }; } // com a fração do pixel
      alvo = tb._ins; if (!alvo || sai && !c) { fim(); return; }
      nb = tb._nb; cx = parseFloat(getComputedStyle(tb).width) / 2; base = { y: (nb ? nb.cy - nb.r : 0) + 20, w: 50, h: 40 }; de = antes || (sai ? base : alvo);
      esc = Math.min(3, devicePixelRatio || 1); X0 = Math.floor(cx - alvo.w / 2 - 14); Y0 = Math.floor(alvo.y - alvo.h / 2 - 12);
      const w = Math.ceil(alvo.w + 28), h = 9 - Y0; cv.width = w * esc; cv.height = h * esc; cv.style.cssText = `left:${X0 - 1}px;top:${Y0 - 1}px;width:${w}px;height:${h}px`; // -1: a borda da barra
      x2 = cv.getContext('2d'); img = x2.createImageData(cv.width, cv.height); tb.appendChild(cv); t0 = t;
      // a barra é puxada pelo pescoço e volta quando ele solta; na volta, recebe a gota
      tb.animate(sai ? [{ translate: '0 0' }, { translate: '0 -1.2px', offset: .34 }, { translate: '0 1.3px', offset: .52 }, { translate: '0 -.4px', offset: .72 }, { translate: '0 0' }]
        : [{ translate: '0 0' }, { translate: '0 0', offset: .5 }, { translate: '0 1.8px', offset: .68 }, { translate: '0 -.6px', offset: .84 }, { translate: '0 0' }], { duration: sai ? 820 : 560, easing: 'ease-in-out' });
    }
    const ms = t - t0; g.p = gtPasso(Math.min(ms, dur), sai, de, alvo, base); gtPinta(img, esc, X0, Y0, g.p, nb, cx, GT_MAT[document.documentElement.dataset.theme === 'light' ? 'light' : 'oled']); x2.putImageData(img, 0, 0);
    if (ms < dur) { g.raf = requestAnimationFrame(quadro); return; }
    fim(); cv.remove();
  };
  g.raf = requestAnimationFrame(quadro);
}
