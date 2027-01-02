/* A abertura do app (31/12/2026, escolha do Nathan: o começo de "O ícone acorda" com o final de "Acende o planeta").
   O ícone do app entra girando em 3D e o Cifrão pula para dentro dele, com os dois olhos abertos, e pisca o olho direito na pose do ícone. Depois se junta e salta, com um giro em torno de si mesmo;
   o quadrado cai e vira o planeta, apagado, enquanto o céu escurece. Ele cai em cima e, de onde pisa, a luz corre e acende o planeta. No fim ele mora ali, em pé, na capa.
   Regras dele: nesta tela o Cifrão não usa roupa (data-gravata="" e as outras), só pisca um olho uma vez e sempre o do ícone, o quadrado nunca encolhe nem quica ("isso fica feio") e nunca nasce redondo (recusado).
   Fluidez (no iPhone dele a primeira versão ficou "picotada"): os quadros são calculados antes (abCifAnima) e entregues ao navegador, que move tudo sozinho, só com transform e opacity; o JavaScript cuida da cara dele
   e da covinha no planeta. E, enquanto a cena roda (window.soCena), o resto do app fica quieto: vidro, objetos 3D, outros Cifrões e a própria tela de baixo. Coisa nova que trabalhe logo ao abrir o app tem de respeitar soCena.
   É o mesmo Cifrão do primeiro ao último quadro: nunca uma imagem virando ele (foi recusado). A tela de carregamento dos apps é só o degradê (scripts/icone-cifrao.py), que é o primeiro quadro daqui.
   Ele e o planeta são uma cena só (pedido do Nathan: parado em cima, "parecia que eram coisas separadas"): a superfície afunda sob o pé e balança no pouso e a cada pulo (abCifPisa), há sombra
   de contato, e o corpo recebe a luz do planeta por baixo quando ele acende (abCifLuz). É reflexo: ele nunca brilha.
   O planeta é o de abertura.js e fica parado por baixo, já pronto: a sombra larga dele, refeita a cada quadro, derrubava o Safari.
   Dali ele sai de dois jeitos (pedido do Nathan): em "Ver meu planeta", dá um pulinho e cai para baixo, para fora da tela, e não volta (abCifCai); em "Acessar app", pula até o lugar dele no Início (abCifVai, com a viagem de viagem.js).
   Um toque pula. Com "reduzir movimento", ele já está em pé. */
'use strict';
const ABC_T = { sobe: .34, pisca: 1.12, abre: 1.98, junta: 2.08, salta: 2.26, pousa: 3.04, titulo: 3.75, fim: 4.45 }; // segundos. De pisca a abre ele segura a piscada, com um brilho e um plim (pedido do Nathan)
const ABC_L = 1.4; // a cena inteira anda 1,4 vez mais devagar, com os mesmos movimentos (pedido do Nathan: "tá muito rápido"). Para mudar o ritmo, só este número
const ABC_Q = { sai: .16, topo: .46, fora: .98 }; // a saída, caindo
const ABC_CHAO = -4.5; // no globo novo, quanto ele sobe (em 100) para o pé encostar na superfície
const ABC_ROUPA = ['gravata', 'chapeu', 'orbita', 'pecas'];
const ABC_PE = .87; // onde fica o pé dele na caixa do desenho
const abcL = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const abcS = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const abcMix = (a, b, k) => a + (b - a) * k;
const abcBate = (t, f, a) => (t <= 0 ? 0 : Math.exp(-a * t) * Math.sin(f * t)); // mola que levou uma pancada
const abcPisca = (t, em, d = .09) => Math.max(0, 1 - Math.abs(t - em) / d);
const abcLado = (W, H) => Math.min(180, Math.max(W, H) * .1318); // o quadrado

// a altura do chão dele, em raios: no globo novo ele fica no polo, um passo à frente do horizonte
const abCifAlto = (A) => (A.g ? Math.cos(GBO_PE) : 1);
// o lugar dele: em pé no planeta, logo abaixo dos botões. Sem espaço para ele, a capa fica como era
function abCifLugar() {
  const A = AB, c = A.cena; if (!c) return; const t = A.el.querySelector('.ab-capa-c'), tam = A.g ? (A.estreito ? 122 : 146) : A.estreito ? 104 : 124, topo = t.offsetTop + t.offsetHeight + 16 + tam * .84;
  c.cabe = topo < A.H * .88; c.tam = tam; if (c.cabe) A.gc.cy = topo + A.gc.R * abCifAlto(A); c.el.hidden = !c.cabe && !c.t0;
  const B = c.B = Math.round(Math.max(abcLado(A.W, A.H) * (c.t0 ? 1.66 : 1.385), c.t0 && c.vem ? c.vem.tam : 0)); Object.assign(c.corpo.style, { width: B + 'px', height: B + 'px' }); // na cena, perto do maior tamanho que ele terá: assim o desenho dele nunca é refeito noutra medida
  if (c.L && c.de !== A.W + 'x' + A.H) { const em = c.L[0].currentTime; abCifAnima(); c.L.forEach((a) => { a.currentTime = em; }); } // girou a tela no meio
}
function abCifMonta(intro) {
  const A = AB, el = document.createElement('div'); el.className = 'abc'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `${intro ? `<div class="abc-v"></div><div class="abc-f"><i class="abc-n"></i><i class="abc-p"><b></b></i><i class="abc-q"><b></b></i></div><div class="abc-o"><i></i><i></i></div>${ABC_BRILHO}` : ''}<div class="abc-j"><div class="abc-k"><div class="abc-c"><span class="cifrao" data-frente${intro ? '' : ' data-sem-giro'} data-sem-aviso data-gravata="" data-chapeu="" data-orbita="" data-pecas=""${intro ? ' data-scroll-suspended data-nitidez-fixa' : ''}></span></div></div></div>`;
  A.el.insertBefore(el, A.cv.nextSibling); const q = (s) => el.querySelector(s); A.comCif = true; A.cena = { el, janela: q('.abc-k'), corpo: q('.abc-c'), cif: q('.cifrao'), t: intro ? 0 : ABC_T.fim, t0: intro, pulo: -9 };
  if (intro) { if (typeof basSomPrepara === 'function') basSomPrepara(['mi-plim']); window.soCena = el; window.calmaVidro = performance.now() + 15e3; document.body.classList.add('abc-so'); }
  el.addEventListener('click', () => { const c = A.cena; if (!c) return; if (c.t0) { if (c.L && c.t < ABC_T.titulo) c.L.forEach((a) => { a.currentTime = ABC_T.titulo * ABC_L * 1e3; }); } else if (c.t - c.pulo > .6) { c.pulo = c.t; if (typeof basSom === 'function') basSom('cifrao'); } });
  if (window.Cifrao) Cifrao.montar();
}
// acabou a cena: o resto do app volta a trabalhar
function abCifSolta() { if (!window.soCena) return; window.soCena = null; window.calmaVidro = 0; document.body.classList.remove('abc-so'); }

// o escuro em volta do planeta, em faixas que se apagam uma depois da outra a partir do pé: é a luz correndo. Cada faixa é escura dali para fora, então nada vaza antes da hora
const ABC_R = [0, 46, 112, 200, 310, 440, 600];
function abCifVeus(topo) {
  const { W, H, gc: G } = AB, caixa = AB.cena.el.querySelector('.abc-v'); caixa.textContent = '';
  for (const r of ABC_R) { const v = document.createElement('canvas'); v.width = W; v.height = H; const c = v.getContext('2d'); c.fillStyle = '#02040f'; c.fillRect(0, 0, W, H);
    const g = c.createLinearGradient(0, G.cy - G.R, 0, G.cy - G.R + Math.min(2 * G.R, H)); g.addColorStop(0, '#0b1a5c'); g.addColorStop(.35, '#050b2c'); g.addColorStop(1, '#02040f'); c.fillStyle = g; c.beginPath(); c.arc(G.cx, G.cy, G.R, 0, 7); c.fill();
    if (r && !AB.T.escuro && !AB.T.noite) { const z = c.createRadialGradient(G.cx, topo, r * .5, G.cx, topo, r * 1.6 + 90), cor = (x) => abRgba(AB.T.acc, x); z.addColorStop(0, cor(1)); z.addColorStop(.45, cor(.85)); z.addColorStop(1, cor(0)); c.fillStyle = z; c.fillRect(0, 0, W, H); } // no claro, a beirada da luz é da cor do tema: sem isso o escuro virava cinza
    if (r) { c.globalCompositeOperation = 'destination-in'; const m = c.createRadialGradient(G.cx, topo, r * .5, G.cx, topo, r * 1.25 + 40); for (let i = 0; i <= 8; i++) m.addColorStop(i / 8, `rgba(0, 0, 0, ${abcS(i / 8)})`); c.fillStyle = m; c.fillRect(0, 0, W, H); }
    caixa.append(v); }
  return [...caixa.children];
}
// quanto o planeta afunda quando ele pousa (px)
const abCifAfunda = (t) => { const d = t - ABC_T.pousa; return d > 0 ? 50 * d * Math.exp(-9 * d) : 0; };
// as peças que a abertura do globo e a da tela de senha (abCifTrava) usam iguais: o ícone que entra girando, de longe e de baixo, e balança quando ele pula para dentro e quando se apoia para saltar
const abCifIcone = (t, H) => { const X = (v) => v.toFixed(2), { junta, salta: S } = ABC_T, m = 1 - (1 - abcL(t, 0, .62)) ** 4, v = Math.exp(-4.3 * t), b = abcBate(t - ABC_T.sobe - .05, 13, 6.5), j = abcS(abcL(t, junta, S - .02)) * (1 - abcL(t, S - .02, S + .05));
  return `perspective(800px) translate3d(${X(-10 * b)}px, ${X((1 - m) * H * .34 + 5 * j)}px, 0) rotateX(${X(42 * v * Math.cos(7.5 * t) - 11 * b + 9 * j)}deg) rotateY(${X(-112 * v * Math.cos(7.2 * t) + 15 * b)}deg) rotateZ(${X(-16 * v * Math.cos(6.5 * t) - 7 * b)}deg) scale(${X(.5 + .5 * m)})`; };
// os quadros de uma peça, calculados antes e entregues ao navegador
const abCifFaz = (L) => (e, fn) => { const K = [], F = ABC_T.fim; for (let i = 0, N = Math.round(F * 60); i <= N; i++) K.push(fn(i / 60)); const a = e.animate(K, { duration: F * ABC_L * 1e3, fill: 'both' }); a.pause(); L.push(a); };
// o brilho da piscada, no canto do ícone
function abCifBrilho(el, W, H, faz) { const l = abcLado(W, H), X = (v) => v.toFixed(2);
  [...el.children].forEach((e, i) => { const a = l * (i ? .17 : .34), de = ABC_T.pisca + .08 + .13 * i; Object.assign(e.style, { width: a + 'px', height: a + 'px', left: W / 2 + l * (i ? .5 : .36) - a / 2 + 'px', top: H / 2 - l * (i ? .2 : .42) - a / 2 + 'px' }); faz(e, (t) => { const x = t - de, s = x <= 0 ? 0 : (1 - Math.exp(-15 * x) * Math.cos(16 * x)) * (1 - abcS(abcL(x, .42, .68))); return { transform: `rotate(${X(-50 + 50 * (1 - Math.exp(-6 * Math.max(0, x))) + 40 * abcL(x, .4, .7))}deg) scale(${Math.max(0, s).toFixed(4)})` }; }); });
}
const ABC_BRILHO = `<div class="abc-s">${'<svg viewBox="0 0 40 40"><path d="M20 0C21.4 13 27 18.6 40 20 27 21.4 21.4 27 20 40 18.6 27 13 21.4 0 20 13 18.6 18.6 13 20 0Z"/></svg>'.repeat(2)}</div>`;
// calcula todos os quadros da cena e entrega ao navegador
function abCifAnima() {
  const A = AB, c = A.cena, { W, H, gc: G } = A, { junta, salta: S, pousa: P, fim: F } = ABC_T, q = (s) => c.el.querySelector(s), l = abcLado(W, H), X = (v) => v.toFixed(2); if (c.L) c.L.forEach((a) => a.cancel()); c.L = []; c.de = W + 'x' + H;
  const topo = G.cy - G.R, mede = (e, w, h, x, y) => Object.assign(e.style, { width: w + 'px', height: h + 'px', left: x + 'px', top: y + 'px' }), p = q('.abc-p'), o = q('.abc-o'), cxa = q('.abc-q'); mede(cxa, l, l, (W - l) / 2, (H - l) / 2); mede(p, 2 * G.R, 2 * G.R, G.cx - G.R, topo); mede(o, 2 * G.R, 2 * G.R, G.cx - G.R, topo);
  const V = c.vem, icone = (t) => (V ? 'none' : abCifIcone(t, H)); // V: ele vem da tela de senha (abCifDaTrava), sem o ícone; o planeta nasce da luz que havia atrás dele
  const cresce = (t) => { const k = abcL(t, S - .02, P - .1); return k < .5 ? 4 * k ** 3 : 1 - Math.pow(2 - 2 * k, 3) / 2; }, raio = (t) => abcMix(V ? 24 : l / 2, G.R, cresce(t)), cai = (t) => abcMix(V ? V.luz : H / 2, G.cy, cresce(t));
  const faz = abCifFaz(c.L);
  faz(c.corpo, (t) => { const ps = abCifCorpo(t), k = ps.tam / c.B; return { transform: `translate(${X(ps.x - c.B / 2)}px, ${X(ps.y - c.B * ABC_PE)}px) rotate(${X(ps.rot)}deg) scale(${(k * (1 + ps.q * .7)).toFixed(4)}, ${(k * (1 - ps.q)).toFixed(4)})` }; });
  faz(q('.abc-j'), (t) => ({ transform: icone(Math.min(t, S)) }));
  faz(cxa, (t) => ({ transform: t < S ? icone(t) : `perspective(800px) translate3d(0px, ${X(cai(t) - H / 2)}px, 0) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(${X(2 * raio(t) / l)})`, opacity: V ? 0 : abcL(t, 0, .05) * (1 - abcL(t, S + .16, S + .28)) }));
  faz(cxa.firstChild, (t) => ({ borderRadius: X(abcMix(23, 50, abcS(abcL(t, S, S + .16)))) + '%' })); // fica redondo no salto, antes de o planeta assumir
  faz(p, (t) => ({ transform: `translate(0px, ${X(cai(t) - G.cy)}px) scale(${(raio(t) / G.R).toFixed(4)})`, opacity: V ? abcL(t, S, S + .18) : abcL(t, S + .15, S + .18) }));
  faz(p.firstChild, (t) => ({ opacity: 1 - abcS(abcL(t, S + .1, P - .08)) }));
  faz(q('.abc-n'), (t) => ({ opacity: abcS(abcL(t, S, P - .12)) }));
  faz(q('.abc-f'), (t) => ({ opacity: t < P ? 1 : A.T.escuro || A.T.noite ? 0 : 1 - abcS(abcL(t, P, P + .22)) }));
  const nele = A.g && (A.T.escuro || A.T.noite); // no globo novo, no escuro, a luz corre dentro do próprio planeta (globo.js): fica só o véu da chegada, sem a onda por cima
  abCifVeus(topo).forEach((v, i) => nele && i ? v.remove() : faz(v, (t) => ({ opacity: 1 - abcS(abcL(t, P + .01 + i * .075, P + .25 + i * .1)) })));
  if (!nele) [...o.children].forEach((e, i) => { const de = P + i * .5, dura = i ? 1 : .95; faz(e, (t) => { const k = abcL(t, de, de + dura); return { transform: `scale(${(.08 + (i ? 1.6 : 2.3) * G.R / 120 * (1 - (1 - k) ** 2)).toFixed(4)})`, opacity: k <= 0 || k >= 1 ? 0 : (i ? .5 : 1) * (1 - abcS(k)) }; }); });
  abCifBrilho(q('.abc-s'), W, H, faz);
  [A.cv].concat(A.g ? A.g.cv : []).forEach((e) => faz(e, (t) => ({ transform: `translateY(${X(abCifAfunda(t))}px)` })));
}

// quanto a superfície cede sob o pé (px, para um Cifrão de 100): fundo no pouso, volta como mola, e solta quando ele sai do chão
function abCifCede(t) {
  const c = AB.cena, d = t - ABC_T.pousa, h = t - c.pulo, u = c.queda == null ? -1 : t - c.queda, { sai } = ABC_Q; if (d < 0) return 0;
  const chao = (q) => 1 - abcS(Math.min(1, 12 * q * (1 - q))), firme = 10 * abcL(d, 0, .05) * chao(abcL(d, .1, .5)) * chao(abcL(h, 0, .42)) * (1 - abcL(u, sai, sai + .05));
  return firme + 19 * abcBate(d, 15, 6.5) + 9 * abcBate(d - .5, 16, 7) + 11 * abcBate(h - .42, 16, 6.5) - 4 * abcBate(h, 18, 9) + 9 * abcBate(u, 18, 9) + (AB.calmo || u > 0 ? 0 : .7 * Math.sin(t * 1.5) * abcL(d, 1, 2));
}
// a superfície no lugar do pé: dobra o próprio desenho do planeta para baixo, coluna por coluna (aro e pontos vão junto), e põe a sombra de contato
function abCifPisa() {
  const A = AB, c = A.cena; if (!c || !c.pe || !c.cabe || A.leve || A.g) return; const { ctx, cv, z: zo } = A, cx = A.ox + A.cx * zo, cy = A.oy + A.cy * zo, R = A.R * zo, d = cv.width / A.W, k = c.agora / 100, D = c.D * k, X = c.pe.x, M = 56 * k, alto = 54 * k, baixo = 96 * k, topo = cy - R;
  if (c.ar > 90 * k || topo < -baixo) return;
  if (c.base) { const g = [0, Math.max(0, Math.round((topo - 110 * k) * d)), cv.width, Math.round(260 * k * d)]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(...g); ctx.drawImage(c.base, ...g, ...g); ctx.restore(); } // na cena o planeta está parado: só o pedaço do pé é refeito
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
function abCifPose(t, topo, A = AB) { // A.pulinho: quanto do salto depois do pouso (na tela de senha ele é grande e está na névoa: só um nada)
  const { W, H } = A, hop = A.pulinho ?? 1, { sobe: N, pisca: Z, abre, junta, salta: S, pousa: P } = ABC_T, tam = A.cena.tam, k = abcLado(W, H) / 109, d = t - P, V = A.cena.vem, y0 = V ? V.y : H / 2 + 66 * k, t0 = V ? V.tam : 151 * k; // V: de onde ele salta quando vem da tela de senha
  const perto = 232 * k, alto = Math.max(topo - H * .27, perto * .98), sobe = abcL(t, S, S + .31), cai = abcL(t, S + .31, P), p2 = abcL(d, .1, .5), p3 = abcL(d, .5, .72), ar = t > S && d < 0, vel = ar ? (cai > 0 ? cai : 1 - sobe) : 0;
  const fora = t < N ? 1 : Math.exp(-8 * (t - N)) * Math.cos(7.5 * (t - N)) /* 1 = ainda fora do ícone; passa do ponto e volta */, y = sobe <= 0 ? y0 + 96 * k * fora + 5 * abcS(abcL(t, junta, S)) : cai <= 0 ? abcMix(y0, alto, 1 - (1 - sobe) ** 2) : d < 0 ? abcMix(alto, topo, cai ** 2.3) : topo - hop * tam * (.55 * 4 * p2 * (1 - p2) + .12 * 4 * p3 * (1 - p3));
  const volta = abcS(abcL(t, S + .1, S + .58)), gira = volta > 0 && volta < 1; // no alto do salto, um giro rápido em torno de si mesmo, passando de costas (a cambalhota foi recusada: "forçada e feia")
  const q = .13 * abcBate(t - N - .07, 16, 7) + .07 * abcBate(t - Z - .02, 15, 6) + .16 * abcS(abcL(t, junta, S - .03)) * (1 - abcL(t, S - .03, S + .05)) - .1 * vel + (d > 0 ? .3 * abcBate(d, 24, 12) * (d < .13 ? 1 : 0) + .16 * abcBate(d - .5, 20, 9) - .06 * Math.sin(Math.PI * p2) : 0);
  const icone = V ? 0 : abcS(abcL(t, Z, Z + .12)) * (1 - abcS(abcL(t, abre, abre + .14))) /* 1 = a pose do ícone do app: olho direito piscado */, tomba = abcS(abcL(t, Z - .04, Z + .2)), olhaL = Math.sin(2 * Math.PI * abcL(t, N + .26, Z - .06)) /* dá uma olhada em volta */, olha = Math.sin(2 * Math.PI * abcL(d, .72, 1.6)), pisca = Math.max(abcPisca(d, .02, .07), abcPisca(d, 1.62)), ri = abcS(abcL(d, 1.72, 1.86)) * (1 - abcS(abcL(d, 2.05, 2.2)));
  const r = { x: V ? abcMix(V.x, W / 2, abcS(abcL(t, S - .1, S + .36))) : W / 2 - abcMix(5, 17, tomba) * k * (1 - abcS(abcL(t, S - .1, S + .36))) - (sobe <= 0 ? 100 * k * fora : 0), y, tam: cai <= 0 ? abcMix(t0, perto, 1 - (1 - sobe) ** 2) : abcMix(perto, tam, 1 - (1 - cai) ** 1.7), /* salta para perto de quem olha e cai para longe, até o planeta */ rot: -(sobe <= 0 ? 34 * fora : 0) + (V ? 0 : abcMix(4, 13, tomba) + 5 * abcBate(t - Z - .1, 11, 5)) * (1 - abcS(abcL(t, junta, S + .3))) + (ar ? -9 * Math.sin(Math.PI * abcL(t, S + .1, P)) : 0) + 8 * hop * Math.sin(Math.PI * p2) - 4 * abcBate(d - .72, 8, 4), q,
    pose: { leftWink: pisca, rightWink: Math.max(icone, pisca), leftEyeSmile: ri, rightEyeSmile: ri, eyeTilt: -.05 * icone, volta: gira, yaw: (gira ? 2 * Math.PI * volta : 0) + .3 * olhaL + (ar ? -.35 * Math.sin(Math.PI * abcL(t, S, P)) : 0) + .3 * olha,
      gazeX: .05 * olhaL + .032 * icone + .045 * olha, gazeY: -.028 * icone - .035 * abcS(abcL(t, junta, S)) * (1 - cai) + .045 * cai * (d < .1 ? 1 : 0) + .04 * abcS(abcL(d, .12, .3)) * (1 - abcS(abcL(d, 1.35, 1.55))), eyeScaleX: 1 + .12 * (1 - icone) * (1 - abcS(abcL(t, junta, S))) + .18 * abcS(abcL(d, .15, .3)) * (1 - abcS(abcL(d, 1.1, 1.4))) } };
  return r;
}
// a pose inteira num instante da cena, já com a covinha do planeta
function abCifCorpo(t) {
  const A = AB, c = A.cena, topo = A.gc.cy - A.gc.R * abCifAlto(A) + abCifAfunda(t), ps = abCifPose(t, topo); ps.ar = Math.max(0, topo - ps.y); ps.pe = { x: ps.x, y: ps.y };
  if (t >= ABC_T.pousa) ps.y += (A.g ? ABC_CHAO : Math.max(0, abCifCede(t)) + 6) * ps.tam / 100 * (1 - Math.min(1, ps.ar / 14)); return ps;
}
// um quadro (chamado pelo laço de abertura.js). Devolve true enquanto a cena roda: aí o planeta nem é redesenhado
function abCifQuadro(agora) {
  const A = AB, c = A.cena; if (!c) return false; const dt = Math.max(0, Math.min(.2, (agora - (c.ant || agora)) / 1000)), T = ABC_T; c.ant = agora;
  if (c.t0 && !c.anda) { // parado no degradê (igual ao carregamento) até o Cifrão e o planeta estarem prontos, o Face ID sair da frente e o aparelho dar conta: oito quadros seguidos sem engasgo
    c.desde = c.desde || agora; c.n = (c.n || 0) + 1; A.t0 = agora - 1800; if (A.g && !A.g.pronto) gboPinta(A, 0, 0, false); const pronto = (!A.g || A.g.pronto) && c.cif.classList.contains('tres') && c.cif.querySelector('canvas'), espera = agora - c.desde; c.bons = pronto && dt > 0 && dt < .045 ? (c.bons || 0) + 1 : 0;
    if ((c.bons > 8 || pronto && espera > 1800 || espera > 3000) && c.n > 5 && (c.vem ? agora > c.vem.em : !document.querySelector('.cif-trava'))) { c.anda = true; if (c.vem) abCifEntrega(); if (A.g) { A.ctx.clearRect(0, 0, A.W, A.H); gboPinta(A, 0, 0, false); } c.base = Object.assign(document.createElement('canvas'), { width: A.cv.width, height: A.cv.height }); c.base.getContext('2d').drawImage(A.cv, 0, 0); abCifAnima(); const ja = document.timeline.currentTime; c.L.forEach((a) => { a.startTime = ja - (c.vem ? c.vem.t * ABC_L * 1e3 : 0); }); }
    else { if (!c.L) c.corpo.style.opacity = 0; c.cif.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: abCifPose(0, 0).pose })); return c.n > 5; } c.corpo.style.opacity = ''; }
  if (c.t0) c.t = (c.L[0].currentTime || 0) / 1e3 / ABC_L; else c.t += dt;
  if (c.t0 && c.t > T.fim - .001) { /* com folga: a divisão por ABC_L podia dar 4,4499 e a cena nunca acabava */ c.t0 = false; c.t = T.fim; c.L.forEach((a) => a.cancel()); c.L = c.base = null; c.el.querySelectorAll('.abc-v, .abc-f, .abc-o').forEach((e) => e.remove()); c.janela.style.clipPath = c.janela.style.webkitClipPath = 'none'; c.cif.removeAttribute('data-scroll-suspended'); c.cif.setAttribute('data-sem-giro', ''); /* na cena ele precisava girar */ c.el.hidden = !c.cabe; A.quadroSig = null; A.t0 = agora - 1800; if (window.Cifrao) Cifrao.expressao(c.cif, 'feliz'); setTimeout(abCifSolta, 1300); }
  if (c.queda != null && c.t - c.queda > ABC_Q.fora) { abCifTira(); return false; } // saiu, não volta
  const t = c.t, cena = c.t0, zo = cena ? 1 : A.z, sx = cena ? 0 : A.ox, sy = cena ? 0 : A.oy, topo = sy + (A.cy - A.R * (A.g ? Math.cos(A.rotX) : 1)) * zo, d = t - T.pousa; // o lugar dele é o polo, já na tela: gira e amplia junto com o planeta
  const ps = cena ? abCifCorpo(t) : c.queda != null ? abCifQueda(t - c.queda) : { x: sx + A.cx * zo, y: topo, tam: c.tam * zo, rot: 0, q: 0 }, p = abcL(t, c.pulo, c.pulo + .42), k = ps.tam / c.B, chao = c.cabe && !cena && c.queda == null;
  if (chao && !A.calmo) { const e = abcL(t, T.fim, T.fim + 1); ps.rot += e * (1.7 * Math.sin(t * .9) + .9 * Math.sin(t * 1.5 + 1)); }
  if (p > 0 && p < 1) { ps.y -= .29 * ps.tam * 4 * p * (1 - p); ps.q = -.07 * Math.sin(Math.PI * p); } else if (p >= 1 && !cena) ps.q = .14 * abcBate(t - c.pulo - .42, 18, 9);
  // o pé vai junto com a superfície: na covinha, um nada à frente do horizonte
  c.D = c.cabe ? abCifCede(t) : 0; c.agora = ps.tam; c.T = A.T; c.ar = cena ? ps.ar : c.queda != null && t - c.queda > ABC_Q.topo ? 999 : Math.max(0, topo - ps.y); c.pe = ps.pe || { x: ps.x, y: ps.y }; if (!cena) ps.y += (A.g ? ABC_CHAO * (c.queda == null ? gboS(0, .2, -Math.sin(A.rotX)) : 1) : Math.max(0, c.D) + 6) * ps.tam / 100 * (1 - Math.min(1, c.ar / 14));
  // girou até o polo passar para trás do horizonte: ele vai junto, e o planeta cobre o que ficou atrás
  const R = A.R * zo, n1 = (v) => v.toFixed(1), corta = A.g && !cena && c.queda == null && A.rotX > 0 ? `path(evenodd, "M0 0H${n1(A.W)}V${n1(A.H)}H0ZM${n1(sx + A.cx * zo - R)} ${n1(sy + A.cy * zo)}a${n1(R)} ${n1(R)} 0 1 0 ${n1(2 * R)} 0a${n1(R)} ${n1(R)} 0 1 0 ${n1(-2 * R)} 0Z")` : ''; if ((c.corta || '') !== corta) c.el.style.webkitClipPath = c.el.style.clipPath = c.corta = corta;
  c.luz = t < T.pousa ? 0 : abcS(abcL(d, .02, .5)); c.penumbra = cena && (A.T.escuro || A.T.noite || d < .3) ? (A.g ? .1 : .34) * abcS(abcL(t, T.salta, T.pousa - .2)) * (1 - abcS(abcL(d, 0, .45))) : 0; if (c.cif.cifrao && !c.tinta) c.cif.cifrao.tinge = c.tinta = abCifLuz(c);
  c.ps = { x: ps.x, y: ps.y, tam: ps.tam, rot: ps.rot, q: ps.q, longe: c.queda != null ? 3 * Math.max(0, t - c.queda - ABC_Q.sai) : 0 };
  if (!cena) c.corpo.style.transform = `translate(${(ps.x - c.B / 2).toFixed(2)}px, ${(ps.y - c.B * ABC_PE).toFixed(2)}px) rotate(${ps.rot.toFixed(2)}deg) scale(${(k * (1 + ps.q * .7)).toFixed(4)}, ${(k * (1 - ps.q)).toFixed(4)})`;
  else { const l = abcLado(A.W, A.H), dentro = c.vem ? (t < T.salta + .31 ? 3 : 2) : t < T.salta - .05 ? 0 : t < T.salta + .09 ? 1 : 2; if (c.dentro !== dentro || c.W !== A.W + A.H) { c.dentro = dentro; c.W = A.W + A.H; const y = (A.H - l) / 2, x = (A.W - l) / 2; c.janela.style.webkitMask = c.janela.style.mask = dentro === 3 ? c.vem.nevoa : ''; c.janela.style.webkitClipPath = c.janela.style.clipPath = dentro >= 2 ? 'none' : `inset(${dentro ? -60 : y}px ${x}px ${y}px ${x}px round ${l * .23}px)`; }
    if (c.vem && !c.vem.nu && t >= T.salta + .34) { c.vem.nu = true; ABC_ROUPA.forEach((x) => { c.cif.dataset[x] = ''; }); if (c.cif.cifrao) c.cif.cifrao.reler = true; }
    if (c.vem && c.vem.pose) { const u = abcS(abcL(t, c.vem.t, T.salta)); for (const n in ps.pose) if (typeof c.vem.pose[n] === 'number') ps.pose[n] = abcMix(c.vem.pose[n], ps.pose[n], u); } // começa com a cara que ele estava
    c.cif.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: ps.pose })); if (d > 0) { abCifPisa(); if (A.g) { A.alvos = []; A.ctx.clearRect(0, 0, A.W, A.H); A.tc += dt * 1e3; gboPinta(A, A.tc / 1e3, dt); } } }
  if (cena && t >= T.pisca + .06 && !c.plim) { c.plim = true; if (t < T.abre && typeof basSom === 'function') basSom('plim'); if (typeof basVibra === 'function') basVibra(6); }
  if (d > 0 && cena && !c.bateu) { c.bateu = true; if (typeof basVibra === 'function') basVibra(12); }
  if (t >= T.titulo && A.el.classList.contains('ab-intro-on')) { A.el.classList.remove('ab-intro-on'); abCapaTxt(); const b = A.el.querySelector('.ab-capa-entrar'); if (b) b.focus({ preventScroll: true }); }
  return cena;
}
// "Ver meu planeta": agacha, dá um pulinho e cai para baixo, na frente do planeta e perto de quem olha, até sair da tela
function abCifCai() { const c = AB && AB.cena; if (!c) return; if (AB.calmo) { abCifTira(); return; } if (c.queda == null) { c.queda = c.t; c.deY = c.pe ? c.pe.y : 0; c.deX = c.pe ? c.pe.x : AB.W / 2; c.deT = c.agora || c.tam; c.pulo = -9; if (window.Cifrao) Cifrao.expressao(c.cif, 'surpreso'); } }
function abCifQueda(u) {
  const A = AB, c = A.cena, tam = c.deT, { sai, topo: cume, fora } = ABC_Q, s = abcL(u, sai, cume), b = abcL(u, cume, fora);
  return { x: c.deX + 26 * b, y: b > 0 ? abcMix(c.deY - tam * .75, A.H + tam * 1.7, b ** 2) : c.deY - tam * .75 * (1 - (1 - s) ** 2), tam: tam * (1 + .14 * s + .5 * b), rot: -7 * s + 34 * b ** 1.4, q: .17 * abcS(abcL(u, 0, sai - .02)) * (1 - abcL(u, sai - .02, sai + .06)) - .1 * (b > 0 ? b : (1 - s) * (s > 0 ? 1 : 0)) };
}
// "Acessar app": ele pula do planeta para o lugar dele no alto do Início. Sem esse lugar na tela (computador, outra aba), salta para fora
function abCifVai(A) {
  abCifSolta(); const c = A.cena; if (!c || A.calmo || !c.cabe || (c.t0 && c.t < ABC_T.pousa)) return; const alvo = document.querySelector('#view .bas-noite > .bas-fr-cif .cifrao');
  const pecas = ABC_ROUPA, D = alvo && alvo.cifrao ? alvo.dataset : null, tem = D ? pecas.filter((x) => D[x] == null && document.documentElement.dataset['cif' + x[0].toUpperCase() + x.slice(1)]) : [];
  const nu = (sim) => { tem.forEach((x) => { if (sim) D[x] = ''; else delete D[x]; }); alvo.cifrao.reler = true; }; if (tem.length) nu(true);
  if (D && typeof VGM !== 'undefined' && VGM.de(c.cif, alvo, tem.length ? () => { nu(false); alvo.cifrao.vesteEm = performance.now(); if (typeof basSom === 'function') basSom('widget'); } : null)) { // com roupa em Seu Cifrão, ela aparece nele no ar, numa volta (pedido do Nathan)
    c.corpo.style.visibility = 'hidden'; const a = alvo.cifrao, l = Object.assign({}, c), t0 = performance.now(); a.tinge = abCifLuz(l); const apaga = () => { const k = Math.min(1, (performance.now() - t0) / 480); l.luz = c.luz * (1 - k); if (k < 1) requestAnimationFrame(apaga); else a.tinge = null; }; apaga(); return; } // a luz do planeta sai dele aos poucos
  if (tem.length) nu(false);
  const de = getComputedStyle(c.corpo).transform; c.corpo.animate([{ transform: de }, { transform: `translateY(${-A.H}px) ${de}` }], { duration: 420, easing: 'cubic-bezier(.4, 0, .7, .4)', fill: 'forwards' });
}
// tira ele da tela: saiu caindo, ou é a versão simples do globo, que não tem planeta para ele pisar
function abCifTira() { abCifSolta(); const A = AB; if (A.cena && A.cena.L) A.cena.L.forEach((a) => a.cancel()); if (!A.cena) return; A.cena.el.remove(); A.cena = null; A.el.classList.remove('ab-intro-on'); }

// a névoa da tela de bloqueio, no lugar dela, para recortar quem está noutra camada
const abCifNevoa = (lar) => { const c = getComputedStyle(lar), n = c.webkitMaskImage || c.maskImage; return n && n !== 'none' ? `${n} ${lar.offsetLeft}px ${lar.offsetTop}px / ${lar.offsetWidth}px ${lar.offsetHeight}px no-repeat, linear-gradient(#000, #000) 0 0 / 100% ${lar.offsetTop + 1}px no-repeat` : ''; };
/* Acertou a senha: ele comemora ali mesmo, salta da tela de bloqueio e cai no planeta, que se acende onde ele pisa (pedido do Nathan): é a segunda metade da abertura, saindo de onde ele está.
   Chamada logo depois de o globo abrir por baixo; false = não há globo para ele cair (a tela de bloqueio só some). */
function abCifDaTrava(w) {
  const c = AB && AB.cena, lar = w.querySelector('.cif-tv-cif'), luz = w.querySelector('.cif-tv-luz'); if (!c || !c.t0 || !lar.querySelector('.cifrao')) return false;
  c.vem = { w, lar, em: performance.now() + 900, t: 2.02, tam: lar.offsetHeight * 1.38, x: AB.W / 2, y: AB.H / 2, luz: luz.offsetTop + luz.offsetHeight / 2 }; c.plim = true; abCifLugar(); ABC_ROUPA.forEach((x) => { delete c.cif.dataset[x]; }); if (c.cif.cifrao) c.cif.cifrao.reler = true; // ele ainda está vestido; a roupa sai no salto, de costas
  window.soCena = { contains: (h) => w.contains(h) || c.el.contains(h) }; return true; // os dois Cifrões se mexem: o que comemora e o que vai assumir
}
// a troca: o do planeta assume no lugar, no tamanho e com a cara do outro, e a tela de bloqueio some por baixo
function abCifEntrega() {
  const V = AB.cena.vem, de = V.lar.querySelector('.cifrao'), r = de.getBoundingClientRect(), el = AB.el; Object.assign(V, { x: r.left + r.width / 2, y: r.top + r.height * ABC_PE, tam: r.width, nevoa: abCifNevoa(V.lar), pose: de.cifrao && de.cifrao.atual });
  el.style.zIndex = 10001; const some = () => { V.w.remove(); el.style.zIndex = ''; }; el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }).finished.then(some, some);
}

/* A mesma abertura para quem tem senha ou Face ID (pedido do Nathan, 01/01/2027: "no início tem que ter, sempre"): igual até o salto; em vez do planeta, ele cai no lugar dele na tela de bloqueio
   (nativoTrava, nativo.js), com o pé já na névoa, e o quadrado se abre e vira a luz atrás dele. É o próprio Cifrão daquela tela: passa a cena aqui e no fim volta para o lugar (.cif-tv-cif).
   chegou(): ele pousou (a tela já pode pedir o código). Devolve a função que termina a cena na hora. */
function abCifTrava(w, chegou) {
  const T = ABC_T, S = T.salta, P = T.pousa, lar = w.querySelector('.cif-tv-cif'), luz = w.querySelector('.cif-tv-luz'), cif = lar.querySelector('.cifrao'), roupa = ABC_ROUPA, el = document.createElement('div'), L = [], q = (s) => el.querySelector(s), X = (v) => v.toFixed(2);
  el.className = 'abc'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = `<div class="abc-f"></div><i class="abc-q"><b></b></i>${ABC_BRILHO}<div class="abc-j"><div class="abc-k"><div class="abc-c"></div></div></div>`;
  const fixo = ['data-frente', 'data-scroll-suspended', 'data-nitidez-fixa']; fixo.forEach((x) => cif.setAttribute(x, '')); cif.removeAttribute('data-sem-giro'); roupa.forEach((x) => { cif.dataset[x] = ''; }); // na abertura ele não usa roupa: ela aparece no salto
  const corpo = q('.abc-c'), janela = q('.abc-k'); corpo.append(cif); corpo.style.opacity = 0; w.prepend(el); w.classList.add('intro');
  window.soCena = w; window.calmaVidro = performance.now() + 15e3; document.body.classList.add('abc-so'); if (typeof basSomPrepara === 'function') basSomPrepara(['mi-plim']);
  const A = { pulinho: .05, cena: {} }; let topo = 0, l = 0, ant = 0, desde = 0, n = 0, bons = 0, anda = false, dentro = -1, plim = false, vestiu = false, pousou = false, foi = false;
  const veste = () => { if (vestiu) return; vestiu = true; roupa.forEach((x) => { delete cif.dataset[x]; }); if (cif.cifrao) { cif.cifrao.reler = true; cif.cifrao.vesteEm = performance.now(); } };
  const pousa = () => { if (pousou) return; pousou = true; el.style.pointerEvents = 'none'; w.classList.add('on'); w.classList.remove('intro'); luz.animate([{ transform: 'none' }, { transform: 'scale(1.16)', offset: .22 }, { transform: 'none' }], { duration: 900, easing: 'ease-out' }); if (typeof basVibraSeguro === 'function') basVibraSeguro(12); chegou(); };
  const fim = () => { if (foi) return; foi = true; removeEventListener('resize', fim); veste(); fixo.forEach((x) => cif.removeAttribute(x)); cif.setAttribute('data-sem-giro', ''); lar.append(cif); L.forEach((a) => a.cancel()); el.remove(); pousa(); setTimeout(() => { if (window.soCena === w) abCifSolta(); }, 1300); if (window.Cifrao && w.isConnected) Cifrao.expressao(cif, 'curioso'); };
  const monta = () => { const W = A.W = innerWidth, H = A.H = innerHeight, B = A.cena.tam = lar.offsetHeight * 1.38, faz = abCifFaz(L), cxa = q('.abc-q'), R = Math.min(W * .5, 240), cy = luz.offsetTop + luz.offsetHeight / 2; l = abcLado(W, H); topo = lar.offsetTop + B * (ABC_PE + .01); // o lugar é o do CSS: 138% da caixa, 1% abaixo do alto
    Object.assign(corpo.style, { width: B + 'px', height: B + 'px' }); Object.assign(cxa.style, { width: l + 'px', height: l + 'px', left: (W - l) / 2 + 'px', top: (H - l) / 2 + 'px' });
    const cresce = (t) => abcS(abcL(t, S - .02, P - .1));
    faz(corpo, (t) => { const ps = abCifPose(t, topo, A), k = ps.tam / B; return { transform: `translate(${X(ps.x - B / 2)}px, ${X(ps.y - B * ABC_PE)}px) rotate(${X(ps.rot)}deg) scale(${(k * (1 + ps.q * .7)).toFixed(4)}, ${(k * (1 - ps.q)).toFixed(4)})` }; });
    faz(q('.abc-j'), (t) => ({ transform: abCifIcone(Math.min(t, S), H) }));
    faz(cxa, (t) => ({ transform: t < S ? abCifIcone(t, H) : `perspective(800px) translate3d(0px, ${X((cy - H / 2) * cresce(t))}px, 0) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(${X(1 + (2 * R / l - 1) * cresce(t))})`, opacity: abcL(t, 0, .05) * (1 - abcS(abcL(t, S + .12, P - .12))) }));
    faz(cxa.firstChild, (t) => ({ borderRadius: X(abcMix(23, 50, abcS(abcL(t, S, S + .16)))) + '%' }));
    faz(q('.abc-f'), (t) => ({ opacity: 1 - abcS(abcL(t, S + .04, P - .08)) })); abCifBrilho(q('.abc-s'), W, H, faz); };
  // o ícone recorta o Cifrão até o salto; do alto do salto em diante, quem recorta é a névoa da tela de bloqueio, no lugar dela
  const recorta = (t) => { const d = t < S - .05 ? 0 : t < S + .09 ? 1 : 2; if (d === dentro) return; dentro = d; const y = (A.H - l) / 2, x = (A.W - l) / 2, s = janela.style; s.webkitClipPath = s.clipPath = d === 2 ? 'none' : `inset(${d ? -60 : y}px ${x}px ${y}px ${x}px round ${l * .23}px)`;
    if (d === 2) s.webkitMask = s.mask = abCifNevoa(lar); };
  const quadro = (agora) => {
    if (foi) return; if (!w.isConnected) return fim(); const dt = (agora - (ant || agora)) / 1000; ant = agora;
    if (!anda) { desde = desde || agora; n++; const pronto = cif.classList.contains('tres') && cif.querySelector('canvas'), espera = agora - desde; bons = pronto && dt > 0 && dt < .045 ? bons + 1 : 0; if (!A.W) monta(); cif.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: abCifPose(0, topo, A).pose }));
      if (n > 5 && (bons > 8 || pronto && espera > 1800 || espera > 3000)) { anda = true; recorta(0); corpo.style.opacity = ''; L.splice(0).forEach((a) => a.cancel()); monta(); const ja = document.timeline.currentTime; L.forEach((a) => { a.startTime = ja; }); addEventListener('resize', fim); } return requestAnimationFrame(quadro); }
    const t = (L[0].currentTime || 0) / 1e3 / ABC_L; if (t < P + .74) cif.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: abCifPose(t, topo, A).pose })); recorta(t);
    if (!plim && t >= T.pisca + .06) { plim = true; if (t < T.abre && typeof basSom === 'function') basSom('plim'); if (typeof basVibraSeguro === 'function') basVibraSeguro(6); } if (t >= S + .34) veste(); /* de costas */ if (t >= P) pousa(); if (t >= P + .74) return fim(); requestAnimationFrame(quadro); };
  el.addEventListener('click', () => { if (anda) L.forEach((a) => { a.currentTime = Math.max(a.currentTime, P * ABC_L * 1e3); }); });
  if (window.Cifrao) Cifrao.montar(); requestAnimationFrame(quadro); return fim;
}
