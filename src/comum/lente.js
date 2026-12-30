/* A lente dos gráficos. Parada, ela é a bola na ponta da linha; quando o dedo toca, a bola se abre numa gota de vidro que cobre o gráfico
   de cima a baixo, aumenta e entorta o que está atrás, estica com a velocidade e, ao soltar, volta a ser a bola e corre até hoje.
   O vidro é o mesmo da barra de abas (OndaLib.motor, os números de barraLente): o fundo colorido e o gráfico entram como imagem e a lente os entorta.
   Sem WebGL2, ou enquanto o motor é montado, vale o desenho em canvas 2D (L.desenha), que imita o mesmo vidro lendo o gráfico coluna por coluna.
   - lenteCria(o): só a gota, para quem já desenha em canvas (chartLuz, graficos.js).
   - lenteSobre(g, o): a gota por cima de um gráfico em SVG ou HTML (Patrimônio e a tela do ativo). */
const lenteCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function lenteForma(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
/* o: W, H (px de CSS), topo e base (até onde a gota vai), cor (a luz da linha), claro (fundo claro), cena(cx): o gráfico aceso, sem a bola;
   host (quem segura o canvas do vidro), ox e oy (onde fica o 0,0 do gráfico dentro dele), raio (o da bola), bola(cx, x, y, k): desenhada por cima do vidro; meia = metade da largura dela aberta (23) */
function lenteCria(o) {
  const dpr = Math.min(2.5, window.devicePixelRatio || 1); const Z = 1.38; const F = Math.min(3.4, dpr * Z); let fonte = null; const calmo = lenteCalmo(); const MEIA = o.meia || 23;
  const L = { k: 0, vk: 0, x: null, st: 0, ar: 0, f: 0, t: 0 };
  // passa o tempo: aberta ou fechando, e quanto o movimento a estica. true = ainda se mexe
  L.anda = (x, aberta) => {
    const t = performance.now(); const dt = Math.min(0.034, L.t && t - L.t < 200 ? (t - L.t) / 1000 : 0.016); L.t = t; const alvo = aberta ? 1 : 0; if (calmo) { L.k = alvo; L.x = x; return false; }
    for (let i = 0; i < 2; i++) { L.vk += ((aberta ? 330 : 260) * (alvo - L.k) - (aberta ? 23 : 28) * L.vk) * dt / 2; L.k += L.vk * dt / 2; }
    if (Math.abs(alvo - L.k) < 0.003 && Math.abs(L.vk) < 0.05) { L.k = alvo; L.vk = 0; }
    const v = L.x == null ? 0 : (x - L.x) / dt; L.x = x; const s = Math.max(-1, Math.min(1, v / 1100)); L.ar += (s - L.ar) * Math.min(1, dt * 16); L.st = Math.abs(L.ar); if (L.st < 0.004) L.ar = L.st = 0; L.f = Math.max(0, L.f - dt * 1.7);
    return L.k !== alvo || L.st > 0 || L.f > 0;
  };
  // ---- o vidro da barra ----
  const LADO = 34, UN = 46 / 80, AUM = 0.12; let ve = null; let motor = null; let foto = 0; let fotoEm = 0; let fotoCh = ''; let cv = null; let y = 0; let cor = null; let chao = null;
  const liso = document.body.dataset.ui === 'completo'; const raizDo = () => o.host.closest('.bas-gt-bg, .bas-noite, .hero-card') || document.body;
  const liga = () => {
    if (ve || !o.host || calmo || !window.OndaLib || !OndaLib.glassEngineState || OndaLib.glassEngineState() !== 'ready' || !(motor = OndaLib.motor())) return !!ve;
    cv = document.createElement('canvas'); const x2 = cv.getContext('2d'); if (!x2) return false; cv.className = 'lente-vd'; cv.setAttribute('aria-hidden', 'true'); o.host.append(cv); cor = motor.resolveColor(o.cor).slice(0, 3); const raiz = raizDo();
    chao = motor.resolveColor(getComputedStyle(document.documentElement).getPropertyValue('--bas-tom-2').trim() || getComputedStyle(document.body).backgroundColor).slice(0, 3);
    ve = { canvas: cv, ctx: x2, dirty: true, visible: true, step: () => L.k > 0.01 || L.st > 0,
      lens() { if (!ve || L.k <= 0.01) return null; const D = Math.min(1, L.k); const mix = (a, b) => a + (b - a) * D; const m = Math.max(2, o.raio + (MEIA - o.raio) * L.k + L.st * 6 * D); const y0 = y - o.raio + (o.topo - y + o.raio) * D - L.st * 2; const y1 = y + o.raio + (o.base - y - o.raio) * D + L.st * 2; const q = cv.parentElement.getBoundingClientRect(); const bis = mix(33.6, 55.8) * MEIA / 23; const cy = (y0 + y1) / 2;
        return { left: (o.ox || 0) - LADO, top: (o.oy || 0) - LADO, width: o.W + 2 * LADO, height: o.H + 2 * LADO, unit: UN, cx: LADO + L.x, cy: LADO + cy, hx: m, hy: Math.max(m, (y1 - y0) / 2), radius: 999, bodyX: 0, bevel: bis, shadow: 0.12 * mix(0.55, 1), shadowSoftness: 30.6 * mix(0.6, 1), shadowOffset: 19.8 * mix(0.5, 1), strength: D, color: cor, surface: chao, edgeClear: 0, tune: { reflection: 0.25, inner: 0.5, saturation: 1.12, rim: 1.25 }, // a peça é alta: com o reflexo da barra, o alto dela ficava cinza
          refraction: { paint(tras) { const ch = `${foto}|${devicePixelRatio}`; if (ch === fotoCh) return false; fotoCh = ch; tras.translate(LADO, LADO); const r = cv.parentElement.getBoundingClientRect(); const esq = r.left + (o.ox || 0); const alto = r.top + (o.oy || 0);
              tras.save(); try { OndaLib.drawDom(tras, raiz, { origin: { left: esq, top: alto }, region: { left: esq - LADO, top: alto - LADO, right: esq + o.W + LADO, bottom: alto + o.H + LADO }, skip: (e) => e !== raiz && !e.closest('.bas-vivo') }); } catch (e) { /* fica a cor lisa */ } tras.restore(); tras.save(); o.cena(tras); tras.restore(); },
            refract: mix(1.5, 32 * (MEIA / 23) ** 5), magnify: AUM * D, dispersion: 0.1 * D, blurCenter: 0, blurEdge: 0.8, frost: 0 },
          cursorLight: true, pointerLight: true, screenX: q.left + (o.ox || 0) + L.x, screenY: q.top + (o.oy || 0) + cy }; },
      drawn() { if (L.k <= 0.01) return; const s = cv.width / (o.W + 2 * LADO); x2.save(); x2.setTransform(s, 0, 0, s, LADO * s, LADO * s); if (L.f > 0) { const m = o.raio + (MEIA - o.raio) * L.k; x2.globalAlpha = L.f * 0.8; x2.beginPath(); lenteForma(x2, L.x - m, o.topo, 2 * m, o.base - o.topo, m); x2.lineWidth = 1.5 + L.f * 3; x2.strokeStyle = o.cor; x2.stroke(); x2.globalAlpha = 1; } const D = Math.min(1, L.k); if (liso) { /* sobre a cor lisa do computador o vidro não tem o que refletir: o fio de luz e o brilho no ombro são desenhados */ const m = o.raio + (MEIA - o.raio) * L.k + L.st * 6 * D; const a0 = y - o.raio + (o.topo - y + o.raio) * D - L.st * 2; const a1 = y + o.raio + (o.base - y - o.raio) * D + L.st * 2; const rg = o.claro ? '20,40,170' : '255,255,255';
          x2.globalAlpha = D; x2.beginPath(); lenteForma(x2, L.x - m, a0, 2 * m, a1 - a0, m); const h = x2.createLinearGradient(0, a0, 0, a0 + (a1 - a0) * 0.45); h.addColorStop(0, `rgba(255,255,255,${o.claro ? 0.5 : 0.16})`); h.addColorStop(1, 'rgba(255,255,255,0)'); x2.fillStyle = h; x2.fill();
          x2.beginPath(); lenteForma(x2, L.x - m + 0.6, a0 + 0.6, 2 * m - 1.2, a1 - a0 - 1.2, m); const e = x2.createLinearGradient(L.x - m, a0, L.x + m, a1); [[0, 0.85], [0.35, 0.28], [0.7, 0.22], [1, 0.62]].forEach(([q, v]) => e.addColorStop(q, `rgba(${rg},${v})`)); x2.lineWidth = 1.2; x2.strokeStyle = e; x2.stroke(); x2.globalAlpha = 1; }
        const c0 = y + ((o.topo + o.base) / 2 - y) * D; o.bola(x2, L.x, c0 + (y - c0) * (1 + AUM * D), D); x2.restore(); /* a lente aumenta a partir do meio dela: a bola vai junto com a linha */ },
      lost() { desliga(); } };
    motor.add(ve); motor.wake(); return true; };
  const desliga = () => { if (!ve) return; motor.remove(ve); cv.remove(); ve = cv = null; fotoCh = ''; };
  L.desliga = desliga;
  // a cada quadro do gráfico: true = o vidro da barra está desenhando (a bola também é dele)
  L.vidro = (py) => { y = py; if (L.k <= 0.01 && !L.vk) { desliga(); return false; } if (!liga()) return false; const t = performance.now(); if (t - fotoEm > (L.st > 0.05 ? 1500 : 600)) { fotoEm = t; foto++; ve.dirty = true; } /* o fundo respira: a cópia acompanha */ motor.wake(); return L.k > 0.01; /* fechada e ainda balançando: a bola volta a ser do gráfico, sem sumir */ };
  L.brilha = () => { L.f = 1; };
  L.velha = () => { fonte = null; }; // o gráfico mudou por baixo
  L.desenha = (c, x, y, r) => {
    const k = Math.max(0, L.k); if (k < 0.01) return; const k1 = Math.min(1, k);
    if (!fonte) { fonte = document.createElement('canvas'); fonte.width = Math.round(o.W * F); fonte.height = Math.round(o.H * F); const q = fonte.getContext('2d'); q.scale(F, F); o.cena(q); }
    const m = r + (MEIA - r) * k + L.st * 7 * k1; const y0 = y - r + (o.topo - y + r) * k1 - L.st * 2; const y1 = y + r + (o.base - y - r) * k1 + L.st * 2; const alt = y1 - y0; const cl = o.claro;
    // a sombra que ela faz no fundo
    c.save(); c.globalAlpha = k1; for (let i = 3; i > 0; i--) { c.beginPath(); lenteForma(c, x - m - i, y0 + 5 - i, 2 * (m + i), alt + 2 * i, m + i); c.fillStyle = cl ? 'rgba(20,30,90,.035)' : 'rgba(0,0,40,.07)'; c.fill(); }
    c.beginPath(); lenteForma(c, x - m, y0, 2 * m, alt, m); c.clip(); c.globalAlpha = 1; c.clearRect(x - m - 1, y0 - 1, 2 * m + 2, alt + 2);
    c.fillStyle = cl ? 'rgba(255,255,255,.62)' : 'rgba(255,255,255,.1)'; c.fillRect(x - m, y0, 2 * m, alt);
    // coluna por coluna: no meio aumenta; perto da borda a luz dobra e traz o que está fora da gota. O conteúdo fica um nada para trás do movimento
    const p = 3 / dpr; const zm = 1 / (1 + 0.36 * k1); const zv = 1 / (1 + 0.2 * k1); const lag = -L.ar * 5; const ini = Math.round((x - m) * dpr) / dpr;
    for (let px = ini; px < x + m; px += p) { const u = Math.max(-1, Math.min(1, (px + p / 2 - x) / m)); const u4 = u * u * u * u; const s = x + lag + m * u * (zm + 0.62 * k1 * u4); const sw = Math.max(0.4, p * (zm + 3.1 * k1 * u4)); let a = s - sw / 2; let b = sw; if (a < 0) { b += a; a = 0; } if (a + b > o.W) b = o.W - a; if (b <= 0.05) continue;
      const sy = Math.max(0, y - (y - y0) * zv); const sh = Math.min(o.H - sy, alt * zv); c.drawImage(fonte, a * F, sy * F, b * F, sh * F, px, y - (y - sy) / zv, p, sh / zv); }
    // a espessura: a borda acende por dentro, mais no alto (de onde vem a luz) e no lado para onde ela vai
    const g = c.createLinearGradient(x - m, 0, x + m, 0); const bo = cl ? '60,80,190' : '255,255,255'; const q = cl ? 0.16 : 0.34; g.addColorStop(0, `rgba(${bo},${q + Math.max(0, -L.ar) * 0.3})`); g.addColorStop(0.24, `rgba(${bo},0)`); g.addColorStop(0.76, `rgba(${bo},0)`); g.addColorStop(1, `rgba(${bo},${q + Math.max(0, L.ar) * 0.3})`); c.globalAlpha = k1; c.fillStyle = g; c.fillRect(x - m, y0, 2 * m, alt);
    const h = c.createLinearGradient(0, y0, 0, y0 + Math.min(54, alt * 0.4)); h.addColorStop(0, `rgba(255,255,255,${cl ? 0.9 : 0.42})`); h.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = h; c.fillRect(x - m, y0, 2 * m, Math.min(54, alt * 0.4)); c.restore();
    // o fio de luz em volta e o reflexo curto no ombro
    c.save(); c.globalAlpha = k1; const e = c.createLinearGradient(0, y0, 0, y1); e.addColorStop(0, cl ? 'rgba(70,90,200,.5)' : 'rgba(255,255,255,.95)'); e.addColorStop(0.3, cl ? 'rgba(70,90,200,.22)' : 'rgba(255,255,255,.4)'); e.addColorStop(0.72, cl ? 'rgba(70,90,200,.22)' : 'rgba(255,255,255,.32)'); e.addColorStop(1, cl ? 'rgba(70,90,200,.5)' : 'rgba(255,255,255,.8)');
    c.beginPath(); lenteForma(c, x - m + 0.6, y0 + 0.6, 2 * m - 1.2, alt - 1.2, m); c.lineWidth = 1.2; c.strokeStyle = e; c.stroke();
    if (L.f > 0) { c.globalAlpha = L.f * k1; c.lineWidth = 2 + L.f * 3; c.strokeStyle = o.cor; c.stroke(); c.globalAlpha = L.f * 0.35 * k1; c.lineWidth = 9; c.stroke(); } // o mês do recorde: a borda acende
    c.globalAlpha = k1; c.lineCap = 'round'; c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x, y0 + m, Math.max(1, m - 5), Math.PI * 1.17, Math.PI * 1.42); c.stroke(); c.restore();
  };
  return L;
}
/* o: pontos [[x, y]] em px de `g`, linhaY(x) = altura da linha, cena(cx, viva) = o gráfico (viva: aceso, dentro da gota), linha(cx) = o que se mexe sozinho nele, redesenhado a cada quadro, bola(cx, x, y, k), topo, base, folga (px que o canvas passa de `g`),
   foca(i, e) ao trocar de ponto, solta() ao largar, topoI = o ponto mais alto, casa = o ponto de hoje, livre = até onde o dedo leva a gota entre dois pontos */
function lenteSobre(g, o) {
  if (!g || g._lente) return; g._lente = true; const calmo = lenteCalmo(); const P = o.pontos; const n = P.length; let W = 0; let H = 0; const fo = o.folga || 26; let cv = null; let cx = null; let base = null; let L = null; let raf = 0; let foco = null; let dedo = null; let xa = P[o.casa][0]; let vx = 0; let t0 = 0;
  const dpr = Math.min(2.5, window.devicePixelRatio || 1); const tela = () => { const c = document.createElement('canvas'); c.width = Math.round((W + 2 * fo) * dpr); c.height = Math.round((H + 2 * fo) * dpr); return c; };
  const monta = () => { W = g.clientWidth; H = g.clientHeight; cv = tela(); cv.className = 'lente-cv'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = `left:${-fo}px;top:${-fo}px;width:${W + 2 * fo}px;height:${H + 2 * fo}px`; cx = cv.getContext('2d'); if (!cx) { cv = null; return false; }
    o.prepara(); base = tela(); const b = base.getContext('2d'); b.setTransform(dpr, 0, 0, dpr, fo * dpr, fo * dpr); o.cena(b); L = lenteCria({ host: g, meia: o.meia, ox: -fo, oy: -fo, raio: o.raio, bola: (c, x, y, k) => { c.translate(fo, fo); o.bola(c, x - fo, y - fo, k); }, W: W + 2 * fo, H: H + 2 * fo, topo: o.topo + fo, base: o.base(H) + fo, cor: o.cor(), claro: o.claro && o.claro(), cena: (q) => { q.translate(fo, fo); o.cena(q, true); } });
    g.append(cv); g.setAttribute('data-lente', ''); return true; };
  const some = () => { if (cv) { L.desliga(); cv.remove(); cv = base = L = null; } g.removeAttribute('data-lente'); };
  const desenha = (t) => { raf = 0; if (!cv || !cv.isConnected) return some(); const dt = Math.min(0.034, t0 ? (t - t0) / 1000 : 0.016); t0 = t; const alvo = foco == null ? P[o.casa][0] : P[foco][0] + (dedo == null ? 0 : (Math.max(P[0][0], Math.min(P[n - 1][0], dedo)) - P[foco][0]) * (o.livre ?? 0.45));
    if (calmo) xa = alvo; else for (let i = 0; i < 2; i++) { vx += (520 * (alvo - xa) - 40 * vx) * dt / 2; xa += vx * dt / 2; } const chegou = calmo || (Math.abs(alvo - xa) < 0.25 && Math.abs(vx) < 6); if (chegou) { xa = alvo; vx = 0; }
    const mexe = L.anda(xa + fo, foco != null) || !chegou; const y = o.linhaY(xa); const k = Math.min(1, Math.max(0, L.k)); const w = cv.width; const h = cv.height; const corte = Math.round((xa + fo) * dpr);
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, w, h); // o que passou fica aceso; o que vem depois apaga
    if (corte > 0) cx.drawImage(base, 0, 0, corte, h, 0, 0, corte, h); if (corte < w) { cx.globalAlpha = 1 - 0.64 * k; cx.drawImage(base, corte, 0, w - corte, h, corte, 0, w - corte, h); cx.globalAlpha = 1; }
    if (o.linha) [[0, corte, 1], [corte, w - corte, 1 - 0.64 * k]].forEach(([x0, lg, a]) => { if (lg <= 0) return; cx.save(); cx.beginPath(); cx.rect(x0, 0, lg, h); cx.clip(); cx.globalAlpha = a; cx.setTransform(dpr, 0, 0, dpr, fo * dpr, fo * dpr); o.linha(cx); cx.restore(); });
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); if (!L.vidro(y + fo)) { L.desenha(cx, xa + fo, y + fo, o.raio); cx.translate(fo, fo); o.bola(cx, xa, y, k); }
    if (foco == null && !mexe) return some(); if (mexe || o.linha) raf = requestAnimationFrame(desenha); else t0 = 0; };
  const roda = () => { if (!raf) raf = requestAnimationFrame(desenha); };
  const vai = (e) => { const r = g.getBoundingClientRect(); if (!cv) { xa = P[o.casa][0]; vx = 0; if (!monta()) return; } dedo = ((e.clientX - r.left) / r.width) * W; let i = 0; P.forEach((p, q) => { if (Math.abs(p[0] - dedo) < Math.abs(P[i][0] - dedo)) i = q; }); if (i !== foco) { foco = i; o.foca(i, e); if (i === o.topoI && n > 2) L.brilha(); } roda(); };
  const larga = () => { if (foco == null) return; foco = dedo = null; o.solta(); roda(); };
  g.addEventListener('pointerdown', (e) => { try { g.setPointerCapture(e.pointerId); } catch (er) { /* sintético */ } vai(e); }); g.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'mouse') vai(e); });
  g.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') larga(); }); g.addEventListener('pointercancel', larga); g.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') larga(); });
}
// a altura de um <path> de SVG em cada x (o desenho pode estar esticado: ex e ey levam para px)
function lenteLinhaY(path, ex, ey) { const T = path.getTotalLength(); const N = 160; const X = []; const Y = []; for (let i = 0; i <= N; i++) { const p = path.getPointAtLength((T * i) / N); X.push(p.x * ex); Y.push(p.y * ey); }
  return (x) => { let a = 0; let b = N; while (b - a > 1) { const m = (a + b) >> 1; if (X[m] <= x) a = m; else b = m; } const d = X[b] - X[a]; return Y[a] + (Y[b] - Y[a]) * (d > 0 ? Math.max(0, Math.min(1, (x - X[a]) / d)) : 0); }; }
// cores do tema já resolvidas (o canvas não entende var())
function lenteCores(g, nomes) { const s = document.createElement('i'); s.style.cssText = 'position:absolute;visibility:hidden;transition:none'; g.append(s); const L = nomes.map((q) => { s.style.color = `var(${q}, #fff)`; return getComputedStyle(s).color; }); s.remove(); return L; }
function lentePath(d, ex, ey) { const p = new Path2D(); p.addPath(new Path2D(d), new DOMMatrix([ex, 0, 0, ey, 0, 0])); return p; }
// os pontinhos embaixo da linha; dentro da gota eles acendem e crescem
function lentePontos(c, area, w, h, rgb, viva) { c.save(); c.clip(area); c.fillStyle = `rgb(${rgb})`; for (let y = 4.5; y < h; y += 9) { c.globalAlpha = Math.min(1, (viva ? 1.05 : 0.5) * (1 - 0.75 * (y / h))); for (let x = 4.5; x < w; x += 9) { c.beginPath(); c.arc(x, y, viva ? 2 : 1.25, 0, 6.3); c.fill(); } } c.restore(); }
