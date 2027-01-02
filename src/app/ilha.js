/* Ilha Dinâmica dentro do app (só no app da loja, em iPhone com ilha): o aviso do alto nasce dela e volta para ela (chega.js).
   S.ilha = { y, l, a } (de cima, largura e altura da câmera) vem do iPhone (método "ilha", SceneDelegate.swift); sem ela, o aviso desce do alto, como antes.
   O preto do cartão começa no lugar exato da câmera, então a borda da ilha de verdade some dentro dele. Os quadros são calculados antes e entregues
   prontos ao navegador (recorte, transform e opacity): nada é escrito a cada quadro. */
const ILHA_T = { abre: 760, fecha: 460 };
// mola amortecida, de 0 a 1 (t e resposta em segundos)
const ilhaMola = (t, r, z) => { if (t <= 0) return 0; const w = 2 * Math.PI / r, d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t)); };
// recorte do cartão (L x A) em cada quadro: da câmera (l x a) ao cartão inteiro, ou de volta. A altura sai um pouco antes: primeiro escorre, depois abre
function ilhaQuadros(c, abre) {
  const N = 44, f = (n) => n.toFixed(2), dur = (abre ? ILHA_T.abre : ILHA_T.fecha) / 1000, q = [];
  for (let i = 0; i <= N; i++) { const t = i / N * dur, fim = i === N;
    const x = fim ? 1 : ilhaMola(t - (abre ? .05 : 0), abre ? .5 : .4, abre ? .74 : .9), y = fim ? 1 : ilhaMola(t, abre ? .46 : .42, abre ? .72 : .86), kx = abre ? x : 1 - x, ky = abre ? y : 1 - y;
    const l = Math.max(c.l, Math.min(c.L, c.l + (c.L - c.l) * kx)), a = Math.max(c.a, Math.min(c.A, c.a + (c.A - c.a) * ky)), r = Math.min(a / 2, c.a / 2 + (c.r - c.a / 2) * Math.min(1, Math.max(0, ky)));
    q.push({ clipPath: `inset(0 ${f((c.L - l) / 2)}px ${f(c.A - a)}px ${f((c.L - l) / 2)}px round ${f(r)}px)` }); }
  return q;
}
const ilhaTem = () => !!(S.ilha && modoBasico() && innerWidth < innerHeight);
// el = .chega, b = o botão do aviso. Devolve { abre(), fecha(fim) }
function ilhaAviso(el, b) {
  const I = S.ilha, calmo = chegaCalmo(); el.classList.add('ilha'); el.style.cssText = `--iy:${I.y}px;--ia:${I.a}px`;
  const c = b.firstElementChild, av = c.firstElementChild, q = (abre) => ilhaQuadros({ L: c.offsetWidth, A: c.offsetHeight, l: I.l, a: I.a, r: 42 }, abre);
  const dentro = (abre) => (abre ? [{ opacity: 0, transform: 'translateY(-34px) scale(.78)' }, { opacity: 1, offset: .45 }, { opacity: 1, transform: 'none' }] : [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-26px) scale(.84)' }]);
  return {
    abre() { if (calmo) return; c.animate(q(true), { duration: ILHA_T.abre, fill: 'backwards' }); b.animate([{ scale: '1 1', offset: .3 }, { scale: '1.014 1.05', offset: .52 }, { scale: '.998 .99', offset: .76 }, { scale: '1 1' }], { duration: ILHA_T.abre, easing: 'ease-in-out' }); av.animate(dentro(true), { duration: 560, delay: 90, easing: 'cubic-bezier(.2, .9, .25, 1)', fill: 'backwards' }); },
    fecha(fim) { if (calmo) return setTimeout(fim, 200); b.style.translate = ''; av.animate(dentro(false), { duration: 190, easing: 'ease-in', fill: 'forwards' }); c.animate(q(false), { duration: ILHA_T.fecha, fill: 'forwards' }); setTimeout(fim, ILHA_T.fecha + 40); },
  };
}

/* ---------- o palco: outros desenhos que saem da ilha (sem ilha, a mesma cena desce do alto, num cartão preto) ---------- */
// o: { html, alt (altura do miolo), dur, som, ir }
const ilhaPalco = (o) => chegaAviso(Object.assign({ grupo: 'ilha', titulo: '' }, o, { html: `<span class="ilp ${o.classe || ''}" style="--alt:${o.alt}px">${o.html}</span>` }));

/* O sonho acende a ilha: depois de investir, a luz sobe do chão, dá a volta na câmera até a porcentagem do sonho e ele passa por dentro dela. */
const ILHA_VOA = /^(viagem|carro)/; // estes atravessam; os outros sobem do horizonte
function ilhaAnel(pct, fim) {
  const I = S.ilha, x0 = innerWidth / 2 - I.l / 2 - 3.5, x1 = innerWidth - x0, y0 = I.y - 3.5, y1 = I.y + I.a + 3.5, R = (y1 - y0) / 2, cx = innerWidth / 2, d = `M${cx} ${y1}H${x0 + R}A${R} ${R} 0 0 1 ${x0 + R} ${y0}H${x1 - R}A${R} ${R} 0 0 1 ${x1 - R} ${y1}H${cx}`;
  const w = document.createElement('div'); w.className = 'ilh-anel'; w.setAttribute('aria-hidden', 'true');
  w.innerHTML = `<svg fill="none" stroke-linecap="round"><path class="t" d="${d}"/><path class="h" d="${d}" pathLength="1"/><path class="l" d="${d}" pathLength="1"/><path class="f" d="M${cx} ${innerHeight * .78}C${cx} ${innerHeight * .55} ${cx - 104} ${innerHeight * .38} ${cx} ${y1}" pathLength="1"/></svg>`;
  document.body.appendChild(w); const an = (q, k, o) => w.querySelector(q).animate(k, Object.assign({ fill: 'both' }, o)), p = Math.max(.015, Math.min(.999, pct));
  an('.f', [{ strokeDasharray: '0 2', strokeDashoffset: 0, opacity: 0 }, { strokeDasharray: '.55 2', strokeDashoffset: -.3, opacity: 1, offset: .5 }, { strokeDasharray: '0 2', strokeDashoffset: -1, opacity: 1, offset: .99 }, { strokeDasharray: '0 2', strokeDashoffset: -1, opacity: 0 }], { duration: 820, easing: 'cubic-bezier(.5, 0, .3, 1)' });
  an('.t', [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 680 });
  ['.h', '.l'].forEach((q) => an(q, [{ strokeDasharray: '0 2', opacity: 0 }, { strokeDasharray: '.01 2', opacity: q === '.h' ? .55 : 1, offset: .04 }, { strokeDasharray: `${p} 2`, opacity: q === '.h' ? .55 : 1 }], { duration: 1050, delay: 760, easing: 'cubic-bezier(.3, .7, .2, 1)' }));
  setTimeout(() => basVibra(8), 760); setTimeout(() => { fim(); w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }); setTimeout(() => w.remove(), 180); }, 2150);
}
// antes: a porcentagem do sonho antes do investimento (0 a 1), para o número subir de lá
function ilhaSonho(antes) {
  const g = typeof objFoco === 'function' && S.profile && modoBasico() ? objFoco() : null; if (!g || !(g.progresso >= 0)) return;
  const p = Math.min(1, g.progresso), de = Math.floor(Math.min(p, antes == null ? p : antes) * 100), ate = Math.floor(p * 100), nome = objNomeDe(g), tipo = obj3dDe(g);
  const abre = () => ilhaPalco({ classe: `ilp-so ${ILHA_VOA.test(tipo) ? 'voa' : 'nasce'}`, alt: 104, dur: 5200, som: 'sonho', ir: () => basAbrir('sonho-det', { id: g.id }),
    html: `<i class="ilp-ceu"></i><img src="assets/img/o3/${esc(tipo)}.webp?v=7" alt="" onerror="this.remove()"><span class="ilp-tx"><small>${esc(nome)}</small><b class="ilp-g">${de}%</b></span>`,
    entrou: (el) => { if (ate > de) setTimeout(() => numRola(el.querySelector('.ilp-g'), `${ate}%`), 900); } });
  if (ilhaTem() && !chegaCalmo()) ilhaAnel(p, abre); else abre();
}

/* Posso?: o preço em dias. Cada bolinha é um dia que falta no mês; as que a compra leva caem. */
const ILHA_POSSO = { hoje: 'Pode. Cabe no dia de hoje.', folga: 'Pode, com folga.', cabe: 'Pode. Cabe no mês.', aperta: 'Pode, mas aperta.', nao: 'Passa do limite do mês.' };
function ilhaPosso(valor) {
  if (!S.C || S.year !== NOW_Y || !modoBasico()) return null; const h = new Date(), L = E.livreHoje({ C: S.C, hoje: { ano: NOW_Y, mes: NOW_M, dia: h.getDate() } }), P = L.base === 'orcamento' ? E.possoGastar(valor, L) : null; if (!P) return null; /* sem limite do mês, quem responde é só a conversa */
  const nao = P.nivel === 'nao';
  const sub = nao ? `São ${brl0(P.passa)} a mais do que resta` : P.nivel === 'hoje' ? 'Não mexe nos outros dias' : P.dias === 1 ? 'É o último dia do mês' : `Custa ${P.custa} dos ${P.dias} dias que faltam`, pe = nao ? 'Os dias que faltam ficariam sem nada' : P.dias === 1 ? `Ainda ficam <b>${brl0(P.fica)}</b> hoje` : `Ficam <b>${brl0(P.fica)} por dia</b> a partir de amanhã`;
  const some = P.nivel === 'hoje' ? 0 : P.custa, n = P.dias;
  ilhaPalco({ classe: `ilp-po${nao ? ' nao' : ''}`, alt: n > 16 ? 146 : 132, dur: 9000, som: nao ? 'serio' : 'bom', ir: () => { const b = document.querySelector('#tabbar [data-act="bas-aba"][data-v="gastos"]'); if (b) { if (basPilha().length) basLimpar(); setTimeout(() => b.click(), 350); } },
    html: `<span class="ilp-cif"><span class="cifrao" data-sem-mimo data-sem-aviso data-frente></span></span><span class="ilp-tx"><b>${ILHA_POSSO[P.nivel]}</b><small>${sub}</small></span>
      <span class="ilp-dias${n > 16 ? ' duas' : ''}" style="--n:${n > 16 ? Math.ceil(n / 2) : n}">${Array.from({ length: n }, (_, i) => `<i${i >= n - some ? ` class="vai" style="--i:${i - (n - some)}"` : ` style="--k:${i}"`}></i>`).join('')}</span><small class="ilp-pe">${pe}</small>`,
    entrou: (el) => { const c = el.querySelector('.cifrao'); setTimeout(() => { if (window.Cifrao && c.isConnected) Cifrao.expressao(c, nao ? 'nao' : 'sim'); }, 700); } });
  return P;
}

/* Esconder os valores: os algarismos que estão na tela voam para dentro da ilha, ela se alarga e o cadeado fecha; ao mostrar, eles caem de volta no lugar.
   Ela não cresce para baixo (não cobre o olho nem o nome), não recebe toque e a parte dos valores dura o mesmo que a mensagem (3,2 s).
   Com os valores escondidos o cadeado fica na ilha (pedido do Nathan); um aviso que chega por ela o cobre e ele volta depois. Tocar de novo só troca o estado. */
let ilhaCadT = 0;
// os maiores valores em reais à vista (os pequenos, voando, viravam ciscos): cada algarismo com o lugar dele (até 20)
function ilhaNumeros() {
  const g = [], w = document.createTreeWalker(document.getElementById('view'), NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const e = n.parentElement; if (!/\d/.test(n.data) || !/R\$/.test(n.data + (e.parentElement ? e.parentElement.textContent.slice(0, 40) : '')) || e.closest('svg, [aria-hidden="true"]')) continue;
    const r = e.getBoundingClientRect(); if (!r.width || r.top < 60 || r.bottom > innerHeight - 90 || r.left < 0 || r.right > innerWidth || (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }))) continue;
    const c = getComputedStyle(e); g.push({ n, e, f: parseFloat(c.fontSize), c: c.color, p: c.fontWeight, o: +c.opacity * (e.parentElement ? +getComputedStyle(e.parentElement).opacity : 1) }); }
  const L = []; g.sort((a, b) => b.f - a.f).filter((x) => x.f >= g[0].f * .6).slice(0, 3).forEach((x) => { const q = document.createRange(); [...x.n.data].forEach((t, i) => { if (!/\d/.test(t) || L.length >= 20) return; q.setStart(x.n, i); q.setEnd(x.n, i + 1); const r = q.getBoundingClientRect(); L.push({ t, x: r.left + r.width / 2, y: r.top + r.height / 2, f: x.f, c: x.c, p: x.p, o: x.o, e: x.e }); }); });
  return L;
}
function ilhaVoa(L, entra) {
  document.querySelectorAll('.ilh-num').forEach((x) => x.remove()); if (!L.length) return 0;
  const I = S.ilha, c = document.createElement('div'), leque = I.l * .8, ty = I.y + I.a / 2, d = entra ? 540 : 620, passo = Math.min(26, 420 / L.length); c.className = 'ilh-num'; c.setAttribute('aria-hidden', 'true');
  c.innerHTML = L.map((x) => `<i style="left:${x.x}px;top:${x.y}px;font-size:${x.f}px;font-weight:${x.p};color:${x.c}">${x.t}</i>`).join(''); document.body.append(c); if (entra) new Set(L.map((x) => x.e)).forEach((e) => e.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 700 })); // até a tela ser refeita, para o número não aparecer em dobro
  [...c.children].forEach((el, i) => { const x = L[i], dx = innerWidth / 2 + ((i + .5) / L.length - .5) * leque - x.x, dy = ty - x.y, delay = i * passo, o = { duration: d, delay, fill: 'both' };
    // o lado e a altura andam em ritmos diferentes: por isso cada um faz uma curva, e não uma reta
    if (entra) { el.animate([{ translate: '-50% -50%', easing: 'ease-out' }, { translate: 'calc(-50%) calc(-50% + 9px)', offset: .2, easing: 'cubic-bezier(.6, 0, .9, .5)' }, { translate: `-50% calc(-50% + ${dy}px)` }], o);
      el.animate([{ transform: 'none' }, { transform: 'scale(1.1, .9)', offset: .2 }, { transform: `translateX(${dx * .22}px) scale(.94, 1.12)`, offset: .55 }, { transform: `translateX(${dx * .66}px) scale(.62, .9)`, offset: .82 }, { transform: `translateX(${dx}px) scale(.16)` }], o); el.animate([{ opacity: x.o }, { opacity: 1, offset: .4 }, { opacity: 1, offset: .9 }, { opacity: 0 }], o);
    } else { el.animate([{ translate: `-50% calc(-50% + ${dy}px)`, easing: 'cubic-bezier(.45, 0, .85, .6)' }, { translate: '-50% -50%', offset: .66, easing: 'ease-out' }, { translate: '-50% calc(-50% - 7px)', offset: .8, easing: 'ease-in' }, { translate: '-50% -50%' }], o);
      el.animate([{ transform: `translateX(${dx}px) scale(.16)` }, { transform: 'scale(.9, 1.15)', offset: .58 }, { transform: 'scale(1.14, .84)', offset: .68 }, { transform: 'none', offset: .84 }, { transform: 'none' }], o); el.animate([{ opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .6 }, { opacity: x.o }], o); } });
  const fim = d + passo * (L.length - 1);
  if (!entra) new Set(L.map((x) => x.e)).forEach((e) => { const ult = Math.max(...L.map((x, i) => (x.e === e ? i : 0))), t = d + ult * passo; e.animate([{ opacity: 0 }, { opacity: 0 }], { duration: t }); setTimeout(() => { [...c.children].forEach((el, i) => { if (L[i].e === e) el.remove(); }); }, t); });
  setTimeout(() => c.remove(), fim + 40); return fim;
}
// a ilha alargada: cheia (cadeado de um lado, valores do outro), so (fica só o cadeado, enquanto os valores estiverem escondidos) ou fora (do tamanho da câmera)
const ILHA_LADO = 46, ILHA_ABAS = { fora: `inset(0 ${ILHA_LADO}px round 99px)`, cheia: 'inset(0 0 round 99px)', so: `inset(0 ${ILHA_LADO}px 0 6px round 99px)` };
function ilhaPoe(fechou, forma) {
  const I = S.ilha, w = document.createElement('div'); w.className = `ilh-cad ${fechou ? 'fechado' : 'aberto'}`; w.setAttribute('role', 'status');
  w.style.cssText = `top:${I.y}px;left:${innerWidth / 2 - I.l / 2 - ILHA_LADO}px;width:${I.l + ILHA_LADO * 2}px;height:${I.a}px;--ld:${ILHA_LADO}px;clip-path:${ILHA_ABAS[forma]}`;
  w.innerHTML = '<span class="ilc-lz" aria-hidden="true"><i></i></span><svg class="ilc-cd" viewBox="0 0 24 26" aria-hidden="true"><path class="ilc-al" d="M7 13V8.2a5 5 0 0 1 10 0V13"/><rect x="3.6" y="11.4" width="16.8" height="12.8" rx="4.4"/><path class="ilc-fe" d="M12 16.4v2.6"/></svg><span class="ilc-vl" aria-hidden="true"><b>R$</b><em><i></i><i></i><i></i></em></span><span class="ilc-sr"></span>';
  document.body.append(w); return w;
}
// no fim de cada desenho: com os valores escondidos, o cadeado mora na ilha (também ao abrir o app assim)
function ilhaTrava() {
  const w = document.querySelector('.ilh-cad'), pode = S.screen === 'app' && ilhaTem() && !document.documentElement.dataset.foto;
  if (!pode || (!S.privado && !ilhaCadT)) { if (w) w.remove(); return; }
  if (S.privado && !w) ilhaPoe(true, 'so').querySelector('.ilc-sr').textContent = 'Valores ocultos';
}
function ilhaCadeado(fechou) {
  const calmo = chegaCalmo(), nums = fechou && !calmo ? ilhaNumeros() : []; clearTimeout(ilhaCadT);
  let w = document.querySelector('.ilh-cad'); if (!w) { w = ilhaPoe(!fechou, 'fora'); w.getBoundingClientRect(); } w.style.clipPath = ILHA_ABAS.cheia;
  w.querySelector('.ilc-sr').textContent = fechou ? 'Valores ocultos' : 'Valores visíveis'; const vez = (w._vez = (w._vez || 0) + 1), troca = () => { if (w._vez !== vez) return; w.classList.toggle('fechado', fechou); w.classList.toggle('aberto', !fechou); if (calmo) return; basSom('cadeado'); // fecha quando os números já entraram: o anel de luz dá uma volta só e a ilha sente o encaixe
    w.animate([{ scale: '1' }, { scale: '1.035 1.1', offset: .35 }, { scale: '.99 .97', offset: .7 }, { scale: '1' }], { duration: 380, easing: 'ease-out' }); w.querySelector('.ilc-lz').animate([{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 900 }); w.querySelector('.ilc-lz i').animate([{ rotate: '0deg' }, { rotate: '360deg' }], { duration: 900, easing: 'ease-in-out' }); };
  const t = ilhaVoa(nums, true); if (calmo) troca(); else setTimeout(troca, fechou ? Math.max(200, t - 260) : 180);
  ilhaCadT = setTimeout(() => { ilhaCadT = 0; if (fechou) return void (w.style.clipPath = ILHA_ABAS.so); w.style.clipPath = ILHA_ABAS.fora; setTimeout(() => { if (w._vez === vez) w.remove(); }, calmo ? 0 : 340); }, acLigado('tempo') ? 10000 : 3200);
}

/* Desfazer: o que foi apagado entra na ilha e fica ali por 6 s; tocar traz de volta. comDesfazer(o que é, valor, apaga, ids) guarda o antes e o depois, e
   E.desfaz (testado) devolve só o que mudou: o que chegou nesse meio tempo (banco, outro gasto) continua. Sem ilha, a cena desce do alto; no computador, é a pílula. */
// a cor do topo de agora num tom que aparece no preto da ilha, já em texto simples (a pele 3D não resolve var() dentro de color-mix)
const ilhaCor = () => { const e = document.createElement('i'); e.style.color = 'color-mix(in srgb, var(--bas-tom-1, #3b6cff) 82%, #fff)'; document.body.append(e); const c = getComputedStyle(e).color; e.remove(); const n = c.match(/[\d.]+/g).slice(0, 3).map((v) => Math.round(/^color/.test(c) ? v * 255 : +v)); return `#${n.map((v) => v.toString(16).padStart(2, '0')).join('')}`; };
function comDesfazer(nome, valor, apaga, ids) {
  const p = S.plan, pf = S.profile, c = (x) => JSON.parse(JSON.stringify(x)), a = [c(p), c(pf)]; apaga(); const d = [c(p), c(pf)], ano = Object.keys(S.plans).find((y) => S.plans[y] === p);
  const volta = () => { const g = document.querySelector('.ilp-de .gr'); if (g && !chegaCalmo()) g.animate([{ rotate: '0deg', scale: '1' }, { rotate: '-540deg', scale: '1.15' }], { duration: 420, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' }); if (S.profile !== pf) return; S.noiV = null; E.desfaz(p, a[0], d[0]); E.desfaz(pf, a[1], d[1]); touch('profile'); if (p === S.plan) touch('plan'); else if (ano) savePlanNow(+ano).catch(() => toast('Não foi possível salvar. Confira a internet.')); nativoLembretes(); basRetorno('volta'); render(); if (!chegaCalmo()) ilhaDevolve(ids || []); };
  if (!modoBasico()) return toastAcao(`${nome}: apagado.`, 'Desfazer', volta);
  const ms = 6000, v = valor ? brl0(valor) : '', cena = () => ilhaPalco({ classe: 'ilp-de', alt: 58, dur: ms, som: 'abre', ir: volta, html: `<span class="ilp-cif"><span class="gr"><span class="cifrao" data-forma="estrela" data-olhos="liso" data-sem-mimo data-sem-aviso data-frente style="--cif-eyes:#fff;--cif-body:${ilhaCor()}"></span></span></span><span class="ilp-tx"><b>${esc(nome)}</b><small>${v ? `${v}, apagado` : 'Apagado'}</small></span><span class="ilp-bt"><svg aria-hidden="true"><rect x="1.5" y="1.5" rx="21" pathLength="1"/>${acLigado('tempo') ? '' : `<rect class="an" style="animation-duration:${ms}ms" x="1.5" y="1.5" rx="21" pathLength="1"/>`}</svg>Desfazer</span>`,
    entrou: (el) => { const g = el.querySelector('.gr'), x = g.firstElementChild; if (chegaCalmo()) return; // a estrela do app, na cor da pessoa, girando para trás como quem volta no tempo: entra rolando e dá uma volta a cada 2 s
      g.animate([{ rotate: '0deg', easing: 'cubic-bezier(.3, .8, .3, 1)' }, { rotate: '-360deg', offset: .5 }, { rotate: '-360deg' }], { duration: 2000, delay: 900, iterations: 3 }); setTimeout(() => { if (window.Cifrao && x.isConnected) Cifrao.expressao(x, 'feliz'); }, 1700); } });
  if (!ilhaTem() || chegaCalmo()) return void setTimeout(cena, 420);
  const I = S.ilha, g = document.createElement('div'), y = innerHeight * .6, dy = I.y + I.a / 2 - y; g.className = 'ilh-leva'; g.setAttribute('aria-hidden', 'true'); g.style.top = `${y}px`; g.innerHTML = `<span>${esc(nome)}</span>${v ? `<b>${v}</b>` : ''}`; document.body.append(g); // a linha vira uma gota e sobe até a câmera
  g.animate([{ translate: '-50% -50%', scale: '.9', opacity: 0 }, { translate: '-50% -54%', scale: '1', opacity: 1, offset: .24, easing: 'cubic-bezier(.55, 0, .75, .4)' }, { translate: `-50% calc(-50% + ${dy * .72}px)`, scale: '.5 .62', opacity: 1, offset: .8, easing: 'ease-out' }, { translate: `-50% calc(-50% + ${dy}px)`, scale: '.16 .3', opacity: 1 }], { duration: 640, delay: 240, fill: 'both' }).onfinish = () => { g.remove(); cena(); };
}
// o que voltou desce da ilha até o lugar dele na lista
function ilhaDevolve(ids) {
  const y0 = S.ilha ? S.ilha.y + S.ilha.a / 2 : 60; ids.forEach((id, i) => { const el = document.querySelector(`#view [data-lanc="${CSS.escape(id)}"]`), r = el && el.getBoundingClientRect(); if (!r || r.top > innerHeight || r.bottom < 0) return;
    el.animate([{ translate: `0 ${y0 - r.top - r.height / 2}px`, scale: '.2 .3', opacity: 0 }, { opacity: 1, offset: .3 }, { translate: '0 7px', scale: '1.015 .97', offset: .72 }, { translate: '0 0', scale: '1', opacity: 1 }], { duration: 560, delay: i * 50, easing: 'cubic-bezier(.3, .7, .3, 1)', fill: 'backwards' }); });
}
