// onda do envio (puxar para cima nas inserções): enquanto o dedo puxa, a tela pulsa em volta da bola e o conteúdo é atraído por ela;
// ao soltar, um movimento só: os campos e o valor se recolhem, uma névoa escura se junta atrás da bola, que sobe e vira o círculo do visto,
// assenta, dá um pulso e dele sai uma onda na cor do tema que entorta e desfoca a tela e, atrás dela, traz a tela final. Desenho em WebGL2 por OndaLib (onda-lib.js); sem WebGL2 ou com "reduzir movimento",
// pode() dá false e o envio segue como antes.
const basOnda = (() => {
  'use strict';
  let W = null, falhou = false, quadro = 0, vivo = null; // vivo: { solta } enquanto a onda corre
  const menos = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pode = () => !falhou && !menos() && typeof OndaLib !== 'undefined' && !!monta() && pronta();
  function monta() {
    if (W) return W;
    try {
      const c = document.createElement('canvas'); c.className = 'bas-onda'; c.setAttribute('aria-hidden', 'true');
      const r = new OndaLib.WaveRenderer(c, { alpha: true }); if (!r.ok) { falhou = true; return null; }
      const pic = document.createElement('canvas');
      c.addEventListener('webglcontextlost', () => { para(); W = null; });
      W = { c, r, pic }; return W;
    } catch (e) { falhou = true; return null; }
  }
  // os shaders compilam fora da linha principal; até ficarem prontos o envio segue sem a onda. Um ensaio invisível, com tudo o que a onda usa, evita a travada no primeiro quadro
  function pronta() {
    if (W.ok) return true; const e = W.r.state(); if (e < 0) { falhou = true; return false; } if (!e) return false;
    const s = OndaLib.defaultStyle('center'); W.c.width = W.c.height = W.pic.width = W.pic.height = 8; W.pic.getContext('2d', { willReadFrequently: true }).fillRect(0, 0, 8, 8);
    ['content', 'revealed'].forEach((q) => W.r.setScreen(W.pic, 8, 8, s.blur, q)); W.r.prime(OndaLib.waveFront(0.2, { x: 2, y: 2, w: 4, h: 4 }, 8, 8, s), s, OndaLib.rimLumps(0, 8, 8, 0, 0), { data: new Float32Array([4, 4, 18.5]), count: 1 }, {}); W.r.clearScreen('content'); W.r.clearScreen('revealed'); W.ok = true; return true;
  }
  // qualquer cor do CSS em [r, g, b]
  const px = document.createElement('canvas'); px.width = px.height = 1; const pctx = px.getContext('2d', { willReadFrequently: true });
  const rgb = (cor) => { pctx.clearRect(0, 0, 1, 1); pctx.fillStyle = '#1428f5'; pctx.fillStyle = cor; pctx.fillRect(0, 0, 1, 1); return [...pctx.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  function estilo(alvo) {
    const i = document.createElement('i'); i.style.cssText = 'position:absolute;visibility:hidden;color:var(--ti)'; alvo.appendChild(i);
    const forte = rgb(getComputedStyle(i).color); i.style.color = 'var(--ti-cl)'; const claro = rgb(getComputedStyle(i).color); i.remove();
    const B = [255, 255, 255], P = [0, 0, 0]; const luz = document.documentElement.dataset.theme === 'light';
    const s = OndaLib.defaultStyle('center'); const k = Math.max(0.6, Math.min(2.2, Math.sqrt(innerWidth * innerHeight / (393 * 852))));
    s.palette = { colors: [forte, claro, mix(forte, P, 0.18), mix(claro, B, 0.45), forte, mix(claro, B, 0.2), mix(forte, claro, 0.5)], ahead: luz ? forte : mix(claro, B, 0.45), behind: mix(forte, P, 0.3) };
    Object.assign(s, { strength: 0.95, rimStrength: 0.85, amplitude: 30, lensWidth: 115, blur: 13, aberration: luz ? 0 : 0.2 }); // mais visível que o padrão: anel vivo, lente larga e um leve prisma
    s.anticipation = 0; s.pull = 0; s.inhale = 0; s.cornerRadius = 0; s.hairlineWidth /= Math.sqrt(k); s.particleSize /= Math.sqrt(k);
    return { s: luz ? OndaLib.lightStyle(s) : s, k, luz };
  }
  let ritmo = 16; // média de ms por quadro no último puxar
  function prepara(E, fino) {
    const w = innerWidth, h = innerHeight, bs = Math.min(2, devicePixelRatio || 1); const { c, r } = W; const cs = fino && ritmo < 24 ? bs : 1; // tela: nítida como o resto; se o aparelho não acompanhou o puxar, 1 ponto = 1 pixel
    E.vw = w / E.k; E.vh = h / E.k; E.bs = bs;
    if (c.width !== Math.round(w * cs) || c.height !== Math.round(h * cs)) { c.width = Math.round(w * cs); c.height = Math.round(h * cs); }
    r.setSize(E.vw, E.vh); r.clear(); if (!c.isConnected) document.body.appendChild(c);
    E.grao = OndaLib.makeParticles(E.s); E.dots = { data: new Float32Array(E.grao.length * 3), count: 0 }; E.f = OndaLib.newFront(); E.p = { x: 0, y: 0, a: 0 };
  }
  const caixa = (r, k) => ({ x: r.left / k, y: r.top / k, w: r.width / k, h: r.height / k });
  function graos(E, src) {
    let n = 0; for (const g of E.grao) { OndaLib.particleAt(g, E.f, src, E.s, E.p); if (E.p.a <= 0.002) continue; E.dots.data[n * 3] = E.p.x; E.dots.data[n * 3 + 1] = E.p.y; E.dots.data[n * 3 + 2] = Math.floor(g.size * 10) + Math.min(E.p.a, 0.999); n++; }
    E.dots.count = n;
  }
  // brilhos de fundo feitos em ::before/::after não entram na imagem: cada um vira por um instante um elemento de verdade, no mesmo lugar
  function brilhos(lista) {
    const feitos = lista.map(([el, ps]) => { if (!el) return null; const c = getComputedStyle(el, ps); if (c.backgroundImage === 'none' || c.display === 'none') return null; const i = document.createElement('i');
      i.style.cssText = `position:absolute;z-index:-1;pointer-events:none;left:${c.left};top:${c.top};width:${c.width};height:${c.height};translate:${c.translate};scale:${c.scale};border-radius:${c.borderRadius};opacity:${c.opacity};background-image:${c.backgroundImage}`; el.appendChild(i); return i; });
    return () => feitos.forEach((i) => i && i.remove());
  }
  // o vidro do cartão: desfoca o que já foi desenhado embaixo dele, reduzindo e ampliando (o iPhone não tem ctx.filter). O mesmo desfoque
  // fica na tela de verdade, atrás do cartão, no lugar do backdrop-filter: assim nada muda quando a onda termina
  function vidro(x, el, bs) {
    const b = el.getBoundingClientRect(); const m = 24, L = Math.max(0, b.left - m), T = Math.max(0, b.top - m), w = Math.min(innerWidth, b.right + m) - L, h = Math.min(innerHeight, b.bottom + m) - T; let de = x.canvas, r = [L * bs, T * bs, w * bs, h * bs];
    for (const f of [2, 4, 8, 16, 8, 4, 2]) { const c = document.createElement('canvas'); c.width = Math.ceil(w * bs / f); c.height = Math.ceil(h * bs / f); const k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(de, ...r, 0, 0, c.width, c.height); de = c; r = [0, 0, c.width, c.height]; }
    x.save(); x.beginPath(); x.roundRect(b.left, b.top, b.width, b.height, parseFloat(getComputedStyle(el).borderRadius) || 0); x.clip(); x.drawImage(de, L, T, w, h); x.restore();
    const v = document.createElement('canvas'); v.className = 'bas-fe-vidro'; v.width = Math.round(b.width); v.height = Math.round(b.height); v.getContext('2d').drawImage(de, L - b.left, T - b.top, w, h);
    v.style.cssText = `left:${el.offsetLeft}px;top:${el.offsetTop}px;width:${el.offsetWidth}px;height:${el.offsetHeight}px;border-radius:${getComputedStyle(el).borderRadius}`; el.before(v);
  }
  // os símbolos dos bancos são máscaras de CSS: o desenho do arquivo pintado na cor do símbolo (invertido no Itaú e na XP, como em .inst-ic i.inv)
  const arq = new Map(); const arquivo = (i) => { const u = (/url\(["']?([^"')]+)/.exec(i.style.getPropertyValue('--m')) || [])[1]; if (!u) return null; let g = arq.get(u); if (!g) { g = new Image(); g.src = u; arq.set(u, g); } return g; };
  function logos(x, raiz) {
    raiz.querySelectorAll('.inst-ic > i').forEach((i) => { const g = arquivo(i); if (!g || !g.complete || !g.naturalWidth) return; const b = i.getBoundingClientRect(), p = i.parentElement.getBoundingClientRect(); if (!b.width) return;
      const inv = i.classList.contains('inv'), n = 4, c = document.createElement('canvas'); c.width = Math.ceil(b.width * n); c.height = Math.ceil(b.height * n); const k = c.getContext('2d');
      const e = (inv ? Math.max : Math.min)(c.width / g.naturalWidth, c.height / g.naturalHeight) * (/itau/.test(g.src) ? 1.14 : 1), lw = g.naturalWidth * e, lh = g.naturalHeight * e, xp = /xp\.png/.test(g.src) ? 1 : 0.5;
      k.fillStyle = getComputedStyle(i).backgroundColor; k.fillRect(0, 0, c.width, c.height); k.globalCompositeOperation = inv ? 'destination-out' : 'destination-in'; k.drawImage(g, (c.width - lw) * xp, (c.height - lh) * xp, lw, lh);
      x.save(); x.beginPath(); x.roundRect(p.left, p.top, p.width, p.height, parseFloat(getComputedStyle(i.parentElement).borderRadius) / (/%/.test(getComputedStyle(i.parentElement).borderRadius) ? 100 / p.width : 1) || 0); x.clip(); x.drawImage(c, b.left, b.top, b.width, b.height); x.restore(); });
  }
  // imagem de uma tela (o que a lente entorta)
  function fotografa(raizes, E, qual, fora) {
    const { pic, r } = W; const w = innerWidth, h = innerHeight; pic.width = Math.round(w * E.bs); pic.height = Math.round(h * E.bs);
    const x = pic.getContext('2d', { willReadFrequently: true }); if (!x) return; x.setTransform(E.bs, 0, 0, E.bs, 0, 0);
    x.fillStyle = `rgb(${rgb(getComputedStyle(document.body).backgroundColor)})`; x.fillRect(0, 0, w, h);
    raizes.forEach((raiz, k) => { if (k && raiz.matches('.bas-fe-c')) vidro(x, raiz, E.bs); // o cartão por último, sobre o vidro dele
    OndaLib.drawDom(x, raiz, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: w, bottom: h }, skip: (el) => el === W.c || el.matches(fora + ', .inst-ic > i') || (el !== raiz && el.matches('.bas-fe-c')) });
    });
    raizes.forEach((raiz) => logos(x, raiz)); r.setScreen(pic, E.vw, E.vh, E.s.blur, qual);
  }
  // a mesma onda, passando pela página como ela está (chega.js): sai de r (um círculo) e a tela volta ao normal atrás dela.
  // alvo: de onde vêm as cores (--ti e --ti-cl); fora: seletor do que chega, que não entra na imagem; ao(onda): chamada uma vez, com a imagem pronta (true) ou sem onda (false); muda: ajustes do estilo
  function passa(r, alvo, fora, ao, muda) {
    if (vivo || P || !pode()) { ao(false); return; } para(); let E, src, tot, ini = 0, t0 = 0, feito = 0, passou = 0;
    const este = vivo = { solta() { alvo.classList.remove('espera'); ['scroll', 'click'].forEach((q) => removeEventListener(q, acaba, true)); } }, acaba = () => { if (vivo === este) para(); };
    // ícones e logos só entram na imagem depois de lidos uma vez: um ensaio pede todos e a imagem de verdade vem logo depois
    try { OndaLib.drawDom(document.createElement('canvas').getContext('2d'), document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: innerWidth, bottom: innerHeight }, skip: (el) => el.matches(fora) }); document.querySelectorAll('.inst-ic > i').forEach(arquivo); } catch (e) { acaba(); ao(false); return; }
    setTimeout(() => { if (vivo !== este || !alvo.isConnected) { acaba(); ao(false); return; }
      try { E = estilo(alvo); Object.assign(E.s, muda); prepara(E, true); src = caixa(r, E.k); tot = OndaLib.duration(E.s) * 1000;
        const limpa = brilhos([...document.querySelectorAll('.bas-noite, .bas-gt-bg')].flatMap((el) => [[el, '::before'], [el, '::after']])); // o fundo do topo é desenhado em ::before/::after
        try { fotografa([document.body], E, 'content', fora); } finally { limpa(); } W.r.setScreen(W.pic, E.vw, E.vh, E.s.blur, 'revealed');
      } catch (e) { acaba(); ao(false); return; }
      ['scroll', 'click'].forEach((q) => addEventListener(q, acaba, true)); quadro = requestAnimationFrame((t) => { passo(t); ao(true); }); // rolou ou tocou: a imagem é da página como ela estava
    }, 140);
    const passo = (t) => {
      if (vivo !== este) return; ini = ini || t; feito += Math.min(40, t - (t0 || t)); t0 = t; const p = feito / tot; if (!W || W.r.lost || p >= 1 || t - ini > tot * 1.6) { para(); return; } // aparelho lento: não arrasta a onda
      const f = E.f; OndaLib.waveFront(p, src, E.vw, E.vh, E.s, null, f); if (f.hasCleared && !passou) { passou = feito; alvo.classList.remove('espera'); } const g = passou ? Math.max(0, 1 - (feito - passou) / 800) : 1;
      graos(E, src); W.r.render(f, E.s, OndaLib.rimLumps(feito / 1000, E.vw, E.vh, 0, E.s.rimPulse), E.dots, { floor: 0, gain: g * g * (3 - 2 * g), round: true, light: E.luz, core: E.luz ? 0 : 0.7, release: OndaLib.COVER_ZONE + E.s.swell + 12 });
      quadro = requestAnimationFrame(passo);
    };
  }
  function para() { cancelAnimationFrame(quadro); quadro = 0; if (vivo) { const v = vivo; vivo = null; v.solta(); if (v.fim) v.fim(); } if (W) { if (!W.r.lost) { W.r.clear(); W.r.clearScreen('content'); W.r.clearScreen('revealed'); } W.c.remove(); } }

  let P = null; // o puxar em curso
  // começa a puxar: a luz pulsa em volta da bola (batidas mais rápidas e largas quanto mais alto) e o conteúdo se inclina para ela
  function puxa(form, bola) {
    if (!pode()) return; para();
    const E = estilo(form); prepara(E); const t0 = performance.now(); P = { E, form, bola, pp: 0, v: 0, fase: 0, t: t0, sai: 0, alvo: [...form.querySelectorAll('.bas-nav, .bas-tit, .bas-lan-topo > *')].map((el) => ({ el, r: el.getBoundingClientRect() })) };
    E.s.gatherDots = 1; E.s.anticipation = 1e6; E.s.strength = E.luz ? 0.55 : 0.95; const um = P; // nunca "lança" durante o puxar: a frente é montada à mão
    const passo = () => {
      if (P !== um || !form.isConnected || !W) { if (P === um) { P = null; para(); } return; }
      const t = performance.now(), dt = Math.min(50, t - um.t); um.t = t; ritmo += (dt - ritmo) * 0.08; um.v += (um.pp - um.v) * Math.min(1, dt / 90); if (um.sai && um.v < 0.01) { P = null; inclina(um, 0); if (vivo) W.r.clear(); else para(); return; } // recolheu durante o voo: só limpa o desenho
      um.fase = (um.fase + dt / (1150 - um.v * 520)) % 1; const bat = um.fase; const b = bola.getBoundingClientRect(); const src = caixa(b, E.k); const f = E.f;
      OndaLib.waveFront(0, src, E.vw, E.vh, E.s, null, f); f.time = (t - t0) / 1000; f.hold = src.w / 2; f.launched = false; f.rim = 0; f.energy = 0; f.gravity = 0; f.swell = 6 * um.v;
      f.radius = src.w / 2 + bat * (40 + 190 * um.v); f.glow = um.v * Math.sin(Math.PI * Math.min(1, bat * 1.15)) * (1 - bat) * 1.5; f.sparkle = um.v;
      graos(E, src); W.r.render(f, E.s, OndaLib.rimLumps(f.time, E.vw, E.vh, 0, E.s.rimPulse), E.dots, { floor: 0, round: true, light: E.luz, core: 0 });
      inclina(um, um.v * (1 + 0.35 * Math.sin(Math.PI * 2 * bat)), b); quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
  }
  const inclina = (p, q, b) => p.alvo.forEach(({ el, r }) => { if (!q) { el.style.transform = el.style.transformOrigin = el.style.transition = el.style.willChange = ''; return; }
    el.style.transformOrigin = `${(b.left + b.width / 2 - r.left).toFixed(0)}px ${(b.top + b.height / 2 - r.top).toFixed(0)}px`; el.style.transition = 'none'; el.style.willChange = 'transform'; el.style.transform = `scale(${(1 - q * 0.035).toFixed(4)})`; });
  const move = (pp) => { if (P) P.pp = pp; };
  const desiste = () => { if (P) { P.pp = 0; P.sai = 1; } };

  // soltou para valer: a pulsação se recolhe
  function vai(form) { if (!pode()) return; desiste(); form.classList.add('onda'); }
  // el: a tela final, que espera escondida atrás do formulário
  const VOO = 680;
  function abre(el, fim) {
    const form = document.querySelector('.bas-lan.onda'); const bola = el.querySelector('.bas-fe-bola'), bt = form && form.querySelector('.bas-lan-bt'); if (!form || !bola || !pode()) return false;
    el.classList.add('com-onda', 'voando'); el.style.clipPath = 'circle(0px)'; const r = bola.getBoundingClientRect();
    // quem voa é uma cópia da tela final só com o círculo à vista (mesmo lugar e cores): só transform, não trava com o preparo das imagens
    const voo = el.cloneNode(true); voo.classList.add('bas-fe-voo'); voo.style.clipPath = ''; ['role', 'aria-modal', 'aria-label'].forEach((a) => voo.removeAttribute(a)); voo.setAttribute('aria-hidden', 'true'); voo.inert = true; document.body.appendChild(voo);
    const de = bt.getBoundingClientRect(); form.classList.add('voa');
    const nevoa = document.createElement('i'); nevoa.className = 'bas-nevoa'; nevoa.style.setProperty('--ny', (r.top + r.height / 2).toFixed(0) + 'px'); form.appendChild(nevoa);
    const op = { duration: VOO, easing: 'cubic-bezier(.45, 0, .15, 1)', fill: 'both' };
    const e = de.width / r.width, dx = de.left + de.width / 2 - r.left - r.width / 2, dy = de.top + de.height / 2 - r.top - r.height / 2; const an = voo.querySelector('.bas-fe-bola').animate([{ transform: `translate(${dx}px, ${dy}px) scale(${e})` }, { transform: 'none' }], op);
    // já pede os arquivos das logos e do avatar, para estarem prontos na hora da imagem
    setTimeout(() => { el.querySelectorAll('.inst-ic > i').forEach(arquivo); const seco = document.createElement('canvas').getContext('2d'); el.querySelectorAll('.bas-fe-em, .bas-fe-quem').forEach((x) => OndaLib.drawDom(seco, x, { origin: { left: 0, top: 0 } })); }, 40);
    let aberta = false; const este = vivo = { fim }; // fim (refazer a tela de baixo) pesa: só depois que a onda acaba, para não travar no meio
    const solta = este.solta = (ev) => { if (aberta) return; aberta = true; removeEventListener('pointerdown', solta, true); voo.remove(); el.style.clipPath = ''; el.classList.remove('voando'); if (ev && W && !W.r.lost) W.r.clearScreen('content'); };
    addEventListener('pointerdown', solta, true); // tocou antes de a onda passar: a tela final já é dele
    // as duas imagens são feitas no meio do voo, com os campos já recolhidos: antes da onda (luz, névoa e círculo) e depois dela (a tela final inteira)
    let E = null; const fotos = new Promise((ok) => setTimeout(() => { if (vivo !== este || aberta) return ok();
      if (P) { inclina(P, 0); P = null; } cancelAnimationFrame(quadro);
      try { E = estilo(form); prepara(E, true); el.style.clipPath = '';
        const amb = document.createElement('i'); amb.style.cssText = `position:fixed;inset:0;z-index:-1;background-image:${getComputedStyle(document.body, '::before').backgroundImage}`; document.body.appendChild(amb);
        const chao = form.querySelector('.bas-lan-chao'); const nv = nevoa.cloneNode(); nv.style.animation = 'none'; form.appendChild(nv);
        let limpa = brilhos([[chao, '::before'], [chao, '::after']]);
        try { fotografa([amb, chao, nv, bola], E, 'content', '.bas-fe-bola svg, .bas-lan-chao > i:first-child'); } finally { limpa(); amb.remove(); nv.remove(); }
        limpa = brilhos([[el.querySelector('.bas-fe-palco'), '::before']]); try { fotografa([el, el.querySelector('.bas-fe-c')], E, 'revealed', '.bas-fe-aro, .bas-fe-lado, .bas-fe-bola svg'); } finally { limpa(); }
      } catch (er) { E = null; } el.style.clipPath = 'circle(0px)'; ok(); }, 260));
    Promise.all([fotos, an.finished.catch(() => {})]).then(() => { if (vivo !== este || aberta) return; if (!E) { para(); return; } corre(el, E, r, este, () => aberta, solta, voo); });
    return true;
  }
  // a onda: sai do círculo (r) e a tela final aparece até onde ela passou
  function corre(el, E, r, este, aberta, solta, voo) {
    const src = caixa(r, E.k), tot = OndaLib.duration(E.s) * 1000; let t0 = 0, feito = 0, passou = 0; voo.style.zIndex = 419; // daqui em diante quem aparece é o círculo da tela final, com o cartão já na frente dele; a cópia fica atrás, só com o brilho em volta
    [el, voo].forEach((x) => { x.classList.add('chegou');
      x.querySelector('.bas-fe-bola').animate([{ scale: '1' }, { scale: '.93' }, { scale: '1.05' }, { scale: '1' }], { duration: 560, easing: 'ease-in-out' }); }); if (typeof basVibra === 'function') basVibra(20); // o pulso do círculo solta a onda
    const passo = (t) => {
      if (vivo !== este) return; if (!W || W.r.lost || !el.isConnected || el.classList.contains('sai')) { para(); return; } feito += Math.min(40, t - (t0 || t)); t0 = t; const p = feito / tot; if (p >= 1) // quadro atrasado não faz a onda pular
        { para(); return; }
      const f = E.f; OndaLib.waveFront(p, src, E.vw, E.vh, E.s, null, f);
      if (f.hasCleared && !passou) passou = feito; const g = passou ? Math.max(0, 1 - (feito - passou) / 800) : 1, ganho = g * g * (3 - 2 * g); // passou: a lente se desfaz aos poucos até a tela de verdade
      if (!aberta()) { if (f.hasCleared) solta(); else el.style.clipPath = `circle(${Math.max(r.width / 2, (f.radius - OndaLib.COVER_ZONE) * E.k).toFixed(1)}px at ${(f.ox * E.k).toFixed(1)}px ${(f.oy * E.k).toFixed(1)}px)`; }
      graos(E, src); W.r.render(f, E.s, OndaLib.rimLumps(p * tot / 1000, E.vw, E.vh, 0, E.s.rimPulse), E.dots, { floor: 0, gain: ganho, round: true, light: E.luz, core: E.luz ? 0 : 0.7, release: OndaLib.COVER_ZONE + E.s.swell + 12 });
      quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
  }
  // aquece quando uma inserção abre (o toque que a abriu): os shaders ficam prontos antes do gesto
  const aquece = (ja) => { if ((W && W.ok) || !(ja || document.querySelector('.bas-lan'))) return; if (!pode() && !falhou && !menos()) setTimeout(() => aquece(ja), 400); };
  let tA = 0; document.addEventListener('pointerup', () => { if (W && W.ok) return; clearTimeout(tA); tA = setTimeout(() => aquece(), 450); }, { passive: true });
  return { passa, pode, puxa, move, desiste, vai, abre, para, aquece };
})();
