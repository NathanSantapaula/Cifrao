/* Prisma, um relevo do cartão (01/01/2027, vídeo do Nathan: o cartão do Apple Cash). Pontinhos em espiral de girassol nascem embaixo e formam uma cúpula:
   crescem até perto da borda dela e somem; cada um é uma moedinha com o Cifrão recortado, virado para fora. Parado, quase apagado; ao inclinar o celular,
   passar o dedo ou o mouse, as cores do arco-íris correm por eles. Vale em qualquer material e cor.
   Perto da bandeira, do chip e do nome os pontos diminuem até sumir, para nada impresso ficar por cima deles.
   A imagem parada (ccrPinta) e a viva (ccrLiso) usam o mesmo prsPinta: um degradê recortado por uma máscara pronta, sem WebGL.
   A parte de cima é pura (tests/cartoes.test.js). */
'use strict';
const PRS_CORES = [[222, 82, 108, 1], [232, 158, 92, 1], [190, 214, 104, 1], [112, 212, 148, 1], [92, 196, 208, 1], [98, 138, 240, 1], [112, 88, 242, 1], [152, 76, 220, 1], [140, 52, 150, .45]]; // a última é a volta ao vermelho, onde a luz quase se apaga
const PRS_F0 = .4, PRS_I0 = .42, PRS_A0 = -.35; // o cartão parado: fase, força e direção do degradê
function prsCor(t) { t = (t - Math.floor(t)) * PRS_CORES.length; const i = Math.floor(t), a = PRS_CORES[i % PRS_CORES.length], b = PRS_CORES[(i + 1) % PRS_CORES.length], k = t - i, s = k * k * (3 - 2 * k); return a.map((v, j) => v + (b[j] - v) * s); }
// os pontos num cartão de 880 x 555: [x, y, raio]; livre = caixas impressas [x0, y0, x1, y1]
function prsPontos(livre) {
  const L = [], R = 372, cx = 440, cy = 580, passo = 15.6, ouro = Math.PI * (3 - Math.sqrt(5));
  for (let n = 1; ; n++) { const r = passo * Math.sqrt(n), q = r / R; if (q >= 1) return L; const a = n * ouro, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (y > 570) continue;
    let t = q < .74 ? 1.2 + 11.8 * Math.pow(q / .74, 1.5) : 13 * Math.pow((1 - q) / .26, .8);
    for (const c of livre || []) { const d = Math.hypot(Math.max(c[0] - x, 0, x - c[2]), Math.max(c[1] - y, 0, y - c[3])); t *= Math.min(1, Math.max(0, (d - 9) / 20)); }
    if (t > .7) L.push([x, y, t]); }
}
if (typeof module !== 'undefined') module.exports = { PRS_CORES, prsCor, prsPontos };

const PRS = { m: new Map(), f: PRS_F0, i: PRS_I0, a: PRS_A0, v: null, raf: 0, mexeu: 0 };
// a máscara (as moedinhas em branco, com o Cifrão vazado) e o volume (a luz no alto de cada uma)
function prsMascara(st, W) {
  const k = [W, st.b, st.n].join('|'); if (PRS.m.has(k)) return PRS.m.get(k); const H = Math.round(W / 1.586), u = W / 880, m = ccrTela(W, H), v = ccrTela(W, H), x = m.getContext('2d'), z = v.getContext('2d'), livre = [[52, 200, 226, 294], [st.b === 'master' ? 733 : 692, 444, 830, 580]];
  if (st.n) { x.font = '500 27px Inter, -apple-system, sans-serif'; livre.push([50, 474, 60 + x.measureText(st.n).width + st.n.length * 1.6, 580]); }
  const d = window.Cifrao && Cifrao.contorno.d, p = d && new Path2D(d); x.fillStyle = '#fff';
  for (const [X, Y, r] of prsPontos(livre)) { x.globalCompositeOperation = 'source-over'; x.beginPath(); x.arc(X * u, Y * u, r * u, 0, 7); x.fill();
    if (p && r * u > 3.4) { x.save(); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = .84; x.translate(X * u, Y * u); x.rotate(Math.atan2(Y - 580, X - 440) + Math.PI / 2); const e = r * u * 1.36 / 860; x.scale(e, e); x.translate(-500, -500); x.fill(p); x.restore(); }
    const g = z.createLinearGradient(0, (Y - r) * u, 0, (Y + r) * u); g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,20,.26)'); z.fillStyle = g; z.beginPath(); z.arc(X * u, Y * u, r * u, 0, 7); z.fill(); }
  if (PRS.m.size > 6) PRS.m.clear(); const o = { m, v, c: ccrTela(W, H) }; PRS.m.set(k, o); return o;
}
// f = onde o arco-íris está; i = o quanto está aceso; a = para que lado ele corre
function prsPinta(x, W, st, f, i, a) {
  const M = prsMascara(st, W), H = M.m.height, y = M.c.getContext('2d'), lum = ccrLum(st.c), claro = lum > .62, c = Math.cos(a), s = Math.sin(a), R = W * .5, base = (cor, al) => { y.globalCompositeOperation = 'copy'; y.globalAlpha = 1; y.fillStyle = cor; y.fillRect(0, 0, W, H); y.globalCompositeOperation = 'destination-in'; y.drawImage(M.m, 0, 0); x.globalAlpha = al; x.drawImage(M.c, 0, 0); };
  base(claro ? '#0b1020' : '#ffffff', claro ? .1 : lum < .12 ? .12 : .17); // o ponto apagado, sempre ali
  const g = y.createLinearGradient(W / 2 - c * R, H * .68 - s * R, W / 2 + c * R, H * .68 + s * R); for (let k = 0; k <= 14; k++) { const q = prsCor(f + (k / 14 - .5) * .56), e = claro ? .74 : 1; g.addColorStop(k / 14, `rgba(${q.slice(0, 3).map((v) => Math.round(v * e))},${q[3].toFixed(3)})`); }
  y.globalCompositeOperation = 'copy'; y.fillStyle = g; y.fillRect(0, 0, W, H); y.globalCompositeOperation = 'source-atop'; y.drawImage(M.v, 0, 0); y.globalCompositeOperation = 'destination-in'; y.drawImage(M.m, 0, 0); x.globalAlpha = i; x.drawImage(M.c, 0, 0); x.globalAlpha = 1;
}

/* ---- vivo: só no cartão grande à vista ---- */
function prsCamada(em, st) { const W = Math.min(1320, Math.round(em.offsetWidth * Math.min(3, devicePixelRatio || 1))) || 880, c = ccrTela(W, Math.round(W / 1.586)); c.className = 'ccr-viva'; PRS.v = { c, x: c.getContext('2d'), st, W }; PRS.f = PRS_F0; PRS.i = PRS_I0; PRS.a = PRS_A0; prsCena(); clearTimeout(PRS.t); PRS.t = setTimeout(prsPassa, 600); return c; }
function prsCena() { const V = PRS.v; V.x.clearRect(0, 0, V.W, V.c.height); prsPinta(V.x, V.W, V.st, PRS.f, PRS.i, PRS.a); }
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
function prsInclina(x, y) { if (!PRS.v || !PRS.v.c.isConnected || prsCalmo()) return; PRS.passa = null; PRS.mexeu = Date.now(); PRS.alvo = { f: PRS_F0 + x * 1.5 + y * .9, i: Math.min(1, .5 + Math.hypot(x, y) * 2.6), a: PRS_A0 + y * 2.2 }; prsRoda(); clearTimeout(PRS.t); PRS.t = setTimeout(prsPassa, 1300); }
document.addEventListener('pointermove', (e) => { const V = PRS.v; if (!V || !e.target.closest || !V.c.isConnected) return; const p = e.target.closest('[data-ccr-palco], .bas-ct2-bar'); if (!p || !p.contains(V.c)) return; const r = p.getBoundingClientRect(); prsInclina((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); }, { passive: true });
// o giroscópio: a primeira posição é o repouso, que vai atrás do jeito de a pessoa segurar. O iPhone só libera depois de um toque
addEventListener('deviceorientation', (e) => { if (!PRS.v || e.gamma == null || !PRS.v.c.isConnected) { PRS.g = null; return; } const G = PRS.g || (PRS.g = [e.gamma, e.beta]), dx = Math.max(-26, Math.min(26, e.gamma - G[0])), dy = Math.max(-26, Math.min(26, e.beta - G[1])); G[0] += dx * .012; G[1] += dy * .012; if (Math.abs(dx) + Math.abs(dy) > 2.5) prsInclina(dx / 52, dy / 52); }, { passive: true });
document.addEventListener('pointerup', (e) => { const D = window.DeviceOrientationEvent; if (PRS.pediu || !PRS.v || !D || typeof D.requestPermission !== 'function' || !e.target.closest || !e.target.closest('[data-ccr-palco], .bas-ct2-bar')) return; PRS.pediu = true; D.requestPermission().catch(() => {}); });
setInterval(() => { if (PRS.v && PRS.v.c.isConnected && !PRS.raf && !document.hidden && Date.now() - PRS.mexeu > 3500) prsPassa(); }, 8000);
