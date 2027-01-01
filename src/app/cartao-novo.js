/* Cartão novo (31/12/2026, fiel ao vídeo que o Nathan mandou): o cartão ainda é só vidro, em pé, e uma onda em "U" sobe por trás dele.
   Dentro do vidro a onda é mais clara e de borda mais viva; o logo, quase invisível, acende quando ela passa.
   No claro a onda é escura com a borda na cor do banco; no escuro é luz na cor do banco. Trocar de banco solta uma onda nova.
   O vidro é calculado (CNV_FS, por luzPano): refrata a onda na beirada, tem espessura, reflexo e se inclina com o dedo; sem WebGL fica o CSS.
   Adicionar não troca de tela (cnvCria): bolinhas surgem no vidro, pegam a cor do cartão de verdade e crescem
   até virar ele (o pixelado, escolhido pelo Nathan; a fita de poeira foi descartada); em volta, os mesmos pontos acompanham de leve. Ele se deita em Luz viva com o relevo da marca, para a pessoa mexer. Recusados: rascunho em traços, círculos, linha de luz e faíscas.
   O visual (material, cor, relevo) fica para depois de criado, em "Personalizar". */
'use strict';
const cnvLivres = () => INSTITUICOES.filter((x) => x[0] !== 'dinheiro' && !instMinhas().includes(x[0]));
const cnvCor = (c) => (ccrLum(c) < .1 ? '#AEB6C4' : c); // banco preto (XP, C6): a luz sai prata
const CNV_FS = `uniform vec2 C, S, a; uniform float rd, o, m, v, cl, T, hl, sk, pr; uniform vec3 cb; uniform sampler2D foto;
vec3 cor(vec2 p) { return texture2D(foto, vec2(p.y / S.y, -p.x / S.x) * .5 + .5).rgb; } // a foto do cartão é deitada; o vidro está em pé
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
  // onde este ponto da tela cai no cartão inclinado (a mesma conta de perspective + rotateX + rotateY do CSS)
  float d = 1100., ca = cos(a.x), sa = sin(a.x), cy = cos(a.y), sy = sin(a.y); float A = d * cy - X.x * sy * ca, B = X.x * sa, E = d * sy * sa - X.y * sy * ca, F = d * ca + X.y * sa, dt = A * F - B * E; vec2 p = vec2(X.x * d * F - B * X.y * d, A * X.y * d - E * X.x * d) / dt;
  float sd = sdr(p, S, rd), px = .7;
  float so = sdr(p - vec2(-a.y * 60., 26. + a.x * 50.), S - 8., rd); float sm = smoothstep(46., -46., so); c *= 1. - v * cl * .34 * sm * sm; // sombra
  if (pr > .001 && pr < 1. && sd > 0.) { // em volta, os mesmos pontos: acendem só na altura em que o cartão se forma e somem antes de ele se deitar
    float L = S.x / 15.5; vec2 id = floor(p / L), m0 = (id + .5) * L; float s0 = sdr(m0, S, rd), al = (S.y - m0.y) / (2. * S.y) + .11 * (1. - min(1., pow(m0.x / S.x, 2.)));
    float fr = exp(-pow((al - pr * 1.5 + .22) / .2, 2.)) * exp(-max(s0, 0.) / (S.x * .3)) * smoothstep(0., .12, pr) * (1. - smoothstep(.86, 1., pr));
    float f = clamp(fr * .85 * (.55 + .45 * sorte(id + 3.)), 0., 1.), r = L * (.08 + .34 * f); c = mix(c, mix(mix(cb, vec3(1.), .3 * f), cb, cl), smoothstep(r + .7, r - .7, length(p - m0)) * smoothstep(.02, .5, f) * .9); }
  if (sd < 2. && v > .001) {
    vec2 n = normalize(vec2(sdr(p + vec2(1., 0.), S, rd) - sdr(p - vec2(1., 0.), S, rd), sdr(p + vec2(0., 1.), S, rd) - sdr(p - vec2(0., 1.), S, rd)) + 1e-4); float f = max(-sd, 0.), b = 1. - smoothstep(0., 24., f); b *= b;
    vec2 r = C + p * .95 + vec2(a.y, -a.x) * 46., k = n * b; vec3 g = vec3(vidro(r - k * 60.).r, vidro(r - k * 52.).g, vidro(r - k * 43.).b);
    vec2 lz = normalize(vec2(-.5 + a.y * 2.4, -.86 - a.x * 2.4)); float fc = dot(n, lz), es = 1. - dot(g, vec3(.3, .59, .11));
    g += b * (fc * .13 - .035 * cl); // a beirada tem espessura: um lado pega luz, o outro escurece
    float l = smoothstep(1.3, .2, abs(f - 5.2)); g += l * (fc * .5 + .1) * .11 * (es * .8 + .2);
    float dg = dot(p / S.y, vec2(.5, .87)), h1 = exp(-pow((dg - a.y * 2.2 - a.x * 1.6 + .34) / .13, 2.)), h2 = exp(-pow((dg - a.y * 2.2 - a.x * 1.6 + .02) / .045, 2.)); g += (h1 * .1 + h2 * .06) * (es * .9 + .1); // reflexo de vidro
    if (sk > .001) { // as bolinhas: nascem miúdas, pegam a cor do cartão e crescem até se juntar; a frente sobe em curva, como a onda
      float L = S.x / 15.5; vec2 id = floor(p / L), m0 = (id + .5) * L; float so = sorte(id + 7.), al = (S.y - m0.y) / (2. * S.y) + .16 * (1. - pow(m0.x / S.x, 2.)) - .05 + (so - .5) * .13;
      float nasce = clamp(sk * 1.9 - al * .9, 0., 1.), q1 = clamp((pr * 1.72 - al) / .6, 0., 1.), cresce = smoothstep(.3, 1., q1), pega = smoothstep(0., .3, q1);
      float r = L * (.1 * nasce + .22 * pega + .05 * sin(q1 * 3.14) + .46 * cresce); vec2 h = vec2(L * .25, 0.); vec3 k0 = (cor(m0 + h) + cor(m0 - h) + cor(m0 + h.yx) + cor(m0 - h.yx)) * .25;
      vec3 kc = mix(mix(cb, vec3(1.), .25), cb * .9, cl), ki = mix(kc, mix(k0, cor(p), smoothstep(.62, .98, q1)), pega) + .2 * sin(min(q1 * 2.2, 1.) * 3.14) * (1. - cresce);
      g = mix(g, ki, max(smoothstep(r + .7, r - .7, length(p - m0)) * (.34 + .66 * pega), smoothstep(.9, 1., q1))); }
    float ar = smoothstep(1.9, .5, abs(f - .8)), bo = 0.; if (m > .002) { float e = elipse(C + p); bo = smoothstep(.86, 1., e) * (1. - smoothstep(1.55, 1.75, e)) * m; }
    vec3 fio = mix(mix(vec3(.17), vec3(.55), .5 + .5 * fc), mix(vec3(.2), vec3(.84), .5 + .5 * fc), cl); fio = mix(fio, mix(cb, vec3(1.), .35), bo * (.35 + .4 * max(fc, 0.))); g = mix(g, fio, ar * .92);
    c = mix(c, g, smoothstep(px, -px, sd) * v);
  }
  gl_FragColor = vec4(c + (sorte(gl_FragCoord.xy + fract(T)) - .5) / 170., 1.);
}`;
const cnvFace = (i) => `<span class="cnv-n${i[5] ? '' : ' nome'}">${i[5] ? instIcone(i[0]) : `<b translate="no">${esc(i[1])}</b>`}</span><small class="cnv-e">Cartão novo</small><span class="cnv-q" translate="no">${esc(String(S.profile.nome || '').slice(0, 22))}</span><span class="cnv-m">${CC_BAND[basCcEstilo(i[0]).b] || ''}</span>`;
// o cartão novo nasce em Luz viva com o relevo da marca (pedido do Nathan), a não ser que a pessoa já tenha escolhido outro visual para ele
const cnvSt = (k) => { const st = basCcEstilo(k); return ((S.profile.cartaoEstilo || {})[k] || {}).mt ? st : Object.assign(st, { mt: 'luz', a: 'simbolo' }); };
const cnvReal = (k) => `<span class="ccr-frente" ${ccrAttr(cnvSt(k), 'c')}></span>`;
const cnvBotoes = (k) => `<div class="cnv-fim"><button type="button" class="cnv-ok" data-act="bas-voltar">Continuar</button><button type="button" class="cnv-pz" data-act="bas-abrir" data-t="cartao-estilo" data-id="${esc(k)}">Personalizar</button></div>`;
const cnvNome = (k) => { const st = cnvSt(k); return `${esc(instDe(k)[1])} · ${esc(CCR_MAT.find((x) => x[0] === st.mt)[1])}`; };
function basTelaCartaoNovo() {
  const t = basTopoPilha(), pronto = S.cnvFeito && S.cnvFeito.t === t ? S.cnvFeito.k : '', L = cnvLivres(); if (!L.length && !pronto) return basDet('Novo cartão', basCard(basVazio('Todos os bancos já estão nos seus cartões.')));
  if (!pronto && !L.some((x) => x[0] === S.basCcNovo)) S.basCcNovo = L[0][0]; const i = instDe(pronto || S.basCcNovo);
  return `<div class="cnv${pronto ? ' cria feito' : ''}" data-k="${esc(i[0])}" style="--cb:${cnvCor(i[2])}"><div class="cnv-o" aria-hidden="true"><i></i></div><canvas class="cnv-l" aria-hidden="true"></canvas>
    <header class="cnv-h"><button type="button" class="bas-voltar" data-act="bas-voltar" aria-label="Voltar">${I_VOLTA}</button><b>Novo cartão</b></header>
    <div class="cnv-t"><h1 aria-live="polite" translate="no">${esc(i[1])}</h1><p>Veja num lugar só o que você gasta nele.</p></div><div class="cnv-t cnv-t2"><h1>Seu cartão está pronto</h1><p>${cnvNome(i[0])}</p></div><div class="cnv-t cnv-t3" role="status"><h1>Formando seu cartão</h1><p><b>0</b>%</p></div>
    <div class="cnv-p" aria-hidden="true"${pronto ? ' data-ccr-palco' : ''}><div class="cnv-g"><div class="cnv-c"><div class="cnv-o"><i></i></div><div class="cnv-f">${cnvFace(i)}</div></div><div class="cnv-r">${pronto ? cnvReal(pronto) : ''}</div></div></div><p class="cnv-dica" aria-hidden="true">Passe o dedo no cartão</p>
    <div class="cnv-b" role="group" aria-label="Banco do cartão">${L.map((x) => `<button type="button" data-act="bas-ccn-banco" data-v="${esc(x[0])}" aria-pressed="${x[0] === i[0]}" aria-label="${esc(x[1])}">${instIcone(x[0])}</button>`).join('')}</div>
    <button type="button" class="cnv-ok cnv-add" data-act="bas-ccn-ok" data-id="${esc(i[0])}">Adicionar cartão</button>${cnvBotoes(i[0])}</div>`;
}
const cnvOndas = (w) => w.querySelectorAll('.cnv-o i'), cnvCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const CNV_VOLTA = 5600, cnvMacio = (x) => x * x * (3 - 2 * x);
function cnvLigar() {
  const w = document.querySelector('.cnv'); if (!w || w._lig) return; const q = (s) => w.querySelector(s), c = q('.cnv-c'), g = q('.cnv-g'), cv = q('.cnv-l'), L = luzPano(cv, CNV_FS, { alpha: false }), calmo = cnvCalmo();
  // E: o estado da cena. t0 = começo da onda; o = onde ela está (em alturas de tela); m = força; v = vidro; k = tamanho; sk = bolinhas surgindo, pr = quanto já virou cartão; hl = luz atrás do cartão pronto
  const E1 = w._lig = { t0: performance.now() + 200, o: .6, m: 1, v: 1, hl: 0, k: 1, sk: 0, pr: 0, cb: luzCor(cnvCor(instDe(w.dataset.k)[2])), cria: 0 }; E1.alvo = E1.cb; if (w.classList.contains('feito')) { E1.v = E1.m = 0; E1.hl = 1; }
  const leva = (k) => { const a = g.animate(k, { duration: 4000, fill: 'both' }); a.pause(); return a; }, gx = leva([{ rotate: 'x -40deg' }, { rotate: 'x 40deg' }]), gy = leva([{ transform: 'rotateY(-40deg)' }, { transform: 'rotateY(40deg)' }]), gk = leva([{ scale: '.8' }, { scale: '1.2' }]);
  const mede = () => { let x = c.offsetLeft, y = c.offsetTop, p = c.offsetParent; while (p && p !== w) { x += p.offsetLeft; y += p.offsetTop; p = p.offsetParent; } E1.C = [x + c.offsetWidth / 2, y + c.offsetHeight / 2]; E1.S = [c.offsetWidth / 2, c.offsetHeight / 2];
    for (const [k, v] of [['--ox', -x], ['--oy', -y], ['--tl', w.clientWidth], ['--ta', w.clientHeight]]) w.style.setProperty(k, v + 'px'); if (L) L.mede(w.clientWidth, w.clientHeight); };
  const ob = new ResizeObserver(mede); ob.observe(w); mede(); q('.cnv-b [aria-pressed="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  // inclinar: o dedo manda; solto, ele volta e respira devagar
  let dedo = null, ax = 0, ay = 0, vx = 0, vy = 0, ult = performance.now(); const pc = q('.cnv-p');
  pc.addEventListener('pointerdown', (e) => { dedo = [e.clientX, e.clientY]; if (w.classList.contains('feito')) w.classList.add('mexeu'); try { pc.setPointerCapture(e.pointerId); } catch (x) { /* solto antes */ } basVibraSeguro(5); });
  pc.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !e.buttons) { const r = c.getBoundingClientRect(); E1.alvoG = [-(e.clientY - r.top - r.height / 2) / r.height * .3, (e.clientX - r.left - r.width / 2) / r.width * .3]; } else if (dedo) E1.alvoG = [-(e.clientY - dedo[1]) / 320, (e.clientX - dedo[0]) / 300]; });
  const larga = () => { dedo = null; E1.alvoG = null; }; ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => pc.addEventListener(n, larga));
  const quadro = () => { if (!w.isConnected) { ob.disconnect(); if (L) L.fim(); return; } requestAnimationFrame(quadro); const t = performance.now(), dt = Math.min(.04, (t - ult) / 1e3), T = t / 1e3 % 900; ult = t; if (!w.clientWidth) return;
    const mx = w.classList.contains('feito') ? .6 : .3, lim = (x) => mx * Math.tanh(x / mx), /* pronto, ele inclina mais; perto do limite, resiste */ G = E1.alvoG ? [lim(E1.alvoG[0]), lim(E1.alvoG[1])] : calmo ? [0, 0] : [Math.sin(T * .8) * .035, Math.sin(T * .57 + 1) * .075], K = E1.alvoG ? 150 : 60, M = E1.alvoG ? 20 : 9;
    vx += ((G[0] - ax) * K - vx * M) * dt; vy += ((G[1] - ay) * K - vy * M) * dt; ax += vx * dt; ay += vy * dt; const gr = 180 / Math.PI; gx.currentTime = (ax * gr + 40) * 50; gy.currentTime = (ay * gr + 40) * 50; gk.currentTime = (E1.k - .8) * 1e4;
    if (!E1.cria && !calmo) { const f = ((t - E1.t0) % CNV_VOLTA + CNV_VOLTA) % CNV_VOLTA / CNV_VOLTA, x = Math.min(1, f / .8); E1.o = t < E1.t0 ? .6 : .56 - 2.06 * (x * .45 + cnvMacio(x) * .55); } else if (!E1.cria) E1.o = -.34;
    if (!E1.foto && E1.im && L) { L.foto(E1.im); E1.foto = true; }
    E1.cb = E1.cb.map((x, n) => x + (E1.alvo[n] - x) * Math.min(1, dt * 9));
    const ep = (E1.C[1] + E1.S[1] * .66 - E1.o * w.clientHeight) / (.8 * w.clientHeight), es = E1.m > .5 && ep > 1.03 && ep < 1.5; if (es !== E1.es) { E1.es = es; q('.cnv-f').classList.toggle('esc', es); }
    if (L) w.classList.toggle('gl', L.pinta({ C: E1.C, S: [E1.S[0] * E1.k, E1.S[1] * E1.k], a: [ax, ay], rd: E1.S[0] * E1.k * .1952, o: E1.o * w.clientHeight, m: E1.m, sk: E1.sk, pr: E1.pr, v: E1.v, hl: E1.hl, cl: document.documentElement.dataset.theme === 'light' ? 1 : 0, T, cb: E1.cb })); };
  requestAnimationFrame(quadro); cnvGuarda(w); if (w.classList.contains('feito')) ccrViva();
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
// do vidro ao cartão de verdade, sem trocar de tela: as bolinhas surgem, pegam cor e crescem; tocar apressa
function cnvCria(k) {
  const w = document.querySelector('.cnv'); if (!instDe(k) || !w || w._lig.cria) return; const E1 = w._lig, q = (s) => w.querySelector(s), r = q('.cnv-r'), c = q('.cnv-c'), num = q('.cnv-t3 b'), st = cnvSt(k); E1.cria = 1; E1.alvoG = null; clearTimeout(w._g);
  instMinhaAlternar(k, true); S.profile.cartaoEstilo = Object.assign({}, S.profile.cartaoEstilo, { [k]: Object.assign({}, (S.profile.cartaoEstilo || {})[k], { mt: st.mt, c: st.c, a: st.a }) }); touch('profile'); S.basCcNovo = null; S.cnvFeito = { k, t: basTopoPilha() };
  r.innerHTML = cnvReal(k); const qi = ccrChave(st, 'i'), qc = ccrChave(st, 'c'); if (!CCR.img.get(qi)) ccrPede(qi, st, 'i'); w.classList.add('cria'); basSom('encaixa'); basVibraSeguro(12);
  const fim = () => { w.classList.remove('forma'); w.classList.add('feito'); q('.cnv-p').setAttribute('data-ccr-palco', ''); q('.cnv-fim button').focus({ preventScroll: true }); };
  if (cnvCalmo()) { E1.v = E1.m = 0; E1.hl = 1; basRetorno('ok'); fim(); return ccrViva(); }
  const esc0 = c.offsetHeight / r.offsetWidth, m0 = E1.m, pos = (x, a, b) => cnvMacio(Math.max(0, Math.min(1, (x - a) / (b - a)))), FIM = 3500; w.classList.add('forma'); r.style.transform = `rotate(90deg) scale(${esc0})`;
  let t = 0, ult = performance.now(), espera = 0, vel = 1, som = 0, virou = false, pediu = false; const apressa = () => { vel = 2.4; }; w.addEventListener('pointerdown', apressa);
  const passo = () => { if (!w.isConnected) return; const ag = performance.now(), dt = Math.min(160, ag - ult) * vel; ult = ag; const u = CCR.img.get(qc);
    if (u && !pediu) { pediu = true; const im = new Image(); im.onload = () => { E1.im = im; }; im.src = u; }
    if (t < 900 || E1.foto || espera > 5000 || !w.classList.contains('gl')) t += dt; else espera += dt; // as bolinhas precisam das cores do cartão, que é pintado em segundo plano
    E1.m = m0 * (1 - pos(t, 0, 420)); c.style.opacity = 1 - pos(t, 100, 480); E1.k = 1 + .07 * pos(t, 100, 1400) - .07 * pos(t, FIM, FIM + 800); E1.sk = pos(t, 250, 1250); E1.hl = pos(t, 700, FIM);
    const x = Math.max(0, Math.min(1, (t - 900) / (FIM - 950))); E1.pr = x < .5 ? 1.7 * x * x + .15 * x : 1 - (1 - x) * (1 - x) * 1.7 - .15 * (1 - x); if (!E1.foto && t > 900) { E1.sk = 0; r.style.opacity = pos(t, 900, 1700); E1.v = 1 - pos(t, 900, 1700); }
    const n = Math.round(100 * pos(t, 500, FIM)); if (num.textContent !== String(n)) num.textContent = n; const sn = Math.floor(E1.pr * 11); if (sn > som) { som = sn; basSom('bolha', 0, { h: E1.pr }); if (window.basHaptico2) basHaptico2('leve'); }
    if (t > FIM) { r.style.opacity = 1; E1.v = 0; if (!virou) { virou = true; vel = 1; w.removeEventListener('pointerdown', apressa); basRetorno('ok'); fim(); r.animate(Array.from({ length: 25 }, (_, n) => { const e = cnvMacio(cnvMacio(n / 24) * .55 + n / 24 * .45); return { transform: `rotate(${90 * (1 - e)}deg) scale(${esc0 + (1 - esc0) * e - .2 * Math.sin(e * Math.PI)})` }; }), { duration: 950, fill: 'forwards' }); /* deita num movimento só, encolhendo no meio para caber na tela */ } }
    if (t < FIM + 1200) requestAnimationFrame(passo); else { r.style.transform = r.style.opacity = ''; r.getAnimations().forEach((y) => y.cancel()); ccrViva(); } }; // assentou: a luz passa a ser viva
  requestAnimationFrame(passo);
}
