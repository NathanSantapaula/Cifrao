/* A tela de tinta (31/12/2026, pedido do Nathan; referência: o convite do WhatsApp Plus): quem não tem o recurso `personalizar` (Investidor para cima) e
   toca em algo que muda o visual (Seu Cifrão, barra, cor do topo, ícone, cartão, ordem da tela) vê esta folha no lugar. O rolo molha numa tinta da
   paleta e pinta a parede inteira (o alto da folha é o topo do app naquela cor); tocar numa tinta leva o rolo até ela.
   Só a paleta e o rolo: o Cifrão atrás dela foi recusado ("ficou feio").
   tntTrava(k) é a porta: devolve true quando barrou. Claro, escuro e Acessibilidade seguem livres para todos: não são enfeite.
   O que a pessoa já tinha escolhido continua valendo; só não dá para mudar. Desenho em canvas 2D no traço do Cifrão (volume macio e fosco, luz do
   alto à esquerda, sombra lilás): as peças são pintadas uma vez (tntPeca) e o quadro só as coloca no lugar. */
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
const TNT_PALETA = 'M0-88C62-88 108-46 108 4C108 52 66 90 26 90C8 90 5 77 9 64C14 50 5 41-10 43C-30 46-54 48-73 36C-97 20-108 0-104-26C-98-64-52-88 0-88Z';
const TNT_Z = 1.1, TNT_POCOS = [[-58, -38], [-17, -61], [28, -57], [64, -29], [76, 14], [51, 53]];
// corpo de massinha: cor, sombra lilás embaixo à direita, luz macia em cima à esquerda (sombras internas: valem no Safari, que não desfoca o canvas)
function tntMassa(x, d, cor, k, f, luz) {
  f = f || 1; const p = d instanceof Path2D ? d : new Path2D(d), fora = new Path2D(); fora.rect(-130, -120, 260, 240); fora.addPath(p); x.save(); x.fillStyle = cor; x.fill(p); x.clip(p);
  const m = x.getTransform(); m.e -= 3000 * k; x.setTransform(m); const s = (c, dx, dy, b) => { x.shadowColor = c; x.shadowOffsetX = (3000 + dx) * k; // o molde fica longe: na borda dele sobrava um fio preto
     x.shadowOffsetY = dy * k; x.shadowBlur = b * k; x.fillStyle = '#000'; x.fill(fora, 'evenodd'); };
  s(`rgba(52, 26, 176, ${.42 * f})`, -3, -6, 15); s(`rgba(52, 26, 176, ${.26 * f})`, -1, -2, 5); s(`rgba(255, 255, 255, ${luz || .62})`, 3, 5, 11); x.restore();
}
const tntPeca = (w, h, k, pinta) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const x = c.getContext('2d'); x.scale(k, k); x.translate(w / 2, h / 2); pinta(x, k); return { c, w, h }; };
const tntPoe = (x, p) => x.drawImage(p.c, -p.w / 2, -p.h / 2, p.w, p.h);
const tntRolo = () => { const p = new Path2D(); p.roundRect(-44, -19, 88, 38, 13); return p; };
function tntCabo(x, k) { // o arame sai da ponta esquerda, dobra e entra no cabo
  const fio = () => { x.beginPath(); x.moveTo(-42, 0); x.lineTo(-51, 0); x.quadraticCurveTo(-60, 0, -60, 9); x.lineTo(-60, 20); x.quadraticCurveTo(-60, 29, -51, 31); x.lineTo(-2, 40); x.quadraticCurveTo(6, 42, 8, 50); x.lineTo(10, 60); };
  x.lineCap = 'round'; x.lineJoin = 'round'; fio(); x.strokeStyle = '#8F8AC4'; x.lineWidth = 9; x.stroke(); x.save(); x.translate(-1, -1.4); fio(); x.strokeStyle = '#E9E7FB'; x.lineWidth = 5.6; x.stroke(); x.restore();
  x.save(); x.translate(17, 84); x.rotate(-.2); const c = new Path2D(); c.roundRect(-9.5, -27, 19, 56, 9.5); tntMassa(x, c, '#FFC94D', k, .55); x.beginPath(); x.arc(0, 19, 2.7, 0, 7); x.fillStyle = 'rgba(70, 30, 120, .42)'; x.fill(); x.restore();
}
// a borda de baixo da parede escorre: [centro, largura, comprimento] de cada pingo, numa folha de 390
const TNT_PINGOS = [[20, 21, 25], [61, 15, 10], [101, 24, 43], [148, 15, 17], [189, 20, 29], [235, 16, 9], [276, 25, 37], [325, 17, 15], [366, 22, 32]], TNT_BASE = 228;
const TNT_FATIA = TNT_PINGOS.map((p, i) => { const q = TNT_PINGOS[i + 1], a = TNT_PINGOS[i - 1]; return [a ? (a[0] + a[1] / 2 + p[0] - p[1] / 2) / 2 : 0, q ? (q[0] - q[1] / 2 + p[0] + p[1] / 2) / 2 : 390]; }); // de onde a onde vai cada pingo
function tntBorda(dy) {
  const p = new Path2D(), y = TNT_BASE + (dy || 0); p.moveTo(-4, -10); p.lineTo(394, -10); p.lineTo(394, y);
  for (let i = TNT_PINGOS.length - 1; i >= 0; i--) { const [cx, w, c] = TNT_PINGOS[i], r = w / 2, h = y + c, a = Math.min(7, 2 + c * .2); p.lineTo(cx + r + 8, y); p.bezierCurveTo(cx + r + 1, y, cx + r, y + a * .6, cx + r, Math.min(h, y + a)); p.lineTo(cx + r, h); p.arc(cx, h, r, 0, Math.PI); p.lineTo(cx - r, Math.min(h, y + a)); p.bezierCurveTo(cx - r, y + a * .6, cx - r - 1, y, cx - r - 8, y); }
  p.lineTo(-4, y); p.closePath(); return p;
}
const tntMix = (a, b, k) => bvMistura(a, b, k), tntSai = (t) => 1 - (1 - t) ** 3, tntVai = (t) => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2), tntQuica = (t) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2;

function tntAbre(k) {
  if (document.querySelector('.tnt')) return; document.querySelector('.bas-gp')?.remove(); const [tit, sub] = TNT_TX[k](), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, livre = tgPode(), n = nomePlano('investidor'), topo = basCf().topo;
  const w = document.createElement('div'); w.className = 'bas-gp tnt'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'tnt-t'); funil('convite');
  w.innerHTML = `<button class="bas-gp-fundo" data-act="bas-gp-fechar" aria-label="Fechar"></button><div class="bas-gp-f" data-glass-skip>
    <div class="tnt-c"><canvas class="p" aria-hidden="true"></canvas><canvas class="f" aria-hidden="true"></canvas><i class="bas-gp-alca" aria-hidden="true"></i><button type="button" class="tnt-x" data-act="bas-gp-fechar" aria-label="Fechar">${icn('x')}</button></div>
    <div class="tnt-m"><small>Plano ${esc(n)}</small><h3 id="tnt-t">${tit}</h3><p>${sub}</p><button type="button" class="tnt-ok">${livre ? `Testar ${+CFG.testeDias} dias grátis` : `Conhecer o ${esc(n)}`}</button><em>${precoTxt('investidor')} por mês. Cancele quando quiser.</em></div></div>`;
  document.body.append(w); basSom('abre'); basVibraSeguro(8); basGpArrastar(w); requestAnimationFrame(() => w.classList.add('on')); const q = (s) => w.querySelector(s), cena = q('.tnt-c'), P = q('canvas.p'), F = q('canvas.f'), xp = P.getContext('2d'), xf = F.getContext('2d');
  q('.tnt-ok').addEventListener('click', () => { basGastoFechar(); if (livre) tstAbre({ k: 'geral', faz: () => {} }); else ofrAbrir('investidor'); });

  const T = TNT_CORES.slice(0, 6); let cor = Math.max(0, TNT_CORES.findIndex((c) => c[0] === topo)), nova = -1, fila = -1, fase = 'para', f0 = 0, ult = 0, quadro = 0, giro = 0, nivel = .5, molha = null, press = null, pintou = [], de = null, so = false;
  const CASA = { x: 93, y: 150, r: -.5, z: 1 }, R = { ...CASA }, PAL = { x: 206, y: 143 }; let K = 1, PC = null, ROL = null, TIN = {}, CAB = null, SOM = null, PAR = {}, quieta = '';
  const veste = (i) => { const c = TNT_CORES[i]; w.style.setProperty('--t1', c[1]); w.style.setProperty('--t2', c[2]); };
  const mede = () => { const l = cena.clientWidth; if (!l) return; const d = Math.min(3, devicePixelRatio || 1); K = l / 390 * d; for (const c of [P, F]) { c.width = Math.round(390 * K); c.height = Math.round(292 * K); }
    PC = tntPeca(280, 270, K * TNT_Z, (x, k) => { x.save(); x.shadowColor = 'rgba(12, 6, 70, .42)'; x.shadowBlur = 20 * k; x.shadowOffsetY = 11 * k; x.fillStyle = '#B9B4E6'; x.translate(0, 5); x.fill(new Path2D(TNT_PALETA)); x.restore(); x.save(); x.translate(0, 5); x.fillStyle = '#B2ACE4'; x.fill(new Path2D(TNT_PALETA)); x.restore(); tntMassa(x, TNT_PALETA, '#FBFAFF', k, .6);
      TNT_POCOS.forEach(([a, b]) => { x.save(); x.translate(a, b); const c = new Path2D(); c.arc(0, 0, 18, 0, 7); x.clip(c); x.fillStyle = '#E3E0F8'; x.fill(c); const o = new Path2D(); o.rect(-60, -60, 120, 120); o.addPath(c); x.shadowColor = 'rgba(52, 26, 176, .5)'; x.shadowBlur = 6 * k; x.shadowOffsetY = 2.5 * k; x.shadowOffsetX = 3000 * k; x.translate(-3000, 0); x.fill(o, 'evenodd'); x.restore(); }); });
    ROL = tntPeca(110, 60, K * 1.5, (x, k) => tntMassa(x, tntRolo(), '#FFFFFF', k, .62)); CAB = tntPeca(150, 250, K * 1.5, (x, k) => tntCabo(x, k)); SOM = tntPeca(190, 290, K, (x, k) => { x.shadowColor = 'rgba(20, 8, 90, .42)'; x.shadowBlur = 9 * k; x.shadowOffsetX = 400 * k; x.translate(-400, 0); tntPoe(x, CAB); tntPoe(x, ROL); }); TIN = {}; PAR = {}; quieta = ''; };
  const tinta = (i) => TIN[i] || (TIN[i] = { r: tntPeca(110, 60, K * 1.5, (x, k) => tntMassa(x, tntRolo(), tntMix(TNT_CORES[i][1], TNT_CORES[i][2], .22), k, .6, .42)), g: tntPeca(44, 44, K * TNT_Z, (x, k) => { const c = new Path2D(); for (let a = 0; a < 48; a++) { const t = a / 48 * Math.PI * 2, r = 15.4 + Math.sin(t * 3 + i * 1.7) * .9 + Math.cos(t * 2 + i) * .7; c.lineTo(Math.cos(t) * r, Math.sin(t) * r); } c.closePath(); tntMassa(x, c, tntMix(TNT_CORES[i][1], TNT_CORES[i][2], .12), k, .5, .34); }) });
  // a parede de cada cor é pintada uma vez; escorrer é esticar a fatia de cada pingo (criar contornos a cada quadro derrubava a página)
  const parede = (i) => PAR[i] || (PAR = { [cor]: PAR[cor] }, PAR[i] = tntPeca(390, 292, K, (x) => { x.translate(-195, -146); const c = TNT_CORES[i], g = x.createLinearGradient(0, 0, 0, TNT_BASE + 46); g.addColorStop(0, c[1]); g.addColorStop(1, c[2]); x.fillStyle = 'rgba(20, 10, 90, .1)'; x.fill(tntBorda(8)); x.fillStyle = tntMix(c[2], '#150070', .42); x.fill(tntBorda(3.2)); x.fillStyle = g; x.fill(tntBorda(0)); }));
  const pinta = (x, i, l) => { const c = parede(i).c, H = 292 - TNT_BASE; if (!l) return x.drawImage(c, 0, 0, 390, 292); x.drawImage(c, 0, 0, c.width, TNT_BASE * K, 0, 0, 390, TNT_BASE); TNT_FATIA.forEach(([a, b], j) => x.drawImage(c, a * K, TNT_BASE * K, (b - a) * K, H * K, a, TNT_BASE, b - a, H * Math.max(.1, l(j)))); };
  const cabeca = (x, frente) => { // o rolo inteiro no lugar de agora
    if (frente) { x.save(); x.translate(R.x + 1, R.y + 7); x.rotate(R.r); x.scale(R.z, R.z); tntPoe(x, SOM); x.restore(); } // sombra pronta: calculada a cada quadro, ela derrubava a página
    x.save(); x.translate(R.x, R.y); x.rotate(R.r); x.scale(R.z, R.z); tntPoe(x, CAB); tntPoe(x, ROL);
    const banha = (i, nv, fase2) => { if (nv <= .01) return; const y = -21 + nv * 42, o = [.1, .9, .15, .62, .2, .75, .1]; x.save(); x.beginPath(); x.moveTo(-50, -26); x.lineTo(50, -26); const passo = 100 / 6, amp = 13 * Math.sin(Math.PI * Math.min(1, nv * .92 + .04)) * fase2; let py = y + o[0] * amp; x.lineTo(50, py); for (let a = 1; a <= 6; a++) { const nx = 50 - a * passo, ny = y + o[a] * amp; x.bezierCurveTo(nx + passo * .5, py, nx + passo * .5, ny, nx, ny); py = ny; } x.closePath(); x.clip(); tntPoe(x, tinta(i).r); x.restore(); };
    if (molha) { banha(molha.de, molha.nv, 1); banha(molha.para, molha.t * 1.12, 1.1); } else banha(cor2(), nivel, 1);
    for (let i = 0; i < 4; i++) { const a = giro + i * Math.PI / 2, c = Math.cos(a); if (c <= .05) continue; x.globalAlpha = .13 * c; x.beginPath(); x.ellipse(0, Math.sin(a) * 17, 36, 1.5 * c + .3, 0, 0, 7); x.fillStyle = '#2A12A8'; x.fill(); } x.restore(); };
  const cor2 = () => (nova >= 0 && fase !== 'ida' ? nova : cor);

  function desenha(t) {
    // a parede: a cor de agora e, por cima, as faixas já pintadas com a nova
    const parada = pintou.length || fase === 'pinta' ? '' : 'c' + cor; if (!parada || parada !== quieta) { xp.setTransform(1, 0, 0, 1, 0, 0); xp.clearRect(0, 0, P.width, P.height); xp.setTransform(K, 0, 0, K, 0, 0); pinta(xp, cor); } quieta = parada;
    pintou.forEach((c, i) => { if (!c) return; const [y0, y1] = c.sobe ? [292 - c.u * 302, 302] : [-10, c.u * 302 - 10]; xp.save(); xp.beginPath(); xp.rect(i * 130 - 2, y0, 134, y1 - y0); xp.clip(); const idade = c.em ? (t - c.em) / 1000 : 0;
      pinta(xp, nova, (j) => { const e = Math.max(0, idade - (j % 3) * .07); return c.em ? 1 + .32 * Math.exp(-2.6 * e) * Math.sin(e * 7) - .55 * Math.exp(-3.4 * e) : .45; }); const s = c.fim ? Math.max(0, 1 - (t - c.fim) / 900) : 1; if (s > 0) { xp.globalCompositeOperation = 'source-atop'; xp.fillStyle = `rgba(255, 255, 255, ${.06 * s})`; xp.fillRect(i * 130 - 2, y0, 134, y1 - y0); } xp.restore(); });
    if (fase === 'pinta') cabeca(xp);
    xf.setTransform(1, 0, 0, 1, 0, 0); xf.clearRect(0, 0, F.width, F.height); xf.setTransform(K, 0, 0, K, 0, 0); xf.save(); xf.translate(PAL.x, PAL.y); xf.scale(TNT_Z, TNT_Z); tntPoe(xf, PC);
    T.forEach((c, i) => { const [a, b] = TNT_POCOS[i]; let z = 1, zy = 1; if (press && press.i === i) { const e = (t - press.t) / 1000, m = Math.exp(-5 * e) * Math.cos(e * 19); z = 1 + .22 * m * (e < .02 ? 0 : 1); zy = 1 - .26 * m; if (e > 1.2) press = null; } xf.save(); xf.translate(a, b); xf.scale(z, zy); tntPoe(xf, tinta(i).g); xf.restore(); }); xf.restore();
    if (fase !== 'pinta') cabeca(xf, true);
  }
  const vai = (f, t) => { fase = f; f0 = t; de = { ...R }; }, mix = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, r: a.r + (b.r - a.r) * u, z: a.z + (b.z - a.z) * u });
  const comeca = (i, t) => { if (i === cor) i = (cor + 1) % 6; nova = i; vai('ida', t); };
  function passa(t) {
    if (!w.isConnected || w.classList.contains('sai')) { quadro = 0; return; } quadro = requestAnimationFrame(passa); if (document.hidden) { ult = t; f0 += 16; return; } const dt = Math.min(50, t - (ult || t)); ult = t; f0 = f0 || t; const e = t - f0, y1 = R.y, x1 = R.x;
    if (fase === 'para') { const o = e / 1000; Object.assign(R, { x: CASA.x + Math.sin(o * 1.5) * 1.6, y: CASA.y + Math.sin(o * 2.1) * 2.6, r: CASA.r + Math.sin(o * 1.7) * .03, z: 1 }); if (fila >= 0 || e > 1700) { const i = fila >= 0 ? fila : (cor + 1) % 6; fila = -1; comeca(i, t); } }
    else if (fase === 'ida') { const [a, b] = TNT_POCOS[nova], u = Math.min(1, e / 620), k2 = tntVai(u), m = mix(de, { x: PAL.x + a * TNT_Z - 25, y: PAL.y + b * TNT_Z + 13, r: -.62, z: 1 }, k2); m.y -= Math.sin(u * Math.PI) * 26; m.r += Math.sin(u * Math.PI) * .2; Object.assign(R, m); if (u >= 1) { press = { i: nova, t }; molha = { de: cor, para: nova, nv: nivel, t: 0 }; if (so) basSom('pega'); vai('molha', t); } }
    else if (fase === 'molha') { const u = Math.min(1, e / 560); molha.t = tntSai(u); const s = Math.sin(e / 1000 * 21) * Math.exp(-e / 260); R.x = de.x + s * 4; R.y = de.y + s * 5; R.r = de.r + s * .06; giro += dt * .012; if (u >= 1) { molha = null; nivel = 1; vai('sai', t); } }
    else if (fase === 'sai') { const u = Math.min(1, e / 430), m = mix(de, { x: -84, y: 240, r: -.1, z: 1.32 }, u * u * (2.2 - 1.2 * u)); m.y -= Math.sin(u * Math.PI) * 30; Object.assign(R, m); if (u >= 1) { pintou = []; Object.assign(R, { x: -80, y: 246, r: 0, z: 1.5 }); vai('pinta', t); if (so) basSom('cor', 0, { h: nova / 6 }); w.style.setProperty('--t1', TNT_CORES[nova][1]); } }
    else if (fase === 'pinta') { // entra por baixo à esquerda, sobe, atravessa, desce, atravessa e sobe até sair
      const D = [190, 360, 120, 360, 120, 400]; let c = 0, r = e; while (c < 6 && r > D[c]) { r -= D[c]; c++; } const u = c < 6 ? r / D[c] : 1, B = 246, A = -26, su = u * u * (3 - 2 * u);
      const col = (i, uu, sobe) => { const o = pintou[i] || (pintou[i] = { sobe, u: 0, em: 0, fim: 0 }); o.u = Math.max(o.u, uu); if (!o.em && (sobe ? uu > .3 : uu > .92)) o.em = t; if (uu >= 1 && !o.fim) o.fim = t; };
      if (c > 1) col(0, 1, true); if (c > 3) col(1, 1, false); // quadro perdido não deixa faixa sem tinta
      if (c === 0) Object.assign(R, { x: -80 + 145 * tntSai(u), y: B }); else if (c === 1) { R.x = 65; R.y = B + (A - B) * su; col(0, (292 - R.y) / 302, true); } else if (c === 2) { R.x = 65 + 130 * su; R.y = A - Math.sin(u * Math.PI) * 16; } else if (c === 3) { R.x = 195; R.y = A + (B - A) * su; col(1, (R.y + 10) / 302, false); } else if (c === 4) { R.x = 195 + 130 * su; R.y = B + Math.sin(u * Math.PI) * 8; } else if (c === 5) { R.x = 325; R.y = B + (-96 - B) * u * u * (3 - 2 * u); col(2, (292 - R.y) / 302, true); }
      R.r = Math.max(-.16, Math.min(.16, (R.x - x1) * .012)); giro += (R.y - y1) / 26; nivel = 1 - .5 * Math.min(1, e / 1500);
      if (c > 5) { [0, 1, 2].forEach((i) => col(i, 1, i !== 1)); veste(nova); so = false; Object.assign(R, { x: 60, y: -80, r: .25, z: 1.15 }); vai('volta', t); } }
    else if (fase === 'volta') { const u = Math.min(1, e / 720); Object.assign(R, mix(de, CASA, u)); R.y = de.y + (CASA.y - de.y) * tntQuica(u); R.r = de.r + (CASA.r - de.r) * tntQuica(u); if (u >= 1 && t - pintou[2].fim > 900) { cor = nova; nova = -1; pintou = []; nivel = .5; vai('para', t); } }
    desenha(t);
  }
  // tocar numa tinta: o rolo vai direto (ou logo que terminar a parede de agora)
  cena.addEventListener('click', (e) => { if (e.target.closest('button')) return; const b = cena.getBoundingClientRect(), s = 390 / b.width, x = ((e.clientX - b.left) * s - PAL.x) / TNT_Z, y = ((e.clientY - b.top) * s - PAL.y) / TNT_Z; let i = -1, m = 26; TNT_POCOS.forEach(([a, c], j) => { const d = Math.hypot(a - x, c - y); if (d < m) { m = d; i = j; } }); if (i < 0) return; basVibraSeguro(8); basSom('cor', 0, { h: i / 6 }); press = { i, t: performance.now() };
    if (calmo) { cor = i; veste(i); return desenha(performance.now()); } so = true; if (fase === 'para' && i !== cor) comeca(i, performance.now()); else if (i !== (nova < 0 ? cor : nova)) fila = i; });
  const ro = window.ResizeObserver && new ResizeObserver(() => { mede(); if (!quadro) desenha(performance.now()); }); veste(cor); mede(); desenha(performance.now()); if (ro) ro.observe(cena); if (!calmo) setTimeout(() => { quadro = requestAnimationFrame(passa); }, 420);
  const volta = document.activeElement; setTimeout(() => q('.tnt-ok').focus({ preventScroll: true }), 480);
  w._esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); basGastoFechar(); } if (e.key === 'Tab') { e.preventDefault(); const a = q('.tnt-ok'); (document.activeElement === a ? q('.tnt-x') : a).focus(); } }; addEventListener('keydown', w._esc, true); // antes do Esc da tela de baixo
  w._fecha = () => { removeEventListener('keydown', w._esc, true); if (ro) ro.disconnect(); basSom('fecha'); if (volta && volta.isConnected) volta.focus({ preventScroll: true }); };
}
