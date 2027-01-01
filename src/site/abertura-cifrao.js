/* A abertura do app (31/12/2026, escolha do Nathan: o começo de "O ícone acorda" com o final de "Acende o planeta").
   Começa igual à tela de carregamento: o Cifrão piscando dentro do quadrado do ícone. Ele abre o olho, se junta e pula; o quadrado cai e vira o planeta, apagado, enquanto o céu escurece.
   Ele cai em cima e, de onde pisa, a luz corre e acende o planeta. No fim ele mora ali, em pé, na capa.
   É o mesmo Cifrão do primeiro ao último quadro: nunca o ícone do app virando ele (foi recusado). Por isso a tela de carregamento dos apps e a imagem parada do começo
   (assets/img/abertura.png) são este mesmo primeiro quadro, fotografado por scripts/abertura.js: mudou a pose ou o quadrado, rode de novo.
   Ele e o planeta são uma cena só (pedido do Nathan: parado em cima, "parecia que eram coisas separadas"): a superfície afunda sob o pé e balança no pouso e a cada pulo (abCifPisa), há sombra
   de contato, e o corpo recebe a luz do planeta por baixo quando ele acende (abCifLuz). É reflexo: ele nunca brilha.
   Tudo é função do tempo (abCifCena), em duas camadas: um canvas (céu, quadrado, escuro e luz) e o Cifrão. O planeta é o de abertura.js e fica parado por baixo, já pronto: a sombra larga dele, refeita a cada quadro, derrubava o Safari.
   Dali ele sai de dois jeitos (pedido do Nathan): em "Ver meu planeta", dá um pulinho, cai para baixo, para fora da tela, e reaparece caindo em pé no globo (abCifCai); em "Acessar app", pula até o lugar dele no Início (abCifVai, com a viagem de viagem.js).
   Um toque pula. Com "reduzir movimento", ele já está em pé. */
'use strict';
const ABC_T = { abre: .26, junta: .66, salta: .84, pousa: 1.6, titulo: 2.45, fim: 3.8 }; // segundos
const ABC_Q = { sai: .12, topo: .34, fora: .72, volta: .84, pousa: 1.3 }; // a queda no globo
const ABC_PE = .87; // onde fica o pé dele na caixa do desenho
const abcL = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const abcS = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const abcMix = (a, b, k) => a + (b - a) * k;
const abcBate = (t, f, a) => (t <= 0 ? 0 : Math.exp(-a * t) * Math.sin(f * t)); // mola que levou uma pancada
const abcPisca = (t, em, d = .09) => Math.max(0, 1 - Math.abs(t - em) / d);
const abcLado = (W, H) => Math.min(180, Math.max(W, H) * .1318); // o quadrado, do tamanho da tela de carregamento do iPhone

// o lugar dele: em pé no planeta, logo abaixo dos botões. Sem espaço para ele, a capa fica como era
function abCifLugar() {
  const A = AB, c = A.cena; if (!c) return; const t = A.el.querySelector('.ab-capa-c'), tam = A.estreito ? 104 : 124, topo = t.offsetTop + t.offsetHeight + 16 + tam * .84;
  c.cabe = topo < A.H * .88; c.tam = tam; c.tamG = A.estreito ? 62 : 84; if (c.cabe) A.gc.cy = topo + A.gc.R; c.el.hidden = !c.cabe && !c.t0;
  const l = abcLado(A.W, A.H), B = c.B = Math.round(l * 1.385), d = Math.min(2.5, window.devicePixelRatio || 1); Object.assign(c.corpo.style, { width: B + 'px', height: B + 'px' }); if (c.im) Object.assign(c.im.style, { width: l + 'px', height: l + 'px' }); const w = Math.round(A.W * d), h = Math.round(A.H * d); if (c.cv && (c.cv.width !== w || c.cv.height !== h)) { c.cv.width = w; c.cv.height = h; c.d = d; c.des = null; } // só quando muda: mexer no tamanho apaga o céu, e o planeta aparecia por um quadro
}
function abCifMonta(intro) {
  const A = AB, el = document.createElement('div'); el.className = 'abc'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `${intro ? '<canvas class="abc-cv"></canvas><img class="abc-im" src="assets/img/abertura.png" alt="" decoding="sync">' : ''}<div class="abc-j"><div class="abc-c"><span class="cifrao" data-frente data-sem-giro data-sem-aviso${intro ? ' data-scroll-suspended' : ''}></span></div></div>`;
  A.el.insertBefore(el, A.cv.nextSibling); const q = (s) => el.querySelector(s); A.cena = { el, cv: q('.abc-cv'), im: q('.abc-im'), janela: q('.abc-j'), corpo: q('.abc-c'), cif: q('.cifrao'), t: intro ? 0 : ABC_T.fim, t0: intro, pulo: -9 };
  if (A.cena.cv) A.cena.c2 = A.cena.cv.getContext('2d');
  el.addEventListener('click', () => { const c = A.cena; if (c.t < ABC_T.titulo) c.t = Math.max(c.t, ABC_T.titulo); else if (c.t - c.pulo > .6) { c.pulo = c.t; if (typeof basSom === 'function') basSom('cifrao'); } });
  if (window.Cifrao) Cifrao.montar();
}

const abcCaixa = (c, x, y, l, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + l, y, x + l, y + l, r); c.arcTo(x + l, y + l, x, y + l, r); c.arcTo(x, y + l, x, y, r); c.arcTo(x, y, x + l, y, r); c.closePath(); };
// o fundo num instante: o céu da marca, o quadrado que vira planeta apagado, e a luz que corre a partir do pé
function abCifFundo(t, topo) {
  const A = AB, { c2: c, d, cv } = A.cena, { W, H } = A, { salta: S, pousa: P } = ABC_T, G = A.gc, g = (y0, y1, L) => { const x = c.createLinearGradient(0, y0, 0, y1); L.forEach(([p, k]) => x.addColorStop(p, k)); return x; };
  const dp = t - P, longe = Math.hypot(W / 2, Math.max(topo, H - topo)) + 150, ro = dp <= 0 ? 0 : longe * (1 - Math.pow(1 - abcL(dp, 0, 1.25), 2.2));
  c.setTransform(d, 0, 0, d, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
  if (dp > 1.9) { cv.hidden = true; return; }
  if (ro < longe) { const noite = abcS(abcL(t, S, P - .12)), cresce = abcL(t, S - .02, P - .1), n = cresce < .5 ? 4 * cresce ** 3 : 1 - Math.pow(2 - 2 * cresce, 3) / 2;
    if (noite < 1) { c.fillStyle = g(0, H, [[0, '#02040f'], [.3, '#050a36'], [.72, '#0e1c96'], [1, '#1c3cf0']]); c.fillRect(0, 0, W, H); }
    c.globalAlpha = noite; c.fillStyle = '#02040f'; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
    const l0 = abcLado(W, H), r = abcMix(l0 / 2 * (1 - .05 * Math.sin(Math.PI * abcL(t, .2, .44)) + .04 * abcBate(t - S, 20, 7)), G.R, n), y = abcMix(H / 2 + 7 * abcBate(t - S, 14, 6), G.cy, n), l = 2 * r, q = abcMix(.23, .5, abcS(abcL(t, S, S + .22))), x = W / 2 - r;
    abcCaixa(c, x, y - r, l, l * q); const apaga = abcS(abcL(t, S + .08, P - .08));
    if (apaga > 0) { c.fillStyle = g(y - r, y - r + Math.min(l, H), [[0, '#0b1a5c'], [.35, '#050b2c'], [1, '#02040f']]); c.fill(); c.strokeStyle = `rgba(120, 160, 255, ${.22 * apaga})`; c.lineWidth = 1; c.stroke(); }
    if (apaga < 1) { c.globalAlpha = 1 - apaga; const z = c.createLinearGradient(x, y - r, x + l * .4, y + r); z.addColorStop(0, '#2a93ff'); z.addColorStop(.55, '#0f52ff'); z.addColorStop(1, '#0a36e6'); c.fillStyle = z; c.fill(); c.globalAlpha = 1; }
    if (ro > 0) { c.globalCompositeOperation = 'destination-out'; const f = c.createRadialGradient(W / 2, topo, 0, W / 2, topo, Math.max(1, ro)); f.addColorStop(Math.max(0, 1 - 150 / Math.max(150, ro)), '#000'); f.addColorStop(1, 'rgba(0, 0, 0, 0)'); c.fillStyle = f; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; } }
  if (dp <= 0) return; const cor = (a) => abRgba(A.T.acc, a);
  // no céu claro, a frente da luz vem na cor do tema (sem isso o escuro virava cinza). No escuro não: em volta dele parecia que era ele quem brilhava
  if (ro < longe && !A.T.escuro && !A.T.noite) { const f = c.createRadialGradient(W / 2, topo, Math.max(0, ro - 170), W / 2, topo, ro + 50), a = .85 * abcL(ro, 0, 120) * (1 - abcS(abcL(dp, .5, 1.25))); f.addColorStop(0, cor(0)); f.addColorStop(.62, cor(a)); f.addColorStop(1, cor(0)); c.fillStyle = f; c.fillRect(0, 0, W, H); }
  // na superfície, duas cristas: a do pouso e a do segundo pulinho
  const some = 1 - abcS(abcL(dp, .4, 1.4)); abCifCrista(c, W / 2, topo, G.R, ro - 26, some, 30); abCifCrista(c, W / 2, topo, G.R, abcL(dp - .42, 0, 1.2) * 760, .5 * some, 18);
}
// quanto a superfície cede sob o pé (px, para um Cifrão de 100): fundo no pouso, volta como mola, e solta quando ele sai do chão
function abCifCede(t) {
  const c = AB.cena, d = t - ABC_T.pousa, h = t - c.pulo, u = c.queda == null ? -1 : t - c.queda, { sai, pousa } = ABC_Q; if (d < 0) return 0;
  const chao = (q) => 1 - abcS(Math.min(1, 12 * q * (1 - q))), firme = 10 * abcL(d, 0, .05) * chao(abcL(d, .1, .5)) * chao(abcL(h, 0, .42)) * (u < 0 ? 1 : 1 - abcL(u, sai, sai + .05) + abcL(u, pousa, pousa + .05));
  return firme + 19 * abcBate(d, 15, 6.5) + 9 * abcBate(d - .5, 16, 7) + 11 * abcBate(h - .42, 16, 6.5) - 4 * abcBate(h, 18, 9) + 9 * abcBate(u, 18, 9) + 19 * abcBate(u - pousa, 15, 6.5) + (AB.calmo ? 0 : .7 * Math.sin(t * 1.5) * abcL(d, 1, 2));
}
// uma crista de luz correndo pela superfície a partir do pé (r = até onde chegou)
function abCifCrista(c, x, topo, R, r, a, l) {
  if (r < 4 || a < .01) return; const T = AB.T; c.save(); c.beginPath(); c.arc(x, topo + R, R, 0, 7); c.clip(); const f = c.createRadialGradient(x, topo, Math.max(0, r - l * 1.6), x, topo, r + l * .5);
  f.addColorStop(0, abRgba(T.acc, 0)); f.addColorStop(.72, abRgba(T.acc, .55 * a)); f.addColorStop(.86, `rgba(235, 243, 255, ${.95 * a})`); f.addColorStop(1, abRgba(T.acc, 0)); c.fillStyle = f; c.fillRect(x - R, topo, 2 * R, 2 * R); c.restore();
}
// a superfície no lugar do pé: dobra o próprio desenho do planeta para baixo, coluna por coluna (aro e pontos vão junto), e põe a sombra de contato
function abCifPisa() {
  const A = AB, c = A.cena; if (!c || !c.pe || !c.cabe || A.leve) return; const { ctx, cv, z: zo } = A, cx = A.ox + A.cx * zo, cy = A.oy + A.cy * zo, R = A.R * zo, d = cv.width / A.W, k = c.agora / 100, D = c.D * k, X = c.pe.x, M = 56 * k, alto = 54 * k, baixo = 96 * k, topo = cy - R;
  const u = c.queda == null ? -1 : c.t - c.queda - ABC_Q.pousa; if (u > 0 && u < 1.2) { ctx.save(); ctx.setTransform(d, 0, 0, d, 0, 0); abCifCrista(ctx, cx, topo, R, 2.3 * R * (1 - (1 - u / 1.2) ** 2.2), .8 * (1 - abcS(u / 1.2)), 20 * k + 8); ctx.restore(); }
  if (c.ar > 90 * k || topo < -baixo) return;
  const x0 = Math.round((X - M) * d), y0 = Math.round((topo - alto) * d), w = Math.round(2 * M * d), h = Math.round((alto + baixo) * d), s = c.dobra || (c.dobra = document.createElement('canvas')); if (s.width !== w || s.height !== h) { s.width = w; s.height = h; }
  const z = s.getContext('2d'); z.clearRect(0, 0, w, h); z.drawImage(cv, x0, y0, w, h, 0, 0, w, h); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(x0, y0, w, h);
  const onde = (x) => cy - Math.sqrt(Math.max(0, R * R - (x - cx) ** 2)), cede = (x) => D * Math.exp(-(((x - X) / k / 23) ** 2)), L = 5;
  for (let i = 0; i < w; i += L) { const x = (x0 + i + L / 2) / d, y = onde(x) * d - y0, dy = cede(x) * d, l = Math.min(L, w - i); ctx.drawImage(s, i, 0, l, y, x0 + i, y0, l, y + dy); ctx.drawImage(s, i, y, l, h - y, x0 + i, y0 + y + dy, l, h - y - dy); }
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.beginPath(); for (let x = X - M; x <= X + M; x += 3) ctx.lineTo(x, onde(x) + cede(x)); ctx.lineTo(X + M, topo + baixo); ctx.lineTo(X - M, topo + baixo); ctx.closePath(); ctx.clip();
  // sombra: justa e escura com ele no chão, larga e fraca com ele no ar
  const ar = Math.min(1, c.ar / (60 * k)), rx = (25 + 20 * ar) * k, ry = rx * .3, y = topo + D + 5 * k; ctx.translate(X, y); ctx.scale(1, ry / rx); let g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(1, 3, 22, ${.9 - .6 * ar})`); g.addColorStop(.45, `rgba(1, 3, 22, ${.6 - .42 * ar})`); g.addColorStop(1, 'rgba(1, 3, 22, 0)'); ctx.fillStyle = g; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx);
  // a borda da covinha pega a luz do aro
  const b = 34 * k; g = ctx.createRadialGradient(0, 0, b * .74, 0, 0, b * 1.16); g.addColorStop(0, abRgba(A.T.acc2, 0)); g.addColorStop(.5, abRgba(A.T.acc2, .4 * (1 - ar) * Math.min(1, Math.max(0, c.D) / 10))); g.addColorStop(1, abRgba(A.T.acc2, 0)); ctx.fillStyle = g; ctx.fillRect(-b * 1.2, -b * 1.2, b * 2.4, b * 2.4); ctx.restore();
}
// a luz do planeta no corpo dele, por baixo; no escuro, antes de o planeta acender, ele fica na penumbra
const abCifLuz = (c) => (k, n) => {
  if (!c.pe) return; const T = c.T, noite = T.escuro || T.noite, longe = Math.min(1, c.ar / (1.1 * c.agora)), a = c.luz * (1 - .55 * longe);
  k.save(); k.globalCompositeOperation = 'source-atop'; if (c.penumbra > .01) { k.fillStyle = `rgba(8, 16, 74, ${c.penumbra})`; k.fillRect(0, 0, n, n); }
  if (a > .01) { const g = k.createLinearGradient(0, n * .752, 0, n * .3), f = noite ? 1 : .8; g.addColorStop(0, `rgba(20, 40, 150, ${.5 * a * (1 - longe)})`); g.addColorStop(.16, abRgba(T.acc, .5 * a * f)); g.addColorStop(.42, abRgba(T.acc, .24 * a * f)); g.addColorStop(.66, abRgba(T.acc, noite ? .06 * a : 0)); g.addColorStop(1, abRgba(T.acc, 0)); k.fillStyle = g; k.fillRect(0, 0, n, n); }
  k.restore();
};
// onde ele está e com que cara, em cada instante
function abCifPose(t, topo) {
  const { W, H } = AB, { abre, junta, salta: S, pousa: P } = ABC_T, tam = AB.cena.tam, k = abcLado(W, H) / 109, d = t - P, y0 = H / 2 + 66 * k;
  const perto = 232 * k, alto = Math.max(topo - H * .27, perto * .98), sobe = abcL(t, S, S + .31), cai = abcL(t, S + .31, P), p2 = abcL(d, .1, .5), p3 = abcL(d, .5, .72), ar = t > S && d < 0, vel = ar ? (cai > 0 ? cai : 1 - sobe) : 0;
  const y = sobe <= 0 ? y0 + 5 * abcS(abcL(t, junta, S)) : cai <= 0 ? abcMix(y0, alto, 1 - (1 - sobe) ** 2) : d < 0 ? abcMix(alto, topo, cai ** 2.3) : topo - tam * .55 * 4 * p2 * (1 - p2) - tam * .12 * 4 * p3 * (1 - p3);
  const q = .16 * abcS(abcL(t, junta, S - .03)) * (1 - abcL(t, S - .03, S + .05)) - .1 * vel + (d > 0 ? .3 * abcBate(d, 24, 12) * (d < .13 ? 1 : 0) + .16 * abcBate(d - .5, 20, 9) - .06 * Math.sin(Math.PI * p2) : 0);
  const acorda = abcS(abcL(t, abre, abre + .16)), olha = Math.sin(2 * Math.PI * abcL(d, .72, 1.6)), pisca = Math.max(abcPisca(d, .02, .07), abcPisca(d, 1.62)), ri = abcS(abcL(d, 1.72, 1.86)) * (1 - abcS(abcL(d, 2.05, 2.2)));
  return { x: W / 2 - 17 * k * (1 - abcS(abcL(t, S - .1, S + .36))), y, tam: cai <= 0 ? abcMix(151 * k, perto, 1 - (1 - sobe) ** 2) : abcMix(perto, tam, 1 - (1 - cai) ** 1.7), /* salta para perto de quem olha e cai para longe, até o planeta */ rot: abcMix(13, 0, abcS(abcL(t, junta, S + .3))) + (ar ? -9 * Math.sin(Math.PI * abcL(t, S + .1, P)) : 0) + 8 * Math.sin(Math.PI * p2) - 4 * abcBate(d - .72, 8, 4), q,
    pose: { leftWink: Math.max(abcPisca(t, abre + .32), pisca), rightWink: Math.max(1 - acorda, pisca), leftEyeSmile: ri, rightEyeSmile: ri, eyeTilt: -.05 * (1 - acorda), yaw: (ar ? -.35 * Math.sin(Math.PI * abcL(t, S, P)) : 0) + .3 * olha,
      gazeX: .032 * (1 - acorda) + .045 * olha, gazeY: -.028 * (1 - acorda) - .035 * abcS(abcL(t, junta, S)) * (1 - cai) + .045 * cai * (d < .1 ? 1 : 0) + .04 * abcS(abcL(d, .12, .3)) * (1 - abcS(abcL(d, 1.35, 1.55))), eyeScaleX: 1 + .12 * acorda * (1 - abcS(abcL(t, junta, S))) + .18 * abcS(abcL(d, .15, .3)) * (1 - abcS(abcL(d, 1.1, 1.4))) } };
}
// um quadro (chamado pelo laço de abertura.js). Devolve true enquanto o planeta está escondido: aí ele nem precisa ser desenhado
function abCifQuadro(agora) {
  const A = AB, c = A.cena; if (!c) return false; const dt = Math.max(0, Math.min(.2, (agora - (c.ant || agora)) / 1000)), T = ABC_T; c.ant = agora;
  if (c.t0 && !c.anda) { // parado no primeiro quadro (igual ao carregamento) até ele estar pronto e a tela livre do Face ID
    c.desde = c.desde || agora; const pronto = c.cif.classList.contains('tres') && c.cif.querySelector('canvas'); c.quadros = pronto ? (c.quadros || 0) + 1 : 0; if ((c.quadros > 5 || agora - c.desde > 2500) && !document.querySelector('.cif-trava')) c.anda = true; if (c.anda) { c.im.remove(); c.im = null; c.janela.style.opacity = ''; } else c.janela.style.opacity = 0; }
  else c.t += dt;
  const t = c.t, cena = c.t0 && t < T.fim; if (!cena && c.t0) { c.t0 = false; c.cif.removeAttribute('data-scroll-suspended'); if (c.cv) { c.cv.remove(); c.cv = null; } c.el.hidden = !c.cabe; }
  const d = t - T.pousa, afunda = c.t0 && d > 0 ? 50 * d * Math.exp(-9 * d) : 0, topo = A.cy - A.R + afunda; if (c.t0 || c.afundou) { A.cv.style.transform = afunda > .05 ? `translateY(${afunda.toFixed(2)}px)` : ''; c.afundou = afunda > .05; }
  if (cena) { A.t0 = agora - 1800; if (c.cv && !c.cv.hidden && c.des !== t) { c.des = t; abCifFundo(t, topo); } }
  const ps = cena ? abCifPose(t, topo) : c.queda != null ? abCifQueda(t - c.queda, topo) : { x: A.cx, y: topo, tam: c.tam, rot: 0, q: 0 }, p = abcL(t, c.pulo, c.pulo + .42), k = ps.tam / c.B, chao = c.cabe && !cena && !(c.queda != null && t - c.queda < ABC_Q.pousa);
  if (chao && !A.calmo) ps.rot += 1.7 * Math.sin(t * .9) + .9 * Math.sin(t * 1.5 + 1);
  if (p > 0 && p < 1) { ps.y -= .29 * ps.tam * 4 * p * (1 - p); ps.q = -.07 * Math.sin(Math.PI * p); } else if (p >= 1) ps.q = .14 * abcBate(t - c.pulo - .42, 18, 9);
  // o pé vai junto com a superfície: na covinha, um nada à frente do horizonte
  c.D = c.cabe ? abCifCede(t) : 0; c.agora = ps.tam; c.T = A.T; c.ar = c.queda != null && t - c.queda > ABC_Q.topo && t - c.queda < ABC_Q.volta ? 999 : Math.max(0, (c.queda == null ? topo : A.oy + topo * A.z) - ps.y); c.pe = { x: ps.x, y: ps.y }; if (t >= T.pousa) ps.y += (Math.max(0, c.D) + 6) * ps.tam / 100 * (1 - Math.min(1, c.ar / 14));
  c.luz = t < T.pousa ? 0 : abcS(abcL(d, .02, .5)); c.penumbra = c.t0 && (A.T.escuro || A.T.noite || d < .3) ? .34 * abcS(abcL(t, T.salta, T.pousa - .2)) * (1 - abcS(abcL(d, 0, .45))) : 0; if (c.cif.cifrao && !c.tinta) c.cif.cifrao.tinge = c.tinta = abCifLuz(c);
  if (c.queda != null && t - c.queda > ABC_Q.pousa && !c.caiu) { c.caiu = true; if (typeof basVibra === 'function') basVibra(12); }
  c.corpo.style.transform = `translate(${(ps.x - c.B / 2).toFixed(2)}px, ${(ps.y - c.B * ABC_PE).toFixed(2)}px) rotate(${ps.rot.toFixed(2)}deg) scale(${(k * (1 + ps.q * .7)).toFixed(4)}, ${(k * (1 - ps.q)).toFixed(4)})`;
  if (cena) { const l = abcLado(A.W, A.H), dentro = t < T.salta ? 0 : t < T.salta + .1 ? 1 : 2; if (c.dentro !== dentro || c.W !== A.W + A.H) { c.dentro = dentro; c.W = A.W + A.H; const y = (A.H - l) / 2, x = (A.W - l) / 2; c.janela.style.webkitClipPath = c.janela.style.clipPath = dentro === 2 ? 'none' : `inset(${dentro ? -60 : y}px ${x}px ${y}px ${x}px round ${l * .23}px)`; }
    c.cif.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: ps.pose })); }
  if (d > 0 && c.t0 && !c.bateu) { c.bateu = true; if (typeof basVibra === 'function') basVibra(12); }
  if (t >= T.titulo && A.el.classList.contains('ab-intro-on')) { A.el.classList.remove('ab-intro-on'); abCapaTxt(); const b = A.el.querySelector('.ab-capa-entrar'); if (b) b.focus({ preventScroll: true }); }
  c.n = (c.n || 0) + 1; return cena && d < -.05 && c.n > 4; // os primeiros desenhos do planeta (os caros) são feitos no quadro parado, escondidos: no pouso, engasgavam
}
// "Ver meu planeta": agacha, dá um pulinho e cai para baixo, na frente do planeta e perto de quem olha, até sair da tela; o globo vai para o lugar dele e ele chega do alto, em pé
function abCifCai() { const c = AB && AB.cena; if (!c || AB.calmo) { if (c) c.queda = -9; return; } if (c.queda == null) { c.queda = c.t; c.deY = c.pe ? c.pe.y : 0; c.pulo = -9; if (window.Cifrao) Cifrao.expressao(c.cif, 'surpreso'); } }
function abCifQueda(u, topo) {
  const A = AB, c = A.cena, { sai, topo: cume, fora, volta, pousa } = ABC_Q, chaoY = A.oy + topo * A.z, g = c.tamG * A.z, s = abcL(u, sai, cume), b = abcL(u, cume, fora), v = abcL(u, volta, pousa), d = u - pousa;
  if (u < volta) return { x: A.W / 2 + 26 * b, y: b > 0 ? abcMix(c.deY - c.tam * .75, A.H + c.tam * 1.7, b ** 2) : c.deY - c.tam * .75 * (1 - (1 - s) ** 2), tam: c.tam * (1 + .14 * s + .5 * b), rot: -7 * s + 34 * b ** 1.4, q: .17 * abcS(abcL(u, 0, sai - .02)) * (1 - abcL(u, sai - .02, sai + .06)) - .1 * (b > 0 ? b : (1 - s) * (s > 0 ? 1 : 0)) };
  return { x: abcMix(A.W / 2, A.ox + A.cx * A.z, v), y: abcMix(-30, chaoY, v ** 2.1), tam: abcMix(g * 2.1, g, 1 - (1 - v) ** 1.6), rot: 14 * (1 - v) - 5 * abcBate(d, 9, 4), q: d < 0 ? -.11 * v : .26 * abcBate(d, 19, 8) };
}
// "Acessar app": ele pula do planeta para o lugar dele no alto do Início. Sem esse lugar na tela (computador, outra aba), salta para fora
function abCifVai(A) {
  const c = A.cena; if (!c || A.calmo || !c.cabe || (c.t0 && c.t < ABC_T.pousa)) return; const alvo = document.querySelector('#view .bas-noite > .bas-fr-cif .cifrao');
  if (alvo && typeof VGM !== 'undefined' && VGM.de(c.cif, alvo)) { c.corpo.style.visibility = 'hidden'; const a = alvo.cifrao, l = Object.assign({}, c), t0 = performance.now(); a.tinge = abCifLuz(l); const apaga = () => { const k = Math.min(1, (performance.now() - t0) / 480); l.luz = c.luz * (1 - k); if (k < 1) requestAnimationFrame(apaga); else a.tinge = null; }; apaga(); return; } // a luz do planeta sai dele aos poucos
  const de = getComputedStyle(c.corpo).transform; c.corpo.animate([{ transform: de }, { transform: `translateY(${-A.H}px) ${de}` }], { duration: 420, easing: 'cubic-bezier(.4, 0, .7, .4)', fill: 'forwards' });
}
// a versão simples do globo não tem planeta para ele pisar
function abCifTira() { const A = AB; if (!A.cena) return; A.cena.el.remove(); A.cena = null; A.cv.style.transform = ''; A.el.classList.remove('ab-intro-on'); }
