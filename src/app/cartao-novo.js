/* Cartão novo (31/12/2026, fiel ao vídeo que o Nathan mandou): o cartão ainda é só vidro, em pé, e uma onda em "U" sobe por trás dele.
   Dentro do vidro a onda é mais clara e de borda mais viva; o logo, quase invisível, acende quando ela passa.
   No claro a onda é escura com a borda na cor do banco; no escuro é luz na cor do banco. Trocar de banco solta uma onda nova.
   O vidro é calculado (CNV_FS, por luzPano): refrata a onda na beirada, tem espessura, reflexo e se inclina com o dedo; sem WebGL fica o CSS.
   Adicionar não troca de tela (cnvCria): o rascunho do cartão se desenha no vidro, uma linha de luz o digitaliza de ponta a ponta puxando
   partículas na cor do banco, o cartão de verdade nasce atrás dela e, no fim, ele se deita.
   O visual (material, cor, relevo) fica para depois de criado, em "Personalizar". */
'use strict';
const cnvLivres = () => INSTITUICOES.filter((x) => x[0] !== 'dinheiro' && !instMinhas().includes(x[0]));
const cnvCor = (c) => (ccrLum(c) < .1 ? '#AEB6C4' : c); // banco preto (XP, C6): a luz sai prata
const CNV_FS = `uniform vec2 C, S, a; uniform float rd, o, m, v, cl, T, hl, yl, sk, an; uniform vec3 cb; uniform vec4 pa[18];
float elipse(vec2 q) { float e = length(vec2((q.x - R.x * .5) / (.84 * max(R.x, R.y * .46)), max(q.y - o, 0.) / (.8 * R.y))); return e + (ruido(q * .006 + vec2(3., T * .22)) - .5) * .11; }
vec3 tela(vec2 q) { if (m < .002) return mix(vec3(.018, .018, .026), vec3(1.), cl); float e = elipse(q), al = mix(.15, 1., smoothstep(.1, .34, q.y / R.y)) * m;
  vec3 bg = mix(vec3(.018, .018, .026), vec3(1.), cl), nu = mix(cb * .72, vec3(.014) + cb * .07, cl);
  vec3 c = mix(bg, mix(cb * .5, mix(bg, cb, .74), cl), smoothstep(.79, 1., e) * (1. - smoothstep(1.5, 1.8, e)) * al);
  return mix(c, nu, smoothstep(.94, 1.15, e) * (1. - smoothstep(1.37, 1.62, e)) * al); }
vec3 vidro(vec2 q) { if (m < .002) return mix(vec3(.062, .062, .074), vec3(1.), cl); float e = elipse(q); vec3 b = mix(vec3(.062, .062, .074), vec3(1.), cl), nu = mix(cb * min(1.08, .3 / max(.05, dot(cb * cb, vec3(.3, .59, .11)))), mix(vec3(.245), cb, .34), cl);
  vec3 c = mix(b, mix(cb * .5, mix(b, cb, .46), cl), smoothstep(.9, 1.01, e) * (1. - smoothstep(1.48, 1.66, e)) * m);
  return mix(c, nu, smoothstep(.97, 1.11, e) * (1. - smoothstep(1.35, 1.55, e)) * m); }
void main() {
  vec2 q = vec2(gl_FragCoord.x / D, R.y - gl_FragCoord.y / D), X = q - C; vec3 c = tela(q);
  c = mix(c, cb, hl * mix(.5, .34, cl) * exp(-pow(length(X / vec2(.56 * min(R.x, 520.), .36 * min(R.x, 520.))), 2.) * 1.5));
  if (an > 0. && an < 1.) c = mix(c, cb, exp(-pow((length(X) - S.x * .6 - an * R.y * .62) / (26. + 90. * an), 2.)) * (1. - an) * .85);
  float dl = X.y - yl; if (sk > .001) {
    c = mix(c, cb, sk * mix(.5, .34, cl) * exp(-abs(dl) / 74.) * exp(-pow(max(abs(X.x) - S.x, 0.) / 70., 2.)));
    if (abs(dl) < 210. && abs(X.x) > S.x * .97) { float s = 0.; for (int i = 0; i < 18; i++) { vec4 l = pa[i]; vec2 z = vec2(X.x, dl) - l.xy, w = l.zw; float h = clamp(dot(z, w) / dot(w, w), 0., 1.); z -= w * h; s += smoothstep(2.2, .03, dot(z, z)) * h; }
      c = mix(c, mix(mix(cb, vec3(1.), .55), cb * .86, cl), min(s, 1.) * sk); } }
  // onde este ponto da tela cai no cartão inclinado (a mesma conta de perspective + rotateX + rotateY do CSS)
  float d = 1100., ca = cos(a.x), sa = sin(a.x), cy = cos(a.y), sy = sin(a.y); float A = d * cy - X.x * sy * ca, B = X.x * sa, E = d * sy * sa - X.y * sy * ca, F = d * ca + X.y * sa, dt = A * F - B * E; vec2 p = vec2(X.x * d * F - B * X.y * d, A * X.y * d - E * X.x * d) / dt;
  float sd = sdr(p, S, rd), px = .7;
  float so = sdr(p - vec2(-a.y * 60., 26. + a.x * 50.), S - 8., rd); float sm = smoothstep(46., -46., so); c *= 1. - v * cl * .34 * sm * sm; // sombra
  if (sd < 2. && v > .001) {
    vec2 n = normalize(vec2(sdr(p + vec2(1., 0.), S, rd) - sdr(p - vec2(1., 0.), S, rd), sdr(p + vec2(0., 1.), S, rd) - sdr(p - vec2(0., 1.), S, rd)) + 1e-4); float f = max(-sd, 0.), b = 1. - smoothstep(0., 24., f); b *= b;
    vec2 r = C + p * .95 + vec2(a.y, -a.x) * 46., k = n * b; vec3 g = vec3(vidro(r - k * 60.).r, vidro(r - k * 52.).g, vidro(r - k * 43.).b);
    vec2 lz = normalize(vec2(-.5 + a.y * 2.4, -.86 - a.x * 2.4)); float fc = dot(n, lz), es = 1. - dot(g, vec3(.3, .59, .11));
    g += b * (fc * .13 - .035 * cl); // a beirada tem espessura: um lado pega luz, o outro escurece
    float l = smoothstep(1.3, .2, abs(f - 5.2)); g += l * (fc * .5 + .1) * .11 * (es * .8 + .2);
    float dg = dot(p / S.y, vec2(.5, .87)), h1 = exp(-pow((dg - a.y * 2.2 - a.x * 1.6 + .34) / .13, 2.)), h2 = exp(-pow((dg - a.y * 2.2 - a.x * 1.6 + .02) / .045, 2.)); g += (h1 * .1 + h2 * .06) * (es * .9 + .1); // reflexo de vidro
    if (sk > .001) { float ah = yl - p.y; vec2 gd = mod(p, 6.) - 3.; float on = step(0., ah) * sk, r0 = mix(.55, 2.5, exp(-ah / 42.)) + .25 * sin(ah * .09 - T * 7.);
      g = mix(g, mix(mix(cb, vec3(1.), .35), cb * .9, cl), smoothstep(r0 + .6, r0 - .6, length(gd)) * (.16 + .84 * exp(-ah / 70.)) * on * smoothstep(0., 12., f)); g = mix(g, cb, exp(-ah / 24.) * .6 * on); }
    float ar = smoothstep(1.9, .5, abs(f - .8)), bo = 0.; if (m > .002) { float e = elipse(C + p); bo = smoothstep(.86, 1., e) * (1. - smoothstep(1.55, 1.75, e)) * m; }
    vec3 fio = mix(mix(vec3(.17), vec3(.55), .5 + .5 * fc), mix(vec3(.2), vec3(.84), .5 + .5 * fc), cl); fio = mix(fio, mix(cb, vec3(1.), .35), bo * (.35 + .4 * max(fc, 0.))); g = mix(g, fio, ar * .92);
    c = mix(c, g, smoothstep(px, -px, sd) * v);
  }
  gl_FragColor = vec4(c + (sorte(gl_FragCoord.xy + fract(T)) - .5) / 170., 1.);
}`;
const cnvFace = (i) => `<span class="cnv-n${i[5] ? '' : ' nome'}">${i[5] ? instIcone(i[0]) : `<b translate="no">${esc(i[1])}</b>`}</span><small class="cnv-e">Cartão novo</small><span class="cnv-q" translate="no">${esc(String(S.profile.nome || '').slice(0, 22))}</span><span class="cnv-m">${CC_BAND[basCcEstilo(i[0]).b] || ''}</span>`;
// as partículas que voam até a linha: [de onde vem o risco, tamanho do risco] de cada uma, relativo ao centro do cartão e à linha
const cnvAcaso = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }, CNV_PA = new Float32Array(72);
function cnvPoeira(T, sx) {
  for (let k = 0; k < 18; k++) { const r = .5 + .4 * cnvAcaso(k, 3), u = T * r + cnvAcaso(k, 9), v = u % 1, n = Math.floor(u), ld = k % 2 ? 1 : -1, ax = ld * (sx + 40 + 120 * cnvAcaso(k, n)), ay = (cnvAcaso(n, k + 2) - .5) * 330, bx = ld * sx * (1.02 - .3 * cnvAcaso(k + 4, n));
    const em = (x) => [ax + (bx - ax) * x * x, ay * (1 - x * x) + Math.sin(x * 3.14) * ld * 26], [x0, y0] = em(Math.max(0, v - .07)), [x1, y1] = em(v); CNV_PA.set([x0, y0, x1 - x0 + .01, y1 - y0 + .01], k * 4); }
  return CNV_PA;
}
const CNV_RASCUNHO = `<svg class="cnv-d" viewBox="0 0 316 200" aria-hidden="true"><g class="a">${[34, 48, 62, 76, 90, 104].map((r) => `<circle cx="214" cy="112" r="${r}" pathLength="1"/>`).join('')}</g><g class="b"><rect x="17" y="16" width="62" height="21" rx="6" pathLength="1"/><rect x="22" y="71" width="37" height="30" rx="6.5" pathLength="1"/><path pathLength="1" d="M22 81h12M22 91h12M47 81h12M47 91h12M34 71v30M47 71v30"/><path pathLength="1" d="M67 79a10 10 0 0 1 0 14M71 75a16 16 0 0 1 0 22M75 71a22 22 0 0 1 0 30"/><rect x="242" y="165" width="54" height="18" rx="5" pathLength="1"/></g></svg>`;
const cnvReal = (k) => `<span class="ccr-frente" ${ccrAttr(basCcEstilo(k), 'c')}><i class="ccr-brilho"></i></span>`;
const cnvBotoes = (k) => `<div class="cnv-fim"><button type="button" class="cnv-ok" data-act="bas-voltar">Continuar</button><button type="button" class="cnv-pz" data-act="bas-abrir" data-t="cartao-estilo" data-id="${esc(k)}">Personalizar</button></div>`;
const cnvNome = (k) => { const st = basCcEstilo(k); return `${esc(instDe(k)[1])} · ${esc(CCR_MAT.find((x) => x[0] === st.mt)[1])}`; };
function basTelaCartaoNovo() {
  const t = basTopoPilha(), pronto = S.cnvFeito && S.cnvFeito.t === t ? S.cnvFeito.k : '', L = cnvLivres(); if (!L.length && !pronto) return basDet('Novo cartão', basCard(basVazio('Todos os bancos já estão nos seus cartões.')));
  if (!pronto && !L.some((x) => x[0] === S.basCcNovo)) S.basCcNovo = L[0][0]; const i = instDe(pronto || S.basCcNovo);
  return `<div class="cnv${pronto ? ' cria feito' : ''}" data-k="${esc(i[0])}" style="--cb:${cnvCor(i[2])}"><div class="cnv-o" aria-hidden="true"><i></i></div><canvas class="cnv-l" aria-hidden="true"></canvas>
    <header class="cnv-h"><button type="button" class="bas-voltar" data-act="bas-voltar" aria-label="Voltar">${I_VOLTA}</button><b>Novo cartão</b></header>
    <div class="cnv-t"><h1 aria-live="polite" translate="no">${esc(i[1])}</h1><p>Veja num lugar só o que você gasta nele.</p></div><div class="cnv-t cnv-t2"><h1>Seu cartão está pronto</h1><p>${cnvNome(i[0])}</p></div><div class="cnv-t cnv-t3" role="status"><h1>Formando seu cartão</h1><p><b>0</b>%</p></div>
    <div class="cnv-p" aria-hidden="true"><div class="cnv-g"><div class="cnv-c"><div class="cnv-o"><i></i></div><div class="cnv-f">${cnvFace(i)}</div></div>${CNV_RASCUNHO}<div class="cnv-r">${pronto ? cnvReal(pronto) : ''}</div><div class="cnv-s"><i></i></div><i class="cnv-li"></i></div></div>
    <div class="cnv-b" role="group" aria-label="Banco do cartão">${L.map((x) => `<button type="button" data-act="bas-ccn-banco" data-v="${esc(x[0])}" aria-pressed="${x[0] === i[0]}" aria-label="${esc(x[1])}">${instIcone(x[0])}</button>`).join('')}</div>
    <button type="button" class="cnv-ok cnv-add" data-act="bas-ccn-ok" data-id="${esc(i[0])}">Adicionar cartão</button>${cnvBotoes(i[0])}</div>`;
}
const cnvOndas = (w) => w.querySelectorAll('.cnv-o i'), cnvCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const CNV_VOLTA = 5600, cnvMacio = (x) => x * x * (3 - 2 * x);
function cnvLigar() {
  const w = document.querySelector('.cnv'); if (!w || w._lig) return; const q = (s) => w.querySelector(s), c = q('.cnv-c'), g = q('.cnv-g'), cv = q('.cnv-l'), L = luzPano(cv, CNV_FS, { alpha: false }), calmo = cnvCalmo();
  // E: o estado da cena. t0 = começo da onda; o = onde ela está (em alturas de tela); m = força; v = vidro; k = tamanho; sk = digitalizando, p = quanto já foi; an = anel do fim; hl = luz atrás do cartão pronto
  const E1 = w._lig = { t0: performance.now() + 200, o: .6, m: 1, v: 1, hl: 0, k: 1, sk: 0, p: 0, an: 0, cb: luzCor(cnvCor(instDe(w.dataset.k)[2])), cria: 0 }; E1.alvo = E1.cb; if (w.classList.contains('feito')) { E1.v = E1.m = 0; E1.hl = 1; }
  const leva = (k) => { const a = g.animate(k, { duration: 4000, fill: 'both' }); a.pause(); return a; }, gx = leva([{ rotate: 'x -20deg' }, { rotate: 'x 20deg' }]), gy = leva([{ transform: 'rotateY(-20deg)' }, { transform: 'rotateY(20deg)' }]), gk = leva([{ scale: '.8' }, { scale: '1.2' }]);
  const mede = () => { let x = c.offsetLeft, y = c.offsetTop, p = c.offsetParent; while (p && p !== w) { x += p.offsetLeft; y += p.offsetTop; p = p.offsetParent; } E1.C = [x + c.offsetWidth / 2, y + c.offsetHeight / 2]; E1.S = [c.offsetWidth / 2, c.offsetHeight / 2];
    for (const [k, v] of [['--ox', -x], ['--oy', -y], ['--tl', w.clientWidth], ['--ta', w.clientHeight]]) w.style.setProperty(k, v + 'px'); if (L) L.mede(w.clientWidth, w.clientHeight); };
  const ob = new ResizeObserver(mede); ob.observe(w); mede(); q('.cnv-b [aria-pressed="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  // inclinar: o dedo manda; solto, ele volta e respira devagar
  let dedo = null, ax = 0, ay = 0, vx = 0, vy = 0, ult = performance.now(); const pc = q('.cnv-p');
  pc.addEventListener('pointerdown', (e) => { dedo = [e.clientX, e.clientY]; try { pc.setPointerCapture(e.pointerId); } catch (x) { /* solto antes */ } basVibraSeguro(5); });
  pc.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !e.buttons) { const r = c.getBoundingClientRect(); E1.alvoG = [-(e.clientY - r.top - r.height / 2) / r.height * .3, (e.clientX - r.left - r.width / 2) / r.width * .3]; } else if (dedo) E1.alvoG = [-(e.clientY - dedo[1]) / 320, (e.clientX - dedo[0]) / 300]; });
  const larga = () => { dedo = null; E1.alvoG = null; }; ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => pc.addEventListener(n, larga));
  const quadro = () => { if (!w.isConnected) { ob.disconnect(); if (L) L.fim(); return; } requestAnimationFrame(quadro); const t = performance.now(), dt = Math.min(.04, (t - ult) / 1e3), T = t / 1e3 % 900; ult = t; if (!w.clientWidth) return;
    const lim = (x) => Math.max(-.3, Math.min(.3, x)), G = E1.alvoG ? [lim(E1.alvoG[0]), lim(E1.alvoG[1])] : calmo ? [0, 0] : [Math.sin(T * .8) * .035, Math.sin(T * .57 + 1) * .075], K = E1.alvoG ? 150 : 60, M = E1.alvoG ? 20 : 9;
    vx += ((G[0] - ax) * K - vx * M) * dt; vy += ((G[1] - ay) * K - vy * M) * dt; ax += vx * dt; ay += vy * dt; const gr = 180 / Math.PI; gx.currentTime = (ax * gr + 20) * 100; gy.currentTime = (ay * gr + 20) * 100; gk.currentTime = (E1.k - .8) * 1e4;
    if (!E1.cria && !calmo) { const f = ((t - E1.t0) % CNV_VOLTA + CNV_VOLTA) % CNV_VOLTA / CNV_VOLTA, x = Math.min(1, f / .8); E1.o = t < E1.t0 ? .6 : .56 - 2.06 * (x * .45 + cnvMacio(x) * .55); } else if (!E1.cria) E1.o = -.34;
    E1.cb = E1.cb.map((x, n) => x + (E1.alvo[n] - x) * Math.min(1, dt * 9));
    const ep = (E1.C[1] + E1.S[1] * .66 - E1.o * w.clientHeight) / (.8 * w.clientHeight), es = E1.m > .5 && ep > 1.03 && ep < 1.5; if (es !== E1.es) { E1.es = es; q('.cnv-f').classList.toggle('esc', es); }
    if (L) w.classList.toggle('gl', L.pinta({ C: E1.C, S: [E1.S[0] * E1.k, E1.S[1] * E1.k], a: [ax, ay], rd: E1.S[0] * E1.k * .1952, o: E1.o * w.clientHeight, m: E1.m, sk: E1.sk, an: E1.an, pa: E1.sk ? cnvPoeira(T, E1.S[0] * E1.k) : CNV_PA, yl: E1.S[1] * E1.k * (1 - 2 * E1.p), v: E1.v, hl: E1.hl, cl: document.documentElement.dataset.theme === 'light' ? 1 : 0, T, cb: E1.cb })); };
  requestAnimationFrame(quadro); cnvGuarda(w);
}
// o cartão de verdade é pintado num Worker: pede antes, para já estar pronto quando o vidro virar
function cnvGuarda(w) { clearTimeout(w._g); w._g = setTimeout(() => { const r = w.querySelector('.cnv-r'); if (w.isConnected && !w._lig.cria && !w.classList.contains('feito')) r.innerHTML = cnvReal(w.dataset.k); }, 500); }
function cnvBanco(k) {
  const i = instDe(k), w = document.querySelector('.cnv'); if (!i || !w || S.basCcNovo === k || w._lig.cria) return; S.basCcNovo = w.dataset.k = k; basSom('cor'); basVibraSeguro(8);
  w.querySelectorAll('.cnv-b button').forEach((b) => { const on = b.dataset.v === k; b.setAttribute('aria-pressed', on); if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); });
  w.querySelectorAll('.cnv-add, .cnv-pz').forEach((b) => { b.dataset.id = k; }); w.style.setProperty('--cb', cnvCor(i[2])); w._lig.alvo = luzCor(cnvCor(i[2])); w.querySelector('.cnv-t2 p').innerHTML = cnvNome(k); cnvGuarda(w); const calmo = cnvCalmo();
  [[w.querySelector('h1'), esc(i[1])], [w.querySelector('.cnv-f'), cnvFace(i)]].forEach(([el, html]) => { el.innerHTML = html; if (!calmo) el.animate([{ opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'none' }], { duration: 420, easing: 'ease-out' }); });
  if (calmo) return; w._lig.t0 = performance.now() - CNV_VOLTA * .07; // solta a onda já na beirada de baixo
  cnvOndas(w).forEach((e) => e.getAnimations().forEach((a) => { a.currentTime = 620; }));
}
// do vidro ao cartão de verdade, sem trocar de tela: rascunho (0,2 a 1,1 s), digitalização (1 a 3,4 s), anel e deitar. Tocar durante a digitalização apressa
const CNV_RITMO = [[0, 0], [.14, .05], [.3, .26], [.42, .4], [.5, .44], [.66, .66], [.78, .84], [.86, .88], [1, 1]]; // não é uma régua: avança, segura e acelera
function cnvCria(k) {
  const w = document.querySelector('.cnv'); if (!instDe(k) || !w || w._lig.cria) return; const E1 = w._lig, q = (s) => w.querySelector(s), r = q('.cnv-r'), c = q('.cnv-c'), d = q('.cnv-d'), num = q('.cnv-t3 b'); E1.cria = 1; E1.alvoG = null; clearTimeout(w._g);
  instMinhaAlternar(k, true); S.basCcNovo = null; S.cnvFeito = { k, t: basTopoPilha() }; r.innerHTML = cnvReal(k); w.classList.add('cria'); basSom('encaixa'); basVibraSeguro(12);
  const fim = () => { w.classList.remove('forma'); w.classList.add('feito'); q('.cnv-fim button').focus({ preventScroll: true }); };
  if (cnvCalmo()) { E1.v = E1.m = 0; E1.hl = 1; basRetorno('ok'); return fim(); }
  const esc0 = c.offsetHeight / r.offsetWidth, m0 = E1.m, pos = (x, a, b) => cnvMacio(Math.max(0, Math.min(1, (x - a) / (b - a)))), H = c.offsetHeight; w.classList.add('forma');
  [r, d].forEach((x) => { x.style.transform = `rotate(90deg) scale(${esc0})`; }); r.style.opacity = 1;
  // tudo o que acompanha a linha são animações paradas: a cada quadro só anda o tempo delas
  const leva = (el, kf) => { const a = el.animate(kf, { duration: 1000, fill: 'both' }); a.pause(); return a; }, anda = [leva(r, [{ clipPath: 'inset(-1px -1px -1px 100%)' }, { clipPath: 'inset(-1px -1px -1px 0%)' }]), leva(d, [{ clipPath: 'inset(0 0% 0 0)' }, { clipPath: 'inset(0 100% 0 0)' }]),
    ...[q('.cnv-s i'), q('.cnv-li')].map((x) => leva(x, [{ transform: `translateY(${H / 2}px)` }, { transform: `translateY(${-H / 2}px)` }]))];
  let t = 0, ult = performance.now(), vel = 1, dente = 0, virou = false; const apressa = () => { vel = 2.6; }; w.addEventListener('pointerdown', apressa);
  const passo = () => { if (!w.isConnected) return; const ag = performance.now(); t += Math.min(160, ag - ult) * vel; ult = ag;
    E1.m = m0 * (1 - pos(t, 0, 420)); E1.k = 1 + .1 * pos(t, 100, 900) - .1 * pos(t, 3480, 4300); c.style.opacity = 1 - pos(t, 120, 520); E1.sk = pos(t, 420, 1000) * (1 - pos(t, 3330, 3560)); E1.hl = .45 * pos(t, 300, 1200) + .55 * pos(t, 3500, 4300);
    const x = Math.max(0, Math.min(1, (t - 1000) / 2400)); let j = 1; while (j < CNV_RITMO.length - 1 && CNV_RITMO[j][0] < x) j++; const [a, b] = [CNV_RITMO[j - 1], CNV_RITMO[j]]; E1.p = a[1] + (b[1] - a[1]) * Math.min(1, (x - a[0]) / (b[0] - a[0]));
    anda.forEach((y) => { y.currentTime = E1.p * 1000; }); const n = Math.round(E1.p * 100); if (num.textContent !== String(n)) num.textContent = n; const dn = Math.floor(E1.p * 14); if (dn > dente) { dente = dn; basSom('dente', 0, { h: E1.p }); if (window.basHaptico2) basHaptico2('leve'); }
    if (t > 3400) { E1.v = 0; E1.an = Math.max(.001, pos(t, 3400, 4500)); if (!virou) { virou = true; vel = 1; w.removeEventListener('pointerdown', apressa); basRetorno('ok'); anda.forEach((y) => y.cancel()); fim(); r.animate([{ transform: `rotate(90deg) scale(${esc0})`, easing: 'cubic-bezier(.5, 0, .2, 1)' }, { transform: 'perspective(900px) rotate(-5deg) rotateY(9deg) scale(1.05)', offset: .56, easing: 'ease-in-out' }, { transform: 'perspective(900px) rotate(1.4deg) rotateY(-3deg) scale(.995)', offset: .8, easing: 'ease-in-out' }, { transform: 'none' }], { duration: 1150, fill: 'forwards' }); } }
    if (t < 4700) requestAnimationFrame(passo); else { E1.an = 0; r.style.transform = ''; r.getAnimations().forEach((y) => y.cancel()); } };
  requestAnimationFrame(passo);
}
