// O movimento da barra de abas: tocar numa aba faz a escolha ir até ela e subir em lente; arrastar leva a lente, que afina e estica com a
// velocidade; a barra incha sob o dedo e, puxada para fora da ponta, estica atrás dele e volta com mola. Quem muda a aba por fora (teclado,
// atalho) só vê a marca deslizar. O desenho parado é todo do CSS: aqui nada aparece com a barra quieta. O vidro da lente e o motor são os de
// onda-lib.js (OndaLib.motor/pinta), já compilados. Trazido do GlassTabBar (https://liquidglass.onemorethink.dev/r/tab-bar.json, MIT) sem React.
//
// As leis do movimento (abaMovimento) e os seus números são do Liquid Glass de moerat (https://github.com/unzoid/liquid-glass): não ajustar no olho.
//   MIT License
//   Copyright (c) 2026 Glass HQ
//   Copyright (c) 2026 unzoid
//   Copyright (c) 2026 ktiays (UiUi)
//   Copyright (c) 2025-2026 ktiays (IPR)
//   Copyright (c) 2024-Present ktiays (Respring)
//   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the
//   "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish,
//   distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
//   following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
//   Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
//   MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
//   CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
//   SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
const ABA_LEI = {
  assenta: { response: .4, damping: .85 }, segue: { response: .2, damping: .85 }, tamanho: { response: .25, damping: 1 }, // chegar à aba, seguir o dedo, tomar a largura dela
  sobe: 16, aumenta: .16, // levantada, a lente é este tanto maior que a marca (px) e aumenta os ícones
  subir: { response: .25, damping: 1 }, some: { response: .4, damping: 1 },
  fica: .22, perto: 8, puxa: 32, // no mínimo este tempo no alto (s); desce quando chega a esta distância da aba (px); o máximo que a barra é puxada (px)
};
// tam = { w, h, m, abas: [{ x, w, toque }] }: a barra, a altura da marca e, por aba, o centro, a largura da marca e a da área de toque
function abaMovimento(tam, escolhida) {
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mola = (x = 0) => ({ x, v: 0 });
  const passo = (s, alvo, { response, damping }, dt, px = 1) => {
    const anda = OndaLib.mola(s, alvo, { omega: 2 * Math.PI / response, zeta: damping }, dt);
    if (!anda || Math.abs(s.x - alvo) * px >= .01 || Math.abs(s.v) * px >= .2) return anda;
    s.x = alvo; s.v = 0; return false;
  };
  // o quanto a barra incha e resiste, pelo tamanho dela
  const pesa = (w, h) => { const c = Math.max(w, h), peq = c < 120, t = peq ? 0 : lim((Math.min(w, h) - 44) / 116), s = peq ? 0 : lim((c - 44) / 116);
    return { escala: c > 0 ? 1 + (16 - 12 * t) / c : 1, resiste: peq ? 2000 : 6000 + 18000 * t, segura: { response: .262 + .052 * s, damping: .625 }, solta: { response: .4 - .04 * s, damping: .375 + .225 * s } }; };
  const macio = (x, a, b) => { const e = lim(x, a, b), r = (b - a) / 3; return r > 0 ? e + r * Math.tanh(.55 * (x - e) / r) : e; };
  // a lente cede à própria velocidade: acelerando, estica e afina; freando, se junta
  const larg = mola(1), alt = mola(1), desvio = mola(); let em = null, vel = 0, muda = 0, medido = false, desde = 0, para = { w: 1, h: 1, x: 0, por: { response: .444, damping: .56 } };
  const flexZera = () => { em = null; medido = false; vel = muda = desde = 0; larg.x = alt.x = 1; desvio.x = larg.v = alt.v = desvio.v = 0; para = { ...para, w: 1, h: 1, x: 0 }; };
  const flex = (dt, x, w, h) => {
    desde += dt; const feito = x + desvio.x * larg.x;
    if (em === null || desde > .05 + 1e-9) { medido = false; em = feito; vel = muda = desde = 0; }
    else if (desde >= .4 / 120) { const prox = em + .3 * (feito - em), p = medido ? .3 : 1, agora = vel + p * ((prox - em) / desde - vel); muda += p * ((Math.abs(agora) - Math.abs(vel)) / desde - muda); vel = agora; em = prox; medido = true; desde = 0; }
    const a = passo(larg, para.w, para.por, dt, w), b = passo(alt, para.h, para.por, dt, h), c = passo(desvio, para.x, para.por, dt);
    const t = lim((Math.min(w, h) - 37) / 33), folga = 10 + 90 * t, min = .9 - .15 * t, max = 1.1 + .05 * t, emp = Math.abs(muda) < .001 ? 0 : muda / (2000 + 500 * t);
    const larga = Math.min(max, 1 + folga / w), fina = Math.max(min, 1 - folga / h);
    const sx = macio(1 + emp * (larga - 1), Math.max(min, 1 - folga / w), larga), sy = macio(1 + emp * (fina - 1), fina, Math.min(max, 1 + folga / h));
    para = { w: sx, h: sy, x: (1 - sx) * w / 2 * (vel < -.001 ? -1 : 1), por: { response: .444 + .056 * t, damping: .56 + .34 * t } };
    return a || b || c || Math.abs(sx - larg.x) > 1e-4 || Math.abs(sy - alt.x) > 1e-4;
  };
  const centro = (i) => tam.abas[i]?.x ?? tam.w / 2; let i = escolhida;
  const x = mola(centro(i)), w = mola(tam.abas[i]?.w ?? tam.h); let meta = x.x, lg = w.x, jeito = ABA_LEI.assenta;
  const alto = mola(), claro = mola(); let noAlto = false, noAltoHa = 0, descendo = false, chegando = false, dobrando = false;
  let peso = pesa(tam.w, tam.h), rumo = { incha: 1, x: 0, y: 0, tensao: 0 }, mao = null; const incha = mola(1), pX = mola(), pY = mola(), tensao = mola();
  const abaEm = (px) => { const d = (s) => !!s && px >= s.x - s.toque / 2 && px < s.x + s.toque / 2; return d(tam.abas[i]) ? i : tam.abas.findIndex(d); };
  const maisPerto = (px) => tam.abas.reduce((m, s, k) => (Math.abs(s.x - px) < Math.abs(centro(m) - px) ? k : m), 0);
  const viaja = (k, alvo, por) => { meta = alvo; lg = tam.abas[k]?.w ?? lg; jeito = por; };
  const puxa = (p) => { if (!mao) return; const de = mao.de;
    const ao = (n, ini, c) => { const v = n - ini, dentro = lim(n, 0, c) - lim(ini, 0, c); return Math.sign(v) * Math.min(ABA_LEI.puxa / Math.max(1, c), (Math.abs(v) - .75 * Math.abs(dentro)) / peso.resiste); }; // dentro da barra só um quarto do caminho conta
    const dx = ao(p.x, de.x, tam.w), dy = ao(p.y, de.y, tam.h); rumo = { incha: peso.escala, x: dx * tam.w, y: dy * tam.h, tensao: Math.abs(dx) - Math.abs(dy) }; };
  return {
    get escolhida() { return i; }, get segura() { return !!mao; }, get pousou() { return !mao && !chegando && !noAlto && claro.x < .05 && Math.abs(x.x - meta) < 1; },
    mede(t) { tam = t; peso = pesa(t.w, t.h); if (!mao) viaja(i, centro(i), ABA_LEI.assenta); },
    quieta(k) { i = k; viaja(k, centro(k), ABA_LEI.assenta); x.x = meta; w.x = lg; x.v = w.v = 0; },
    aperta(p) { const k = abaEm(p.x); if (k < 0) return false; chegando = descendo = false; mao = { i: k, de: p, sobre: k, andou: false }; puxa(p); viaja(k, centro(k), ABA_LEI.assenta); noAlto = true; noAltoHa = 0; return true; },
    move(p) { if (!mao) return; const v = p.x - mao.de.x, k = abaEm(p.x); mao.sobre = k >= 0 ? k : maisPerto(p.x); puxa(p); if (v === 0 && !mao.andou) return; mao.andou = true;
      const m = (tam.abas[mao.sobre]?.w ?? lg) / 2; viaja(mao.sobre, lim(centro(mao.i) + v, m, Math.max(m, tam.w - m)), ABA_LEI.segue); },
    solta(vale) { if (!mao) return i; const k = mao.sobre; mao = null; rumo = { incha: 1, x: 0, y: 0, tensao: 0 }; if (vale && tam.abas[k]) i = k; viaja(i, centro(i), ABA_LEI.assenta); chegando = Math.abs(x.x - meta) >= ABA_LEI.perto; descendo = !chegando; return i; },
    escolhe(k) { if (mao || k === i) return; i = k; viaja(k, centro(k), ABA_LEI.assenta); },
    quadro(dt) {
      const a = passo(x, meta, jeito, dt), b = passo(w, lg, ABA_LEI.tamanho, dt); if (chegando && Math.abs(x.x - meta) < ABA_LEI.perto) { chegando = false; descendo = true; }
      noAltoHa += dt; if (descendo && noAltoHa >= ABA_LEI.fica) noAlto = descendo = false;
      const c = passo(alto, noAlto ? 1 : 0, ABA_LEI.subir, dt, ABA_LEI.sobe), d = passo(claro, noAlto ? 1 : 0, noAlto ? ABA_LEI.subir : ABA_LEI.some, dt, 2), por = mao ? peso.segura : peso.solta;
      const e = passo(incha, rumo.incha, por, dt, tam.w), f = passo(pX, rumo.x, por, dt), g = passo(pY, rumo.y, por, dt), h = passo(tensao, rumo.tensao, por, dt, tam.w);
      const sx = Math.max(.01, incha.x + tensao.x), sy = Math.max(.01, incha.x - tensao.x), mais = noAlto ? ABA_LEI.sobe : 0;
      if (noAlto || c || d || dobrando) dobrando = flex(dt, tam.w / 2 + pX.x * sx + (x.x - tam.w / 2) * sx, lg + mais, tam.m + mais); else flexZera();
      return { barra: { x: pX.x * sx, y: pY.x * sy, sx, sy }, x: x.x + desvio.x * larg.x, w: (w.x + ABA_LEI.sobe * alto.x) * larg.x, h: (tam.m + ABA_LEI.sobe * alto.x) * alt.x, claro: lim(claro.x), alto: alto.x,
        anda: a || b || c || d || e || f || g || h || dobrando || chegando || descendo || !!mao };
    },
  };
}
// Liga o movimento em `bar` (as abas) dentro de `tb` (a barra inteira). t: { escolhido, marca, fundo, pode, cores, chegou }, os mesmos de OndaLib.ligaLente.
function barraLente(tb, bar, t) {
  const motor = OndaLib.motor(), cv = document.createElement('canvas'), cx = cv.getContext('2d'); if (!motor || !cx) return null;
  cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;z-index:30;max-width:none;pointer-events:none;width:0;height:0'; bar.prepend(cv);
  const abas = () => [...bar.querySelectorAll('button')], qual = () => abas().indexOf(t.escolhido()), LADO = 32;
  let mov = null, f = null, raio = null, foto = 0, fotoCh = '', tons = [], cor = [0, 0, 0], pista = [1, 1, 1], avisou = false, ensaio = 0, viz = null, alt = 46;
  // medidas no tamanho de layout da barra (sem o encolher da rolagem nem o inchar)
  const mede = () => { const bt = abas(), sel = t.escolhido(), marca = sel && t.marca(sel); if (!marca || !marca.offsetWidth || !marca.offsetHeight) return null;
    const r = bar.getBoundingClientRect(), k = r.width / bar.offsetWidth || 1, larguras = marca !== sel; alt = marca.offsetHeight;
    return { w: bar.offsetWidth, h: bar.offsetHeight, m: alt, abas: bt.map((b) => { const q = b.getBoundingClientRect(); return { x: (q.left + q.width / 2 - r.left) / k, w: larguras ? marca.offsetWidth : q.width / k, toque: q.width / k + 2 }; }) }; };
  const aponta = () => { const sel = t.escolhido(), marca = t.marca(sel), c = t.cores(), rgb = (v) => motor.resolveColor(v).slice(0, 3); cor = rgb(c.cor); pista = rgb(c.pista); tons = c.tons; const q = OndaLib.raio(marca, marca.offsetWidth, marca.offsetHeight); raio = q >= Math.min(marca.offsetWidth, marca.offsetHeight) / 2 - .5 ? null : q; foto++; };
  // a barra é esticada por `transform` (scale e translate têm transição no CSS, do encolher ao rolar). O Cifrão ao lado é só empurrado e a caixa de inserir fica parada: nenhum dos dois deforma
  const estica = (b) => {
    if (!viz) { const c = getComputedStyle(tb), [ox, oy] = c.transformOrigin.split(' ').map(parseFloat), W = tb.offsetWidth, H = tb.offsetHeight;
      viz = { base: c.transform === 'none' ? '' : c.transform, ox, oy, W, H, soltos: new Map() }; }
    // onde cada um está dentro da barra parada (a caixa e a gota dela podem nascer com a barra já se mexendo)
    for (const s of tb.classList.contains('meio') ? ['.bas-ins', '.bas-gota'] : ['.bas-ia-fab', '.bas-ins', '.bas-gota']) { const e = tb.querySelector(`:scope > ${s}`); if (!e || viz.soltos.has(e) || !e.offsetWidth) continue;
      const q = e.getBoundingClientRect(), r = tb.getBoundingClientRect(); viz.soltos.set(e, { x: (q.left + q.width / 2 - r.left) * viz.W / r.width, y: (q.top + q.height / 2 - r.top) * viz.H / r.height, vai: s === '.bas-ia-fab' }); }
    const { W, H, ox, oy } = viz; tb.style.setProperty('transform', `${viz.base} translate(${((W / 2 - ox) * (1 - b.sx) + b.x).toFixed(3)}px, ${((H / 2 - oy) * (1 - b.sy) + b.y).toFixed(3)}px) scale(${b.sx.toFixed(5)}, ${b.sy.toFixed(5)})`, 'important');
    viz.soltos.forEach((v, e) => { const x = v.vai ? v.x + b.x + (b.sx - 1) * W / 2 : v.x; e.style.transform = `translate(${(W / 2 + (x - W / 2 - b.x) / b.sx - v.x).toFixed(3)}px, ${(H / 2 + (v.y - H / 2 - b.y) / b.sy - v.y).toFixed(3)}px) scale(${(1 / b.sx).toFixed(5)}, ${(1 / b.sy).toFixed(5)})`; });
  };
  const larga = () => { tb.style.removeProperty('transform'); if (viz) viz.soltos.forEach((v, e) => { e.style.transform = ''; }); viz = null; };
  const limpa = () => { cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); };
  const para = () => { if (!f && !mov) return; larga(); f = null; delete bar.dataset.glassMoving; delete bar.dataset.glassTraveling; ve.dirty = true; motor.wake(); if (!avisou) { avisou = true; t.chegou?.(); } };
  const comeca = (tam) => { aponta(); if (mov) mov.mede(tam); else mov = abaMovimento(tam, Math.max(0, qual())); if (!f) { mov.quieta(Math.max(0, qual())); f = mov.quadro(0); } avisou = false; motor.wake(); };
  const ve = { canvas: cv, ctx: cx, dirty: false, visible: bar.offsetWidth > 0,
    step(dt, parado) { if (!f || ensaio) return !!f; if (parado) { mov.solta(false); mov.quieta(Math.max(0, qual())); para(); return false; }
      f = mov.quadro(dt); estica(f.barra); if (!f.anda && !motor.lit(ve)) { para(); return false; }
      if ('glassMoving' in bar.dataset) { const b = t.escolhido(), s = b && f.x - (b.getBoundingClientRect().left + b.offsetWidth / 2 - bar.getBoundingClientRect().left); if (f.claro >= .25 || Math.abs(s) > 12) bar.dataset.glassTraveling = ''; else delete bar.dataset.glassTraveling; }
      if (!avisou && mov.pousou) { avisou = true; t.chegou?.(); } return !!f; },
    lens() { if (!f) return null; const D = f.claro, m = alt, sob = Math.round(m * .3 + 6), des = Math.round(m * 1.1 + 8), un = m / 80, C = .9, mix = (a, b) => a + (b - a) * D;
      const hx = f.w / 2, hy = f.h / 2, r = raio === null ? 999 : Math.min(raio, hx, hy), q = bar.getBoundingClientRect(), W = bar.offsetWidth, H = bar.offsetHeight, bis = mix(33.6, 62 * C);
      return { left: -LADO, top: -sob, width: W + 2 * LADO, height: H + sob + des, unit: un, cx: LADO + f.x, cy: sob + H / 2, hx, hy, radius: r, bodyX: 0, bevel: raio === null ? bis : Math.min(bis, r / un * 1.2), band: raio === null ? undefined : bis * .35,
        shadow: .12 * mix(.55, 1), shadowSoftness: 34 * C * mix(.6, 1), shadowOffset: 22 * C * mix(.5, 1), strength: D, color: cor, surface: pista, edgeClear: 0,
        refraction: { paint(tras, frente) { const ch = [foto, tons, W, H, sob, des, devicePixelRatio, 'glassTraveling' in bar.dataset].join(); if (ch === fotoCh) return false; fotoCh = ch;
          tras.translate(LADO, sob); frente.translate(LADO, sob); tras.save(); t.fundo(tras, W, H); tras.restore(); const denovo = () => { foto++; ve.dirty = true; motor.wake(); };
          // cada aba passa pela lente na cor dela (a da página ainda é a da aba de onde se saiu)
          abas().forEach((b, i) => { const r = b.getBoundingClientRect(), z = q.width / W || 1; for (const x of [tras, frente]) { x.save(); x.translate((r.left - q.left) / z, (r.top - q.top) / z); } OndaLib.pinta(tras, frente, b, tons[i], () => tons[i], denovo, b); tras.restore(); frente.restore(); }); },
          refract: mix(6, 25) * C * mix(.06, 1), magnify: ABA_LEI.aumenta * f.alto, dispersion: .07 * D, blurCenter: 0, blurEdge: .8, frost: 1 - D },
        cursorLight: true, pointerLight: true, screenX: q.left + f.x * q.width / W, screenY: q.top + q.height / 2 }; },
    drawn() { if (ensaio || !f || 'glassMoving' in bar.dataset) return; bar.dataset.glassMoving = ''; },
    lost() { solta(); mov?.solta(false); para(); } };
  // o aparelho chama step/lens a cada quadro; o dedo é ouvido na janela
  let dedo = -1, k = 1, canto = { x: 0, y: 0 }, de = null, soltouEm = -1e9; const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  const aqui = (e) => ({ x: (e.clientX - canto.x) / k, y: (e.clientY - canto.y) / k });
  const anda = (e) => { if (e.pointerId === dedo) { mov.move(aqui(e)); motor.wake(); } };
  const solta = () => { dedo = -1; removeEventListener('pointermove', anda); removeEventListener('pointerup', sobe); removeEventListener('pointercancel', sobe); };
  const sobe = (e) => { if (e.pointerId !== dedo) return; solta(); const vale = e.type === 'pointerup', i = mov.solta(vale); motor.wake(); if (!vale) return; soltouEm = e.timeStamp; const b = abas()[i];
    if (b && (b !== t.escolhido() || Math.hypot(e.clientX - de.x, e.clientY - de.y) < 8)) { b.click(); requestAnimationFrame(() => sync()); } }; // recusou a troca: a escolha volta
  const desce = (e) => { if (t.pode && !t.pode() || e.button !== 0 || dedo !== -1 || calmo.matches || !ve.visible) return; if (ensaio) acabaEnsaio();
    const novo = !f, tam = mede(); if (!tam) return; if (novo) { const r = bar.getBoundingClientRect(); k = r.width / bar.offsetWidth || 1; canto = { x: r.left, y: r.top }; } comeca(tam); de = { x: e.clientX, y: e.clientY };
    if (!mov.aperta(aqui(e))) return; dedo = e.pointerId; addEventListener('pointermove', anda); addEventListener('pointerup', sobe); addEventListener('pointercancel', sobe); };
  const clique = (e) => { if (!e.isTrusted || e.detail === 0 || e.timeStamp - soltouEm > 500) return; e.preventDefault(); e.stopPropagation(); }; // o clique que o navegador faz do mesmo toque não vale outra vez (pela hora do evento: desenhar a aba nova pode levar mais que isso)
  const arrasta = (e) => { if (dedo !== -1) e.preventDefault(); };
  const sync = () => { const i = qual(); if (i < 0 || !mov || mov.segura || i === mov.escolhida) { if (f && i >= 0 && !ensaio) { const m = mede(); if (m) { mov.mede(m); foto++; } } return; }
    if (ensaio) acabaEnsaio(); const antes = mov.escolhida, tam = mede(); if (!tam || calmo.matches || !ve.visible || t.marca(t.escolhido()) === t.escolhido()) { mov.quieta(i); if (f) para(); return; }
    aponta(); mov.mede(tam); if (!f) { mov.quieta(antes); f = mov.quadro(0); } avisou = false; mov.escolhe(i); motor.wake(); };
  const acabaEnsaio = () => { clearTimeout(ensaio); ensaio = 0; f = null; limpa(); cv.style.opacity = ''; };
  const olho = new IntersectionObserver(([e]) => { ve.visible = e.isIntersecting; if (!ve.visible && f) { solta(); mov.solta(false); if (ensaio) acabaEnsaio(); else { mov.quieta(Math.max(0, qual())); para(); limpa(); } } }); olho.observe(bar);
  const antesToque = bar.style.touchAction; bar.style.touchAction = 'pan-y'; bar.addEventListener('pointerdown', desce); bar.addEventListener('click', clique, true); bar.addEventListener('dragstart', arrasta); motor.add(ve);
  { const m = mede(); if (m) mov = abaMovimento(m, Math.max(0, qual())); }
  return { sync, ativa: () => !!f && !ensaio, viaja: () => !!f && !mov.pousou,
    para() { if (f && !mov.segura) { avisou = true; para(); limpa(); } },
    aquece() { const m = mede(); if (!m || f) return; comeca(m); avisou = true; cv.style.opacity = '0'; ensaio = setTimeout(acabaEnsaio, 150); }, // um quadro invisível: o primeiro toque já sai liso
    tira() { solta(); if (ensaio) acabaEnsaio(); avisou = true; if (f) para(); motor.remove(ve); cv.remove(); olho.disconnect(); bar.removeEventListener('pointerdown', desce); bar.removeEventListener('click', clique, true); bar.removeEventListener('dragstart', arrasta); bar.style.touchAction = antesToque; } };
}
