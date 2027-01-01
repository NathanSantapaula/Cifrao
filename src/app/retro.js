/* Retrospectivas do App: motor (o relógio, a massinha, a passagem entre as cenas, os controles). As cenas moram em retro-cenas.js.
   Mês (kind "mes"): um dia inteiro, do amanhecer ao próximo; entre as cenas a luz cruza a tela na diagonal.
   Semana (kind "sem"): um plano-sequência; a câmera anda de lado pelo mesmo estúdio.
   Tudo é função do tempo da cena (t, em segundos): pausar é parar o relógio, e com "reduzir movimento" cada cena aparece já pronta.
   Cena: { k, d (duração), html (texto), monta: async (G) => estado, pinta(x, t, e, G), eu(t, e, G) => { x, y (chão), s, r, sx, sy }, frente(x, t, e, G), fatos: [[s, fn(G, e)]],
   espera (é um convite: sem barrinha, não passa sozinha nem com o toque na tela; só o botão dela, data-rv="prox", segue, e ninguém volta para ela) } */
(() => {
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- tempo ---------- */
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
  const p = (t, a, b) => cl((t - a) / (b - a)); // progresso de a até b
  const sai = (k) => 1 - Math.pow(1 - k, 3), vai = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2), cai = (k) => k * k;
  // mola: resposta de 0 a 1 que passa um pouco do ponto e assenta. f = voltas por segundo, z = freio
  const mola = (t, f = 1.6, z = 4.2) => (t <= 0 ? 0 : 1 - Math.exp(-z * t) * (Math.cos(6.283 * f * t) + (z / (6.283 * f)) * Math.sin(6.283 * f * t)));
  // pancada: o que sobra de um impacto em t0 (1 no instante, oscila e some)
  const treme = (t, t0, f = 9, z = 7) => (t < t0 ? 0 : Math.exp(-z * (t - t0)) * Math.cos(6.283 * f * (t - t0)));
  const acaso = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

  /* ---------- cor ---------- */
  const rgb = (c) => { if (Array.isArray(c)) return c; const m = /^#?([\da-f]{6})$/i.exec(String(c).trim()); if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)); const n = String(c).match(/[\d.]+/g); return n ? n.slice(0, 3).map(Number) : [60, 108, 255]; };
  const cor = (a, b, k = 0) => { const A = rgb(a), B = rgb(b || a); return A.map((v, i) => Math.round(mix(v, B[i], k))); };
  const css = (c, a = 1) => { const v = rgb(c); return `rgba(${v[0]},${v[1]},${v[2]},${a})`; };

  /* ---------- peças de desenho ---------- */
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const guarda = new Map(); const uma = (chave, faz) => { if (!guarda.has(chave)) guarda.set(chave, faz()); return guarda.get(chave); };
  // céu ou parede: degradê vertical guardado numa tira fina e esticado (barato em todo quadro)
  const ceu = (paradas) => uma('ceu' + JSON.stringify(paradas), () => { const c = tela(4, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512); paradas.forEach(([o, k]) => g.addColorStop(o, css(k))); x.fillStyle = g; x.fillRect(0, 0, 4, 512); return c; });
  // luz redonda, com queda macia
  const luz = (c) => uma('luz' + rgb(c), () => { const n = 256, k = tela(n, n), x = k.getContext('2d'), g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); for (let i = 0; i <= 12; i++) { const r = i / 12; g.addColorStop(r, css(c, Math.pow(1 - r, 2.4))); } x.fillStyle = g; x.fillRect(0, 0, n, n); return k; });
  const brilha = (x, c, cx, cy, rx, ry, a = 1) => { if (a <= 0.003) return; x.globalAlpha = Math.min(1, a); x.drawImage(luz(c), cx - rx, cy - (ry || rx), rx * 2, (ry || rx) * 2); x.globalAlpha = 1; };
  const sombra = (x, cx, cy, rx, ry, a = .5) => brilha(x, '#04082c', cx, cy, rx, ry, a);

  /* ---------- massinha: qualquer desenho cheio (letra, número, ícone, morro) ganha volume fosco, com a luz do alto à esquerda, como o Cifrão ---------- */
  const TONS = { dia: ['#7c86d4', '#d5daf8', '#ffffff'], noite: ['#0b1450', '#2a3aa8', '#8ea2f4'], sol: ['#8a6fc4', '#ffd9c4', '#fffaf0'], sombra: ['#141c5c', '#3a48a4', '#6d7fe0'] };
  function distancia(f, W, H) { // distância ao lado de fora (Felzenszwalb), em duas passadas
    const n = Math.max(W, H), v = new Int32Array(n), z = new Float32Array(n + 1), g = new Float32Array(n);
    const uma1 = (ini, passo, m) => { let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20; for (let q = 0; q < m; q++) g[q] = f[ini + q * passo];
      for (let q = 1; q < m; q++) { let s; do { const r = v[k]; s = (g[q] + q * q - g[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; }
      k = 0; for (let q = 0; q < m; q++) { while (z[k + 1] < q) k++; const r = v[k]; f[ini + q * passo] = (q - r) * (q - r) + g[r]; } };
    for (let i = 0; i < W; i++) uma1(i, W, H); for (let j = 0; j < H; j++) uma1(j * W, 1, W); return f;
  }
  const borra = (a, b, W, H, r) => { for (let vez = 0; vez < 2; vez++) { const w = 2 * r + 1;
    for (let j = 0; j < H; j++) { let s = 0; const o = j * W; for (let i = -r; i <= r; i++) s += a[o + cl(i, 0, W - 1)]; for (let i = 0; i < W; i++) { b[o + i] = s / w; s += a[o + Math.min(W - 1, i + r + 1)] - a[o + Math.max(0, i - r)]; } }
    for (let i = 0; i < W; i++) { let s = 0; for (let j = -r; j <= r; j++) s += b[i + cl(j, 0, H - 1) * W]; for (let j = 0; j < H; j++) { a[i + j * W] = s / w; s += b[i + Math.min(H - 1, j + r + 1) * W] - b[i + Math.max(0, j - r) * W]; } } } };
  // w, h em px da tela; desenha(x) pinta a silhueta. r = raio da borda; tom = nome em TONS ou [sombra, meio, luz]; de = de onde vem a luz [x, y, z]
  function argila(w, h, desenha, o = {}) {
    const k = o.k || Math.min(2, window.devicePixelRatio || 1), W = Math.ceil(w * k), H = Math.ceil(h * k), c = tela(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.scale(k, k); x.fillStyle = '#fff'; desenha(x);
    const im = x.getImageData(0, 0, W, H), D = im.data, n = W * H, R = Math.max(2, (o.r || 12) * k), alt = new Float32Array(n); for (let i = 0; i < n; i++) alt[i] = D[i * 4 + 3] > 127 ? 1e9 : 0;
    distancia(alt, W, H); for (let i = 0; i < n; i++) { const d = Math.min(1, Math.sqrt(alt[i]) / R); alt[i] = R * Math.sqrt(d * (2 - d)) * (o.f || .9); }
    borra(alt, new Float32Array(n), W, H, Math.max(1, Math.round(R * (o.b || .14))));
    const [lx, ly, lz] = o.de || [-.46, -.66, .59], T = (Array.isArray(o.tom) ? o.tom : TONS[o.tom || 'dia']).map(rgb);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const q = j * W + i; if (!D[q * 4 + 3]) continue;
      const dx = (alt[j * W + Math.max(0, i - 1)] - alt[j * W + Math.min(W - 1, i + 1)]) * .5, dy = (alt[Math.max(0, j - 1) * W + i] - alt[Math.min(H - 1, j + 1) * W + i]) * .5, m = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      let s = (dx * lx + dy * ly + lz) * m * .62 + .43; s = s < 0 ? 0 : s > 1 ? 1 : s; const v = s < .55 ? s / .55 : (s - .55) / .45, A = s < .55 ? T[0] : T[1], B = s < .55 ? T[1] : T[2], e = v * v * (3 - 2 * v), rb = Math.max(0, dy * m) * .1; // e um pouco de luz que volta do chão
      for (let z = 0; z < 3; z++) D[q * 4 + z] = A[z] + (B[z] - A[z]) * e + rb * (T[2][z] - A[z]); }
    x.putImageData(im, 0, 0); return { c, w, h };
  }
  const FONTE = () => uma('fonte', () => getComputedStyle(document.body).fontFamily);
  const mede = uma('mede', () => tela(2, 2).getContext('2d'));
  // letra ou número em massinha; { largura } encaixa no espaço
  function letra(txt, px, o = {}) { const f = (s) => `${o.peso || 800} ${s}px ${FONTE()}`; mede.font = f(100); if ('letterSpacing' in mede) mede.letterSpacing = '0px'; const M = mede.measureText(txt), w1 = (M.actualBoundingBoxRight + M.actualBoundingBoxLeft) / 100; if (o.largura) px = Math.min(px, o.largura / w1);
    const up = M.actualBoundingBoxAscent / 100 * px, dn = M.actualBoundingBoxDescent / 100 * px, g = 4, w = w1 * px + g * 2, h = up + dn + g * 2;
    const s = argila(w, h, (x) => { x.font = f(px); x.fillText(txt, g + M.actualBoundingBoxLeft / 100 * px, g + up); }, Object.assign({ r: px * .085 }, o)); s.px = px; s.base = g + up; return s; }
  // ícone do app (dois tons) em massinha: a peça clara atrás, o corpo na frente
  async function icone(svg, tam, o = {}) {
    const dentro = String(svg).replace(/<\/?svg[^>]*>/g, ''), partes = [...dentro.matchAll(/<path([^>]*)>/g)].map((m) => m[1]); const de = (fraco) => partes.filter((a) => /fill-opacity/.test(a) === fraco).map((a) => `<path d="${(/\sd="([^"]+)"/.exec(a) || [])[1]}"/>`).join('');
    const im = async (d) => { if (!d) return null; const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${tam * 2}" height="${tam * 2}" viewBox="0 0 24 24"><g fill="#fff" stroke="#fff" stroke-width=".5" stroke-linejoin="round" fill-rule="evenodd">${d}</g></svg>`); await i.decode(); return i; };
    const [tras, corpo] = await Promise.all([im(de(true)), im(de(false))]); const k = Math.min(2, window.devicePixelRatio || 1), c = tela(tam * k, tam * k), x = c.getContext('2d'); x.scale(k, k);
    for (const [i, oo] of [[tras, { tom: o.tras || ['#6a76cf', '#aab5f0', '#dfe5ff'] }], [corpo, {}]]) if (i) { const s = argila(tam, tam, (y) => y.drawImage(i, 0, 0, tam, tam), Object.assign({ r: tam * .07 }, o, oo)); x.shadowColor = 'rgba(20,24,96,.35)'; x.shadowBlur = tam * .04 * k; x.shadowOffsetY = tam * .012 * k; x.drawImage(s.c, 0, 0, tam, tam); }
    const d = x.getImageData(0, 0, c.width, c.height).data; let b = 0; for (let j = c.height - 1; j > 0 && !b; j--) for (let i = 0; i < c.width; i += 2) if (d[(j * c.width + i) * 4 + 3] > 200) { b = j; break; }
    return { c, w: tam, h: tam, base: b / k }; // base = onde ele encosta no chão
  }
  const foto = async (src) => { const i = new Image(); i.src = new URL(src, document.baseURI).href; try { await i.decode(); return i; } catch (e) { return null; } };
  // objeto em 3D de verdade (renders de scripts/objetos3d.py), no tamanho da tela; base e topo = onde a figura começa e termina na imagem
  async function objeto(src, tam) { const i = await foto(src); if (!i) return null; const k = Math.min(2, window.devicePixelRatio || 1), n = Math.ceil(tam * k), c = tela(n, n), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, n, n);
    const d = x.getImageData(0, 0, n, n).data, cheia = (j) => { for (let q = 0; q < n; q += 2) if (d[(j * n + q) * 4 + 3] > 150) return true; return false; }; let a = 0, b = n - 1; while (a < b && !cheia(a)) a++; while (b > a && !cheia(b)) b--; return { c, w: tam, h: tam, topo: a / k, base: b / k }; }
  // põe um sprite com o pé em (cx, chão), girado e amassado em torno do pé
  const poe = (x, s, cx, y, o = {}) => { if (!s) return; const b = s.base ?? s.h, k = o.s ?? 1; x.save(); x.translate(cx, y); if (o.r) x.rotate(o.r); x.scale(k * (o.sx ?? 1), k * (o.sy ?? 1)); if (o.a != null) x.globalAlpha = o.a; x.drawImage(s.c, -s.w / 2, -b, s.w, s.h); x.restore(); };
  // sombra comprida no chão: a silhueta deitada para o lado contrário da luz
  const silhueta = (s) => s._s || (s._s = (() => { const c = tela(s.w / 2, s.h / 2), x = c.getContext('2d'); x.drawImage(s.c, 0, 0, c.width, c.height); x.globalCompositeOperation = 'source-in'; const g = x.createLinearGradient(0, c.height, 0, 0); g.addColorStop(0, 'rgba(6,8,46,.85)'); g.addColorStop(1, 'rgba(6,8,46,0)'); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); return c; })());
  const deita = (x, s, cx, y, o = {}) => { if (!s) return; const b = s.base ?? s.h, k = o.s ?? 1; x.save(); x.globalAlpha = o.a ?? .5; x.translate(cx, y); x.transform(k, 0, o.lado ?? -.9, o.alto ?? -.4, 0, 0); x.drawImage(silhueta(s), -s.w / 2, -b, s.w, s.h); x.restore(); };
  // luz com a borda macia: a forma é pintada pequena e esticada (o próprio esticar borra). faz(y) desenha em px da tela
  const macia = (x, W, H, faz, q = 14) => { const c = uma('macia', () => tela(4, 4)), w = Math.ceil(W / q), h = Math.ceil(H / q); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const y = c.getContext('2d'); y.setTransform(1, 0, 0, 1, 0, 0); y.clearRect(0, 0, w, h); y.setTransform(w / W, 0, 0, h / H, 0, 0); faz(y); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, W, H); };
  const redondo = (x, a, b, w, h, r) => { x.beginPath(); if (x.roundRect) x.roundRect(a, b, w, h, r); else x.rect(a, b, w, h); };

  /* ---------- o Cifrão: caminho em trechos { a, b, x, y, s, h (altura do pulo), r } ---------- */
  function anda(t, de, L) {
    let P = Object.assign({ s: 1, r: 0 }, de), sx = 1, sy = 1, r = 0;
    for (const m of L) { if (t < m.a) { if (m.h && m.a - t < .16) { const k = 1 - (m.a - t) / .16; sy *= 1 - .14 * k; sx *= 1 + .1 * k; } break; }
      const f = Object.assign({}, P, m); if (t < m.b) { const k = (t - m.a) / (m.b - m.a), e = m.h ? k : (m.e || vai)(k); const q = { x: mix(P.x, f.x, e), y: mix(P.y, f.y, e) - (m.h || 0) * 4 * k * (1 - k), s: mix(P.s, f.s, e), r: mix(P.r, f.r, e) };
        if (m.h) { const v = Math.abs(2 * k - 1); sy *= 1 + .12 * v; sx *= 1 - .08 * v; r += Math.sign(f.x - P.x) * .16 * Math.sin(Math.PI * k); if (m.giro) r += m.giro * 6.283 * vai(k); }
        return { x: q.x, y: q.y, s: q.s, r: q.r + r, sx, sy, ar: m.h ? Math.sin(Math.PI * k) : 0 }; }
      P = { x: f.x, y: f.y, s: f.s, r: f.r }; if (m.h) { const q = treme(t, m.b, 4.2, 9) * Math.min(1, m.h / 70); sy *= 1 - .24 * q; sx *= 1 + .16 * q; } }
    return { x: P.x, y: P.y, s: P.s, r: P.r + r, sx, sy, ar: 0 };
  }

  /* ---------- palco ---------- */
  let G = null, VOLTA = null; const FEITAS = {}; // FEITAS[tipo] = { cenas, kind, chave }
  const PASSA = 1.15; // segundos da passagem
  function mede1() { const w = G.w; G.W = w.clientWidth; G.H = w.clientHeight; const d = Math.min(2, window.devicePixelRatio || 1); G.d = d; [G.tr, G.fr].forEach((c) => { c.width = Math.round(G.W * d); c.height = Math.round(G.H * d); }); G.sat = parseFloat(getComputedStyle(w).getPropertyValue('--rv-sat')) || 0; G.f = G.H / 852; G.E.forEach((e) => { if (e) e.pronto = false; }); G.mk = tela(G.W * .75, G.H * .75); G.velho = tela(G.W * d, G.H * d); }
  // as contas de cada cena são feitas com folga: a de agora e, logo depois, a seguinte
  const folga = () => new Promise((k) => (window.requestIdleCallback ? requestIdleCallback(k, { timeout: 120 }) : setTimeout(k, 16)));
  async function apronta(i) { const g = G; if (!g || !g.C[i]) return; const e = g.E[i]; if (e && (e.pronto || e.indo)) return; const n = { indo: true }; g.E[i] = n; try { const r = (await g.C[i].monta(Object.assign(Object.create(g), { folga }))) || {}; Object.assign(n, r, { pronto: true, indo: false }); } catch (x) { n.pronto = true; n.indo = false; n.falhou = true; if (window.console) console.error('retro', g.C[i].k, x); } if (G === g && quieto()) desenha(0); }
  const texto = (i) => G.w.querySelectorAll('.rv-t')[i];
  // o texto cabe na largura: o número da pessoa ocupa a tela, tenha ele 3 ou 13 algarismos
  function encaixa() { G.w.querySelectorAll('[data-cabe]').forEach((b) => { const max = Math.min(+b.dataset.cabe, +b.dataset.cabe * (.35 + .65 * G.f)), esp = +b.dataset.larg ? +b.dataset.larg * G.W : G.W - 48; b.style.fontSize = '100px'; const w = (b.querySelector('.rv-l > span') || b).scrollWidth || 1; b.style.fontSize = `${Math.min(max, 100 * esp / w).toFixed(1)}px`; }); }
  function numeros(i, t) { texto(i).querySelectorAll('[data-n]').forEach((b) => { const a = +b.dataset.a || .5, k = quieto() ? 1 : 1 - Math.pow(1 - p(t, a, a + 1.5), 4); if (b._k === k) return; b._k = k; b.style.opacity = quieto() ? 1 : p(t, a, a + .25); const v = +b.dataset.n * k; b.innerHTML = b.dataset.f === 'pct' ? pct(v) : b.dataset.f === 'int' ? String(Math.round(v)) : RV.reais(v); }); }

  function abre(w, kind, C, dados) {
    G = { w, kind, C, dados, passa: w.dataset.passa, E: [], i: 0, t: 0, pausa: false, tr: w.querySelector('.rv-tr'), fr: w.querySelector('.rv-fr'), ci: w.querySelector('.rv-cif'), pos: null, de: null, ps: null, cam: 0, id: w.dataset.id };
    G.x = G.tr.getContext('2d', { alpha: false }); G.y = G.fr.getContext('2d'); G.h = G.ci.querySelector('.cifrao'); const e = getComputedStyle(document.body); G.t1 = rgb(e.getPropertyValue('--bas-tom-1') || '#3b6cff'); G.t2 = rgb(e.getPropertyValue('--bas-tom-2') || '#1428f5');
    mede1(); encaixa(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (G && G.w === w) encaixa(); });
    let i0 = 0; if (VOLTA && VOLTA.id === G.id && Date.now() - VOLTA.em < 1500) { i0 = VOLTA.i; G.t = VOLTA.t; G.pausa = VOLTA.pausa; } // a tela foi redesenhada por baixo: segue de onde estava
    liga(w); entra(i0, true); let ant = performance.now(); const g = G;
    const passo = (agora) => { if (G !== g) return; if (!w.isConnected) { VOLTA = { id: g.id, i: g.i, t: g.t, pausa: g.pausa, em: Date.now() }; fim(); return; } requestAnimationFrame(passo); const dt = Math.min(.05, (agora - ant) / 1000); ant = agora; if (g.trava) return; if (RV.custo) { const c0 = performance.now(); quadro(dt); RV.custo.push(performance.now() - c0); } else quadro(dt); };
    requestAnimationFrame(passo);
  }
  function fim() { if (!G) return; const g = G; G = null; g.solta && g.solta(); if (window.basRtMudo) window.basRtMudo(); [g.tr, g.fr, g.velho, g.mk].forEach((c) => { if (c) c.width = c.height = 1; }); guarda.forEach((v, k) => { if (/^(ceu|luz)/.test(k)) guarda.delete(k); }); }
  function entra(i, ja) {
    const n = G.C.length; if (i >= n) { basFechar(); return; } i = Math.max(0, i); if (!ja && G.C[i].espera) i++; const ant = G.i; if (!ja && i === ant && G.t < .2) return;
    if (!ja && i !== ant && !quieto()) { G.ps = { t: 0, lado: i > ant ? 1 : -1, de: ant }; if (G.passa !== 'anda') { const p0 = G.pos || {}; G.ps.x = p0.x ?? G.W / 2; G.ps.y = (p0.y ?? G.H / 2) - 60 * (p0.s || 1); const x = G.velho.getContext('2d'); x.drawImage(G.tr, 0, 0); if (G.fr.style.display !== 'none') x.drawImage(G.fr, 0, 0); } }
    G.i = i; if (!ja) G.t = 0; G.w.dataset.i = i; G.de = G.pos ? Object.assign({}, G.pos) : null; G.dt = 0; G.fez = G.C[i].fatos ? G.C[i].fatos.filter((f) => f[0] < G.t).length : 0;
    [...G.w.querySelectorAll('.rv-t')].forEach((e, k) => { e.classList.toggle('on', k === i); e.classList.toggle('foi', k !== i && k === ant && !ja); e.inert = k !== i; });
    G.w.dataset.k = G.C[i].k; if (window.basRtMudo) window.basRtMudo(); forma('cifrao'); if (!ja) som('whoosh', { d: .8, v: .03, de: 250, para: 1800 }); apronta(i).then(() => apronta(i + 1)); barras();
  }
  function barras() { const e = G.w.querySelectorAll('.rv-bar i'); e.forEach((b, k) => { b.style.transform = `scaleX(${k < G.i ? 1 : k > G.i ? 0 : p(G.t, 0, G.C[G.i].d).toFixed(4)})`; }); }
  // a pose passa da cena que saiu para a que entrou com um pulo só
  function ator() { const c = G.C[G.i], e = G.E[G.i] || {}, t = quieto() ? 99 : G.t; let q = e.pronto && c.eu ? c.eu(t, e, G) : null; const d = quieto() ? 1 : p(G.dt, 0, .75);
    if (G.de && d < 1) { const a = G.de, b = q || a, k = vai(d); q = Object.assign({}, b, { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) - 70 * 4 * d * (1 - d), s: mix(a.s, b.s, k), r: (b.r || 0) + (a.r || 0) * (1 - k) }); }
    if (!q) { G.ci.style.opacity = 0; return; } G.pos = { x: q.x, y: q.y, s: q.s, r: q.r || 0 }; G.ci.style.opacity = q.a ?? 1;
    G.ci.style.transform = `translate3d(${(q.x - 60).toFixed(2)}px, ${(q.y - 112).toFixed(2)}px, 0) scale(${(q.s * (q.sx ?? 1)).toFixed(4)}, ${(q.s * (q.sy ?? 1)).toFixed(4)}) rotate(${(q.r || 0).toFixed(4)}rad)`; }
  function cena(i, x, t, desl = 0) { const c = G.C[i], e = G.E[i], W = G.W; x.save(); if (desl) x.translate(desl, 0); if (e && e.pronto && !e.falhou) c.pinta(x, t, e, G); else if (G.passa !== 'anda') { x.drawImage(ceu(c.fundo ? c.fundo(G) : [[0, '#050a36'], [1, G.t2]]), 0, 0, W, G.H); } x.restore(); }
  function desenha(dt) {
    const g = G, { x, y, W, H, d, i } = g, q = quieto(), t = q ? 99 : g.t; x.setTransform(d, 0, 0, d, 0, 0);
    if (g.passa === 'anda') { const ps = g.ps; let cam = i; if (ps) { ps.t += dt; const k = ps.t / 1.25; cam = k >= 1 ? i : mix(ps.de, i, vai(cl(k))); if (k >= 1) g.ps = null; } g.cam = cam; if (g.estudio) g.estudio(x, cam, g); if (ps && g.ps) cena(ps.de, x, 90, (ps.de - cam) * W); cena(i, x, t, (i - cam) * W); }
    else { cena(i, x, t); const ps = g.ps; if (ps) { ps.t += dt; if (ps.t >= PASSA) g.ps = null; else (g.passa === 'circulo' ? abreCirculo : luzCruza)(x, ps); } }
    const c = g.C[i], e = g.E[i], f = c.frente && e && e.pronto; if (f || g.limpa) { if (g.fr.style.display === 'none') g.fr.style.display = ''; y.setTransform(d, 0, 0, d, 0, 0); y.clearRect(0, 0, W, H); if (f) { const k = g.ps ? p(g.ps.t, .3, .9) : 1; y.globalAlpha = 1; g.fr.style.opacity = k; c.frente(y, t, e, g); } g.limpa = f; } else if (g.fr.style.display !== 'none') g.fr.style.display = 'none';
    ator();
  }
  // a passagem do mês: a luz do dia cruza a tela na diagonal, com a borda macia; a cena que sai fica um instante do lado da sombra
  function luzCruza(x, ps) {
    const { W, H, mk, velho } = G, m = mk.getContext('2d'), k = vai(cl(ps.t / PASSA)), s = mk.width / W, inc = W * .34, bo = W * .3, L = W + inc + bo * 2, e = ps.lado > 0 ? -inc / 2 - bo + L * k : W + inc / 2 + bo - L * k; // e = onde a borda cruza o meio da altura
    m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = 'copy'; m.drawImage(velho, 0, 0, mk.width, mk.height); m.globalCompositeOperation = 'destination-out'; m.setTransform(s, 0, 0, s, 0, 0);
    const ang = Math.atan2(inc, H), nx = Math.cos(ang), ny = -Math.sin(ang), faixa = (c) => { const g = c.createLinearGradient(e - nx * bo / 2, H / 2 - ny * bo / 2, e + nx * bo / 2, H / 2 + ny * bo / 2); return g; };
    const g = faixa(m); const [a, b] = ps.lado > 0 ? [1, 0] : [0, 1]; for (let i = 0; i <= 6; i++) { const v = i / 6, z = v * v * (3 - 2 * v); g.addColorStop(v, `rgba(0,0,0,${mix(a, b, z)})`); } m.fillStyle = g; m.fillRect(0, 0, W, H);
    x.drawImage(mk, 0, 0, W, H); const h = faixa(x), f = Math.sin(Math.PI * k) * .5; h.addColorStop(0, 'rgba(255,226,170,0)'); h.addColorStop(.45, `rgba(255,232,190,${f})`); h.addColorStop(1, 'rgba(255,226,170,0)'); x.globalCompositeOperation = 'lighter'; x.fillStyle = h; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
  }
  // a passagem da outra versão: a cena nova abre em círculo a partir do Cifrão, com um aro de luz
  function abreCirculo(x, ps) { const { W, H, velho } = G, k = vai(cl(ps.t / .95)), R = k * Math.hypot(Math.max(ps.x, W - ps.x), Math.max(ps.y, H - ps.y)) * 1.04; if (k >= 1) return; x.save(); x.beginPath(); x.rect(0, 0, W, H); x.arc(ps.x, ps.y, R, 0, 7, true); x.clip('evenodd'); const z = 1 + .06 * k; x.drawImage(velho, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z); x.fillStyle = `rgba(2,4,20,${.45 * k})`; x.fillRect(0, 0, W, H); x.restore(); const f = 1 - k; [[16, .12], [7, .25], [2.4, .8]].forEach(([l, a]) => { x.lineWidth = l; x.strokeStyle = `rgba(200,214,255,${a * f})`; x.beginPath(); x.arc(ps.x, ps.y, R, 0, 7); x.stroke(); }); }
  function quadro(dt) {
    const g = G, c = g.C[g.i], e = g.E[g.i]; if (g.pausa || g.segura || document.hidden) { if (g.sujo) { g.sujo = 0; desenha(0); } return; }
    g.dt += dt; if (e && e.pronto) g.t += dt; const L = c.fatos || []; while (g.fez < L.length && L[g.fez][0] <= g.t) { const f = L[g.fez++]; if (!quieto()) try { f[1](g, e); } catch (x) { /* um gesto a menos */ } }
    if (quieto()) { if (g._q !== g.i || g.sujo) { g._q = g.i; g.sujo = 0; desenha(0); } } else desenha(dt); veste(); numeros(g.i, g.t); barras(); if (!c.espera && g.t >= c.d && g.i < g.C.length - 1) entra(g.i + 1);
  }

  /* ---------- rosto, forma e som ---------- */
  const cara = (n) => { try { if (window.Cifrao && G) window.Cifrao.expressao(G.h, n); } catch (e) { /* ignora */ } };
  // a forma pedida vale até a próxima: se o Cifrão ainda não estava montado (ou voltou sozinho), o quadro pede de novo
  function forma(n) { if (G) { G.fm = n; veste(); } }
  function veste() { const a = G && G.h && G.h.cifrao; if (a && window.Cifrao && G.fm && a.pedido !== G.fm) window.Cifrao.forma(G.h, G.fm, G.fm !== 'cifrao'); }
  const olha = (x, y) => { if (!G || !G.h) return; const b = G.w.getBoundingClientRect(); G.h.dispatchEvent(new CustomEvent('cifrao:olhar', { detail: { x: b.left + x, y: b.top + y } })); };
  const som = (tipo, x) => { if (window.basRtSom && G && !quieto()) window.basRtSom(G.w, tipo, x); };

  /* ---------- controles: tocar avança ou volta, segurar pausa, e os botões do alto ---------- */
  function liga(w) {
    const g = G; let seg = 0, foi = 0; const bt = () => { const b = w.querySelector('[data-rv="pausa"]'); b.classList.toggle('on', g.pausa); b.setAttribute('aria-label', g.pausa ? 'Continuar' : 'Pausar'); w.classList.toggle('parado', !!(g.pausa || g.segura)); if (window.basRtCala) window.basRtCala(!!(g.pausa || g.segura)); };
    const sb = () => { const b = w.querySelector('[data-rv="som"]'), on = !(S.profile.prefs && S.profile.prefs.sons === false); b.classList.toggle('on', !on); b.setAttribute('aria-label', on ? 'Tirar o som' : 'Ligar o som'); }; bt(); sb();
    const pausa = (v) => { g.pausa = v; g.sujo = 1; bt(); };
    w.addEventListener('pointerdown', (e) => { if (e.target.closest('button, a') || g.C[g.i].espera) return; clearTimeout(seg); foi = performance.now(); seg = setTimeout(() => { g.segura = true; bt(); }, 220); });
    const solta = (e) => { if (!foi) return; clearTimeout(seg); const d = performance.now() - foi; foi = 0; if (g.segura) { g.segura = false; bt(); return; } if (e.type !== 'pointerup' || d > 400) return; const b = w.getBoundingClientRect(); if (g.pausa) pausa(false); entra(g.i + (e.clientX - b.left < b.width * .32 ? -1 : 1)); basVibra(6); };
    w.addEventListener('pointerup', solta); w.addEventListener('pointercancel', solta); w.addEventListener('contextmenu', (e) => e.preventDefault());
    w.addEventListener('click', (e) => { const b = e.target.closest('[data-rv]'); if (!b) return; const q = b.dataset.rv; if (q === 'pausa') pausa(!g.pausa); else if (q === 'volta0') { pausa(false); entra(0); } else if (q === 'som') { const P = S.profile.prefs || (S.profile.prefs = {}); P.sons = P.sons === false; touch('profile'); if (!P.sons && window.basRtMudo) window.basRtMudo(); sb(); if (P.sons) basSom('ok'); } else if (q === 'ante') entra(g.i - 1); else if (q === 'prox') entra(g.i + 1); });
    const tecla = (e) => { if (e.target.closest && e.target.closest('input, textarea')) return; if (e.key === 'ArrowRight') entra(g.i + 1); else if (e.key === 'ArrowLeft') entra(g.i - 1); else if (e.key === ' ' && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); pausa(!g.pausa); } };
    const muda = () => { if (G !== g) return; mede1(); encaixa(); g.sujo = 1; g._q = -1; apronta(g.i).then(() => apronta(g.i + 1)); }; let rz = 0; const ro = new ResizeObserver(() => { if (Math.abs(w.clientWidth - g.W) + Math.abs(w.clientHeight - g.H) < 2) return; clearTimeout(rz); rz = setTimeout(muda, 120); }); ro.observe(w);
    document.addEventListener('keydown', tecla); g.solta = () => { document.removeEventListener('keydown', tecla); ro.disconnect(); };
  }

  const IC = { som: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M4 9.2h3.1L11.6 5c.6-.5 1.4-.1 1.4.7v12.6c0 .8-.8 1.2-1.4.7L7.1 14.8H4a1 1 0 0 1-1-1v-3.6a1 1 0 0 1 1-1z"/><g class="liga" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M16 9.300a4 4 0 0 1 0 5.400"/><path d="M18.700 6.800a7.600 7.600 0 0 1 0 10.400"/></g><path class="corta" d="M16.200 9.600l4.800 4.800M21 9.600l-4.800 4.800" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><g class="liga" fill="currentColor" stroke="none"><rect x="6" y="4.500" width="4.200" height="15" rx="1.600"/><rect x="13.800" y="4.500" width="4.200" height="15" rx="1.600"/></g><path class="corta" fill="currentColor" stroke="none" d="M7 5.600c0-1 1.100-1.600 1.900-1.100l10 6.400c.8.500.8 1.700 0 2.200l-10 6.400c-.8.500-1.900 0-1.900-1.100z"/></svg>' };
  // a casca: barrinhas, som, pausa, X, o texto de cada cena e o Cifrão
  function html(kind, id, C, dados, passa = 'luz') { FEITAS[kind] = { C, dados };
    return `<section class="bas-wr rv ${kind}" data-kind="${kind}" data-passa="${passa}" data-id="${esc(id)}" data-glass-skip role="dialog" aria-modal="true" aria-label="${kind === 'mes' ? 'Retrospectiva do mês' : 'Fechamento da semana'}"><canvas class="rv-tr" aria-hidden="true"></canvas><i class="rv-grao" aria-hidden="true"></i>
      ${C.map((c, i) => `<div class="rv-t ${c.cl || ''}${i ? '' : ' on'}" data-k="${c.k}">${c.html}</div>`).join('')}
      <span class="rv-cif" aria-hidden="true"><span class="cifrao" data-sem-giro data-frente></span></span><canvas class="rv-fr" aria-hidden="true"></canvas>
      <div class="rv-bar" aria-hidden="true">${C.map((c) => `<span${c.espera ? ' hidden' : ''}><i></i></span>`).join('')}</div>
      <div class="rv-ctl"><button type="button" data-rv="som" data-glass-skip aria-label="Tirar o som">${IC.som}</button><button type="button" data-rv="pausa" data-glass-skip aria-label="Pausar">${IC.pausa}</button><button type="button" data-act="bas-voltar" data-glass-skip aria-label="Fechar">${I.x}</button></div>
      <button type="button" class="rv-so" data-rv="ante">Anterior</button><button type="button" class="rv-so" data-rv="prox">Próxima</button></section>`; }
  // chamado a cada desenho do App (basDesenhar)
  window.rvLigar = () => { const w = document.querySelector('.bas-wr.rv'); if (!w || w.dataset.lig) return; w.dataset.lig = '1'; if (G) { VOLTA = { id: G.id, i: G.i, t: G.t, pausa: G.pausa, em: Date.now() }; fim(); } const f = FEITAS[w.dataset.kind]; if (f) { abre(w, w.dataset.kind, f.C, f.dados); if (w.dataset.passa === 'anda') G.estudio = RV.estudio; } };
  // linha que sobe de dentro da máscara
  const linha = (h, k = 0, cls = '') => `<span class="rv-l ${cls}" style="--k:${k}"><span>${h}</span></span>`;
  // o que é pintado no canvas não passa pela tradução da página: o mês, a letra do dia e as poucas palavras saem daqui já no idioma
  const loc = () => { const i = typeof idiomaAtual === 'function' ? idiomaAtual() : 'pt'; return i === 'pt' ? 'pt-BR' : i; };
  const mesCurto = (m) => { try { return new Intl.DateTimeFormat(loc(), { month: 'short' }).format(new Date(2026, m, 15)).replace('.', '').toLowerCase(); } catch (e) { return MES[m].toLowerCase(); } };
  const letraDia = (d) => { try { return new Intl.DateTimeFormat(loc(), { weekday: 'narrow' }).format(d); } catch (e) { return 'DSTQQSS'[d.getDay()]; } };
  const nomeDia = (d, w = 'short') => { try { return new Intl.DateTimeFormat(loc(), { weekday: w }).format(d).replace('.', ''); } catch (e) { return ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'][d.getDay()]; } };
  const palavra = (t) => (window.trd ? window.trd(t) : t);
  const RV = window.RV = { mesCurto, letraDia, nomeDia, objeto, palavra, cl, mix, p, sai, vai, cai, mola, treme, acaso, rgb, cor, css, tela, ceu, luz, brilha, sombra, argila, letra, icone, foto, poe, deita, silhueta, redondo, macia, anda, cara, forma, olha, som, html, linha, uma, quieto, FONTE, TONS,
    // R$ pequeno, o número grande; com o olho fechado, a máscara de sempre
    reais: (v) => { const t = brl0(v), m = /^(-?)([^\d•-]+?)\s*([\d•].*)$/.exec(t); return m ? `<i>${m[1]}${esc(m[2])}</i>${esc(m[3])}` : esc(t); },
    // para os testes e as fotos: vai a uma cena num instante exato e para ali
    para: (i, t) => { if (!G) return false; if (G.i !== i) { entra(i, true); G.t = 0; } G.ps = null; G.de = null; G.trava = true; const e = G.E[i]; if (!e || !e.pronto) { apronta(i); return false; } if (t < G.t) G.fez = 0; const L = G.C[i].fatos || []; while (G.fez < L.length && L[G.fez][0] <= t) { try { L[G.fez++][1](G, e); } catch (x) { /* um gesto a menos */ } } if (G.h.cifrao && G.h.cifrao.dorme) cara('feliz'); G.t = t; G.dt = 9; desenha(0); numeros(i, t); barras(); return true; }, segue: () => { if (G) G.trava = false; }, ir: (i) => G && entra(i), passo: (dt) => { if (G) { G.trava = true; quadro(dt); } }, agora: () => G, desenha: () => desenha(0) };
})();
