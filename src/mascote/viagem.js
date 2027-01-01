/* A viagem do Cifrão (29/12/2026): um personagem só atravessa as telas. Ao abrir o assistente, o Cifrão que estava na tela (o do topo, o da bolinha ou o que passeava) sai de onde está,
   vira o rosto para onde vai, atravessa e pousa na conversa; ao voltar, faz o caminho inverso.
   Como nunca há dois: quem viaja é o próprio Cifrão da tela de chegada. Ele nasce já na pose, no tamanho e no lugar do outro, vai numa camada por cima de tudo (.vgm) e no fim volta ao lugar dele, com o mesmo desenho: não há troca na chegada.
   O corpo anda por uma animação do navegador (só transform); a pose entra pela do motor (`junta`). A tela que sai continua existindo por meio segundo (.vgm-f, os elementos de verdade, não uma foto) e se desfaz em cascata a partir dele.
   Sem View Transitions, que já derrubaram o Safari. Interrompível: voltar no meio parte de onde ele estiver. Com "reduzir movimento", a tela troca direto. */
const VGM = (() => {
  'use strict';
  const { min, max, abs, sin, cos, exp, hypot, sign, PI } = Math, sv = (v) => { v = max(0, min(1, v)); return v * v * (3 - 2 * v); }, lim = (v, a, b) => max(a, min(b, v));
  const menos = () => matchMedia('(prefers-reduced-motion: reduce)').matches, q = (s) => document.querySelector(s);
  let V = null; // a viagem em curso
  let toque = null; addEventListener('pointerdown', (e) => { toque = e.target; }, { capture: true, passive: true }); // abriu tocando num bloco que tem um Cifrão: é ele que vai

  // lugar, tamanho e inclinação de um Cifrão na tela, somando o que os pais fazem com ele
  function geo(h) {
    const b = h.getBoundingClientRect(), s = getComputedStyle(h), l = h.offsetWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); let r = 0, k = 1;
    for (let e = h; e && e !== document.documentElement; e = e.parentElement) { const c = getComputedStyle(e); if (c.transform !== 'none') { const m = new DOMMatrixReadOnly(c.transform); r += Math.atan2(m.b, m.a); k *= hypot(m.a, m.b); } if (c.rotate && c.rotate !== 'none') r += parseFloat(c.rotate) * PI / 180; if (c.scale && c.scale !== 'none') k *= parseFloat(c.scale); }
    return { x: b.left + b.width / 2, y: b.top + b.height / 2, r, k, l: l * k };
  }
  const visto = (h) => { if (!h || !h.isConnected) return false; const b = h.getBoundingClientRect(); return b.width > 8 && b.bottom > 20 && b.top < innerHeight - 8 && b.right > 8 && b.left < innerWidth - 8; };
  const daBola = (h) => h && h.closest('.bas-ia-fab');
  // o Cifrão que está à vista agora: o que viaja, o que passeia, o do bloco tocado, o do topo do Início, o da bolinha; por último, um que esteja na página
  function quem(comToque) {
    if (V) return V.host; const p = q('.bas-cif-solto .cifrao'); if (p) return p;
    const t = comToque && toque && toque.isConnected && toque.closest('[data-act]'), c = t && !t.matches('.bas-ia-fab') && t.querySelector('.cifrao'); if (visto(c)) return c;
    const topo = q('#view .bas-noite > .bas-fr-cif .cifrao'); if (topo && scrollY < 90) return topo;
    const b = q('#tabbar .bas-ia-fab'); if (b && !b.classList.contains('vazia') && visto(b)) return b.querySelector('.cifrao');
    return [...document.querySelectorAll('#view .cifrao')].filter(visto).sort((x, y) => y.offsetWidth - x.offsetWidth)[0] || null;
  }
  // o recorte de quem está na bolinha (sai dela para cima, como de um copo) ou atrás da folha do Início. Aberto = null
  const ABERTO = 'inset(-60px -60px -60px -60px round 0px 0px 0px 0px)';
  function recorte(h) { // [fechado, quase aberto]
    const b = daBola(h); if (b) { const r = b.getBoundingClientRect(), R = r.width / 2, f = (k) => `inset(-60px ${innerWidth - r.right - k}px ${innerHeight - r.bottom - k}px ${r.left - k}px round 0px 0px ${R}px ${R}px)`; return [f(0), f(34)]; }
    const s = h.closest('.bas-fr-cif') && q('#view .bas-secs'); if (!s) return null; const y = innerHeight - s.getBoundingClientRect().top, f = (k) => `inset(-60px -60px ${max(-60, y - k)}px -60px round 0px 0px 0px 0px)`; return [f(0), f(80)];
  }
  // a pose passa de um para o outro: quem chega começa exatamente como o outro estava
  function passaPose(a, b) {
    if (!a || !b || a === b) return; Object.assign(b, { atual: { ...a.atual }, origem: { ...a.atual }, atencao: a.atencao, t3: a.t3, priv: a.priv, seq: null, dorme: false }); b.gestoEm = b.elapsed + 2600;
    if (a.forma !== b.forma && a.mt >= 1) { const quer = b.forma, fixa = b.fixa; b.forma = b.pedido = a.forma; b.dFeito = ''; b.tForma = 0; b.fixa = true; setTimeout(() => { if (b.host.isConnected) window.Cifrao.forma(b.host, quer, fixa); }, 60); }
  }
  const redesenha = (a) => { if (!a) return; a.nm = 0; if (a.pele && window.Cif3D) { a.pele(a.atual, a.vis); try { Cif3D.pinta(performance.now()); } catch (e) { /* o próximo quadro desenha */ } } };

  /* ---- o caminho: um arco com peso. Ele se junta, sai, passa um nada do ponto e assenta ---- */
  function caminho(A, B, box, D) {
    const dx = B.x - A.x, dy = B.y - A.y, d = hypot(dx, dy) || 1, sobe = dy < 0, C = abs(dy) > abs(dx) ? { x: sobe ? A.x + dx * .1 : A.x + dx * .85, y: sobe ? A.y + dy * .55 : A.y + dy * .04 } : { x: A.x + dx / 2, y: min(A.y, B.y) - min(70, abs(dx) * .4) };
    const N = 36, ini = 90 / D, K = []; for (let i = 0; i <= N; i++) { const t = i / N, u = max(0, t - ini) / (1 - ini), e = u < .8 ? sv(u / .8) * .75 + (1 - (1 - u / .8) ** 3) * .25 : 1, z = u > .8 ? sin(PI * 2 * (u - .8) / .2) * exp(-3 * (u - .8) / .2) : 0, m = 1 - e;
      const x = m * m * A.x + 2 * m * e * C.x + e * e * B.x + dx / d * 7 * z, y = m * m * A.y + 2 * m * e * C.y + e * e * B.y + dy / d * 7 * z, s = A.s * (B.s / A.s) ** e;
      K.push({ transform: `translate3d(${(x - box / 2).toFixed(2)}px, ${(y - box / 2).toFixed(2)}px, 0) rotate(${(A.r + (B.r - A.r) * e).toFixed(4)}rad) scale(${s.toFixed(4)})` }); }
    return K;
  }
  // o que a viagem soma à pose: olha para onde vai, se junta, estica no ar e amassa ao pousar
  function pose(v) {
    const { D, dx, dy, d } = v, ux = dx / d, uy = dy / d;
    return (p) => { const t = v.t(), u = t / D, ini = t < 110 ? sin(PI * t / 110) : 0, olha = sv(t / 130) * (1 - sv((u - .72) / .28)), ar = u < .82 ? sin(PI * lim((t - 70) / (D * .82 - 70), 0, 1)) : 0, w = t - D * .8, chao = w > 0 ? exp(-w / 120) * cos(w / 46) * sv(w / 30) : 0;
      return { ...p, yaw: p.yaw + .34 * ux * olha, pitch: p.pitch + .12 * uy * olha, gazeX: lim(p.gazeX * (1 - olha) + .05 * ux * olha, -.055, .055), gazeY: lim(p.gazeY * (1 - olha) + .045 * uy * olha, -.05, .05), rotation: p.rotation + .2 * ux * ar, skew: (p.skew || 0) - .06 * ux * ar,
        scaleY: p.scaleY * (1 - .15 * ini + .1 * ar - .2 * chao), scaleX: p.scaleX * (1 + .11 * ini - .07 * ar + .15 * chao), eyeScaleX: p.eyeScaleX * (1 + .1 * olha), leftEyeSmile: max(p.leftEyeSmile, w > 60 ? .9 * exp(-(w - 60) / 420) : 0), rightEyeSmile: max(p.rightEyeSmile, w > 60 ? .9 * exp(-(w - 60) / 420) : 0), leftWink: p.leftWink * (1 - olha), rightWink: p.rightWink * (1 - olha) }; };
  }
  const ESTILO = ['width', 'height', 'margin', 'padding', 'filter', 'display', 'position', 'left', 'top', 'inset', 'rotate', 'transform', 'opacity', 'transition', 'boxSizing'], VARS = ['--cif-size', '--cif-body', '--cif-eyes', '--cif-luz', '--bas-tom-1', '--lz'];

  // leva `host` (já na página, no lugar dele) de `A` até lá. A = { g: geo, a: ator, corte }
  function parte(host, A) {
    const g = geo(host), cs = getComputedStyle(host), corteB = recorte(host), box = host.offsetWidth, l0 = g.l / g.k, raiz = host.closest('.bas-iax-orb, .bas-ia-fab');
    const w = document.createElement('div'), c = document.createElement('div'), vaga = document.createElement('span'); w.className = 'vgm'; w.setAttribute('aria-hidden', 'true'); c.className = 'vgm-c'; w.append(c); if (host.closest('[data-acesa]')) w.dataset.acesa = '';
    vaga.className = 'vgm-vaga'; vaga.style.cssText = `display:${cs.display === 'inline' ? 'inline-block' : cs.display};box-sizing:${cs.boxSizing};width:${cs.width};height:${cs.height};margin:${cs.margin};padding:${cs.padding};position:${cs.position};left:${cs.left};top:${cs.top};rotate:${cs.rotate || 'none'};transform:${cs.transform};visibility:hidden;pointer-events:none`;
    const vars = VARS.map((k) => [k, cs.getPropertyValue(k)]).filter((x) => x[1].trim()), filtro = cs.filter, W = cs.width, H = cs.height, P = cs.padding, giro = host.hasAttribute('data-sem-giro');
    host.replaceWith(vaga); vars.forEach(([k, x]) => host.style.setProperty(k, x)); Object.assign(host.style, { width: W, height: H, padding: P, margin: '0', filter: filtro, display: 'block', position: 'absolute', left: '0', top: '0', inset: '0 auto auto 0', rotate: 'none', transform: 'none', opacity: '1', transition: 'none', boxSizing: cs.boxSizing || 'border-box' }); host.removeAttribute('data-sem-giro');
    c.style.width = c.style.height = `${box}px`; c.append(host); document.body.append(w); if (raiz) raiz.classList.add('vgm-espera');
    const a = host.cifrao, B = { x: g.x, y: g.y, r: g.r, s: g.k }, S = { x: A.g.x, y: A.g.y, r: A.g.r, s: A.g.l / l0 }, dx = B.x - S.x, dy = B.y - S.y, d = hypot(dx, dy) || 1, D = lim(600 + d * .22, 620, 780) + (A.mais || 0);
    const an = c.animate(caminho(S, B, box, D), { duration: D, fill: 'both' }), v = V = { w, c, host, vaga, raiz, a, an, D, dx, dy, d, giro, vivo: true, t: () => an.currentTime || 0 };
    if (A.corte || corteB) { const [a0, a1] = A.corte || [ABERTO, ABERTO], [b0, b1] = corteB || [ABERTO, ABERTO]; // sai de trás da folha (ou da bolinha) e entra atrás dela
      w.animate([{ clipPath: a0, offset: 0 }, { clipPath: a0, offset: .14 }, { clipPath: a1, offset: .32 }, { clipPath: ABERTO, offset: .33 }, { clipPath: ABERTO, offset: .54 }, { clipPath: b1, offset: .55 }, { clipPath: b0, offset: .78 }, { clipPath: b0, offset: 1 }], { duration: D, fill: 'both' }); }
    if (a) { passaPose(A.a, a); a.anda = true; v.junta = pose(v); a.junta = v.junta; a.seq = null; redesenha(a); }
    const olha = () => { if (!v.vivo) return; if (host.parentNode !== c || !vaga.isConnected) return void solta(v, false); if (raiz && v.t() > D * .74) raiz.classList.remove('vgm-espera'); if (a && a.junta == null) a.junta = v.junta; v.rq = requestAnimationFrame(olha); }; v.rq = requestAnimationFrame(olha); // a tela foi refeita, ou a conversa levou o Cifrão: ele fica com quem o tem
    an.finished.then(() => pousa(v), () => {}); return v;
  }
  // chegou: se o lugar mudou no meio (o teclado, a conversa que rolou), um passinho até ele; depois volta a morar lá
  function pousa(v) {
    if (!v.vivo) return; const m = geo(v.vaga), h = geo(v.host), dx = m.x - h.x, dy = m.y - h.y; if (v.raiz) v.raiz.classList.remove('vgm-espera');
    if (!v.ajuste && hypot(dx, dy) > 1.5 && hypot(dx, dy) < innerHeight) { v.ajuste = true; const s = getComputedStyle(v.c).transform, box = v.c.offsetWidth; v.an = v.c.animate([{ transform: s }, { transform: `translate3d(${m.x - box / 2}px, ${m.y - box / 2}px, 0) rotate(${m.r}rad) scale(${m.k})` }], { duration: 200, easing: 'cubic-bezier(.3, .9, .3, 1)', fill: 'both' }); v.t = () => v.D; v.an.finished.then(() => pousa(v), () => {}); return; }
    solta(v, true);
  }
  function solta(v, emCasa) {
    if (!v.vivo) return; v.vivo = false; if (V === v) V = null; cancelAnimationFrame(v.rq); const { host, a } = v, dono = host.parentNode === v.c;
    ESTILO.forEach((k) => { host.style[k] = ''; }); VARS.forEach((k) => host.style.removeProperty(k)); if (v.giro) host.setAttribute('data-sem-giro', '');
    if (dono && v.vaga.isConnected) v.vaga.replaceWith(host); else v.vaga.remove(); v.w.remove(); document.querySelectorAll('.vgm-espera').forEach((x) => x.classList.remove('vgm-espera'));
    if (a) { const t0 = performance.now() - v.t(); v.t = () => performance.now() - t0; setTimeout(() => { if (a.junta === v.junta) { a.junta = null; a.anda = false; } }, emCasa ? 700 : 0); redesenha(a); } // o amassado da chegada termina já em casa
    if (typeof basCifVazia === 'function') basCifVazia(); if (emCasa) { if (typeof basVibra === 'function') basVibra(8); }
  }

  /* ---- a tela que sai e a que chega ---- */
  // os blocos à vista, do tamanho de um dedo a meio palmo: o que for maior é aberto
  function blocos(raiz, L = []) {
    for (const e of raiz.children) { if (L.length > 26 || e.matches('.vgm-f, .vgm-vaga, .bas-vivo, .bas-iax-brilho, .cifrao, svg, script, .ivt-abre .ivt, .bas-iax:not(.ivt-abre) .ivt-a')) continue; /* a lâmpada do Invest tem a abertura dela, e a frase da abertura não volta */ const r = e.getBoundingClientRect(); if (e.children.length && (r.width < 6 || r.height < 6)) { blocos(e, L); continue; } /* a casa de uma tela presa (position: fixed) não tem tamanho */ if (r.width < 6 || r.height < 6 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
      if (e.querySelector('.vgm-vaga') || r.height > innerHeight * .3 && e.children.length && !e.matches('.card')) blocos(e, L); else L.push([e, r]); } return L;
  }
  const TEXTO = '.bas-fr, .bas-gt-v, .bas-ev-v, .bas-noite-v, .bas-iax-ola, h1, h2', EA = 'cubic-bezier(.5, 0, .9, .5)', EB = 'cubic-bezier(.2, .9, .25, 1)';
  // cai em sequência, a começar do que está perto dele; o número e a frase se desfocam
  function desfaz(raiz, de) {
    blocos(raiz).forEach(([e, r]) => { const at = min(130, hypot(r.left + r.width / 2 - de.x, r.top + r.height / 2 - de.y) * .2);
      if (e.matches(TEXTO) || e.querySelector(':scope > h1, :scope > h2')) e.animate([{ opacity: 1, filter: 'blur(0px)', transform: 'none' }, { opacity: 0, filter: 'blur(12px)', transform: 'scale(.97)' }], { duration: 210, delay: at * .5, easing: 'ease-in', fill: 'both' });
      else e.animate([{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'translateY(9px) scale(.95)', offset: .3 }, { opacity: 0, transform: `translateY(${90 + r.height * .2}px) scale(.5)` }], { duration: 270, delay: at, easing: 'cubic-bezier(.4, 0, .8, .6)', fill: 'both' }); });
  }
  function chega(raiz, para, rapido) {
    const fill = raiz.matches('.bas-iax') ? 'both' : 'backwards'; // no assistente a animação fica posta, como era no CSS: é o que mantém o vidro dos botões como está
    blocos(raiz).forEach(([e, r]) => { const at = rapido ? 0 : 210 + min(220, hypot(r.left + r.width / 2 - para.x, r.top + r.height / 2 - para.y) * .32);
      if (e.matches(TEXTO)) e.animate([{ opacity: 0, filter: 'blur(12px)' }, { opacity: 1, filter: 'blur(0px)' }], { duration: 380, delay: at, easing: 'ease-out', fill: e.closest('.ivt') ? 'backwards' : fill });
      else e.animate([{ opacity: 0, transform: 'translateY(34px) scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: rapido ? 240 : 460, delay: at, easing: EB, fill: e.closest('.ivt') ? 'backwards' : fill }); });
  }
  // guarda a tela de agora fora da página: só o que está à vista, com o que já foi rolado no lugar
  function guarda() {
    const v = q('#view'), r = v.getBoundingClientRect(), H = innerHeight, y = scrollY, f = document.createElement('div'), d = document.createElement('div'); v.querySelectorAll('.vgm-f').forEach((x) => x.remove());
    const rol = [...v.querySelectorAll('.bas-rc-fila, [class*="fila"], [class*="carr"], .bas-iax-log, .bas-meses')].filter((e) => e.scrollLeft || e.scrollTop).map((e) => [e, e.scrollLeft, e.scrollTop]), fora = [], alto = [];
    (function poda(p, n) { for (const e of p.children) { const b = e.getBoundingClientRect(); if (!b.height && !b.width) continue; const pos = getComputedStyle(e).position; if (pos === 'fixed' || pos === 'sticky') continue; if (b.top > H + 20) fora.push(e); else if (b.bottom < -20) alto.push([e, b.height]); else if (b.height > H && n < 5) poda(e, n + 1); } })(v, 0);
    fora.forEach((e) => e.remove()); alto.forEach(([e, h]) => { e.textContent = ''; e.style.cssText += `;box-sizing:border-box;height:${h}px;min-height:0;visibility:hidden`; });
    const p1 = [...v.children].find((e) => e.getClientRects().length), r1 = p1 && p1.getBoundingClientRect(); f.className = 'vgm-f'; f.inert = true; f.setAttribute('aria-hidden', 'true'); d.style.cssText = `position:relative;box-sizing:border-box;padding-top:${r.top + y}px;margin-left:${r.left}px;width:${r.width}px;min-height:${H + y}px`; d.append(...v.childNodes); f.append(d);
    f.querySelectorAll('.bas-vivo').forEach((e) => e.style.setProperty('--vt', `${-Math.round(performance.now())}ms`));
    return { f, poe() { v.append(f); f.scrollTop = y; if (r1) { const r2 = p1.getBoundingClientRect(); if (abs(r1.top - r2.top) + abs(r1.left - r2.left) > .5) Object.assign(d.style, { marginTop: `${r1.top - r2.top}px`, marginLeft: `${r.left + r1.left - r2.left}px` }); } /* margens que se juntavam na página */ rol.forEach(([e, a, b]) => { e.scrollLeft = a; e.scrollTop = b; }); } };
  }
  let tBarra = 0; // sem mexer na opacidade: com ela, o vidro dos filhos se apaga
  function barra(sai) {
    const tb = q('#tabbar'), b = document.body; if (!tb) return; clearTimeout(tBarra); b.classList.toggle('vgm-barra', sai); if (!sai) document.querySelectorAll('.vgm-foi').forEach((x) => x.classList.remove('vgm-foi')); if (tb._vgm) tb._vgm.cancel(); if (!tb.getClientRects().length) { b.classList.remove('vgm-barra'); return; }
    const k = getComputedStyle(tb).scale; /* rolada, ela está menor: cai do tamanho em que estava */ tb._vgm = tb.animate(sai ? [{ translate: '0 0', scale: k }, { translate: '0 150px', scale: k }] : [{ translate: '0 150px' }, { translate: '0 -5px', offset: .7 }, { translate: '0 0' }], { duration: sai ? 320 : 480, delay: sai ? 70 : 120, easing: sai ? EA : EB, fill: 'both' });
    const acaba = () => { clearTimeout(tBarra); if (sai) { b.classList.remove('vgm-barra'); document.querySelectorAll('.vgm-foi').forEach((x) => x.classList.remove('vgm-foi')); } if (tb._vgm) tb._vgm.cancel(); tb._vgm = null; }; tBarra = setTimeout(acaba, sai ? 400 : 620);
  }

  // chamada por basTransicao: devolve true quando a troca de tela é a viagem dele
  function troca(dir, fn) {
    if (typeof modoBasico !== 'function' || !modoBasico() || !window.Cifrao || document.hidden || !document.body.animate) return false;
    const naIa = !!q('#view .bas-iax'), topo = basTopoPilha(), vaiIa = !!(topo && topo.t === 'ia' && S.basIaAba !== 'avisos'); if (naIa === vaiIa || naIa && dir === 'vai') return false;
    if (menos()) return false; const h0 = quem(vaiIa); if (!h0 || !h0.cifrao && !V) return false;
    const meio = !!V, A = { g: geo(h0), a: h0.cifrao, corte: meio ? null : recorte(h0) }, solto = h0.closest('.bas-cif-solto'); if (meio) solta(V, false); if (solto && S.basCifVolta && S.basCifVolta.ja) S.basCifVolta.ja();
    const bola = vaiIa && q('#tabbar .bas-ia-fab'); if (bola) bola.classList.add('vgm-foi'); if (!daBola(h0) && !meio && h0.isConnected) h0.replaceWith(Object.assign(document.createElement('span'), { className: 'vgm-vaga', style: `display:block;visibility:hidden;width:${h0.offsetWidth}px;height:${h0.offsetHeight}px` })); // o que sai não fica para trás
    const G = guarda(); fn(); window.Cifrao.montar(); if (vaiIa && typeof ivtVive === 'function') ivtVive(); // a cena da lâmpada (Invest) já nasce no lugar em que ele vai pousar
    const alvo = vaiIa ? basCifHost() : quem(false), some = () => setTimeout(() => G.f.remove(), 620);
    if (!visto(alvo) || !alvo.cifrao) { barra(vaiIa); G.poe(); G.f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'both' }); some(); return true; } // a tela de chegada não tem onde ele pousar
    const casa = alvo.closest('.bas-iax'); if (casa) casa.classList.add('vgm-in'); const v = parte(alvo, A); barra(vaiIa); /* depois de medir: a barra chega de baixo */ G.poe(); chega(casa || q('#view'), geo(v.vaga), meio); desfaz(G.f, A.g);
    G.f.animate([{ opacity: 1 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: meio ? 200 : 420, fill: 'both', easing: 'ease-in-out' }); some(); return true;
  }
  // vindo de uma cena por cima do app (a abertura): o Cifrão da tela (`alvo`) nasce como o de lá (`h0`) e pula até o lugar dele
  // com `veste`, ele dá uma volta no ar e, de costas, chama veste(): é quando a roupa aparece nele
  function de(h0, alvo, veste) {
    if (V || menos() || !visto(alvo) || !alvo.cifrao || !h0.cifrao) return false; const v = parte(alvo, { g: geo(h0), a: h0.cifrao, corte: null, mais: veste ? 480 : 200 }); v.w.style.zIndex = 401;
    if (veste) { const j = v.junta; v.junta = v.a.junta = (p) => { const q = j(p), g = sv((v.t() / v.D - .16) / .6); if (g > .42 && veste) { veste(); veste = null; } return { ...q, volta: g > 0 && g < 1, yaw: q.yaw + (v.dx < 0 ? -2 : 2) * PI * (g < 1 ? g : 0) }; }; }
    return true;
  }
  return { troca, de, get viva() { return !!V; } };
})();
