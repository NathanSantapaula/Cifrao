/* Tela dos bancos das boas-vindas: moedas de vidro com espessura num anel, num canvas só (bvbLigar).
   Movimento: a órbita é inclinada e balança devagar, como um pião; as moedas andam juntas, se cobrindo, e cada uma gira em torno de si enquanto dá a volta (atrás, mostra o verso).
   O anel desacelera quando um banco chega à frente, que cresce, e acelera entre um e outro; arrastar gira com o dedo e solta com inércia;
   tocar num banco o traz para a frente com mola, e a moeda dá uma volta (o verso é liso: pedido do Nathan). A cor do banco da frente (--luz) ilumina o chão e o vidro dos passos.
   Logos brancas em assets/img/inst/branco, por scripts/inst-tiles.js: o Safari erra o tamanho de SVG sem largura num canvas. */
const BV_VOLTA = Math.PI * 2, bvQuieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const bvMola = (o, a, b, para, rig, freio, dt) => { o[b] += ((para - o[a]) * rig - o[b] * freio) * dt; o[a] += o[b] * dt; };
const bvLuz = (tela, cor) => tela.style.setProperty('--luz', cor);
// L.visto: a tela já chegou; L.off: quanto ela está deslocada (-1 a 1), para a cena ter profundidade ao passar
function bvLaco(tela, anda, pinta) {
  const L = { on: false, t: 0, visto: bvQuieto(), off: 0, pinta: () => pinta(L.off) };
  const quadro = (t) => { if (!tela.isConnected || !tela.classList.contains('viva') || document.hidden) return void (L.on = false); const dt = Math.min(.05, (t - L.t) / 1000), n = Math.ceil(dt / .009); L.t = t; L.off = (tela.offsetLeft - tela.parentElement.scrollLeft) / (tela.clientWidth || 1); if (Math.abs(L.off) < .5) L.visto = true; for (let i = 0; i < n; i++) anda(dt / n, L); L.pinta(); requestAnimationFrame(quadro); };
  const roda = () => { if (L.on || bvQuieto()) return; L.on = true; L.t = performance.now(); requestAnimationFrame(quadro); };
  new MutationObserver(roda).observe(tela, { attributes: true, attributeFilter: ['class'] }); document.addEventListener('visibilitychange', roda); roda(); return L;
}
// o puxão começa do ponto em que passou da folga, sem salto. f: pega(e), anda(dx, dt, e), toca(e), solta(parado)
function bvDedo(el, f) {
  let d = null;
  el.addEventListener('pointerdown', (e) => { if (d || e.button) return; d = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: e.timeStamp, anda: false }; el.setPointerCapture(e.pointerId); if (f.pega) f.pega(e); });
  el.addEventListener('pointermove', (e) => { if (!d || e.pointerId !== d.id) return; if (!d.anda) { if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 7) return; d.anda = true; d.x = e.clientX; d.y = e.clientY; } f.anda(e.clientX - d.x, Math.max(.004, (e.timeStamp - d.t) / 1000), e); d.x = e.clientX; d.y = e.clientY; d.t = e.timeStamp; });
  const fim = (e) => { if (!d || e.pointerId !== d.id) return; const q = d; d = null; if (q.anda) { if (f.solta) f.solta(e.timeStamp - q.t > 90); } else if (e.type === 'pointerup') f.toca(e); if (f.larga) f.larga(); };
  el.addEventListener('pointerup', fim); el.addEventListener('pointercancel', fim);
}
// anel com N lugares: desacelera quando um chega à frente, acelera entre um e outro; solto depois de um puxão, segue com inércia
function bvGiro(N, ritmo) {
  const PASSO = BV_VOLTA / N, G = { g: 0, v: 0, lado: -1, alvo: null, espera: 0, preso: false, PASSO,
    frente: () => ((Math.round(-G.g / PASSO) % N) + N) % N, falta: (i) => { const t = i * PASSO + G.g; return Math.atan2(Math.sin(t), Math.cos(t)); },
    puxa: (d, dt) => { G.preso = true; G.alvo = null; G.espera = 0; G.g += d; G.v += (Math.max(-11, Math.min(11, d / dt)) - G.v) * .45; }, solta: (parado) => { G.preso = false; if (parado) G.v = 0; if (Math.abs(G.v) > .4) G.lado = Math.sign(G.v); }, vai: (i) => { G.alvo = G.g - G.falta(i); G.espera = 0; },
    anda: (dt) => { if (G.preso) return void (G.v *= Math.exp(-dt * 7));
      if (G.alvo !== null) { G.v += ((G.alvo - G.g) * 46 - G.v * 11) * dt; if (Math.abs(G.alvo - G.g) < .004 && Math.abs(G.v) < .03) { G.alvo = null; G.espera = 1.6; } }
      else if (G.espera > 0) { G.espera -= dt; G.v *= Math.exp(-dt * 6); }
      else G.v += (G.lado * ritmo * (1 - .82 * Math.cos(G.g * N)) - G.v) * (1 - Math.exp(-dt * (Math.abs(G.v) > ritmo * 2 ? 1.5 : 3.2)));
      G.g += G.v * dt; } };
  return G;
}
const bvTela2 = (cv, w, h, max = 3) => { const k = Math.min(max, devicePixelRatio || 1); cv.width = w * k; cv.height = h * k; cv.style.width = w + 'px'; cv.style.height = h + 'px'; const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); return g; };

const BV_BANCOS = [['nubank', '#A24BFF'], ['bradesco', '#FF3B62'], ['inter', '#FF9A3D'], ['santander', '#FF4A3D'], ['caixa', '#2F9BFF'], ['btg', '#4C7DFF'], ['c6', '#9FB0D0'], ['picpay', '#3BE07F']]; // banco e a luz dele
const bvBancosHtml = () => '<div class="bvb" aria-hidden="true"><canvas></canvas></div>';
// a face da moeda, pintada uma vez, no traço do Cifrão (pedido do Nathan: tudo em harmonia com ele): volume macio e fosco, luz do alto à esquerda e sombra lilás; nada de contorno, risco de brilho ou vidro
const BV_SOM = '#2A12A8';
function bvbFace(cor, img, larg) {
  const N = 400, R = N / 2, folha = () => { const c = document.createElement('canvas'); c.width = c.height = N; return [c, c.getContext('2d')]; }, [c, x] = folha(), claro = (k) => bvMistura(cor, '#FFFFFF', k), som = (k) => bvMistura(cor, BV_SOM, k), luz = 'rgba(255,255,255,', lil = 'rgba(42,18,168,';
  const disco = (r, f, a = R, b = R) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = f; x.fill(); }, rad = (r0, r1, L, a = R, b = R) => bvRad(x, a, b, r0, r1, L), lin = (L) => bvDeg(x, R * .45, R * .1, R * 1.55, R * 1.9, L);
  disco(R - 1, rad(R * .85, R - 1, [[0, som(.16)], [.2, claro(.06)], [.48, claro(.2)], [.76, claro(.06)], [1, som(.3)]])); // a borda cheia, arredondada
  disco(R - 1, lin([[0, luz + '.5)'], [.46, luz + '0)'], [.6, lil + '0)'], [1, lil + '.3)']]));
  disco(R * .872, rad(0, R * .9, [[0, claro(.16)], [.62, claro(.03)], [1, som(.1)]], R * .84, R * .8)); // o miolo, com a sombra macia da borda
  x.save(); x.beginPath(); x.arc(R, R, R * .872, 0, 7); x.clip(); { const q = rad(R * .72, R * .945, [[0, bvMistura(cor, BV_SOM, .3).replace('rgb', 'rgba').replace(')', ',0)')], [1, bvMistura(cor, BV_SOM, .3).replace('rgb', 'rgba').replace(')', ',.75)')]], R * 1.06, R * 1.09); disco(R * .9, q); } x.restore();
  if (img) { const w = N * larg * .98, h = w * img.naturalHeight / img.naturalWidth, k = Math.min(1, N * .6 / h), [l, y] = folha(); y.drawImage(img, R - w * k / 2, R - h * k / 2, w * k, h * k); y.globalCompositeOperation = 'source-atop'; y.fillStyle = bvDeg(y, R * .6, R * .5, R * 1.35, R * 1.5, [[0, '#FFFFFF'], [.55, '#F6F6FF'], [1, '#CFCFFA']]); y.fillRect(0, 0, N, N);
    x.save(); x.shadowColor = som(.62); x.shadowBlur = 13; x.shadowOffsetY = 7; x.shadowOffsetX = 2; x.drawImage(l, 0, 0); x.restore(); } // a logo como uma pecinha de massinha
  return c;
}
// uma moeda de pé, com espessura. x, y, r: lugar e tamanho; f: giro em torno de si; gira: inclinação; z: 1 na frente, -1 ao fundo
const BV_NUVEM = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), q = x.createRadialGradient(64, 64, 20, 64, 64, 64); q.addColorStop(0, 'rgba(2,4,30,.62)'); q.addColorStop(.6, 'rgba(2,4,30,.26)'); q.addColorStop(1, 'rgba(2,4,30,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); return c; }; })();
const bvLateral = (g) => bvDeg(g, 0, -1, 0, 1, [[0, 'rgba(255,255,255,.34)'], [.28, 'rgba(255,255,255,.04)'], [.5, 'rgba(42,18,168,.12)'], [1, 'rgba(30,12,130,.62)']]); // a parede, fosca
// o reflexo de moeda: dois leques de luz opostos, macios, mais fortes na borda do que no miolo. Pintado uma vez; cada moeda só o gira
const BV_REFLEXO = (() => { let c = null; return () => { if (c) return c; const N = 320, R = N / 2; c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), d = x.createImageData(N, N), lq = (a, c0, l) => { const q = Math.atan2(Math.sin(a - c0), Math.cos(a - c0)) / l; return Math.exp(-q * q); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const px = (i + .5 - R) / R, py = (j + .5 - R) / R, r = Math.hypot(px, py); if (r > 1) continue; const a = Math.atan2(py, px), f = lq(a, -.75, .24) + lq(a, 2.39, .2) * .8 + lq(a, -.28, .08) * .5 + lq(a, 2.86, .07) * .4, borda = Math.exp(-(((r - .935) / .04) ** 2)), miolo = r < .865 ? .3 * Math.min(1, r * 2.2) * Math.min(1, (.865 - r) * 14) : 0, k = (j * N + i) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = Math.min(255, f * (borda * .8 + miolo) * 255); }
  x.putImageData(d, 0, 0); return c; }; })();
function bvMoeda(g, { cor, face, verso, lat, x, y, r, f, gira, z, W }) {
  const co = Math.cos(f), si = Math.sin(f), sg = co >= 0 ? 1 : -1, w = Math.max(.035, Math.abs(co)), of = .135 * si * sg, casco = () => { g.beginPath(); g.ellipse(of, 0, w, 1, 0, 0, 7); g.ellipse(-of, 0, w, 1, 0, 0, 7); g.rect(-Math.abs(of), -1, Math.abs(of) * 2, 2); }; // as duas faces e a parede entre elas
  g.save(); g.drawImage(BV_NUVEM(), x - r * 1.5, y - r * 1.18, r * 3, r * 3); g.translate(x, y); g.rotate(gira); g.scale(r, r); casco(); g.fillStyle = bvMistura(cor, BV_SOM, .16); g.fill(); g.fillStyle = lat; g.fill();
  if (Math.abs(of) > .025 && z > -.7) { const d = -Math.sign(of); g.lineCap = 'round'; g.lineWidth = .034; g.beginPath(); for (let i = -10; i <= 10; i++) { const a = i * .14, yy = Math.sin(a), xx = d * Math.cos(a) * w; g.moveTo(xx - of * .8, yy); g.lineTo(xx + of * .8, yy); } g.strokeStyle = 'rgba(42,18,168,.3)'; g.stroke(); g.save(); g.translate(0, -.017); g.lineWidth = .014; g.strokeStyle = 'rgba(255,255,255,.16)'; g.stroke(); g.restore(); } // serrilha macia
  const im = sg > 0 ? face : verso; if (im) g.drawImage(im, of - w, -1, w * 2, 2);
  if (z > -.6) { g.save(); g.translate(of, 0); g.scale(w, 1); g.rotate(si * 2.4 + (x / W - .5) * 2.2 - .5); g.globalAlpha = Math.min(1, (z + .6) * 1.1); g.drawImage(BV_REFLEXO(), -1, -1, 2, 2); g.restore(); } // o reflexo corre em leque pela face conforme ela vira
  if (z < .98) { casco(); g.fillStyle = `rgba(5,12,70,${((1 - z) * .27).toFixed(3)})`; g.fill(); } // ao fundo, a moeda entra no azul da tela
  g.restore();
}
function bvbLigar(bx) {
  const cv = bx && bx.firstElementChild; if (!cv || cv._on) return; cv._on = 1;
  const tela = bx.closest('.bv-tela'), N = BV_BANCOS.length, G = bvGiro(N, .62), E = { e: bvQuieto() ? 1 : 0, ve: 0 }, M = BV_BANCOS.map(([id, luz], i) => ({ i, luz, cor: instDe(id)[2], a: 0, va: 0, alvoA: 0, y: 0, vy: 0, p: 1, vp: 0, aperta: false }));
  let W = 0, H = 0, u = 1, g = null, frente = -1, lateral = [], t = 0;
  const carga = (src) => new Promise((ok) => { const m = new Image(); m.onload = () => ok(m); m.onerror = () => ok(null); m.src = src; });
  M.forEach(async (m, i) => { const id = BV_BANCOS[i][0]; m.verso = bvbFace(m.cor, null, 1); m.face = bvbFace(m.cor, await carga(`assets/img/inst/branco/${id}.webp?v=2`), instDe(id)[5]); if (L && !L.on) L.pinta(); });
  // onde cada moeda está agora
  const giroDe = (a) => { const v = (((a / BV_VOLTA) % 1) + 1) % 1, k = Math.max(0, Math.min(1, (v - .1) / .8)); return BV_VOLTA * k * k * k * (k * (k * 6 - 15) + 10); }; // uma volta inteira em torno de si por órbita, sempre de frente quando chega à frente
  const lugar = (m) => { const a = m.i * G.PASSO + G.g, z = Math.cos(a), sn = Math.sin(a), s = 1 / (1 + (1 - z) * .3) * (1 + .16 * Math.max(0, z) ** 6), e = E.e, ro = -.2 + .15 * Math.sin(t * .55) + Math.max(-.22, Math.min(.22, G.v * .06)), co = Math.cos(ro), si = Math.sin(ro), x = sn * 158 * s, y = z * (40 + 8 * Math.cos(t * .4)) * s;
    return { m, z, gira: ro * .5 + sn * .2 + m.a * .05, x: W / 2 + L.off * W * (.12 + z * .12) + (x * co - y * si) * u * e, y: H / 2 - 6 * u + (x * si + y * co + Math.sin(t * 1.4 + m.i * 1.9) * 3.5) * u * e + m.y * u, r: Math.max(.01, 57 * u * s * e * m.p), f: giroDe(a) + sn * .3 + Math.max(-.6, Math.min(.6, G.v * .16)) * (.35 + z * .65) + m.a }; };
  const moeda = (q) => bvMoeda(g, { ...q, cor: q.m.cor, face: q.m.face, verso: q.m.verso, lat: lateral, W });
  function pinta() { if (!W) return; g.clearRect(0, 0, W, H); M.map(lugar).sort((a, b) => a.z - b.z).forEach(moeda);
    const f = G.frente(); if (f !== frente) { const antes = frente; frente = f; bvLuz(tela, M[f].luz); if (antes >= 0 && (G.preso || Math.abs(G.v) > 3)) { basVibra(6); basSom('dente'); } } }
  const L = bvLaco(tela, (dt, l) => { t += dt; if (l.visto) bvMola(E, 'e', 've', 1, 46, 9.5, dt); G.anda(dt); M.forEach((m) => { bvMola(m, 'a', 'va', m.alvoA, 34, 7.5, dt); bvMola(m, 'y', 'vy', 0, 150, 13, dt); bvMola(m, 'p', 'vp', m.aperta ? .9 : 1, 320, 20, dt); }); }, pinta);
  const mede = () => { W = tela.clientWidth; H = bx.clientHeight + 60; if (!W) return; u = Math.min(W / 393 * 1.08, bx.clientHeight / 206, 1.3); g = bvTela2(cv, W, H); lateral = bvLateral(g); if (!L.on) L.pinta(); }; new ResizeObserver(mede).observe(bx); mede();
  const acha = (e) => { const c = cv.getBoundingClientRect(), x = e.clientX - c.left, y = e.clientY - c.top; const p = M.map(lugar).sort((a, b) => b.z - a.z).find((q) => Math.hypot(x - q.x, y - q.y) < Math.max(q.r, 22)); return p && p.m; }; let pego = null;
  bvDedo(cv, { pega: (e) => { pego = acha(e); if (pego) pego.aperta = true; if (G.alvo === null) G.v *= .3; }, larga: () => { if (pego) pego.aperta = false; pego = null; }, anda: (dx, dt) => { if (pego) pego.aperta = false; G.puxa(dx / (178 * u), dt); if (bvQuieto()) L.pinta(); }, solta: (p) => G.solta(p),
    toca: () => { const m = pego; if (!m) return; const falta = G.falta(m.i); basVibra(12); basSom('vidrinho', 0, { h: .25 + m.i / N * .7 }); if (bvQuieto()) { G.g -= falta; return L.pinta(); } G.vai(m.i); m.alvoA += falta > 0 ? -BV_VOLTA : BV_VOLTA; m.vy = -330; } });
}
