/* Sem conexão (01/01/2027, pedido do Nathan; referências: a lanterna do District e as bolinhas do Cosmos). Tudo apaga, o Cifrão vira lâmpada e da
   cabeça dele sai o desenho do Wi-Fi: pontinhos que sobem, se abrem em barrinhas de luz fosca e caem de volta, tentando com uma, com duas, com três.
   O dedo inclina. A internet voltou: as três firmam, ele comemora, e elas se soltam como ondas que acendem o app.
   Recusados pelo Nathan: o cone de luz saindo da cabeça, a luz só girando e o app aparecendo atrás. Desfocar o app de verdade (backdrop-filter)
   travava a cena por segundos: o fundo é pintado.
   Cobre a tela sempre que a internet cai (escolha dele). Com o app já aberto dá para continuar sem conexão: o que a pessoa anota fica na memória
   e flush (core.js) tenta salvar a cada 5 s, então só prometa isso com o app aberto. Aberto sem internet, boot() roda de novo por baixo quando ela volta.
   Quem diz que não há internet é srdRede (pergunta ao Supabase), nunca só o navigator.onLine, que erra.
   Tudo é um shader (SRD_FS, por luzPano): traço chapado e borrado foi recusado ("simples e barato"). As barrinhas são vidro fosco aceso por dentro, com
   volume, claras do lado da cabeça dele; em volta, ar com luz e pontinhos; embaixo, o piso com o reflexo dele. Sem WebGL, só o Cifrão no escuro.
   Cor sempre a do tema (--lz). */
'use strict';
const SRD = { w: null, fora: false, ate: 0, olha: 0 };
const SRD_PAUSA = 3e5; // quem escolheu continuar não é interrompido de novo por 5 min (metrô, elevador)
const srdNuvem = () => Store.mode === 'cloud';
async function srdRede() {
  if (!srdNuvem()) return navigator.onLine !== false; const s = window.FP_CONFIG.supabase;
  try { return await Promise.race([fetch(s.url + '/auth/v1/health', { headers: { apikey: s.anonKey }, cache: 'no-store' }).then(() => true), new Promise((r) => setTimeout(r, 6000, false))]); } catch (e) { return false; }
}
// algo falhou (salvar, entrar) ou o aparelho avisou: confere antes de apagar a tela
async function srdDesconfia() { if (SRD.w || SRD.conf || Date.now() < SRD.ate || document.hidden) return; SRD.conf = true; const ha = await srdRede(); SRD.conf = false; if (!ha) srdAbre(); }

const srdParado = () => S.screen === 'erro' || S.screen === 'boot'; // abriu sem internet: não há para onde continuar
const srdFrase = () => (srdParado() ? 'Assim que a internet voltar, o Cifrão abre sozinho.' : S.screen === 'app' ? 'Pode continuar anotando. Com o app aberto, tudo é salvo quando a internet voltar.' : 'Assim que a internet voltar, você segue de onde parou.');

function srdAbre() {
  if (SRD.w) { srdTexto(SRD.w); return; }
  const w = document.createElement('dialog'); SRD.w = w; w.id = w.className = 'srd'; w.setAttribute('aria-labelledby', 'srd-t'); w.setAttribute('aria-describedby', 'srd-p');
  w.innerHTML = `<canvas class="srd-n" aria-hidden="true"></canvas><div class="srd-b" data-glass-skip><div class="srd-c" data-acesa aria-hidden="true"><span class="cifrao" data-sem-aviso data-frente data-sem-giro></span><canvas class="srd-r"></canvas></div>
    <h2 id="srd-t" tabindex="-1" autofocus aria-live="polite"></h2><p id="srd-p"></p><button type="button" class="srd-ok">Tentar de novo</button><button type="button" class="srd-x">Continuar sem conexão</button></div>`;
  document.body.append(w); srdTexto(w); w.showModal(); basSom('noite'); basVibraSeguro(12);
  w._cena = srdCena(w);
  w.querySelector('.srd-ok').addEventListener('click', () => srdTenta(w, true));
  const segue = () => { SRD.fora = true; SRD.ate = Date.now() + SRD_PAUSA; w._cena.abre().then(() => srdFecha(w)); };
  w.querySelector('.srd-x').addEventListener('click', segue);
  w.addEventListener('cancel', (e) => { e.preventDefault(); if (!srdParado() && !w._foi) segue(); });
  srdVigia();
}
function srdTexto(w) { w.querySelector('h2').textContent = 'Sem conexão'; w.querySelector('p').textContent = srdFrase(); w.querySelector('.srd-x').hidden = srdParado(); }
function srdFecha(w) { w._cena.fim(); if (w.open) w.close(); w.remove(); if (SRD.w === w) SRD.w = null; }

// com a cena aberta, ou com a pessoa seguindo sem internet, pergunta de tempos em tempos se ela voltou
function srdVigia() {
  clearInterval(SRD.olha); SRD.olha = setInterval(srdOlha, 4000);
}
async function srdOlha() {
  if (!SRD.w && !SRD.fora) { clearInterval(SRD.olha); return; } if (document.hidden) return;
  if (SRD.w) { srdTenta(SRD.w); return; }
  if (await srdRede() && SRD.fora) { SRD.fora = false; SRD.ate = 0; clearInterval(SRD.olha); flush().catch(() => {}); syncPilula('A internet voltou', anyBusy() ? 'Salvando o que você anotou.' : ''); }
}
async function srdTenta(w, pediu) {
  if (w._foi || w._vendo) return; w._vendo = true; const b = w.querySelector('.srd-ok');
  if (pediu) { b.disabled = true; b.textContent = 'Procurando'; basSom('toque'); basVibraSeguro(8); }
  const [ha] = await Promise.all([srdRede(), pediu ? w._cena.tenta() : 0]); w._vendo = false; if (w._foi || !w.isConnected) return;
  if (!ha) { if (pediu) { b.disabled = false; b.textContent = 'Tentar de novo'; w.querySelector('h2').textContent = 'Ainda sem sinal'; w._cena.falha(); basVibraSeguro(30); } return; }
  w._foi = true; w.classList.add('achou'); w.querySelector('h2').textContent = 'A internet voltou'; const festa = w._cena.acha();
  const fim = Date.now() + 15000; while (S.screen === 'boot' && Date.now() < fim) await new Promise((r) => setTimeout(r, 200)); // a entrada ainda tentava: espera ela terminar
  if (srdParado()) await boot(); else flush().catch(() => {}); await festa;
  SRD.fora = false; SRD.ate = 0; basSom('dia'); await w._cena.abre(); srdFecha(w);
}

/* ---------- a luz ---------- */
const luzTom = (c) => { const x = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v / 255); }; // qualquer cor do CSS (color-mix também) em 0 a 1
// C = a cabeça dele; F = tamanho do símbolo; RR, AA, VV = raio, abertura e presença de cada barrinha; GG = inclinação; PP = altura; rh = raio da abertura para o app
const SRD_FS = `uniform vec2 C; uniform float F, L, T, luz, ar, rh, h, festa; uniform vec3 K, RR, AA, VV, GG, PP;
vec3 soma = vec3(0.); float cobre = 0.;
void barra(vec2 q, float r, float a, float v, float g, float i, inout vec3 c) {
  if (v < .01) return; float cg = cos(g), sg = sin(g); q = vec2(cg * q.x - sg * q.y, sg * q.x + cg * q.y); float lado = q.x < 0. ? -1. : 1.; vec2 s = vec2(abs(q.x), q.y), e = vec2(sin(a), cos(a));
  vec2 dv = e.y * s.x > e.x * s.y && a < 3.1 ? s - e * r : normalize(s + 1e-4) * (length(s) - r); float d = length(dv), n = d / h; vec2 fora = normalize(s + 1e-4);
  float aceso = v * (.78 + .22 * sin(T * 2.4 - i * 1.1)) + festa * .35; vec3 K2 = mix(K, vec3(1.), .78);
  soma += K * aceso * (.15 * exp(-max(d - h, 0.) / (h * 1.1)) + .12 * exp(-max(d - h, 0.) / (h * 4.5)));
  float m = smoothstep(h + .7, h - .7, d) * v; if (m < .002) return;
  float z = sqrt(max(0., 1. - n * n)); vec3 N = vec3(dv / h, z); float dentro = dot(N, normalize(vec3(-fora, .45)));
  N.x *= lado; float nu = nuvem(q * .021 + vec2(i * 4.7, -T * .22)); // a luz se mexe devagar dentro do vidro
  vec3 le = mix(K, vec3(1.), .36), b = mix(c * .8 + K * .3, le, .30 + .5 * smoothstep(-.9, .7, dentro) + .18 * nu); b = mix(b, K2, clamp(exp(-n * n * 1.7) * (.16 + .5 * nu) * aceso, 0., 1.)); // corpo leitoso: do lado de fora o fundo ainda aparece, o miolo é aceso
  b = mix(b, mix(K, vec3(1.), .93), pow(max(dentro, 0.), 1.6) * .86 * aceso); // o lado da cabeça dele é o mais claro; o de fora cai na sombra
  b += vec3(1.) * pow(max(dot(N, normalize(vec3(-.34, .66, .67))), 0.), 14.) * .26; // brilho acetinado, largo: fosco, não espelho
  b += mix(K, vec3(1.), .5) * pow(1. - z, 4.) * .3; c = mix(c, b, m * .96); cobre = max(cobre, m);
}
void main() {
  vec2 t = vec2(gl_FragCoord.x / D, R.y - gl_FragCoord.y / D), q = vec2(t.x - C.x, C.y - t.y); float d = length(q), ang = abs(atan(q.x, q.y));
  vec2 g = mat2(.8, .6, -.6, .8) * t / R.y; // girado e na escala da tela: reto, o ruído aparecia em blocos
  float n2 = nuvem(g * 5.2 + vec2(-T * .035, T * .05)), n1 = nuvem(g * 2.3 + vec2(T * .02, -T * .03) + (n2 - .5) * 1.1);
  vec3 c = vec3(.010, .012, .028) + K * (.03 + ar * (.05 + .34 * smoothstep(.30, .92, n1) * smoothstep(1.1, .0, t.y / R.y) + .07 * n2));
  c *= 1. - .42 * smoothstep(.45, 1.05, length((t - R * vec2(.5, .42)) / R));
  c += K * luz * (.34 * exp(-d / (F * .17)) + .17 * exp(-d / (F * .5))) + mix(K, vec3(1.), .3) * luz * .13 * smoothstep(.78, .1, ang) * exp(-d / (F * .62)) * (.45 + n2); // a luz que sai da cabeça e se desfaz no ar
  vec2 pi = vec2(q.x, q.y + L * .565); c += K * (.10 + .30 * luz) * ar * exp(-dot(pi / vec2(L * .82, L * .085), pi / vec2(L * .82, L * .085))); // a poça de luz no piso
  barra(q, RR.z, AA.z, VV.z, GG.z, 2., c); barra(q, RR.y, AA.y, VV.y, GG.y, 1., c); barra(q, RR.x, AA.x, VV.x, GG.x, 0., c); c += soma * (1. - cobre * .75);
  for (int k = 0; k < 15; k++) { float f = float(k), s1 = sorte(vec2(f, 3.1)), s2 = sorte(vec2(f, 8.7)), s3 = sorte(vec2(f, 1.9)); float i = mod(f, 3.), P = i < .5 ? PP.x : i < 1.5 ? PP.y : PP.z; if (P < .02) continue; // os pontinhos: uns correm na frente da barrinha, outros atrás, e caem com ela
    float alto = pow(clamp(P, 0., 1.3), .55 + 1.7 * s1), rr = mix(L * .2, F * (.5 + .25 * i), alto) + sin(T * (.9 + s2) + f * 2.) * 7. + festa * 46. * s2, a = (s3 - .5) * 1.5 + sin(T * .5 + f) * .05 + (i < .5 ? GG.x : i < 1.5 ? GG.y : GG.z); vec2 o = q - vec2(sin(a), cos(a)) * rr; float l = length(o), tm = mix(.9, 2.1, s2);
    c += mix(K, vec3(1.), .7) * (smoothstep(tm + .8, tm - .5, l) * .8 + .16 * exp(-l / 5.)) * smoothstep(.08, .5, P) * (.55 + .45 * sin(T * 2. + f * 1.7)); }
  float al = 1.; if (rh > 1.) { float mac = min(70., rh * .5); al = smoothstep(rh - mac, rh, d); c += mix(K, vec3(1.), .35) * .5 * exp(-pow((d - rh) / 34., 2.)); c = c * max(al, 0.) + soma * (1. - al) * .5 + (c * cobre) * (1. - al); al = max(al, cobre); }
  gl_FragColor = vec4(c + (sorte(gl_FragCoord.xy + fract(T)) - .5) / 200. * al, al);
}`;
function srdCena(w) {
  const cv = w.querySelector('canvas'), host = w.querySelector('.cifrao'), G = luzPano(cv, SRD_FS), calmo = !G || matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-facil');
  const rf = w.querySelector('.srd-r'), rx = rf.getContext('2d'); if (!G) w.classList.add('sem-gl');
  const lim = (v) => Math.max(0, Math.min(1, v)), sv = (v) => { const t = lim(v); return t * t * (3 - 2 * t); }, LEQUE = .64, t0 = performance.now();
  let W = 0, H, F, L, cx, cy, K = [.23, .42, 1], esc = 0, pede = 0, ult = 0, dt = 0, rel = 0, nasceu = false; const esperas = []; // rel = relógio da cena: num engasgo ele espera, em vez de pular um pedaço
  let modo = 'busca', t1 = 1e15, sobe = 1, vez = 0; // modo: busca, tenta, falha, acha. t1 = quando ele começou; sobe = quantas barrinhas esta tentativa alcança
  let raio = 1, abreEm = 0, soltaFim = null; // raio: 1 = o app à vista, 0 = tudo fechado
  let ang = 0, alvo = 0, dedo = false, larga = 0; const B = [0, 1, 2].map(() => ({ p: 0, v: 0, a: 0, va: 0, on: false })); // p = altura de cada barrinha (0 dentro dele, 1 no lugar)
  let am = 0, vam = 0, h = 0, vh = 0, luz = 0; // amassado, pulo e o quanto ele está aceso

  function monta() { const r = w.getBoundingClientRect(), c = host.getBoundingClientRect(); W = r.width; H = r.height; L = host.offsetWidth; cx = c.left + c.width / 2; cy = c.top + c.height / 2; if (!W || !L) { W = 0; return; }
    F = Math.min((cy - 30) * .9, W * .66, 420); if (G) G.mede(W, H); K = luzTom(getComputedStyle(cv).color); }
  const ponta = () => { const a = host.cifrao && host.cifrao.atual; return [cx + (a ? Math.sin(a.rotation) * L * .14 + a.x * L : 0), cy + (a ? -Math.cos(a.rotation) * L * .14 + a.y * L : 0)]; };
  const muda = (m) => { modo = m; t1 = rel; };

  function pinta(t) {
    if (!G) return; const [ox, oy] = ponta(), Rm = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) + 220, Rh = raio * Rm, abre = abreEm && modo === 'acha' ? sv((t - abreEm) / 300) : 0, RR = [], AA = [], VV = []; let chao = Rh; // ao abrir, a borda da luz empurra as barrinhas para fora e elas viram ondas inteiras
    B.forEach((b, i) => { const p = Math.max(0, b.p), R0 = L * .2, fica = R0 + (F * (.42 + .25 * i) - R0) * p + Math.sin(t / 430 + i * 1.3) * 3 * p, R = abre ? Math.max(fica, chao) : fica; chao = R + F * .2; RR.push(R); AA.push(LEQUE * sv(p * 1.15) * (1 - abre) + Math.PI * abre); VV.push(sv((p - .1) / .3) * (1 - sv((R / Rm - .5) / .4))); });
    G.pinta({ C: [ox, oy], F, L, T: t / 1000, luz: Math.max(0, luz) * (1 - lim(raio * 3)), ar: esc, rh: Rh, h: F * .06, festa: modo === 'acha' ? sv((t - t1 - 600) / 300) : 0, K, RR, AA, VV, GG: B.map((b) => b.a), PP: B.map((b) => Math.max(0, b.p) * (1 - abre)) });
    const c = host.querySelector('canvas.cif-3d'); if (c && c.width) { const n = c.width, e = Math.round(n * .3), pe = Math.round(n * .765); if (rf.width !== n) { rf.width = n; rf.height = e; } rx.globalCompositeOperation = 'copy'; rx.setTransform(1, 0, 0, -1, 0, pe); rx.drawImage(c, 0, 0); rx.setTransform(1, 0, 0, 1, 0, 0); rx.globalCompositeOperation = 'destination-in'; const g = rx.createLinearGradient(0, 0, 0, e); g.addColorStop(0, `rgba(0,0,0,${.34 * esc * (1 - lim(raio * 6))})`); g.addColorStop(.8, 'rgba(0,0,0,0)'); rx.fillStyle = g; rx.fillRect(0, 0, n, e); } // o reflexo dele no piso
  }
  // a pose dele: olha para cima quando a luz sobe, sente a queda dela no corpo
  const junta = (p) => { const t = rel, f = modo === 'falha' ? t - t1 : 1e4, nao = f < 620 ? Math.sin(f / 46) * (1 - f / 620) : 0, feliz = modo === 'acha' && t - t1 > 420, s = Math.sin(ang);
    return { ...p, rotation: p.rotation * .3 + ang * .7, yaw: p.yaw * .4 + s * .3 + nao * .35, x: p.x * .3 + s * .04 + nao * .03, y: p.y * .4 - h + am * .05, scaleY: p.scaleY * (1 - am * .16), scaleX: p.scaleX * (1 + am * .1), gazeX: p.gazeX * .4 + s * .06, gazeY: .03 - .07 * lim(luz), leftEyeSmile: 0, rightEyeSmile: 0, // só sorri quando acha
      ...(feliz ? { leftEyeSmile: 1, rightEyeSmile: 1, leftEyeScaleY: .64, rightEyeScaleY: .64, eyeScaleX: 1.15 } : modo === 'tenta' ? { eyeScaleX: 1.14, lid: .25 } : f < 1000 ? { lid: -.55 } : {}) }; };
  const veste = () => { const a = host.cifrao; if (!a) return; if (!a.tinge) a.tinge = (k, n) => { const v = lim(luz); if (v < .02) return; const y0 = n * (.11 - h * .67), g = k.createRadialGradient(n * .5, y0, 0, n * .5, y0, n * .24), c = K.map((y) => Math.round(255 * (y + (1 - y) * .8))); g.addColorStop(0, `rgba(${c},${.8 * v})`); g.addColorStop(1, `rgba(${c},0)`); k.globalCompositeOperation = 'source-atop'; k.fillStyle = g; k.fillRect(0, 0, n, n); k.globalCompositeOperation = 'source-over'; }; /* a luz das barrinhas bate no alto dele */ if (a.junta !== junta) { a.junta = junta; a.gestoEm = 1e15; } if (!nasceu && (a.pele || performance.now() - t0 > 900)) { nasceu = true; Cifrao.forma(host, 'lampada', true); } };

  // para onde cada barrinha quer ir agora
  function destino(i, t) {
    const c = t - t1; if (c < 0) return 0;
    if (modo === 'falha') return 0; if (modo === 'tenta') return c > i * 90 ? 1.07 + .035 * Math.sin(t / 36 + i * 2) : 0; // força, no limite
    if (modo === 'acha') return c < i * 200 ? Math.min(B[i].p, .2) : 1 + .17 * (Math.max(0, Math.sin((c - 760 - i * 45) / 340 * Math.PI)) * (c > 760 + i * 45 && c < 1440 + i * 45 ? 1 : 0)); // firmam uma a uma e comemoram juntas
    const topo = sobe * 190 + (sobe === 3 ? 620 : 300); return i < sobe && c > i * 190 && c < topo + (sobe - 1 - i) * 130 ? 1 : 0;
  }
  function anda(t) {
    const n = 3, d = dt / n; if (modo === 'busca' && t - t1 > sobe * 190 + (sobe === 3 ? 620 : 300) + sobe * 130 + 560) { t1 = t; vez++; sobe = [1, 2, 3, 2, 3][vez % 5]; if (!dedo && t > larga) alvo = [0, -.15, .12, -.07, .15][vez % 5]; } // tenta com uma, com duas, com três, e cai
    if (modo === 'falha' && t - t1 > 1100) { modo = 'busca'; t1 = t; vez = 0; sobe = 1; alvo = 0; } if (modo === 'acha') alvo = t - t1 > 760 ? .15 * Math.sin((t - t1 - 760) / 340 * Math.PI) : 0;
    ang += (alvo - ang) * (1 - Math.exp(-(dedo ? 11 : 5) * dt));
    B.forEach((b, i) => { const a = destino(i, t), cai = a < .5; for (let k = 0; k < n; k++) { b.v += ((cai ? 95 : 190) * (a - b.p) - (cai ? 13 : 14) * b.v) * d; b.p += b.v * d; b.va += ((75 - 16 * i) * (ang - b.a) - 8.5 * b.va) * d; b.a += b.va * d; }
      if (b.p < 0) { b.p = 0; if (b.v < -1) vam += Math.min(7, -b.v * 1.5); b.v = 0; } // caiu de volta na cabeça dele
      const on = a > .5; if (on && !b.on) { vam -= 2.2; if (modo === 'acha') { vh = .75 + .17 * i; basSom('vidrinho', 0, { h: .4 + .3 * i }); basVibraSeguro(8); } } b.on = on; });
    if (modo === 'acha' && t - t1 > 800 && h <= 0 && vh <= 0 && t - t1 < 1300) vh = 1.15;
    for (let k = 0; k < n; k++) { vam += (-210 * am - 13 * vam) * d; am += vam * d; vh -= 5 * d; h += vh * d; if (h <= 0) { if (vh < -.3) vam += -vh * 3; h = 0; vh = 0; } }
    luz = (B[0].p + B[1].p + B[2].p) / 3;
  }
  function passo(t) {
    if (!w.isConnected) return; pede = requestAnimationFrame(passo); if (document.hidden || !W) return; dt = Math.min(.05, (t - (ult || t)) / 1000); ult = t; t = rel += dt * 1000; veste(); for (const e of esperas) if (e.r && t >= e.fim) { e.r(); e.r = null; }
    if (!abreEm && raio > 0) { raio = (1 - lim(t / 720)) ** 3; if (!raio) t1 = t + 420; } if (!abreEm && !raio) esc += (1 - esc) * (1 - Math.exp(-3 * dt)); // apaga, e só então o ar ganha cor
    if (abreEm) { raio = lim((t - abreEm - 60) / 950) ** 2.1; if (raio >= 1 && soltaFim) { soltaFim(); soltaFim = null; } }
    anda(t); pinta(t);
  }
  const fixo = () => { if (!W || !w.isConnected) return; raio = 0; esc = 1; B.forEach((b) => { b.p = 1; }); luz = .8; pinta(430 * Math.PI); }; // reduzir movimento: o símbolo inteiro, parado
  const mira = (e) => { const [ox, oy] = ponta(); alvo = Math.max(-.8, Math.min(.8, Math.atan2(e.clientX - ox, Math.max(60, oy - e.clientY)))); };
  if (!calmo) { w.addEventListener('pointerdown', (e) => { if (e.button > 0 || modo === 'acha' || e.target.closest('button')) return; dedo = true; mira(e); }); w.addEventListener('pointermove', (e) => { if (dedo && modo !== 'acha') mira(e); });
    const solta = () => { if (dedo) { dedo = false; alvo = 0; larga = rel + 600; } }; w.addEventListener('pointerup', solta); w.addEventListener('pointercancel', solta); }
  const ro = new ResizeObserver(() => { if (w.isConnected && !abreEm) { monta(); if (calmo) fixo(); } }); ro.observe(w);
  monta(); if (calmo) { setTimeout(veste, 0); setTimeout(() => host.cifrao && Cifrao.forma(host, 'lampada', true), 60); fixo(); setTimeout(fixo, 1200); /* o reflexo já com a lâmpada */ } else { pinta(0); pede = requestAnimationFrame(passo); }

  const depois = (ms) => new Promise((r) => { if (!calmo) esperas.push({ fim: rel + ms, r }); setTimeout(r, calmo ? ms : ms * 1.7); });
  return {
    tenta: () => { if (!calmo) muda('tenta'); return depois(calmo ? 300 : 1150); }, falha: () => { if (!calmo) { muda('falha'); vam += 5; } },
    acha: () => { dedo = false; if (calmo) return depois(600); muda('acha'); return depois(1560); },
    abre: () => new Promise((r) => { w.classList.add('sai'); if (calmo) return setTimeout(r, 260); if (modo !== 'acha') muda('falha'); abreEm = rel || 1; Cifrao.forma(host, 'cifrao', true); const tm = setTimeout(r, 2200); soltaFim = () => { clearTimeout(tm); r(); }; }), // o relógio garante o fim com a aba escondida
    fim: () => { cancelAnimationFrame(pede); ro.disconnect(); if (G) G.fim(); },
  };
}

addEventListener('offline', () => setTimeout(srdDesconfia, 1200)); // queda de um instante não apaga a tela
addEventListener('online', srdOlha);
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (SRD.w || SRD.fora) srdOlha(); else if (navigator.onLine === false) srdDesconfia(); });
setTimeout(() => { if (S.screen === 'boot' && srdNuvem()) srdDesconfia(); }, 5000); // sem internet, a sessão vencida demora a desistir: não deixa a pessoa no "Carregando"
addEventListener('load', () => setTimeout(() => { if (navigator.onLine !== false) fetch('assets/3d/lampada.bin?v=13').catch(() => {}); }, 8000)); // no site, deixa a lâmpada guardada pelo sw.js para quando faltar
