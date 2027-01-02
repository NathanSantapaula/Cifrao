/* O tanque do dia: quanto cabe hoje no limite do mês, com o Cifrão boiando (pedido do Nathan, 01/01/2027).
   A conta é E.hojeCabe (testada): o que resta do mês dividido pelos dias que faltam. Gastou, a água baixa; o que não sai hoje aumenta a parte dos próximos dias.
   Sem página própria: é um widget do Início ("Para gastar hoje"), um cartão na conversa (VV.tanque) e a cena da Ilha Dinâmica quando um gasto entra.
   A mesma conta aparece fora do app: na ilha, a cada compra com Apple Pay, e no widget da tela inicial do iPhone (CifraoHoje, em CifraoIlha.swift). */
const NOI_FS = `uniform float T, niv, sac; uniform vec3 c1, c2;
float ond(float x, float i) { return sin(x * .026 * (1. + i * .35) + T * (1.7 + i * .8) + i * 2.1) * .6 + sin(x * .058 + T * (-2.3 + i * .6) + i) * .4; }
void main() { vec2 p = gl_FragCoord.xy / D; vec4 o = vec4(0.); vec3 fundo = mix(c2 * .32, vec3(.008, .02, .12), .35);
  for (int i = 0; i < 2; i++) { float f = float(i), h = niv + 7. - f * 7. + ond(p.x, f * 1.7) * (2.6 + sac * 10.) + sac * 9. * sin(p.x * .017 + T * 7. + f), d = h - p.y, m = smoothstep(-.6, .6, d * D * .6);
    vec3 k = mix(c1, c2, smoothstep(0., 62., d)); k = mix(k, fundo, smoothstep(50., max(150., niv * 1.05), d) * .8);
    float luz = pow(.5 + .5 * sin(p.x * .05 + d * .035 + sin(d * .06 - T * .8) * 1.4 + T * .5), 9.) * exp(-d * .028); k += c1 * luz * .34 * f;
    float beira = exp(-abs(d - .8) * .95); k = mix(k, vec3(1.), beira * (.22 + .6 * f)); float a = m * mix(.5, mix(.66, .95, smoothstep(4., 60., d)), f); o = vec4(k * a, a) + o * (1. - a); }
  for (int i = 0; i < 9; i++) { float f = float(i), v = fract(sorte(vec2(f, 3.)) + T * (.1 + .09 * sorte(vec2(f, 7.)))), r = 1.3 + 2.6 * sorte(vec2(f, 9.)); vec2 q = p - vec2(R.x * (.06 + .88 * sorte(vec2(f, 1.))) + sin(T * 1.3 + f * 2.) * 5., v * niv); float d = length(q) - r;
    o.rgb += c1 * (smoothstep(.8, -.2, abs(d)) * .5 + smoothstep(1., -r, d) * .14) * smoothstep(1., .82, v) * (.35 + sac); }
  gl_FragColor = o; }`;
const noiCorDe = (cx, n) => { const s = document.createElement('i'); s.style.color = `var(${n}, #1428f5)`; cx.append(s); const c = getComputedStyle(s).color, v = (c.match(/-?[\d.]+(e-?\d+)?/g) || []).slice(0, 3).map(Number); s.remove(); return /^color/.test(c) ? v : v.map((x) => x / 255); }; // color-mix chega como color(srgb ...)
/* o tanque: cx = .noi-t (com .noi-c, o Cifrão). k = nível de 0 a 1. Devolve { vai(k) }; para sozinho quando sai da tela */
function noiTanque(cx, k, anda) {
  const w = cx.clientWidth, h = cx.clientHeight, cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cx.append(cv);
  const L = luzPano(cv, NOI_FS), c = cx.querySelector('.noi-c'), lado = c.offsetWidth, topo = Math.min(h - lado * .86, +cx.dataset.topo || h), chao = lado * .2, c1 = noiCorDe(cx, '--bas-tom-1').map((x) => x + (1 - x) * .06), c2 = noiCorDe(cx, '--bas-tom-2'), calmo = chegaCalmo(), bal = cx.dataset.topo ? .45 : 1; // no widget a onda é mais baixa, para não passar pelo texto
  let vista = true, par = 0, n = k, alvo = k, v = 0, sac = calmo ? 0 : .5, t0 = performance.now(), T = 0; if (L) L.mede(w, h); else cv.style.background = 'linear-gradient(180deg, var(--bas-tom-1), var(--bas-tom-2) 40%)';
  const poe = () => { const y = chao + n * (topo - chao), s = calmo ? 0 : 1; if (L) L.pinta({ T, niv: y, sac: sac * bal, c1, c2 }); else cv.style.transform = `translateY(${h - y}px)`;
    c.style.transform = `translateY(${(h - y - lado * .7 + Math.sin(T * 1.9) * (1.6 + sac * 5) * s).toFixed(2)}px) rotate(${((Math.sin(T * 1.3) * 3.4 + Math.sin(T * 5.2) * sac * 11) * s).toFixed(2)}deg)`; if (anda) anda(h - y); };
  const q = (t) => { if (!cx.isConnected) { if (L) L.fim(); return; } const dt = Math.min(.033, (t - t0) / 1000); t0 = t; T += calmo ? 0 : dt;
    if (calmo) n = alvo; else { v += ((alvo - n) * 46 - v * 8.4) * dt; n += v * dt; sac = Math.min(1.15, sac * Math.exp(-dt * 1.5) + Math.abs(v) * dt * 2.1); } S.noiK = n; par ^= 1; if (vista && !document.hidden && (par || Math.abs(v) > .02 || sac > .2)) poe(); requestAnimationFrame(q); }; new IntersectionObserver((e) => { vista = e[e.length - 1].isIntersecting; }).observe(cx); cx.classList.add('lig');
  poe(); requestAnimationFrame(q); return { vai(x) { alvo = Math.max(0, Math.min(1, x)); } };
}
const NOI_CIF = '<span class="noi-c"><span class="cifrao" data-sem-mimo data-sem-aviso data-frente></span></span>';
const noiSente = (cx, g) => { const c = cx.querySelector('.cifrao'); if (window.Cifrao && c && c.isConnected) Cifrao.expressao(c, g); };

const noiHoje = () => (!S.C || !S.plan || S.year !== NOW_Y ? null : E.hojeCabe(S.C, { ano: NOW_Y, mes: NOW_M, dia: new Date().getDate() }, hojeISO(), S.plan.lancamentos, capLista()));
const noiV = (H) => (H.resta < 0 ? `Passou ${brl0(-H.resta)}` : brl0(H.resta));
// a linha de baixo: de onde veio o dia mais folgado, ou como fica amanhã
const noiPe = (H) => (H.passouMes ? 'O limite do mês já acabou' : H.amanha == null ? 'É o último dia do mês' : !(H.gasto > 0) && H.dia - H.normal >= 1 ? `${brl0(H.dia - H.normal)} a mais, do que você economizou` : `Parando aqui, amanhã são ${brl0(H.amanha)}`);
// no fim de cada desenho: liga o tanque que estiver na tela e, quando entra um gasto de hoje, mostra a água baixando na ilha (ou no alto)
let noiT = 0;
function noiSync() {
  clearTimeout(noiT); if (S.screen !== 'app' || !modoBasico()) return; noiLiga(); const H = noiHoje(), dia = hojeISO(); if (!H) return;
  if (document.querySelector('.bas-fe, .bas-lan, .bas-gp, .bas-ok') || window.soCena) { noiT = setTimeout(noiSync, 700); return; } // espera a tela final do gasto sair
  const V = S.noiV && S.noiV.dia === dia ? S.noiV : null; S.noiV = { dia, g: H.gasto, ids: H.itens.map((x) => x.id) }; if (!V || V.g === H.gasto) return; noiRepinta();
  if (H.gasto < V.g || document.querySelector('.vv-tanque')) return; const u = H.itens.filter((x) => !V.ids.includes(x.id)), antes = Object.assign({}, H, { resta: E.r2(H.resta + H.gasto - V.g) });
  if (u.length && u.every((x) => ilfMostrou(x.id))) return; /* o papel desse gasto já disse quanto cabe hoje (ilha-papel.js) */
  ilhaPalco({ classe: 'ilp-no', peso: 3, alt: 112, dur: 5200, som: H.resta < 0 ? 'serio' : 'gasto', ir: () => { S.basIaAba = 'conversa'; S.iaComecou = true; if (!document.querySelector('.bas-iax-log')) basAbrir('ia'); setTimeout(iaEnviar, 500, 'Quanto posso gastar hoje?'); },
    html: `<span class="noi-t">${NOI_CIF}</span><span class="ilp-tx"><small>${u.length === 1 ? `${esc(u[0].nome)}, ${brl0(u[0].valor)}` : 'Para gastar hoje'}</small><b>${noiV(antes)}</b><small>${H.resta < 0 ? 'do que cabia hoje' : 'ainda cabem hoje'}</small></span>`,
    entrou: (el) => { const cx = el.querySelector('.noi-t'), q = noiTanque(cx, E.nivelDia(antes)); setTimeout(() => { q.vai(H.k); numRola(el.querySelector('b'), noiV(H)); noiSente(cx, H.resta < 0 ? 'nao' : 'surpreso'); }, 1000); if (H.resta >= 0) setTimeout(noiSente, 2900, cx, 'wink'); } });
}

/* ---------- na conversa: uma das formas de "quanto posso gastar hoje?" ---------- */
VV.tanque = {
  nome: 'O tanque de hoje',
  leva(r) { return ['ia_livre_hoje', 'ia_orc_ok'].includes(r.chave) && modoBasico() && noiHoje() ? {} : null; },
  html(m, i) { const H = noiHoje(); return H ? `<section class="vv vv-tanque" data-noi-i="${i}" aria-label="Para gastar hoje"><div class="noi-t" style="--k:${H.k}" data-k="${H.k}">${NOI_CIF}<div class="noi-tx"><small>${H.resta < 0 ? 'Passou do que cabia hoje' : 'Para gastar hoje'}</small><b>${brl0(Math.abs(H.resta))}</b><small>${noiPe(H)}</small></div></div></section>` : ''; },
  conta: () => ({}), segue: () => ['Onde mais gastei?', 'O que eu posso cortar?'],
};
function noiRepinta() { document.querySelectorAll('.vv-tanque').forEach((w) => { const t = document.createElement('template'); t.innerHTML = VV.tanque.html(null, w.dataset.noiI); if (t.content.firstElementChild) w.replaceWith(t.content.firstElementChild); }); noiLiga(); }

/* ---------- widget do Início ---------- */
function noiWd(p, H) { return `<span class="noi-t" data-topo="56" style="--k:${H.k}" data-k="${H.k}">${NOI_CIF}</span>${wdTopo(H.resta < 0 ? 'Passou do dia' : 'Para gastar hoje', brl0(Math.abs(H.resta)), p ? '' : noiPe(H))}`; }
// liga os tanques que estão na tela (o da conversa e o do widget); na galeria, fica o desenho parado em CSS
function noiLiga() { document.querySelectorAll('#view .wd .noi-t:not(.lig), .vv-tanque .noi-t:not(.lig)').forEach((cx) => { const k = +cx.dataset.k; noiTanque(cx, S.noiK == null ? 0 : S.noiK).vai(k); }); }
