/* Widgets do Início (.wd, widgets-inicio.css): cada pergunta tem a sua forma, e nenhuma se repete. Refeitos em 26/12/2026.
   Duas matérias só: massinha (o que já é da pessoa, na cor do tema) e molde (o vazio que falta encher). Verde, âmbar e vermelho só quando avisam algo.
   gasto = a curva do mês contra a linha do limite; entrou = colunas; contas = peças que se encaixam ao pagar; limite por dia = a régua dos dias; limite usado = bateria;
   guardou = uma nota rasgada onde o mês cortou; fluxo = um rio que se divide; onde mais gastou = bolhas; maior gasto = um cupom; mês dia a dia = bolinhas do tamanho do gasto;
   sonho = o objeto que ganha cor; investir = o vazio do molde é o botão; meta = um alvo; proventos = pilhas de moedas; patrimônio = morros; cartões = os cartões saindo do bolso;
   sem parar = o relógio dos 12 meses; marco = o próprio número que se enche.
   para gastar hoje = um tanque em que ele boia.
   Tamanhos: p (metade), m (largura toda) e g (alto). Entram em basSecsInicio por basWidgetsNovos(secs); nomes, grupos e tamanhos ficam em BAS_SECS e BAS_WG (app.js). */
'use strict';

const wdVal = (v) => (Math.abs(v) >= 1e5 ? brl0(v) : basCent(v)), wdCurto = (v) => (Math.abs(v) >= 1e5 && !oculto() ? `${esc(mSim)} ${tickFmt(v)}` : brl0(v)), // sem os centavos a partir de 100 mil; curto onde só cabe pouco
  wdPc = (f) => `${(Math.max(0, Math.min(1, f || 0)) * 100).toFixed(1)}%`;
const wdTopo = (k, v, sub) => `<span class="wd-t"><small>${k}</small><b>${v}</b>${sub ? `<em>${sub}</em>` : ''}</span>`;
let wdN = 0;

// a curva do mês inteiro, na mesma luz dos gráficos de patrimônio (corda, malha de pontos por onde passa um brilho e a bola em hoje): até hoje, cheia; dali ao fim, pontilhada até onde deve fechar; o que passa da linha do limite fica vermelho
function wdCurva(R, orc) {
  const W = 300, H = 100, hoje = R.diaAtual || R.dias, V = R.acum.slice(0, hoje), fim = V[V.length - 1] || 0, pj = R.diaAtual && R.projecao > fim ? R.projecao : null, topo = Math.max(1, orc * 1.12, fim * 1.06, (pj || 0) * 1.06);
  const x = (d) => (d / Math.max(1, R.dias - 1)) * W, y = (v) => H - 3 - (v / topo) * (H - 8), d = V.length > 1 ? basCurva(V.map((v, i) => [x(i), y(v)])) : `M0 ${y(0)}L${x(0) + 2} ${y(fim)}`, X = x(hoje - 1), L = orc > 0 ? y(orc) : 0, n = ++wdN;
  if (!(fim > 0)) return `<span class="wd-cv" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path class="lim" d="M0 ${(L || 62).toFixed(1)}H${W}"/></svg>${orc > 0 ? `<small style="top:${L.toFixed(1)}%">limite</small>` : ''}</span>`; // nada anotado: só a linha
  const chao = `polygon(0 100%,${V.map((v, i) => `${(x(i) / W * 100).toFixed(1)}% ${Math.min(100, y(v) + 7).toFixed(1)}%`).join(',')},${(X / W * 100).toFixed(1)}% 100%)`, mal = orc > 0 && fim > orc;
  return `<span class="wd-cv${mal ? ' passou' : ''}" aria-hidden="true"><span class="mh" style="clip-path:${chao};--l:${mal ? L.toFixed(1) : 0}%"><u></u></span><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="wd-r${n}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${X.toFixed(1)}" y2="0"><stop offset="0" class="r0"/><stop offset="1" class="r1"/></linearGradient><linearGradient id="wd-a${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="a0"/><stop offset="1" class="a1"/></linearGradient><clipPath id="wd-b${n}"><rect x="-4" y="${L.toFixed(1)}" width="${W + 8}" height="${H}"/></clipPath><clipPath id="wd-c${n}"><rect x="-4" y="-9" width="${W + 8}" height="${(L + 9).toFixed(1)}"/></clipPath></defs>
    <path d="${d}L${X.toFixed(1)} ${H}L0 ${H}Z" fill="url(#wd-a${n})"/>${orc > 0 ? `<path class="lim" d="M0 ${L.toFixed(1)}H${W}"/>` : ''}<path class="l" d="${d}" stroke="url(#wd-r${n})"${orc > 0 ? ` clip-path="url(#wd-b${n})"` : ''}/>${mal ? `<path class="l mal" d="${d}" clip-path="url(#wd-c${n})"/>` : ''}${pj ? `<path class="pj" d="M${X.toFixed(1)} ${y(fim).toFixed(1)}L${W} ${y(pj).toFixed(1)}"/>` : ''}</svg>
    <i style="left:${(X / W * 100).toFixed(1)}%;top:${y(fim).toFixed(1)}%"></i>${orc > 0 ? `<small style="top:${L.toFixed(1)}%">limite</small>` : ''}</span>`;
}
// de cada R$ 100 que entraram, quanto ficou: a nota rasgada onde o mês cortou
function wdNota(f) {
  const v = f == null ? 0 : Math.max(0, Math.min(1, f)), z = v > .985 ? 100 : v * 100, D = Array.from({ length: 13 }, (_, i) => `${(z >= 100 || z <= 0 ? z : z + (i % 2 ? 1.3 : -1.3)).toFixed(1)}% ${(i / 12 * 100).toFixed(1)}%`).join(',');
  return `<span class="wd-nt${f != null && f < 0 ? ' mal' : ''}" aria-hidden="true"><span class="v"></span>${v > .01 ? `<span class="c" style="clip-path:polygon(0 0,${D},0 100%)"></span>` : ''}<b class="${v < .34 ? 'fora' : ''}" style="${f == null ? 'width:100%' : v < .34 ? `left:${(z + 5).toFixed(0)}%` : `width:${z.toFixed(0)}%`}">${f == null ? '–' : `${f < 0 ? '−' : ''}${Math.round(Math.abs(f) * 100)}%`}</b></span>`;
}
// o rio: entrou de um lado e, do outro, o que ficou e o que saiu. Saiu mais do que entrou: o que faltou nasce no meio, em vermelho
function wdRio(en, sai) {
  if (!(en > 0 || sai > 0)) return wdRio(10, 4).replace('class="wd-rio"', 'class="wd-rio vz"'); // mês vazio: só o molde do rio
  const W = 300, H = 100, mx = Math.max(en, sai, 1), vao = 24, e = en / mx * (H - vao), s = sai / mx * (H - vao), fica = Math.max(0, e - s), ye = (H - e) / 2, ys = H - s, n = ++wdN;
  const fita = (x0, a, b, c, d) => { const m = (x0 + W) / 2; return `M${x0} ${a.toFixed(1)}C${m} ${a.toFixed(1)} ${m} ${c.toFixed(1)} ${W} ${c.toFixed(1)}V${d.toFixed(1)}C${m} ${d.toFixed(1)} ${m} ${b.toFixed(1)} ${x0} ${b.toFixed(1)}Z`; }, dele = Math.min(e, s);
  return `<span class="wd-rio" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="wd-r${n}"><stop offset="0" class="r0"/><stop offset="1" class="r1"/></linearGradient><linearGradient id="wd-s${n}"><stop offset="0" class="r0"/><stop offset=".85" class="s1"/></linearGradient></defs>
    ${dele > .5 ? `<path d="${fita(0, ye + fica, ye + e, H - dele, H)}" fill="url(#wd-s${n})"/>` : ''}${fica > .5 ? `<path d="${fita(0, ye, ye + fica + .4, 0, fica)}" fill="url(#wd-r${n})"/>` : ''}${s - e > .5 ? `<path class="falta" d="M130 ${(ye + 1).toFixed(1)}C200 ${ye.toFixed(1)} 220 ${ys.toFixed(1)} ${W} ${ys.toFixed(1)}V${(ys + s - e).toFixed(1)}C220 ${(ys + s - e).toFixed(1)} 200 ${(ye + 2).toFixed(1)} 130 ${(ye + 1).toFixed(1)}Z"/>` : ''}</svg></span>`;
}
// bolhas encostadas, a área de cada uma é o valor (E.empacotar)
function wdBolhas(L, W, H) {
  const r = L.map((a) => Math.max(.36, Math.sqrt(a.total / L[0].total))), [s, P, xa, xb, ya, yb] = [1, .6, 1.5].flatMap((k) => { const Q = E.empacotar(r, .06, W / H * k); return [0, .4, .8, 1.2].map((g) => { const N = Q.map((p) => ({ r: p.r, x: p.x * Math.cos(g) - p.y * Math.sin(g), y: p.x * Math.sin(g) + p.y * Math.cos(g) })), lim = (e) => [Math.min(...N.map((p) => p[e] - p.r)), Math.max(...N.map((p) => p[e] + p.r))], [x0, x1] = lim('x'), [y0, y1] = lim('y'); return [Math.min(W / (x1 - x0), H / (y1 - y0)), N, x0, x1, y0, y1]; }); }).sort((p, q) => q[0] - p[0])[0];
  return `<span class="wd-bo" style="aspect-ratio:${W}/${H}" aria-hidden="true">${P.map((p, i) => { const d = p.r * 2 * s; return `<i class="b${i}" style="width:${(d / W * 100).toFixed(1)}%;left:${((W / 2 + (p.x - (xa + xb) / 2) * s) / W * 100).toFixed(1)}%;top:${((H / 2 + (p.y - (ya + yb) / 2) * s) / H * 100).toFixed(1)}%;--i:${i}">${basCatIc(L[i].nome)}${d > 52 ? `<b>${pct(L[i].total / L.t)}</b>` : ''}</i>`; }).join('')}</span>`;
}
// o alvo: enche de fora para dentro, e o centro acende quando a meta é batida
function wdAlvo(f) {
  const R = [42, 28.5, 15], T = R.reduce((a, b) => a + b, 0); let resta = Math.max(0, Math.min(1, f || 0)) * T;
  return `<svg class="wd-alvo${f >= 1 ? ' ok' : ''}" viewBox="0 0 100 100" aria-hidden="true">${R.map((r, i) => { const q = Math.min(1, resta / r), c = 2 * Math.PI * r; resta = Math.max(0, resta - r); return `<circle class="t" cx="50" cy="50" r="${r}"/>${q > .01 ? `<circle class="v" style="--i:${i}" cx="50" cy="50" r="${r}" stroke-dasharray="${(q * c).toFixed(1)} ${(c + 1).toFixed(1)}"/>` : ''}`; }).join('')}<circle class="m" cx="50" cy="50" r="5"/></svg>`;
}
// o relógio dos meses: janeiro à 1 hora, dezembro ao meio-dia; aceso é mês com aporte
function wdRelogio(ms) {
  const p = (r, a) => `${(50 + Math.sin(a) * r).toFixed(2)} ${(50 - Math.cos(a) * r).toFixed(2)}`, ult = ms.length - 1;
  return `<span class="wd-rl" aria-hidden="true"><svg viewBox="0 0 100 100">${ms.map((x, i) => { const a = (x.mes + 1) * Math.PI / 6, h = .125; return `<path class="${x.v > 0 ? 'on' : ''}${i === ult ? ' ag' : ''}" style="--i:${i}" d="M${p(42, a - h)}A42 42 0 0 1 ${p(42, a + h)}"/>`; }).join('')}</svg>${basSai('fogo')}</span>`;
}
// os morros: um por ano, a altura é o patrimônio no fim dele
function wdMorros(L) {
  const W = 320, H = 100, n = L.length, mx = Math.max(1, ...L.map((q) => q.v)), l = n < 3 ? 150 : 250 / n + 34, id = ++wdN, cx = (i) => (n === 1 ? W * .5 : W * (n < 3 ? .27 : .14) + i / (n - 1) * W * (n < 3 ? .46 : .72)), h = (v) => Math.max(5, v / mx * (H - 24));
  return `<span class="wd-mo" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${L.map((_, i) => `<linearGradient id="wd-m${id}${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="m0" style="--k:${i === n - 1 ? 100 : 26 + 44 * i / n}%"/><stop offset="1" class="m1" style="--k:${i === n - 1 ? 100 : 14 + 40 * i / n}%"/></linearGradient>`).join('')}</defs>${L.map((q, i) => { const c = cx(i), t = H - h(q.v); return `<path d="M${(c - l).toFixed(1)} ${H}C${(c - l * .42).toFixed(1)} ${H} ${(c - l * .4).toFixed(1)} ${t.toFixed(1)} ${c.toFixed(1)} ${t.toFixed(1)}S${(c + l * .42).toFixed(1)} ${H} ${(c + l).toFixed(1)} ${H}Z" fill="url(#wd-m${id}${i})"/>`; }).join('')}</svg>${L.map((q, i) => `<b class="${i === n - 1 ? 'on' : ''}" style="left:${(cx(i) / W * 100).toFixed(1)}%;bottom:max(24px, ${h(q.v).toFixed(1)}%)">${tickFmt(q.v)}</b>`).join('')}</span><span class="wd-mx" aria-hidden="true">${L.map((q, i) => `<span class="${i === n - 1 ? 'on' : ''}" style="left:${(cx(i) / W * 100).toFixed(1)}%">${q.k}</span>`).join('')}</span>`;
}
// onde o desenho está em cada imagem de assets/img/o3 (esquerda, alto, direita, baixo, em %): serve para ele ocupar o quadro e o nível bater com a porcentagem
const WD_O3 = { aposentadoria: [16, 19, 87, 88], 'aposentadoria-rede': [19, 27, 82, 78], carro: [16, 27, 86, 78], 'carro-bike': [21, 30, 84, 71], 'carro-moto': [21, 30, 84, 73], 'carro-picape': [17, 30, 86, 73], 'carro-suv': [17, 34, 85, 69], cartao: [14, 27, 81, 77], casamento: [22, 16, 79, 86], churrasco: [19, 20, 85, 76], diamante: [14, 25, 84, 74], educacao: [19, 25, 84, 80], 'educacao-notebook': [16, 24, 83, 83], festa: [22, 15, 74, 84], filhos: [24, 13, 78, 89], 'filhos-carrinho': [15, 18, 87, 84], game: [18, 25, 86, 73], imovel: [14, 23, 86, 85], 'imovel-ap': [25, 15, 74, 88], 'imovel-chave': [28, 15, 73, 83], 'imovel-praia': [14, 24, 86, 82], 'imovel-reforma': [17, 22, 87, 85], 'imovel-sitio': [14, 28, 86, 80], independencia: [21, 16, 84, 86], 'independencia-grafico': [16, 17, 84, 84], negocio: [15, 15, 82, 86], 'negocio-foodtruck': [16, 22, 86, 81], 'negocio-maleta': [15, 15, 87, 85], outro: [18, 16, 86, 85], pet: [26, 14, 77, 88], 'pet-casinha': [14, 23, 86, 86], presente: [16, 15, 82, 87], reserva: [14, 18, 84, 82], 'reserva-cofre': [21, 22, 80, 85], 'reserva-porquinho': [21, 16, 84, 85], saude: [16, 16, 87, 81], tecnologia: [22, 17, 83, 83], trofeu: [22, 16, 81, 86], viagem: [18, 31, 85, 77], 'viagem-cruzeiro': [19, 30, 85, 73], 'viagem-globo': [19, 14, 80, 85], 'viagem-mala': [32, 15, 68, 84], 'viagem-paris': [22, 13, 78, 91], 'viagem-rio': [14, 21, 86, 86], violao: [30, 13, 73, 83] };
// o objeto do sonho ganha cor de baixo para cima; o resto é a sombra dele
const wdObj = (tipo, f) => { const s = `assets/img/o3/${esc(tipo)}.webp?v=7`, [x0, y0, x1, y1] = WD_O3[tipo] || [15, 15, 85, 85], c = 100 - y1 + Math.max(0, Math.min(1, f || 0)) * (y1 - y0);
  return `<span class="wd-ob" aria-hidden="true" data-tipo="${esc(tipo)}" data-f="${Math.max(0, Math.min(1, f || 0)).toFixed(4)}"><span style="transform:scale(${(94 / Math.max(x1 - x0, y1 - y0)).toFixed(2)}) translate(${(50 - (x0 + x1) / 2).toFixed(1)}%, ${(50 - (y0 + y1) / 2).toFixed(1)}%)"><img class="s" src="${s}" alt="" decoding="async"><img src="${s}" alt="" decoding="async" style="clip-path:inset(${(100 - c).toFixed(1)}% 0 0 0)"></span></span>`; };
/* o objeto de verdade, girando (sonhos-3d.js, com o renderizador emprestado): cada quadro aparece apagado e, por cima, em cor até o nível conquistado,
   que ondula como água. Fora da tela para; com reduzir movimento, sem WebGL ou enquanto o 3D está em outra tela, fica a imagem ou o último quadro */
const WDS = { raf: 0, ok: null, ver: new Set(), io: null, ant: 0, t0: 0 }, WDS_FOLGA = 1.35; // o canvas passa do quadro, para nada ser cortado no giro
function wdSonhoLigar() {
  const L = [...document.querySelectorAll('.wd-ob[data-tipo]')]; if (!L.length || typeof o3Biblioteca !== 'function' || o3Calmo()) return;
  if (WDS.ok === null) WDS.ok = !!O3 || o3Suporta(); if (!WDS.ok) return; // confere uma vez só: cada conferência abre um contexto de WebGL
  const vai = () => { try { if (!O3) { o3Criar(); O3.t0 = performance.now(); } } catch (e) { WDS.ok = false; return; }
    WDS.io = WDS.io || new IntersectionObserver((es) => { es.forEach((e) => WDS.ver[e.isIntersecting ? 'add' : 'delete'](e.target)); wdSonhoRoda(); });
    L.forEach((h) => { if (!h.isConnected || h.dataset.gl) return; h.dataset.gl = '1'; h.insertAdjacentHTML('beforeend', '<canvas class="s"></canvas><canvas></canvas>'); WDS.io.observe(h); if (O3 && !O3.raf) wdSonhoPinta([h], performance.now()); }); };
  if (WDS.t0 && window.THREE) vai(); else setTimeout(function pede() { if (window.soCena) return void setTimeout(pede, 400); o3Biblioteca().then(() => (window.requestIdleCallback || ((f) => f()))(vai)).catch(() => {}); }, 900); // a primeira montagem espera a tela assentar
}
function wdSonhoRoda() {
  if (WDS.raf || !WDS.ver.size) return;
  const laco = (a) => { WDS.ver.forEach((h) => { if (!h.isConnected) { WDS.io.unobserve(h); WDS.ver.delete(h); } }); if (!WDS.ver.size || document.hidden || !O3) { WDS.raf = 0; return; }
    WDS.raf = requestAnimationFrame(laco); if (a - WDS.ant < 30 || O3.raf || document.documentElement.classList.contains('com-ofr') /* há uma tela inteira por cima */) return; WDS.ant = a; wdSonhoPinta([...WDS.ver], a); };
  WDS.raf = requestAnimationFrame(laco);
}
// a primeira e a última linha da figura (os brilhos em volta, de um ou dois pontos, não contam)
function wdSonhoMede(tela) {
  const N = 72, c = WDS.reg = WDS.reg || Object.assign(document.createElement('canvas'), { width: N, height: N }), x = c.getContext('2d', { willReadFrequently: true }); x.clearRect(0, 0, N, N); x.drawImage(tela, 0, 0, N, N);
  const d = x.getImageData(0, 0, N, N).data, cheia = []; for (let y = 0; y < N; y++) { let n = 0; for (let i = 0; i < N; i++) if (d[(y * N + i) * 4 + 3] > 110) n++; if (n > 2) cheia.push(y); }
  return cheia.length ? [cheia[0] / N, (cheia[cheia.length - 1] + 1) / N] : null;
}
function wdSonhoPinta(L, a) {
  L = L.filter((h) => h.dataset.tipo === L[0].dataset.tipo && h.clientWidth); if (!L.length) return; const r = O3.renderer, cam = O3.camera;
  if (r.getContext().isContextLost()) { // o iPhone derruba o WebGL em segundo plano: volta a imagem e monta de novo
    document.querySelectorAll('.wd-ob[data-gl]').forEach((h) => { h.classList.remove('gl'); delete h.dataset.gl; h.querySelectorAll('canvas').forEach((c) => c.remove()); WDS.io.unobserve(h); }); WDS.ver.clear(); O3.io.disconnect(); O3.ro.disconnect(); O3 = null; setTimeout(wdSonhoLigar, 1200); return; }
  o3Objeto(L[0].dataset.tipo); const ud = O3.obj.userData, t = Math.max(0, a - (WDS.t0 = WDS.t0 || a)) / 1000, px = Math.round(Math.max(...L.map((h) => h.clientWidth)) * WDS_FOLGA), at = r.getSize(new THREE.Vector2()), alt = -2 * ud.base, zoom = 2.5 / Math.max(ud.larg, alt * 1.04) / WDS_FOLGA;
  O3.entrada = a; // a tela do sonho, ao abrir, faz a entrada dela inteira
  if (at.x !== px || at.y !== px) r.setSize(px, px, false); if (cam.aspect !== 1 || cam.zoom !== zoom) { cam.aspect = 1; cam.zoom = zoom; cam.updateProjectionMatrix(); }
  if (ud.entra) ud.entra(1, t); else { ud.mola.scale.setScalar(1); ud.mola.rotation.y = 0; }
  const g = t * .52, sobe = Math.sin(t * 1.3) * .03, k = 1 - Math.pow(1 - Math.min(1, t / 1.5), 3); O3.obj.position.y = sobe; O3.obj.rotation.set(0, 0, 0);
  O3.pivo.rotation.set(0, 0, 0); O3.pivo.scale.setScalar(1);
  // gira no eixo do próprio objeto, que já nasce inclinado para a câmera, em volta do centro dele; de frente anda devagar, de lado passa depressa. Depois volta à pose, para as outras telas
  const o = ud.mola.children[0], ry = o.rotation.y, p0 = o.position.clone(), meio = p0.clone().negate().applyQuaternion(o.quaternion.clone().invert());
  o.rotation.y = ry + g - .36 * Math.sin(2 * g); o.position.copy(meio.applyQuaternion(o.quaternion)).negate(); r.render(O3.scene, cam); o.rotation.y = ry; o.position.copy(p0);
  // o nível vai do pé ao alto da figura como ela aparece: medidos na primeira volta, um pedaço do giro por vez, e seguidos com suavidade
  const w = r.domElement.width, q = Math.floor(((g / (Math.PI * 2)) % 1) * 16), M = ud.alturas = ud.alturas || []; if (!M[q]) M[q] = wdSonhoMede(r.domElement) || [w * .1, w * .9].map((v) => v / w);
  const A = ud.agora = ud.agora || M[q].slice(); A[0] += (M[q][0] - A[0]) * .08; A[1] += (M[q][1] - A[1]) * .08; const cima = A[0] * w, pe = A[1] * w;
  L.forEach((h) => { const f = +h.dataset.f, y = f < 1 ? pe + (cima - pe) * f * k : -9; h.querySelectorAll('canvas').forEach((c, cheio) => { if (c.width !== w) c.width = c.height = w; const x = c.getContext('2d'); x.clearRect(0, 0, w, w); x.save();
    if (cheio) { x.beginPath(); x.moveTo(0, w); for (let i = 0; i <= 24; i++) x.lineTo(i / 24 * w, y + (f < 1 ? (Math.sin(i / 24 * 7 + t * 1.9) * .009 + Math.sin(t * 1.1) * (i / 24 - .5) * .07) * w : 0)); x.lineTo(w, w); x.clip(); } // a linha da água
    x.drawImage(r.domElement, 0, 0); x.restore(); }); h.classList.add('gl'); });
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) wdSonhoRoda(); });
// até 5 peças; o resto vira uma só
function wdPecas(K, icK) {
  const L = K.itens.slice(0, K.itens.length > 5 ? 4 : 5), resto = K.itens.slice(L.length), T = L.concat(resto.length ? [{ resto: resto.length, valor: E.sum(resto.map((x) => x.valor)), pago: resto.every((x) => x.pago) }] : []).sort((a, b) => b.valor - a.valor), W = Math.max(250, Math.min(470, document.documentElement.clientWidth) - 66), H = T.length < 3 ? 78 : 122;
  return `<span class="wd-pc" style="height:${H}px">${quadros(T.map((x) => Math.max(x.valor, K.total * .1)), W / H).map((q, i) => { const x = T[i], w = q.w * W / 100, h = q.h * H / 100, nm = x.resto ? `Mais ${x.resto}` : x.nome; return `<span style="left:${q.x.toFixed(2)}%;top:${q.y.toFixed(2)}%;width:${q.w.toFixed(2)}%;height:${q.h.toFixed(2)}%"><button type="button" class="${x.pago ? 'ok' : ''}${h < 58 ? ' mini' : ''}${w < 88 && !x.resto ? ' so-ic' : ''}" ${x.resto ? 'data-act="bas-aba" data-v="gastos"' : basIr('gasto-ver', { id: x.id, op: 'conta', modo: S.mes })} aria-label="${esc(nm)}: ${esc(brl(x.valor))}, ${x.pago ? 'paga' : 'por pagar'}">${w < 88 && !x.resto ? icK(x) : `<b>${x.resto && w < 68 ? `+${x.resto}` : esc(nm)}</b>${h < 44 ? '' : `<small>${brl0(x.valor)}</small>`}${x.pago && h >= 50 && w > 118 ? I.check : ''}`}</button></span>`; }).join('')}</span>`;
}

function basWidgetsNovos(secs) {
  const C = S.C, pr = S.profile, j = basJan(), m = j.ate, tam = (id) => basTamDe('inicio', id), P = (id) => tam(id) === 'p', agora = S.year === NOW_Y && m === NOW_M, mes = MES_LONGO[m], sai = +C.despesas[m] || 0, en = +C.receita[m] || 0, orc = +C.orcamento[m] || 0, L = basAnalise(m), R = L.ritmo;
  const wd = (id, cls, attrs, html, rot) => `<button type="button" class="wd wd-${tam(id)}${cls ? ` ${cls}` : ''}" ${attrs}${rot ? ` aria-label="${esc(rot)}"` : ''}>${html}</button>`, gastos = 'data-act="bas-aba" data-v="gastos"', mais = `<i class="wd-mais" aria-hidden="true">${I.plus}</i>`;
  const convite = (id, attrs, k, v, sub) => wd(id, 'cv', attrs, `${mais}${wdTopo(k, v, P(id) ? '' : sub)}`), quando = agora ? 'este mês' : `em ${mes}`;

  /* ---- o mês ---- */
  const passou = orc > 0 && sai > orc, fecha = R && R.diaAtual && R.projecao > sai ? `No ritmo de hoje, fecha em <strong>${brl0(R.projecao)}</strong>` : '';
  secs.gastomes = wd('gastomes', 'gm', gastos, `${wdTopo(`Gasto ${quando}`, wdVal(sai), P('gastomes') ? '' : !(sai > 0) && !(orc > 0) ? 'Nada anotado ainda' : `${orc > 0 ? (passou ? `<span class="neg">${brl0(sai - orc)} acima do limite</span>` : `Cabem ${brl0(orc - sai)} até o limite`) : ''}${tam('gastomes') === 'g' && fecha ? `${orc > 0 ? '<br>' : ''}${fecha}` : ''}`)}${R ? wdCurva(R, orc) : ''}`);

  const vaE = m > 0 ? E.variacao(en, C.receita[m - 1]) : null, k0 = Math.max(0, m - 5), Ls = C.receita.slice(k0, m + 1), mxE = Math.max(1, ...Ls);
  secs.entrou = wd('entrou', 'en ld', basIr('entradas'), `${wdTopo(`Entrou ${quando}`, wdVal(en), vaE == null || P('entrou') ? '' : `<span class="${vaE >= 0 ? 'pos' : 'neg'}">${vaE >= 0 ? '↑' : '↓'} ${pct(Math.abs(vaE))}</span> que em ${MES_LONGO[m - 1]}`)}<span class="wd-col" aria-hidden="true">${Ls.map((v, i) => `<span class="${i === Ls.length - 1 ? 'on' : ''}"><i style="height:${Math.max(7, v / mxE * 100).toFixed(0)}%"></i><small>${MES[k0 + i][0]}</small></span>`).join('')}</span>`);

  const K = basContas(m), falta = K.itens.filter((x) => !x.pago), nF = `${falta.length} ${falta.length === 1 ? 'conta falta' : 'contas faltam'}`, icK = (x) => basGfImg(x.nome) || (x.inst ? instIcone(x.inst) : `<span class="bas-catic-i">${basCatIc(x.area)}</span>`);
  secs.proximas = !falta.length ? wd('proximas', 'px ld ok', gastos, `${wdTopo('Próximas contas', K.itens.length ? 'Tudo pago' : 'Nenhuma', P('proximas') ? '' : K.itens.length ? `${brl0(K.total)} em ${mes}` : 'As contas de todo mês aparecem aqui')}<span class="wd-ok" aria-hidden="true">${I.check}</span>`)
    : P('proximas') ? wd('proximas', 'px', gastos, `${wdTopo('Próximas contas', wdVal(K.falta), nF)}<span class="wd-fi" aria-hidden="true">${falta.slice(0, falta.length > 4 ? 3 : 4).map((x) => `<i>${icK(x)}</i>`).join('')}${falta.length > 4 ? `<i class="n">+${falta.length - 3}</i>` : ''}</span>`)
      : `<section class="wd wd-m cs"><header><small>Próximas contas</small><b>${brl0(K.falta)}</b></header>${falta.slice(0, 3).map((x) => `<button type="button" class="wd-l" ${basIr('gasto-ver', { id: x.id, op: 'conta', modo: S.mes })}>${icK(x)}<span><b>${esc(x.nome)}</b><small>${x.parcela ? `Parcela ${x.parcela.i} de ${x.parcela.n}` : 'Todo mês'}</small></span><em>${wdVal(x.valor)}</em></button>`).join('')}</section>`;
  secs.contas = K.itens.length ? `<section class="wd wd-m cs pc"><header><small>${agora ? 'Contas do mês' : `Contas de ${mes}`}</small><b>${falta.length ? `Faltam ${brl0(K.falta)}` : 'Tudo pago'}</b></header>${wdPecas(K, icK)}</section>` : convite('contas', basIr('conta-f'), 'Contas do mês', 'Anotar a primeira', 'Aluguel, internet, escola');

  // quanto por dia até o mês acabar: a régua dos dias
  const hj = R && R.diaAtual, dias = R ? R.dias : 30, rest = hj ? dias - hj + 1 : 0, cabe = orc - sai;
  secs.limite = orc > 0 ? wd('limite', `ld-b dd${passou ? ' ruim' : ''}`, basIr('limite'), `${hj ? wdTopo('Dá para gastar por dia', wdVal(Math.max(0, cabe) / rest), passou ? `<span class="neg">Passou ${brl0(-cabe)} do limite do mês</span>` : `${rest === 1 ? 'Último dia do mês' : `Faltam ${rest} dias`}, com ${brl0(cabe)}`) : wdTopo(`Limite de ${mes}`, wdVal(Math.abs(cabe)), passou ? '<span class="neg">acima do limite</span>' : `${agora || S.year > NOW_Y || (S.year === NOW_Y && m > NOW_M) ? 'disponíveis' : 'sobraram'} de ${brl0(orc)}`)}<span class="wd-rg" aria-hidden="true">${Array.from({ length: dias }, (_, i) => `<i class="${!hj || i + 1 < hj ? 'foi' : i + 1 === hj ? 'hj' : ''}"></i>`).join('')}</span>`)
    : convite('limite', basIr('limite'), 'Quanto por dia', 'Definir um limite', 'E eu digo quanto cabe em cada dia');
  const uso = orc > 0 ? sai / orc : 0;
  secs.limiteuso = orc > 0 ? wd('limiteuso', `lu${passou ? ' ruim' : uso > .85 ? ' meio' : ''}`, basIr('limite'), `${wdTopo(passou ? 'Passou do limite' : 'Ainda cabem', wdVal(Math.abs(cabe)), P('limiteuso') ? '' : `${brl0(sai)} de ${brl0(orc)}`)}<span class="wd-bat" aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<i class="${passou || uso * 10 > k + .02 ? 'on' : ''}" style="--k:${k}"></i>`).join('')}</span>${P('limiteuso') ? `<span class="wd-pe"><span>${passou ? 'Limite' : `${Math.round(uso * 100)}% usado`}</span><span>${brl0(orc)}</span></span>` : ''}`)
    : convite('limiteuso', basIr('limite'), 'Limite do mês', 'Definir', 'Quanto gastar no máximo');

  const hc = typeof noiHoje === 'function' ? noiHoje() : null; // o tanque do dia (tanque.js)
  secs.hoje = hc ? wd('hoje', 'no', gastos, noiWd(P('hoje'), hc)) : convite('hoje', basIr('limite'), 'Para gastar hoje', 'Definir o limite', 'E eu divido o mês em dias');

  const gu = en > 0 ? (en - sai) / en : null, gp = Math.round((gu || 0) * 100);
  secs.poupanca = wd('poupanca', 'gu', gastos, `${wdNota(gu)}${wdTopo(`Guardou ${quando}`, wdVal(Math.max(0, en - sai)), P('poupanca') ? '' : gu == null ? 'Sem entradas no mês' : gu < 0 ? 'Saiu mais do que entrou' : oculto() ? `Ficaram ${gp}% do que entrou` : `De cada R$\u00a0100, ficaram ${gp}`)}`);

  const sd = en - sai, mxP = (v) => (Math.max(en, sai) >= 1e5 ? tickFmt(v) : brl0(v)), fxT = wdTopo(`Fluxo ${agora ? 'do mês' : `de ${mes}`}`, `<span class="${sd >= 0 ? '' : 'neg'}">${sd > .005 ? '+' : sd < -.005 ? '−' : ''}${wdVal(Math.abs(sd))}</span>`), fxL = (c, n, v) => `<span class="${c}"><small>${n}</small><b>${wdCurto(v)}</b></span>`;
  secs.fluxo = wd('fluxo', 'fx', gastos, P('fluxo') ? `${fxT}${wdRio(en, sai)}<span class="wd-pe dois"><span>Entrou<b>${mxP(en)}</b></span><span>Saiu<b>${mxP(sai)}</b></span></span>` : `${fxT}<span class="wd-fx">${fxL('e', 'Entrou', en)}${wdRio(en, sai)}<span class="d" style="--s:${Math.max(24, Math.min(76, sai / Math.max(1, en, sai) * 100)).toFixed(0)}">${sd >= 0 ? fxL('f', 'Ficou', sd) : fxL('f neg', 'Faltou', -sd)}${fxL('s', 'Saiu', sai)}</span></span>`, `Fluxo do mês: entrou ${brl0(en)}, saiu ${brl0(sai)}`);

  const mA = new Map(); (L.porArea || []).forEach((a) => mA.set(a.nome, (mA.get(a.nome) || 0) + a.total)); const areas = [...mA].map(([nome, total]) => ({ nome, total })).sort((a, b) => b.total - a.total), tA = E.sum(areas.map((a) => a.total)) || 1, bol = areas.slice(0, P('categorias') ? 4 : 6); bol.t = tA;
  secs.categorias = bol.length ? wd('categorias', 'ca ld', gastos, `<span class="wd-ct">${wdTopo('Onde mais gastou', esc(bol[0].nome), P('categorias') ? '' : `${brl0(bol[0].total)}, ${pct(bol[0].total / tA)} do que saiu`)}${P('categorias') ? '' : `<span class="wd-cl">${bol.slice(1, 4).map((a, i) => `<span><i class="b${i + 1}"></i><span>${esc(a.nome)}</span><b>${wdCurto(a.total)}</b></span>`).join('')}</span>`}</span>${P('categorias') ? wdBolhas(bol, 142, 78) : wdBolhas(bol, 146, 132)}`) : '';

  const maior = basLancJan().filter((l) => l.valor > 0).sort((a, b) => b.valor - a.valor)[0], saiJ = basSomaJ(C.despesas);
  secs.maior = maior ? wd('maior', 'mg ld', basIr('gasto-ver', { id: maior.id }), `${wdTopo('Maior gasto', wdVal(maior.valor), `${esc(maior.desc || maior.area)}, ${esc(basJanFrase())}`)}<span class="wd-cp" aria-hidden="true"><span><i>${basCatIc(maior.area)}</i><u></u><s></s><b>${pct(maior.valor / (saiJ || maior.valor))}</b><small>de tudo</small></span></span>`) : '';

  if (R) { const dia = R.acum.map((v, d) => Math.max(0, r2Bas(v - (d ? R.acum[d - 1] : 0)))), mxD = Math.max(1, ...dia), ini = new Date(S.year, m, 1).getDay(), caro = dia.indexOf(mxD);
    secs.calendario = `<section class="wd wd-m cs wd-cal"><header><small>${cap(mes)} dia a dia</small><b aria-live="polite">${caro >= 0 ? `Dia ${caro + 1}: ${brl0(mxD)}` : ''}</b></header><div class="wd-dg">${BAS_SEM.map((s) => `<span>${s[0]}</span>`).join('')}${dia.map((v, d) => `<button type="button" class="${d === caro ? 'd-sel' : ''}${hj === d + 1 ? ' d-hj' : ''}${hj && d + 1 > hj ? ' d-fut' : ''}${v > mxD * .22 ? ' d-ch' : ''}" style="${d ? '' : `grid-column:${ini + 1};`}--d:${v > 0 ? (.36 + .64 * Math.sqrt(v / mxD)).toFixed(2) : 0}" data-act="bas-dia" data-r="Dia ${d + 1}: ${esc(v > 0 ? brl0(v) : 'sem gastos')}" aria-label="${d + 1} de ${mes}: ${esc(v > 0 ? brl(v) : 'sem gastos')}"><i></i><b>${d + 1}</b></button>`).join('')}</div></section>`; }

  /* ---- sonhos e investimentos ---- */
  const A1 = objAnalise(), g = objFoco(A1), qF = !g && ONB_QUERO[(pr.focos || [])[0]]; // o que ela respondeu no cadastro já vem escolhido
  secs.sonho = g ? wd('sonho', 'sn ld', basIr('sonhos'), `${P('sonho') ? wdObj(obj3dDe(g), g.progresso) : ''}<span class="wd-t"><small>${esc(objNomeDe(g))}</small><b>${g.progresso < 1 ? Math.min(99, Math.round(g.progresso * 100)) : 100}%</b><em>${P('sonho') ? brl0(g.saldo) : `${brl0(g.saldo)} de ${brl0(g.valor)}`}</em></span>${P('sonho') ? '' : wdObj(obj3dDe(g), g.progresso)}`, `${objNomeDe(g)}: ${pct(g.progresso)}`)
    : wd('sonho', 'sn cv', basIr('sonho-novo', qF ? { modo: qF[1] } : {}), `${qF ? `<img src="${onbImg(qF[1])}" alt="" width="72" height="72">` : mais}${wdTopo('Seu sonho', qF ? esc(qF[2]) : 'Criar', P('sonho') ? '' : qF ? 'Diga quanto custa e eu dou a data' : 'Dê um nome e veja quanto falta')}`);

  const D = E.disponivelAporte({ C, mes: j.de, ate: j.ate, metaMes: C.metaAporteMes }), ap = Math.max(0, D.aportado || 0), tem = D.disponivel > .005, vazio = !(basSomaJ(C.receita) > 0) && !(basSomaJ(C.despesas) > 0), fI = tem ? ap / (ap + D.disponivel) : D.sobra > .005 ? 1 : 0;
  secs.disp = rmoCedo() ? '' : vazio && !tem ? convite('disp', basIr('entrada'), 'Dá para investir', 'Sem dados', 'Anote o que entra e eu calculo') : wd('disp', `dp${tem ? '' : D.sobra > .005 ? ' ok' : ' vz'}`, basIrInv(), `${wdTopo('Dá para investir', tem ? wdVal(D.disponivel) : D.sobra > .005 ? 'Tudo investido' : 'Sem sobra')}${P('disp') && tem ? `<span class="wd-cta">${I.plus}Investir</span>` : `<span class="wd-ml">${fI > 0 ? `<i style="width:${wdPc(Math.max(.24, fI))}">${tem ? `<b>${brl0(ap)}</b>` : I.check}</i>` : ''}<span>${tem ? `${I.plus}Investir` : D.sobra > .005 ? '' : P('disp') ? 'Investir' : 'Investir mesmo assim'}</span></span>`}`, tem ? `Dá para investir ${brl0(D.disponivel)}. Já investiu ${brl0(ap)}` : '');
  secs.meta = D.meta > 0 ? wd('meta', 'mt ld', basIr('meta'), `${wdTopo(`Meta de ${j.n === 1 ? mes : 'investimento'}`, wdVal(ap), ap >= D.meta ? (ap - D.meta > .5 ? `<span class="pos">${brl0(ap - D.meta)} além da meta</span>` : '<span class="pos">No alvo</span>') : `Faltam ${brl0(D.meta - ap)} de ${brl0(D.meta)}`)}${wdAlvo(ap / D.meta)}`) : convite('meta', basIr('meta'), 'Meta de investimento', 'Definir', 'Quanto quer guardar por mês');

  if (temRecurso('proventos')) { const F = C.faturamento.slice(Math.max(0, m - 5), m + 1), mxF = Math.max(1, ...F), pj2 = basSomaJ(C.faturamento);
    secs.proventos = wd('proventos', 'pv ld', basIr('proventos'), `${wdTopo(`Proventos ${quando}`, wdVal(pj2), `${brl0(C.T.faturamento)} em ${S.year}`)}<span class="wd-mo2" aria-hidden="true">${F.map((v, i) => `<span class="${i === F.length - 1 ? 'on' : ''}">${v > .005 ? '<i></i>'.repeat(Math.max(1, Math.round(v / mxF * 7))) : '<u></u>'}</span>`).join('')}</span>`); }

  const HA = (histDados().anos || []).filter((l) => l.preenchido).slice(-4) /* no máximo quatro anos: com cinco, os valores se encostavam; os outros ficam no Histórico */, ultA = S.year === NOW_Y ? NOW_M : 11, mor = HA.length > 1 ? HA.map((l) => ({ k: l.ano, v: l.patrimonioFim })) : [{ k: S.year - 1, v: +C.patrimonioBase || 0 }, { k: S.year, v: C.patrimonio[ultA] || 0 }], pH = mor[mor.length - 1].v, cr = pH - mor[0].v, crP = mor[0].v > 0 ? cr / mor[0].v : null;
  secs.historico = !mor.some((q) => q.v > .5) ? convite('historico', basIrInv(), 'Patrimônio ano a ano', 'Começar', 'Registre o que você já tem') : wd('historico', 'hi', basIr('historico'), `${wdTopo('Patrimônio ano a ano', wdVal(pH), crP == null || Math.abs(crP) < .0005 ? '' : `<span class="${cr >= 0 ? 'pos' : 'neg'}">${cr >= 0 ? '↑' : '↓'} ${pct(Math.abs(crP))}</span> desde ${mor[0].k}`)}${wdMorros(mor)}`);

  const SQ = basSeqDados(), uM = SQ.meses.slice(-12), nS = SQ.Q.atual;
  secs.saude = basWidgetSaude();
  secs.seqinv = wd('seqinv', 'sq ld', basIr('sequencia'), `${P('seqinv') ? wdRelogio(uM) : ''}${wdTopo(P('seqinv') ? 'Sem parar' : 'Investindo sem parar', `${nS} ${nS === 1 ? 'mês' : 'meses'}`, P('seqinv') ? '' : nS > 0 && nS >= SQ.Q.maior ? 'É o seu recorde' : SQ.Q.maior > 0 ? `Seu recorde é ${SQ.Q.maior}` : 'Comece com qualquer valor')}${P('seqinv') ? '' : wdRelogio(uM)}`);

  /* ---- cartões: a face de verdade ---- */
  const INS = basGastoInsts(), ci = INS[0], comV = INS.filter((x) => x.v > 0), face = (k) => `<span class="bas-wg-cf" aria-hidden="true">${basCartaoFace(k)}</span>`;
  if (ci) { const i = instDe(ci.k), f = ((pr.cartaoEstilo || {})[ci.k] || {}).f;
    secs.cartao = wd('cartao', 'ct', basIr('cartao', { id: ci.k }), `${face(ci.k)}${wdTopo(`${esc(i[1])}${f ? ` ·· ${esc(f)}` : ''}`, wdVal(ci.v), P('cartao') || !(saiJ > 0) ? '' : `${pct(ci.v / saiJ)} do que saiu`)}`, `${i[1]}: ver os gastos`); }
  else secs.cartao = convite('cartao', basIr('cartao-novo'), 'Cartão', 'Adicionar', 'Veja quanto sai em cada um');
  // quanto mais saiu, mais o cartão sobe do bolso
  secs.cartoes = !comV.length ? '' : comV.length === 1 ? wd('cartoes', 'ct', basIr('cartao', { id: comV[0].k }), `${face(comV[0].k)}${wdTopo('Seus cartões', wdVal(comV[0].v), esc(instDe(comV[0].k)[1]))}`)
    : `<section class="wd wd-m cs"><header><small>Seus cartões</small><b>${brl0(E.sum(comV.map((x) => x.v)))}</b></header><div class="wd-bl" style="--n:${Math.min(4, comV.length)}">${comV.slice(0, 4).map((x) => { const i = instDe(x.k); return `<button type="button" ${basIr('cartao', { id: x.k })} aria-label="${esc(i[1])}: ${esc(brl(x.v))}"><span class="sl" aria-hidden="true"><span style="--h:${(.3 + .7 * x.v / comV[0].v).toFixed(3)}">${basCartaoFace(x.k)}</span></span><b>${x.v >= 1e5 ? tickFmt(x.v) : brl0(x.v)}</b><small>${esc(i[1])}</small></button>`; }).join('')}</div>${comV.length > 4 ? `<button type="button" class="wd-vj" ${basIr('cartoes')}>Ver os ${comV.length} cartões</button>` : ''}</section>`;

  /* ---- do Cifrão ---- */
  // sem aviso nenhum: o Cifrão tranquilo (com aviso, é a cena de avCartao)
  if (/bas-w-aviso ok/.test(secs.aviso || '')) secs.aviso = `<button type="button" class="wd wd-m av" data-act="bas-ia-avisos"><span class="cif" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><span class="wd-t"><b>Tudo em dia</b><em>Nada precisa de você agora.</em></span>${I.chev}</button>`;
  if (typeof aberturaPode === 'function' && aberturaPode()) secs.globo = `<button type="button" class="wd wd-m gl" data-act="bas-globo"><span class="wd-ceu" aria-hidden="true"></span><span class="wd-globo" aria-hidden="true"><i></i></span><span class="wd-t"><small>Seu universo</small><b>${wdVal(C.patrimonio[m] || 0)}</b><em>Toque para entrar</em></span></button>`;

  // Convite. O prêmio só aparece com CFG.indicacao = { amigos, meses } ligada; sem ela, convida sem prometer nada
  const PR = CFG.indicacao && +CFG.indicacao.amigos > 0 ? CFG.indicacao : null, nT = PR ? +PR.amigos : 0, nI = Math.min(nT, (S.profile.indicacoes || []).length), cod = basIndCodigo(), faltaI = nT - nI, gInd = tam('indique') === 'g';
  secs.indique = `<section class="wd wd-${tam('indique')} id"><div class="wd-t"><small>${PR ? 'Indique e ganhe' : 'Seu convite'}</small><b>${PR ? `${+PR.meses} ${+PR.meses === 1 ? 'mês grátis' : 'meses grátis'}` : 'Chame um amigo'}</b><em>${!PR ? 'Dinheiro em ordem é melhor com companhia.' : faltaI ? `Quando ${faltaI === nT ? nT : `mais ${faltaI}`} ${faltaI === 1 ? 'amigo assinar' : 'amigos assinarem'} com o seu código` : 'Você conseguiu!'}</em></div>${PR ? `<span class="wd-moedas" role="img" aria-label="${nI} de ${nT} amigos">${Array.from({ length: nT }, (_, k) => (k < nI ? '<img src="assets/img/emoji/moeda.png" alt="" width="34" height="34">' : `<i>${k + 1}</i>`)).join('')}</span>` : ''}<div class="wd-ip">${gInd || !PR ? `<span aria-label="Seu código: ${cod}" translate="no">${cod}</span>` : ''}<button type="button" data-act="bas-indicar">Convidar${gInd ? ' amigos' : ''}</button></div></section>`;

  /* ---- os que se ganham (premios.js) ---- */
  const CE = basCeuDe(SQ.meses), G = CE.atual.acesas || !CE.completas.length ? CE.atual : CE.completas[CE.completas.length - 1];
  secs.ceu = `<button type="button" class="wd wd-${tam('ceu')} ceu" ${basIr('sequencia')}><span class="wd-svg">${basCeuSvg(G, true)}</span><span class="wd-t"><small>Seu céu</small><b>${esc(G.c.n)}</b>${P('ceu') ? '' : `<em>${G.acesas === G.c.e.length ? `Completa, com ${G.acesas} estrelas` : `${G.acesas} de ${G.c.e.length} estrelas acesas`}</em>`}</span></button>`;
  const med = BAS_SEQ_MARCOS.filter((x) => SQ.Q.maior >= x[0]), prox = BAS_SEQ_MARCOS.find((x) => SQ.Q.maior < x[0]), ultMed = med[med.length - 1], fM = prox ? prox[0] - nS : 0;
  secs.medalhas = `<button type="button" class="wd wd-${tam('medalhas')} md" ${basIr('sequencia')}>${P('medalhas') ? `<span class="wd-m1">${ultMed ? basBrasao(ultMed[0], ultMed[3], true) : basBrasao(BAS_SEQ_MARCOS[0][0], BAS_SEQ_MARCOS[0][3], false)}</span>${wdTopo('Última medalha', ultMed ? esc(ultMed[1]) : 'A caminho')}` : `${wdTopo('Suas medalhas', `${med.length} de ${BAS_SEQ_MARCOS.length}`, prox ? `${fM === 1 ? 'Falta 1 mês seguido' : `Faltam ${fM} meses seguidos`} para ${esc(prox[1])}` : 'Coleção completa')}<span class="wd-ms">${BAS_SEQ_MARCOS.map((x) => basBrasao(x[0], x[3], SQ.Q.maior >= x[0])).join('')}</span>`}</button>`;
  const mk = E.marcoPatrimonio(C.patrimonio[m]);
  secs.marco = wd('marco', 'mk', 'data-act="bas-aba" data-v="investir"', `<span class="wd-t"><small>Próximo marco</small></span><b class="wd-mkn" style="--p:${wdPc(mk.pct)}">${oculto() ? `${Math.floor(mk.pct * 100)}%` : tickFmt(mk.ate)}</b><span class="wd-pe"><span>${oculto() ? '' : `${Math.floor(mk.pct * 100)}%`}${P('marco') ? '' : ' do caminho'}</span><span>Faltam ${brl0(mk.falta)}</span></span>`, `Próximo marco: ${brl0(mk.ate)}. Faltam ${brl0(mk.falta)}`);
}
