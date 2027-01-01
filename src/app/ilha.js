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

/* Ele ouvindo: a composição do Início dentro da ilha. O que a pessoa fala aparece à esquerda, palavra por palavra, e a voz toca a corda de luz atrás dele.
   para() é o toque na cena. Devolve { voz(0 a 1), diz(texto), fecha() }, ou null sem ilha (aí a onda fica só no campo). Usada no ditado (digitacao.js). */
function ilhaOuve(para) {
  if (!ilhaTem()) return null; let alvo = .1, v = .1, sai = null, tx = null, c = null, foi = false;
  const corda = (cv) => { const g = cv.getContext('2d'), D = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight, cor = `rgb(${noiCorDe(cv.parentNode, '--bas-tom-1').map((x) => Math.round(x * 255)).join()})`, calmo = chegaCalmo(); cv.width = w * D; cv.height = h * D; let T = 0, t0 = performance.now();
    const Y = (x) => h * .5 + Math.sin(Math.PI * Math.min(1, x / w * 1.1)) ** .7 * v * h * .34 * (Math.sin(x * .045 - T * 7) * .6 + Math.sin(x * .093 + T * 9.5) * .28 + Math.sin(x * .021 - T * 4) * .3);
    const q = (t) => { if (!cv.isConnected) return; const dt = Math.min(.04, (t - t0) / 1000); t0 = t; T += dt; v += (alvo - v) * Math.min(1, dt * 9); if (calmo) v = .06; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, w, h);
      g.fillStyle = '#fff'; for (let x = 6; x < w; x += 9) { const y = Y(x); for (let j = Math.ceil((y + 5) / 8) * 8; j < h; j += 8) { g.globalAlpha = .34 * Math.exp(-(j - y) / 17); g.fillRect(x, j, 1.6, 1.6); } } // a malha acesa por ela, como no gráfico do patrimônio
      g.beginPath(); for (let x = -4; x <= w + 4; x += 3) g.lineTo(x, Y(x)); g.lineCap = g.lineJoin = 'round'; [[15, cor, .22], [7, cor, .5], [2.8, '#fff', 1]].forEach(([l, s, a]) => { g.lineWidth = l; g.strokeStyle = s; g.globalAlpha = a; g.stroke(); }); requestAnimationFrame(q); }; requestAnimationFrame(q); };
  const ouve = () => { if (foi || !c || !c.isConnected) return; if (c.cifrao) c.cifrao.tocar('escuta'); setTimeout(ouve, 2500); };
  const diz = (t) => { if (!tx || !t) return; const P = t.trim().split(/\s+/), S0 = tx.querySelectorAll('span'); if (!S0.length) tx.textContent = ''; P.forEach((p, i) => { if (S0[i]) { if (S0[i].textContent !== p) S0[i].textContent = p; } else { const s = document.createElement('span'); s.textContent = p; tx.append(s, ' '); } }); for (let i = P.length; i < S0.length; i++) S0[i].remove(); };
  ilhaPalco({ classe: 'ilp-ou', alt: 138, dur: 9e4, som: 'ia-ouve', ir: para, html: `<i class="ilp-ceu"></i><canvas aria-hidden="true"></canvas><span class="ilp-cif"><span class="cifrao" data-sem-mimo data-sem-aviso></span></span><span class="ilp-tx"><b>Fala que eu escuto</b></span>`,
    entrou: (el, s) => { sai = s; if (foi) return s(); tx = el.querySelector('b'); c = el.querySelector('.cifrao'); corda(el.querySelector('canvas')); setTimeout(ouve, 650); } });
  return { voz(n) { alvo = Math.max(.08, Math.min(1, n)); }, diz, fecha() { if (foi) return; foi = true; alvo = .05; if (c && c.cifrao && tx && tx.querySelector('span')) c.cifrao.tocar('sim'); setTimeout(() => sai && sai(), tx && tx.querySelector('span') ? 700 : 60); } };
}
