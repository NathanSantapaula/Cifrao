/* Segurar para confirmar (31/12/2026, fiel ao vídeo que o Nathan mandou): apagar alguma coisa ou sair da conta abre uma caixinha,
   e só vale segurando o botão até a luz encher. Soltou antes, a luz volta e nada acontece.
   segurar({ ic, t, sub, seg, fim, tom, fn })  a caixinha inteira; tom 'prata' (branco e cinza) para o que não apaga nada
   sgrBt(seg, fim) + sgrLiga(botao, fn, op)  só o botão, para quem já tem a própria folha (sair, recomeçar do zero, família)
   Leitor de tela e controle por voz mandam um clique sem o dedo: aí o botão enche sozinho. */
'use strict';
const SGR_MS = 1900; // o tempo do vídeo
// o botão em luz (WebGL): a frente tem corpo e ondula, o miolo corre, a beirada esquenta e a luz vaza para a folha
const SGR_FS = `uniform vec2 B; uniform float p, t, on, ok, cl; uniform vec3 F, G1, G2, L1, L2, L3, K1, K2;
void main() {
  vec2 q = vec2(gl_FragCoord.x / D - R.x * .5, R.y * .5 - gl_FragCoord.y / D), h = B * .5; float sd = sdr(q, h, h.y), y = q.y / h.y;
  float X = mix(-h.x - 26., h.x + 30., p) - y * y * h.y * .42 + sin(q.y * .11 + t * 4.6) * 1.8 * on + sin(q.y * .19 - t * 7.1) * 1.1 * on, d = X - q.x;
  float tem = smoothstep(0., .03, p), corpo = smoothstep(-13., 17., d) * tem, dentro = smoothstep(.7, -.7, sd), fundo = -sd;
  vec3 c = F; float v = sin(t * .9) * .03;
  float g1 = exp(-pow((q.x / B.x + .15 + v) / .2, 2.) - pow((q.y - h.y) / (h.y * (.82 + .12 * on)), 2.)), g2 = exp(-pow((q.x / B.x - .12 + v) / .21, 2.) - pow((q.y - h.y) / (h.y * (.78 + .12 * on)), 2.));
  c = mix(c, G1, g1 * .86); c = mix(c, G2, g2 * .86);
  float n = nuvem(vec2(q.x * .021 - t * 1.25, q.y * .05 + t * .18)), n2 = nuvem(vec2(q.x * .045 - t * 2.1, q.y * .035 - t * .3));
  float miolo = smoothstep(2., 58., d) * smoothstep(-2., h.y * .62, fundo);
  vec3 luz = mix(L3, L2, smoothstep(.05, .5, miolo + n * .22)); luz = mix(luz, L1, smoothstep(.4, 1.1, miolo * (.76 + .3 * n)) * .92);
  luz += (n2 - .5) * .035 * cl; luz = mix(luz, L3, exp(-pow((d - 9.) / 9., 2.)) * .55 * (1. - ok));
  luz = mix(luz, mix(F, L3, .55), (1. - smoothstep(0., 13., fundo)) * .5 * (1. - ok));
  c = mix(c, luz, corpo);
  vec3 K = mix(K1, K2, smoothstep(.55, 1.5, length(vec2(q.x / h.x, (q.y - h.y * .7) / (h.y * 2.2))))); float aberto = smoothstep(0., 1., ok * 1.5 - abs(q.x) / B.x);
  c = mix(c, K, aberto); c += exp(-pow((q.x / h.x + 1.5 - ok * 3.4) / .2, 2.)) * .22 * (1. - cl) * ok;
  float aro = smoothstep(1.3, .2, abs(sd + .6)); c = mix(c, mix(vec3(cl), L1, .35 + .5 * corpo), aro * (.1 + .32 * corpo) * (1. - ok));
  // a luz que sai do botão: acompanha a frente, respira e dá um pulso quando enche
  float fora = max(sd, 0.), perto = smoothstep(-34., 26., d) * tem, pul = ok * (1. - ok) * 4.;
  float brilho = exp(-fora / (9. + 5. * on + 12. * pul)) * perto * (.15 + .07 * on + .03 * sin(t * 5.) * on) + exp(-length(q - vec2(min(X, h.x), 0.)) / 24.) * .2 * on * tem;
  brilho = mix(brilho, exp(-fora / 15.) * .1, ok) + exp(-fora / 18.) * .34 * pul;
  float s = 0.; for (int i = 0; i < 16; i++) { float k = float(i), vd = fract(t * (.55 + .5 * sorte(vec2(k, 3.))) + sorte(vec2(k, 9.))), an = (sorte(vec2(k, floor(t * .55 + k))) - .5) * 2.4;
    vec2 a = vec2(X + 2. + cos(an) * vd * 56., (sorte(vec2(k, 1.)) - .5) * B.y * .7 + sin(an) * vd * 40.); s += smoothstep(1.25, .1, length(q - a)) * (1. - vd) * smoothstep(0., .12, vd); }
  s *= on * tem * (1. - ok) * (1. - corpo);
  vec3 cb = mix(L3, L2, .3); float af = clamp(brilho, 0., 1.) * (1. - dentro) * smoothstep(0., 34., R.y * .5 - abs(q.y)) * smoothstep(0., 34., R.x * .5 - abs(q.x));
  vec3 cor = c * dentro + cb * af; float al = dentro + af; cor = mix(cor, mix(L2, L3, 1. - cl), s); al = max(al, s);
  gl_FragColor = vec4(cor + (sorte(gl_FragCoord.xy) - .5) / 200. * al, al);
}`;
const SGR_TOM = { // [fundo, luz do pé 1 e 2, miolo, meio, beirada, cheio, canto do cheio]
  noite: ['#1D1B1D', '#C42C55', '#CF2B27', '#FFE9F0', '#FFB0BE', '#FF6F7C', '#FFFFFF', '#FFD3DB'], dia: ['#F2F1F3', '#FF9DB2', '#FF9A90', '#FF2C42', '#FF4759', '#FF8B95', '#F0283C', '#FF5C6B'],
  // prata: o que não apaga nada (sair, desconectar, restaurar). Vermelho é só para apagar
  noitePrata: ['#1E1E21', '#50545F', '#5D616B', '#FFFFFF', '#DFE2EA', '#9AA0AF', '#FFFFFF', '#D9DCE5'], diaPrata: ['#DADCE3', '#F4F5F8', '#EDEEF2', '#FFFFFF', '#FAFAFC', '#A9AFBE', '#ECEEF3', '#D3D7E1'] };
const SGR_M = 46; // quanto o canvas passa do botão, para a luz vazar
const sgrBt = (seg, fim, attrs, tom) => `<button type="button" class="sgr-b${tom ? ' ' + tom : ''}" data-glass-skip aria-label="${esc(seg)}"${attrs || ''}><span class="sgr-v" aria-hidden="true"><i class="sgr-g"></i><i class="sgr-l"></i><i class="sgr-r"></i><i class="sgr-w"></i></span><canvas class="sgr-c" aria-hidden="true"></canvas><span class="sgr-p" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
  <span class="sgr-t" aria-hidden="true"><b>${esc(seg)}</b><b>Continue segurando…</b><b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.6l4.6 4.5L19 7.2" stroke-dasharray="22"/></svg><span>${esc(fim)}</span></b></span><span class="sgr-t sgr-t2" aria-hidden="true"><b>Continue segurando…</b></span></button>`;
function sgrLiga(b, fn, op) {
  const o = op || {}, q = (s) => b.querySelector(s), som = (n, x) => { if (typeof basSom === 'function') basSom(n, 0, x); }, vib = (n) => { if (window.basHaptico2) basHaptico2(n); };
  const f = b.closest('.sgr-f'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, leva = (el, k) => { const a = el.animate(k, { duration: SGR_MS, fill: 'both' }); a.pause(); return a; };
  const anda = [q('.sgr-l'), q('.sgr-p')].map((el) => leva(el, [{ transform: 'translateX(-103%)', opacity: 0 }, { opacity: 1, offset: .07 }, { transform: 'none', opacity: 1 }])), A = anda[0], tampa = f && f.querySelector('.sgr-ic .tampa');
  anda.push(leva(q('.sgr-t2'), [{ clipPath: 'inset(0 calc(100% + 26px) 0 0)' }, { clipPath: 'inset(0 -30px 0 0)' }]));
  if (f) anda.push(leva(f.querySelector('.sgr-au'), [{ opacity: 0 }, { opacity: 1 }]));
  if (tampa && !calmo) { anda.push(leva(tampa, [{ transform: 'none' }, { transform: 'translate(.6px, -1.6px) rotate(13deg)', offset: .35 }, { transform: 'translate(1.4px, -3px) rotate(27deg)' }]));
    anda.push(leva(tampa.ownerSVGElement, [0, 0, 0, 0, 0, -1.5, 1.5, -2, 2, -2.6, 2.6, -3, 3, -3, 0].map((x) => ({ transform: `rotate(${x}deg)` })))); } // perto do fim ela treme
  const cv = q('.sgr-c'), L = luzPano(cv, SGR_FS), tom = (SGR_TOM[(document.documentElement.dataset.theme === 'light' ? 'dia' : 'noite') + (b.classList.contains('prata') ? 'Prata' : '')]).map(luzCor); let fOn = 0, tOk = 0, t0 = performance.now();
  const luz = () => { if (!b.isConnected || !L) { if (L) L.fim(); return; } requestAnimationFrame(luz); const w = b.offsetWidth, h = b.offsetHeight, t = performance.now(); if (!w) return; L.mede(w + 2 * SGR_M, h + 2 * SGR_M); fOn += ((on ? 1 : 0) - fOn) * .16;
    const [F, G1, G2, L1, L2, L3, K1, K2] = tom, x = tOk ? Math.min(1, (t - tOk) / 620) : 0;
    b.classList.toggle('sgr-gl', L.pinta({ B: [w, h], p: (+A.currentTime || 0) / SGR_MS, t: calmo ? 0 : (t - t0) / 1e3 % 600, on: fOn, ok: 1 - (1 - x) ** 3, cl: F[0] < .5 ? 1 : 0, F, G1, G2, L1, L2, L3, K1, K2 })); };
  requestAnimationFrame(luz);
  let on = false, feito = false, passo = 0, dedo = false, em = 0;
  const vai = (v) => anda.forEach((a) => { a.playbackRate = v; a.play(); });
  const olha = () => { if (!on || !b.isConnected) return; const p = (+A.currentTime || 0) / SGR_MS, k = Math.floor(p * 9);
    if (k > passo) { som('dente', { h: p }); vib('leve'); } passo = k; requestAnimationFrame(olha); };
  const comeca = (v) => { if (on || feito || b.disabled) return; on = true; em = performance.now(); passo = 0; b.classList.add('sgr-on'); vib('leve'); if (o.ao) o.ao(true); vai(v || 1); requestAnimationFrame(olha); };
  const solta = () => { if (!on || feito) return; on = false; b.classList.remove('sgr-on'); if (o.ao) o.ao(false); const t = +A.currentTime || 0; vai(-Math.max(.4, t / (140 + 200 * t / SGR_MS)));
    if (performance.now() - em < 260) q('.sgr-t').animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }); }; // tocou em vez de segurar
  A.onfinish = () => { if (!on || feito || A.playbackRate < 0) return; feito = true; on = false; tOk = performance.now(); b.classList.add('sgr-ok'); b.classList.remove('sgr-on'); if (f) f.classList.add('sgr-foi');
    if (tampa && !calmo) { anda.forEach((a) => { if (a.effect.target === tampa || a.effect.target === tampa.ownerSVGElement) a.cancel(); }); tampa.animate([{ transform: 'translate(1.4px, -3px) rotate(27deg)' }, { transform: 'none' }], { duration: 170, easing: 'cubic-bezier(.6, 0, 1, .7)' }); tampa.ownerSVGElement.animate([{ transform: 'none' }, { transform: 'scale(1.1, .86)', offset: .4 }, { transform: 'scale(.96, 1.05)', offset: .7 }, { transform: 'none' }], { duration: 420, delay: 130, easing: 'ease-out' }); } /* a tampa bate */ vib('sucesso'); setTimeout(fn, 800); };
  b.addEventListener('pointerdown', (e) => { if (e.button) return; dedo = true; try { b.setPointerCapture(e.pointerId); } catch (x) { /* ponteiro já solto */ } comeca(); });
  b.addEventListener('pointermove', (e) => { if (!on) return; const r = b.getBoundingClientRect(), f = 48; if (e.clientX < r.left - f || e.clientX > r.right + f || e.clientY < r.top - f || e.clientY > r.bottom + f) solta(); });
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach((n) => b.addEventListener(n, solta));
  b.addEventListener('contextmenu', (e) => e.preventDefault()); // segurar no Android abre o menu da página
  const tecla = (e) => e.key === ' ' || e.key === 'Enter';
  b.addEventListener('keydown', (e) => { if (tecla(e)) { e.preventDefault(); if (!e.repeat) comeca(); } }); b.addEventListener('keyup', (e) => { if (tecla(e)) { e.preventDefault(); solta(); } });
  b.addEventListener('click', (e) => { e.stopPropagation(); if (!dedo) comeca(4); dedo = false; });
}
function segurar(o) {
  document.querySelector('.sgr')?.remove(); const d = document.createElement('dialog'); d.id = 'sgr'; d.className = `sgr${o.tom ? ' ' + o.tom : ''}`; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-labelledby', 'sgr-t'); d.setAttribute('aria-describedby', 'sgr-d');
  d.innerHTML = `<div class="sgr-f" tabindex="-1" autofocus><i class="sgr-au" aria-hidden="true"></i><i class="sgr-alca" aria-hidden="true"></i><span class="sgr-ic" aria-hidden="true">${o.ic || icn('lixo').replace('<path fill-opacity', '<path class="tampa" fill-opacity')}</span><h2 id="sgr-t">${esc(o.t)}</h2><p id="sgr-d">${esc(o.sub || 'Não dá para desfazer.')}</p>${sgrBt(o.seg || 'Segure para apagar', o.fim || 'Apagado', '', o.tom)}<button type="button" class="sgr-n" data-glass-skip>Cancelar</button></div>`;
  document.body.append(d); d.showModal(); if (typeof basSom === 'function') basSom('abre'); requestAnimationFrame(() => d.classList.add('on'));
  const f = d.querySelector('.sgr-f'); let foi = false;
  const fecha = (dep) => { if (foi) return; foi = true; removeEventListener('popstate', volta); f.style.transform = ''; d.classList.remove('on'); setTimeout(() => { d.close(); d.remove(); if (dep) dep(); }, 320); }, volta = () => fecha();
  addEventListener('popstate', volta); d.addEventListener('cancel', (e) => { e.preventDefault(); fecha(); });
  sgrLiga(d.querySelector('.sgr-b'), () => fecha(o.fn));
  d.addEventListener('click', (e) => { e.stopPropagation(); if (e.target === d || e.target.closest('.sgr-n')) fecha(); });
  // puxar a caixinha para baixo também cancela
  let y0 = null, dy = 0; f.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || foi) return; y0 = e.clientY; dy = 0; f.setPointerCapture(e.pointerId); f.style.transition = 'none'; });
  f.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = e.clientY - y0; f.style.transform = `translateY(${dy > 0 ? dy : dy * .12}px)`; });
  const larga = () => { if (y0 == null) return; y0 = null; f.style.transition = ''; if (dy > 80) fecha(); else f.style.transform = ''; }; f.addEventListener('pointerup', larga); f.addEventListener('pointercancel', larga);
}
