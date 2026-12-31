/* A tela de tinta (31/12/2026, pedido do Nathan; referência: o convite do WhatsApp Plus): quem não tem o recurso `personalizar` (Investidor para cima) e
   toca em algo que muda o visual (Seu Cifrão, barra, cor do topo, ícone, cartão, ordem da tela) vê esta folha no lugar. A paleta é o próprio Cifrão:
   as tintas moram no corpo dele, o rolo molha numa, ele cede, acompanha com os olhos e reflete a cor nova; tocar numa tinta leva o rolo até ela.
   Recusados: a parede pintada escorrendo atrás e um Cifrão separado atrás da paleta. O rolo vem sempre pela direita, para nunca passar na frente dos olhos.
   tntTrava(k) é a porta: devolve true quando barrou. Claro, escuro e Acessibilidade seguem livres para todos: não são enfeite.
   O que a pessoa já tinha escolhido continua valendo; só não dá para mudar. Desenho em canvas 2D no traço do Cifrão (volume macio e fosco, luz do
   alto à esquerda, sombra lilás): as peças são pintadas uma vez (tntPeca) e o quadro só as coloca no lugar; sombra calculada por quadro derruba a página. */
'use strict';
const TNT_TELAS = { 'config-cif': 'cif', 'config-barra': 'barra', 'config-cor': 'cor', 'cartao-estilo': 'cartao' };
// as tintas são as cores do topo (.bas-ap-cor em app.css): [id, tom de cima, tom de baixo]
const TNT_CORES = [['azul', '#3b6cff', '#1428f5'], ['agua', '#0FB3A3', '#067A70'], ['verde', '#1FAE55', '#0B7A36'], ['coral', '#F0703F', '#C2401F'], ['vermelho', '#E3263A', '#A10F1E'], ['pink', '#E0187A', '#A00C52'], ['oceano', '#0B9BE0', '#0565A8']];
const tntGanhou = () => Object.keys(S.profile.premios || {}).filter((id) => !PREM_WIDGET[id]).length;
const TNT_TX = { cif: () => { const n = tntGanhou(); return ['Vista o seu Cifrão', n > 1 ? `Você já ganhou ${n} peças. Falta só poder usar.` : 'Chapéus, olhos e peças para cada forma dele.']; }, cor: () => ['O app na sua cor', 'Cada tela na cor que você escolher.'],
  barra: () => ['A barra do seu jeito', 'As abas que você mais usa, na ordem que quiser.'], icone: () => ['O ícone é com você', 'Azul, preto ou branco, na tela do seu celular.'],
  cartao: () => ['Cartões com a sua cara', 'Material, cor, relevo e o seu nome gravado.'], tela: () => ['Monte a sua tela', 'Os blocos que importam para você, no tamanho e na ordem que quiser.'] };
function tntTrava(k) { if (!k || !S.profile || temRecurso('personalizar')) return false; tntAbre(k); return true; }

/* ---------- as peças, na matéria do Cifrão ---------- */
// o corpo é o contorno do mascote (window.Cifrao.contorno.d, 1000 x 1000) reduzido; as tintas seguem a curva de baixo dele, e uma fica na ponta de cima
const TNT_Z = .3, tntPt = (u, v) => [(u - 500) * TNT_Z, (v - 511) * TNT_Z], TNT_POCOS = [[300, 742], [420, 728], [545, 792], [672, 736], [738, 608], [712, 325]].map((p) => tntPt(...p));
const tntCorpo = () => { const p = new Path2D(); p.addPath(new Path2D(Cifrao.contorno.d), new DOMMatrix().scale(TNT_Z).translate(-500, -511)); return p; };
// corpo de massinha: cor, sombra lilás embaixo à direita, luz macia em cima à esquerda (sombras internas: valem no Safari, que não desfoca o canvas)
function tntMassa(x, d, cor, k, f, luz, som) {
  f = f || 1; const p = d instanceof Path2D ? d : new Path2D(d), fora = new Path2D(); fora.rect(-130, -120, 260, 240); fora.addPath(p); x.save(); x.fillStyle = cor; x.fill(p); x.clip(p);
  const m = x.getTransform(); m.e -= 3000 * k; x.setTransform(m); const s = (c, dx, dy, b) => { x.shadowColor = c; x.shadowOffsetX = (3000 + dx) * k; // o molde fica longe: na borda dele sobrava um fio preto
     x.shadowOffsetY = dy * k; x.shadowBlur = b * k; x.fillStyle = '#000'; x.fill(fora, 'evenodd'); };
  if (som) s(`rgba(${som}, .3)`, -9, -15, 38); som = som || '52, 26, 176'; s(`rgba(${som}, ${.42 * f})`, -3, -6, 15); s(`rgba(${som}, ${.26 * f})`, -1, -2, 5); s(`rgba(255, 255, 255, ${luz || .62})`, 3, 5, 11); x.restore();
}
const tntPeca = (w, h, k, pinta) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const x = c.getContext('2d'); x.scale(k, k); x.translate(w / 2, h / 2); pinta(x, k); return { c, w, h }; };
const tntPoe = (x, p) => x.drawImage(p.c, -p.w / 2, -p.h / 2, p.w, p.h);
const tntRolo = () => { const p = new Path2D(); p.roundRect(-44, -19, 88, 38, 13); return p; };
function tntCabo(x, k) { // o arame sai da ponta esquerda, dobra e entra no cabo
  const fio = () => { x.beginPath(); x.moveTo(-42, 0); x.lineTo(-51, 0); x.quadraticCurveTo(-60, 0, -60, 9); x.lineTo(-60, 20); x.quadraticCurveTo(-60, 29, -51, 31); x.lineTo(-2, 40); x.quadraticCurveTo(6, 42, 8, 50); x.lineTo(10, 60); };
  x.lineCap = 'round'; x.lineJoin = 'round'; fio(); x.strokeStyle = '#8F8AC4'; x.lineWidth = 9; x.stroke(); x.save(); x.translate(-1, -1.4); fio(); x.strokeStyle = '#E9E7FB'; x.lineWidth = 5.6; x.stroke(); x.restore();
  x.save(); x.translate(17, 84); x.rotate(-.2); const c = new Path2D(); c.roundRect(-9.5, -27, 19, 56, 9.5); tntMassa(x, c, '#FFC94D', k, .55); x.beginPath(); x.arc(0, 19, 2.7, 0, 7); x.fillStyle = 'rgba(70, 30, 120, .42)'; x.fill(); x.restore();
}
const tntMix = (a, b, k) => bvMistura(a, b, k), tntSai = (t) => 1 - (1 - t) ** 3, tntVai = (t) => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2), tntQuica = (t) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2;

function tntAbre(k) {
  if (document.querySelector('.tnt')) return; document.querySelector('.bas-gp')?.remove(); const [tit, sub] = TNT_TX[k](), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, livre = tgPode(), n = nomePlano('investidor'), topo = basCf().topo;
  const w = document.createElement('div'); w.className = 'bas-gp tnt'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'tnt-t'); funil('convite');
  w.innerHTML = `<button class="bas-gp-fundo" data-act="bas-gp-fechar" aria-label="Fechar"></button><div class="bas-gp-f" data-glass-skip>
    <div class="tnt-c"><canvas aria-hidden="true"></canvas><i class="bas-gp-alca" aria-hidden="true"></i><button type="button" class="tnt-x" data-act="bas-gp-fechar" aria-label="Fechar">${icn('x')}</button></div>
    <div class="tnt-m"><small>Plano ${esc(n)}</small><h3 id="tnt-t">${tit}</h3><p>${sub}</p><button type="button" class="tnt-ok">${livre ? `Testar ${+CFG.testeDias} dias grátis` : `Conhecer o ${esc(n)}`}</button><em>${precoTxt('investidor')} por mês. Cancele quando quiser.</em></div></div>`;
  document.body.append(w); basSom('abre'); basVibraSeguro(8); basGpArrastar(w); requestAnimationFrame(() => w.classList.add('on')); const q = (s) => w.querySelector(s), cena = q('.tnt-c'), F = q('canvas'), xf = F.getContext('2d');
  q('.tnt-ok').addEventListener('click', () => { basGastoFechar(); if (livre) tstAbre({ k: 'geral', faz: () => {} }); else ofrAbrir('investidor'); });

  const T = TNT_CORES.slice(0, 6); let cor = Math.max(0, TNT_CORES.findIndex((c) => c[0] === topo)), nova = -1, fila = -1, fase = 'para', f0 = 0, ult = 0, quadro = 0, giro = 0, nivel = .5, molha = null, press = null, de = null, so = false;
  const CIF = { x: 168, y: 158 }, CASA = { x: 302, y: 158, r: -.5, z: 1 }, R = { ...CASA }; let K = 1, ROL = null, CAB = null, SOM = null, TIN = {}, COR = {};
  const O = { x: 0, y: 0, pisca: 0, prox: 1800, feliz: 0 }, B = { v: 0, a: 0 }; let vira = null; // olhos; a massinha que cede (quanto e com que velocidade); a troca do reflexo
  const veste = (i) => { w.style.setProperty('--t1', TNT_CORES[i][1]); w.style.setProperty('--t2', TNT_CORES[i][2]); };
  const mede = () => { const l = cena.clientWidth; if (!l || !window.Cifrao) return; K = l / 390 * Math.min(3, devicePixelRatio || 1); F.width = Math.round(390 * K); F.height = Math.round(330 * K); TIN = {}; COR = {};
    ROL = tntPeca(110, 60, K * 1.1, (x, k) => tntMassa(x, tntRolo(), '#FFFFFF', k, .62)); CAB = tntPeca(150, 250, K * 1.1, (x, k) => tntCabo(x, k)); SOM = tntPeca(190, 290, K, (x, k) => { x.shadowColor = 'rgba(20, 8, 90, .36)'; x.shadowBlur = 9 * k; x.shadowOffsetX = 400 * k; x.translate(-400, 0); tntPoe(x, CAB); tntPoe(x, ROL); }); };
  // o corpo branco pega a cor da tinta na sombra e na lateral, como em todo o app; nunca emite luz
  const corpo = (i) => COR[i] || (COR = { [cor]: COR[cor] }, COR[i] = tntPeca(250, 330, K, (x, k) => { const p = tntCorpo(), c = TNT_CORES[i][1], rgb = tntMix(c, '#341AB0', .5).slice(4, -1), lado = tntMix(c, '#CFC9F5', .62); x.save(); x.shadowColor = 'rgba(20, 8, 90, .3)'; x.shadowBlur = 20 * k; x.shadowOffsetY = 11 * k; x.translate(0, 5); x.fillStyle = lado; x.fill(p); x.restore(); x.save(); x.translate(0, 5); x.fillStyle = lado; x.fill(p); x.restore(); tntMassa(x, p, '#FFFFFF', k, .85, 0, rgb);
    TNT_POCOS.forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 14.6, 0, 7); x.fillStyle = `rgba(${rgb}, .2)`; x.fill(); x.beginPath(); x.arc(a, b + 1.2, 13, 0, 7); x.fillStyle = `rgba(${rgb}, .1)`; x.fill(); }); }));
  const tinta = (i) => TIN[i] || (TIN[i] = { r: tntPeca(110, 60, K * 1.1, (x, k) => tntMassa(x, tntRolo(), tntMix(TNT_CORES[i][1], TNT_CORES[i][2], .22), k, .6, .42)), g: tntPeca(40, 40, K, (x, k) => { const c = new Path2D(); for (let a = 0; a < 48; a++) { const t = a / 48 * Math.PI * 2, r = 12 + Math.sin(t * 3 + i * 1.7) * .75 + Math.cos(t * 2 + i) * .55; c.lineTo(Math.cos(t) * r, Math.sin(t) * r); } c.closePath(); tntMassa(x, c, tntMix(TNT_CORES[i][1], TNT_CORES[i][2], .12), k, .5, .34); }) });
  const cabeca = (x) => { // o rolo no lugar de agora, espelhado: o cabo fica para fora
    const poe = (dx, dy) => { x.translate(R.x + dx, R.y + dy); x.rotate(R.r); x.scale(-R.z, R.z); }; x.save(); poe(1, 7); tntPoe(x, SOM); x.restore(); x.save(); poe(0, 0); tntPoe(x, CAB); tntPoe(x, ROL);
    const banha = (i, nv, amp0) => { if (nv <= .01) return; const y = -21 + nv * 42, o = [.1, .9, .15, .62, .2, .75, .1]; x.save(); x.beginPath(); x.moveTo(-50, -26); x.lineTo(50, -26); const passo = 100 / 6, amp = 13 * Math.sin(Math.PI * Math.min(1, nv * .92 + .04)) * amp0; let py = y + o[0] * amp; x.lineTo(50, py); for (let a = 1; a <= 6; a++) { const nx = 50 - a * passo, ny = y + o[a] * amp; x.bezierCurveTo(nx + passo * .5, py, nx + passo * .5, ny, nx, ny); py = ny; } x.closePath(); x.clip(); tntPoe(x, tinta(i).r); x.restore(); };
    if (molha) { banha(molha.de, molha.nv, 1); banha(molha.para, molha.t * 1.12, 1.1); } else banha(cor, nivel, 1);
    if (molha) for (let i = 0; i < 4; i++) { const a = giro + i * Math.PI / 2, c = Math.cos(a); if (c <= .05) continue; x.globalAlpha = .13 * c; x.beginPath(); x.ellipse(0, Math.sin(a) * 17, 36, 1.5 * c + .3, 0, 0, 7); x.fillStyle = '#2A12A8'; x.fill(); } x.restore(); };
  // os olhos do Cifrão: ovais pretos com um brilho, que seguem o rolo, piscam e, quando ele gosta, viram dois arcos
  const rosto = (x) => { const L = [[402.4, 433.4], [554.3, 392.6]]; x.fillStyle = x.strokeStyle = '#000'; x.lineCap = 'round'; for (const p of L) { const [a, b] = tntPt(...p); x.save(); x.translate(a + O.x, b + O.y); x.rotate(-.325);
    if (O.feliz > 0) { x.beginPath(); x.moveTo(-11, 5); x.quadraticCurveTo(0, -11, 11, 5); x.lineWidth = 6.4; x.stroke(); } else { const f = Math.max(.12, 1 - O.pisca); x.beginPath(); x.ellipse(0, 0, 12.2, 18 * f, 0, 0, 7); x.fill(); if (f > .5) { x.beginPath(); x.ellipse(-3.1 + O.x * .3, -7.4 * f + O.y * .3, 3.8, 5.4 * f, .2, 0, 7); x.fillStyle = '#fff'; x.fill(); x.fillStyle = '#000'; } } x.restore(); } };

  function desenha(t) {
    if (!ROL) return; const x = xf; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, F.width, F.height); x.setTransform(K, 0, 0, K, 0, 0); x.save(); x.translate(CIF.x, CIF.y + 121); x.rotate(B.a * .02); x.scale(1 + B.a * .045, 1 - B.a * .055); x.translate(0, -121);
    const u = vira ? Math.min(1, (t - vira.t) / 620) : 1; tntPoe(x, corpo(vira ? vira.de : cor)); if (vira) { x.globalAlpha = u; tntPoe(x, corpo(vira.para)); x.globalAlpha = 1; if (u >= 1) vira = null; }
    T.forEach((c, i) => { const [a, b] = TNT_POCOS[i]; let z = 1, zy = 1; if (press && press.i === i) { const e = (t - press.t) / 1000, m = Math.exp(-5 * e) * Math.cos(e * 19); z = 1 + .2 * m; zy = 1 - .26 * m; if (e > 1.2) press = null; } x.save(); x.translate(a, b); x.scale(z, zy); tntPoe(x, tinta(i).g); x.restore(); }); rosto(x); x.restore(); cabeca(x);
  }
  const vai = (f, t) => { fase = f; f0 = t; de = { ...R }; }, mix = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, r: a.r + (b.r - a.r) * u, z: a.z + (b.z - a.z) * u });
  const comeca = (i, t) => { if (i === cor) i = (cor + 1) % 6; nova = i; vai('ida', t); };
  function passa(t) {
    if (!w.isConnected || w.classList.contains('sai')) { quadro = 0; return; } quadro = requestAnimationFrame(passa); if (document.hidden) { f0 += t - (ult || t); ult = t; return; } const dt = Math.min(50, t - (ult || t)); ult = t; f0 = f0 || t; const e = t - f0;
    if (fase === 'para') { const o = e / 1000; Object.assign(R, { x: CASA.x + Math.sin(o * 1.5) * 1.6, y: CASA.y + Math.sin(o * 2.1) * 2.6, r: CASA.r + Math.sin(o * 1.7) * .03, z: CASA.z }); if (fila >= 0 || e > 1900) { const i = fila >= 0 ? fila : (cor + 1) % 6; fila = -1; comeca(i, t); } }
    else if (fase === 'ida') { const [a, b] = TNT_POCOS[nova], u = Math.min(1, e / 640), m = mix(de, { x: CIF.x + a + 29, y: CIF.y + b - 18, r: -.6, z: .94 }, tntVai(u)); m.x += Math.sin(u * Math.PI) * 16; m.y -= Math.sin(u * Math.PI) * 14; m.r += Math.sin(u * Math.PI) * .2; Object.assign(R, m); if (u >= 1) { press = { i: nova, t }; B.v = 9; molha = { de: cor, para: nova, nv: nivel, t: 0 }; if (so) basSom('pega'); vai('molha', t); } }
    else if (fase === 'molha') { const u = Math.min(1, e / 640); molha.t = tntSai(u); const s = Math.sin(e / 1000 * 21) * Math.exp(-e / 280); R.x = de.x - s * 4; R.y = de.y + s * 5; R.r = de.r - s * .06; giro += dt * .012; if (u >= 1) { vira = { de: cor, para: nova, t }; veste(nova); cor = nova; nova = -1; molha = null; nivel = 1; O.feliz = 950; vai('volta', t); } }
    else if (fase === 'volta') { const u = Math.min(1, e / 780), q = tntQuica(u); Object.assign(R, mix(de, CASA, q)); R.x += Math.sin(u * Math.PI) * 14; nivel = 1 - .5 * tntSai(Math.min(1, e / 1100)); if (e > 1100) { nivel = .5; so = false; vai('para', t); } }
    // a massinha: uma mola que cede com o rolo; o olhar chega um pouco depois
    for (let i = 0; i < 4; i++) { B.v += (-190 * B.a - 9 * B.v) * dt / 4000; B.a += B.v * dt / 4000; } const dx = R.x - 40 - CIF.x, dy = R.y - CIF.y + 45, n = Math.hypot(dx, dy) || 1, c = Math.min(1, dt / 130); O.x += (dx / n * 6.5 - O.x) * c; O.y += (dy / n * 5.5 - O.y) * c; O.feliz -= dt; O.prox -= dt; O.pisca = O.prox < 0 ? Math.sin(Math.min(1, -O.prox / 170) * Math.PI) : 0; if (O.prox < -170) O.prox = 1600 + Math.random() * 2600;
    desenha(t);
  }
  // tocar numa tinta: o rolo vai direto; tocar nele: cócegas
  cena.addEventListener('click', (e) => { if (e.target.closest('button')) return; const b = cena.getBoundingClientRect(), s = 390 / b.width, x = (e.clientX - b.left) * s - CIF.x, y = (e.clientY - b.top) * s - CIF.y, t = performance.now(); let i = -1, m = 21; TNT_POCOS.forEach(([a, c], j) => { const d = Math.hypot(a - x, c - y); if (d < m) { m = d; i = j; } }); basVibraSeguro(8);
    if (i < 0) { if (Math.abs(x) < 88 && Math.abs(y) < 122) { basSom('cifrao'); B.v += 10; O.feliz = 800; if (calmo) { desenha(t); O.feliz = 0; } } return; } basSom('cor', 0, { h: i / 6 }); press = { i, t };
    if (calmo) { cor = i; veste(i); return desenha(t); } so = true; if (fase === 'para' && i !== cor) comeca(i, t); else if (i !== (nova < 0 ? cor : nova)) fila = i; });
  const ro = window.ResizeObserver && new ResizeObserver(() => { mede(); if (!quadro) desenha(performance.now()); }); veste(cor); mede(); desenha(performance.now()); if (ro) ro.observe(cena); if (!calmo) setTimeout(() => { quadro = requestAnimationFrame(passa); }, 420);
  const volta = document.activeElement; setTimeout(() => q('.tnt-ok').focus({ preventScroll: true }), 480);
  w._esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); basGastoFechar(); } if (e.key === 'Tab') { e.preventDefault(); const a = q('.tnt-ok'); (document.activeElement === a ? q('.tnt-x') : a).focus(); } }; addEventListener('keydown', w._esc, true); // antes do Esc da tela de baixo
  w._fecha = () => { removeEventListener('keydown', w._esc, true); if (ro) ro.disconnect(); basSom('fecha'); if (volta && volta.isConnected) volta.focus({ preventScroll: true }); };
}
