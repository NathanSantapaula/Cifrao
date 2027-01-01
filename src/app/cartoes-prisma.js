/* Prisma, um relevo do cartão (01/01/2027, vídeo do Nathan: o cartão do Apple Cash). Pontinhos em espiral de girassol formam uma cúpula de ponta a ponta do cartão
   (composição marcada pelo Nathan): por isso este relevo não tem chip, a bandeira sobe para o alto e o nome fica embaixo da logo (ccrPinta). A cúpula pequena, colada no pé, foi recusada ("bem baixo").
   Cada ponto é uma moedinha com o Cifrão recortado, virado para fora. Ao inclinar o celular, passar o dedo ou o mouse, as cores correm por eles.
   As cores são o arco-íris ou quatro de referência, escolhidas pela pessoa (st.p; PRS_PALETAS); paradas, as quatro aparecem da esquerda para a direita.
   A imagem parada (ccrPinta) e a viva (ccrLiso) usam o mesmo prsPinta: um degradê recortado por uma máscara pronta, sem WebGL.
   A parte de cima é pura (tests/cartoes.test.js). */
'use strict';
const PRS_CORES = [[222, 82, 108, 1], [232, 158, 92, 1], [190, 214, 104, 1], [112, 212, 148, 1], [92, 196, 208, 1], [98, 138, 240, 1], [112, 88, 242, 1], [152, 76, 220, 1], [140, 52, 150, .45]]; // a última é a volta ao vermelho, onde a luz quase se apaga
const PRS_F0 = .12, PRS_I0 = .9, PRS_A0 = -.2; // o cartão parado: fase, força e direção do degradê
const PRS_PALETAS = [['Arco-íris', []], ['Aurora', ['#3DE8B0', '#35B6FF', '#7A6BFF', '#D45CFF']], ['Pôr do sol', ['#FF4F7B', '#FF7A45', '#FFB84D', '#FFE08A']], ['Oceano', ['#5CF0D0', '#19C3E6', '#2F7BFF', '#8FA8FF']], ['Ouro', ['#B9791F', '#E6B450', '#FFF0C2', '#D39A35']], ['Prata', ['#8C97A8', '#DCE3EC', '#FFFFFF', '#A9B4C4']]];
const prsLe = (p) => Array.isArray(p) && p.length === 4 && p.every((c) => /^#[0-9a-f]{6}$/i.test(c)) ? p : []; // as quatro cores gravadas, ou o arco-íris
const prsRgb = (p) => p.length ? p.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1)) : PRS_CORES;
const prsRef = (p) => p.length ? p : [.96, .12, .3, .5].map((t) => '#' + prsCor(t).slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')); // o que aparece nas quatro amostras
function prsCor(t, C = PRS_CORES) { t = (t - Math.floor(t)) * C.length; const i = Math.floor(t), a = C[i % C.length], b = C[(i + 1) % C.length], k = t - i, s = k * k * (3 - 2 * k); return a.map((v, j) => v + (b[j] - v) * s); }
// os pontos num cartão de 880 x 555: [x, y, raio]; livre = caixas impressas [x0, y0, x1, y1]
const PRS_G = { cx: 440, cy: 596, R: 470, passo: 18.2, t: 15.4 }; // a cúpula: centro, raio, distância entre os pontos e o raio do maior
function prsPontos(livre) {
  const L = [], { cx, cy, R, passo, t: T } = PRS_G, ouro = Math.PI * (3 - Math.sqrt(5));
  for (let n = 1; ; n++) { const r = passo * Math.sqrt(n), q = r / R; if (q >= 1) return L; const a = n * ouro, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (y > 572 || y < 0 || x > 896 || x < -16) continue;
    let t = q < .74 ? 1.3 + (T - 1.3) * Math.pow(q / .74, 1.35) : T * Math.pow((1 - q) / .26, .8);
    for (const c of livre || []) { const d = Math.hypot(Math.max(c[0] - x, 0, x - c[2]), Math.max(c[1] - y, 0, y - c[3])); t *= Math.min(1, Math.max(0, (d - 9) / 20)); }
    if (t > .7) L.push([x, y, t]); }
}
if (typeof module !== 'undefined') module.exports = { PRS_CORES, PRS_PALETAS, prsCor, prsPontos, prsLe, prsRef };

const PRS = { m: new Map(), f: PRS_F0, i: PRS_I0, a: PRS_A0, v: null, raf: 0, mexeu: 0 };
// a máscara (as moedinhas em branco, com o Cifrão vazado) e o volume (a luz no alto de cada uma)
function prsMascara(st, W) {
  const k = [W, st.n, st.k].join('|'); if (PRS.m.has(k)) return PRS.m.get(k); const H = Math.round(W / 1.586), u = W / 880, m = ccrTela(W, H), v = ccrTela(W, H), x = m.getContext('2d'), z = v.getContext('2d'), livre = [];
  if (st.n) { x.font = '500 27px Inter, -apple-system, sans-serif'; const b = ccrNomeY(st); livre.push([50, b - 24, 60 + x.measureText(st.n).width + st.n.length * 1.6, b + 6]); }
  const d = window.Cifrao && Cifrao.contorno.d, p = d && new Path2D(d); x.fillStyle = '#fff';
  for (const [X, Y, r] of prsPontos(livre)) { x.globalCompositeOperation = 'source-over'; x.beginPath(); x.arc(X * u, Y * u, r * u, 0, 7); x.fill();
    if (p && r * u > 3.4) { x.save(); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = .84; x.translate(X * u, Y * u); x.rotate(Math.atan2(Y - PRS_G.cy, X - PRS_G.cx) + Math.PI / 2); const e = r * u * 1.36 / 860; x.scale(e, e); x.translate(-500, -500); x.fill(p); x.restore(); }
    const g = z.createLinearGradient(0, (Y - r) * u, 0, (Y + r) * u); g.addColorStop(0, 'rgba(255,255,255,.44)'); g.addColorStop(.42, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,20,.26)'); z.fillStyle = g; z.beginPath(); z.arc(X * u, Y * u, r * u, 0, 7); z.fill(); }
  if (PRS.m.size > 6) PRS.m.clear(); const o = { m, v, c: ccrTela(W, H), h: ccrTela(W, H) }, n = o.h.getContext('2d'), G = PRS_G, ar = n.createRadialGradient(G.cx * u, G.cy * u, 0, G.cx * u, G.cy * u, G.R * 1.3 * u); [[0, .1], [.34, .42], [.56, 1], [.74, .42], [1, 0]].forEach(([q, al]) => ar.addColorStop(q, `rgba(0,0,0,${al})`)); n.fillStyle = ar; n.fillRect(0, 0, W, H); // h = onde a luz dos pontos banha o cartão
  PRS.m.set(k, o); return o;
}
// f = onde o arco-íris está; i = o quanto está aceso; a = para que lado ele corre
function prsPinta(x, W, st, f, i, a) {
  const C = prsRgb(st.p), M = prsMascara(st, W), H = M.m.height, y = M.c.getContext('2d'), lum = ccrLum(st.c), claro = lum > .62, c = Math.cos(a), s = Math.sin(a), base = (cor, al) => { y.globalCompositeOperation = 'copy'; y.globalAlpha = 1; y.fillStyle = cor; y.fillRect(0, 0, W, H); y.globalCompositeOperation = 'destination-in'; y.drawImage(M.m, 0, 0); x.globalAlpha = al; x.drawImage(M.c, 0, 0); };
  base(claro ? '#0b1020' : '#ffffff', claro ? .1 : lum < .12 ? .12 : .17); // o ponto apagado, sempre ali
  const u = W / 880, X = PRS_G.cx * u, Y = PRS_G.cy * u, r = PRS_G.R * u, linha = () => y.createLinearGradient(X - c * r, Y - s * r, X + c * r, Y + s * r), g = linha(); for (let k = 0; k <= 14; k++) { const q = st.p.length ? prsCor(f + .255 + (k / 14 - .5) * .75, C) : prsCor(f + (k / 14 - .5) * .56), e = claro ? .74 : 1; g.addColorStop(k / 14, `rgba(${q.slice(0, 3).map((v) => Math.round(v * e))},${q[3].toFixed(3)})`); }
  y.globalCompositeOperation = 'copy'; y.fillStyle = g; y.fillRect(0, 0, W, H); y.globalCompositeOperation = 'destination-in'; y.drawImage(M.h, 0, 0); x.globalAlpha = i * i * (claro ? .14 : .18); x.drawImage(M.c, 0, 0);
  y.globalCompositeOperation = 'copy'; y.fillRect(0, 0, W, H); y.globalCompositeOperation = 'source-atop'; const b = linha(), t = (f - PRS_F0) * .9 + .3, p = .08 + .84 * (1 - Math.abs(((t % 1 + 1) % 1) * 2 - 1)); [[-.16, 0], [-.05, .3], [0, .72], [.05, .3], [.16, 0]].forEach(([d, al]) => b.addColorStop(Math.max(0, Math.min(1, p + d)), `rgba(255,255,255,${al * Math.max(0, (i - PRS_I0) / (1 - PRS_I0))})`)); y.fillStyle = b; y.fillRect(0, 0, W, H); // o reflexo metálico: uma faixa de luz que atravessa as moedinhas, só quando o cartão se mexe
  y.drawImage(M.v, 0, 0); y.globalCompositeOperation = 'destination-in'; y.drawImage(M.m, 0, 0); x.globalAlpha = i; x.drawImage(M.c, 0, 0); x.globalAlpha = 1;
}

/* ---- vivo: só no cartão grande à vista ---- */
function prsCamada(em, st) { const W = Math.min(1320, Math.round(em.offsetWidth * Math.min(3, devicePixelRatio || 1))) || 880, c = ccrTela(W, Math.round(W / 1.586)); c.className = 'ccr-viva'; PRS.v = { c, x: c.getContext('2d'), st, W }; PRS.f = PRS_F0; PRS.i = PRS_I0; PRS.a = PRS_A0; prsCena(); clearTimeout(PRS.t); PRS.t = setTimeout(prsPassa, 600); return c; }
function prsCena() { const V = PRS.v; V.x.clearRect(0, 0, V.W, V.c.height); prsPinta(V.x, V.W, V.st, PRS.f, PRS.i, PRS.a); }
const prsTroca = (st) => { if (PRS.v && PRS.v.st.k === st.k) { PRS.v.st = st; prsCena(); } }; // só as cores mudaram
const prsCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function prsRoda() {
  if (PRS.raf || !PRS.v) return; let ult = 0;
  const q = (t) => { PRS.raf = 0; const V = PRS.v; if (!V || !V.c.isConnected || document.hidden) return; const dt = Math.min(.05, ult ? (t - ult) / 1000 : .016); ult = t;
    if (PRS.passa) { const P = PRS.passa; P.t += dt / 3.4; const k = Math.min(1, P.t), e = k * k * (3 - 2 * k); PRS.f = P.f + (P.vai - P.f) * e; PRS.i = Math.max(P.i + (PRS_I0 - P.i) * e, PRS_I0 + (1 - PRS_I0) * Math.sin(Math.PI * Math.min(1, k * 1.06)) ** .7 * (k < .94 ? 1 : (1 - k) / .06)); PRS.a = P.a + (PRS_A0 - P.a) * e; if (k >= 1) { PRS.passa = null; PRS.f = PRS_F0; PRS.i = PRS_I0; PRS.a = PRS_A0; } } // uma volta inteira no arco-íris, e para igual à imagem
    else if (PRS.alvo) { const A = PRS.alvo, e = 1 - Math.exp(-dt * 9); PRS.f += (A.f - PRS.f) * e; PRS.i += (A.i - PRS.i) * e; PRS.a += (A.a - PRS.a) * e; if (Math.abs(A.f - PRS.f) + Math.abs(A.i - PRS.i) + Math.abs(A.a - PRS.a) < .004) { prsCena(); return; } } else return;
    prsCena(); PRS.raf = requestAnimationFrame(q); };
  PRS.raf = requestAnimationFrame(q);
}
const prsPassa = () => { if (!PRS.v || !PRS.v.c.isConnected || prsCalmo() || performance.now() < (window.calmaVidro || 0)) return; PRS.alvo = null; PRS.passa = { t: 0, f: PRS.f, vai: PRS_F0 + Math.ceil(PRS.f - PRS_F0 + .35), i: PRS.i, a: PRS.a }; prsRoda(); };
// inclinação de -0,5 a 0,5 em cada eixo, do dedo, do mouse ou do celular: corre o arco-íris e vira o degradê
function prsInclina(x, y) { if (!PRS.v || !PRS.v.c.isConnected || prsCalmo()) return; PRS.passa = null; PRS.mexeu = Date.now(); PRS.alvo = { f: PRS_F0 + x * 1.5 + y * .9, i: Math.min(1, PRS_I0 + Math.hypot(x, y) * 2.6), a: PRS_A0 + y * 2.2 }; prsRoda(); clearTimeout(PRS.t); PRS.t = setTimeout(prsPassa, 1300); }
document.addEventListener('pointermove', (e) => { const V = PRS.v; if (!V || !e.target.closest || !V.c.isConnected) return; const p = e.target.closest('[data-ccr-palco], .bas-ct2-bar'); if (!p || !p.contains(V.c)) return; const r = p.getBoundingClientRect(); prsInclina((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); }, { passive: true });
// o giroscópio: a primeira posição é o repouso, que vai atrás do jeito de a pessoa segurar. O iPhone só libera depois de um toque
addEventListener('deviceorientation', (e) => { if (!PRS.v || e.gamma == null || !PRS.v.c.isConnected) { PRS.g = null; return; } const G = PRS.g || (PRS.g = [e.gamma, e.beta]), dx = Math.max(-26, Math.min(26, e.gamma - G[0])), dy = Math.max(-26, Math.min(26, e.beta - G[1])); G[0] += dx * .012; G[1] += dy * .012; if (Math.abs(dx) + Math.abs(dy) > 2.5) prsInclina(dx / 52, dy / 52); }, { passive: true });
document.addEventListener('pointerup', (e) => { const D = window.DeviceOrientationEvent; if (PRS.pediu || !PRS.v || !D || typeof D.requestPermission !== 'function' || !e.target.closest || !e.target.closest('[data-ccr-palco], .bas-ct2-bar')) return; PRS.pediu = true; D.requestPermission().catch(() => {}); });
setInterval(() => { if (PRS.v && PRS.v.c.isConnected && !PRS.raf && !document.hidden && Date.now() - PRS.mexeu > 3500) prsPassa(); }, 8000);
/* ---- escolher as cores (aba Relevo, só com o Prisma ligado) ---- */
const prsNome = (p) => (PRS_PALETAS.find((x) => x[1].join().toLowerCase() === p.join().toLowerCase()) || ['Suas cores'])[0];
const prsFaixa = (p) => `linear-gradient(115deg, ${prsRef(p).map((c, i) => `${c} ${12 + i * 25}%`).join(', ')})`;
function prsCoresHtml(k, st) {
  const nome = prsNome(st.p);
  return `<h3 class="ccr-ct">Cores do Prisma <b>${nome}</b></h3><div class="ccr-cores prs-pal" role="group" aria-label="Cores do Prisma">${PRS_PALETAS.map(([n, p]) => `<button type="button" style="--f:${prsFaixa(p)}" data-act="ccr-usa" data-id="${esc(k)}" data-o="${esc(JSON.stringify({ p }))}" aria-label="${n}" title="${n}" aria-pressed="${n === nome}"></button>`).join('')}</div>
    <h3>Toque numa cor para trocar</h3><div class="prs-ref" role="group" aria-label="Cores de referência">${prsRef(st.p).map((c, i) => `<label style="--c:${c}"><input type="color" value="${c}" data-prs-cor="${esc(k)}" aria-label="Cor ${i + 1} de 4"></label>`).join('')}</div>`;
}
function prsMarca(pn, nome) { pn.querySelector('.ccr-ct b').textContent = nome; pn.querySelectorAll('.prs-pal button').forEach((b) => b.setAttribute('aria-pressed', b.title === nome)); }
