/* A pergunta que vira mensagem (App): a sugestão tocada, ou o texto digitado, sai do lugar, voa em arco e se transforma no balão da conversa.
   O balão de verdade já está no lugar, escondido, e só aparece quando a cópia chega: nada pisca nem se repete. Também é daqui a chegada da resposta:
   o balão cresce de onde estava o "pensando", o texto se revela e os cartões de dados nascem do canto dele.
   Só `transform` e `opacity`, por animações do navegador. Quem chama é o `iaRefresh`: `voqAntes()` lê a tela como estava e devolve o que fazer depois. */
'use strict';
const VOQ = { de: null, fim: null };
const VOQ_MOLA = 'cubic-bezier(.3, 1.45, .5, 1)';
const voqEl = (cls) => { const e = document.createElement('span'); e.className = cls; return e; };
const voqR = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
const voqVe = (r) => r.w > 0 && r.h > 0 && r.y + r.h > 0 && r.y < innerHeight && r.x + r.w > 0 && r.x < innerWidth;
// a cópia sai do contexto em que estava: leva junto as cores, a letra e as medidas de verdade
function voqCopia(el, r, liso) {
  const c = el.cloneNode(true), s = getComputedStyle(el); c.removeAttribute('id'); c.removeAttribute('data-act'); c.tabIndex = -1;
  const p = { position: 'absolute', left: '0', top: '0', margin: '0', boxSizing: 'border-box', width: `${r.w}px`, height: `${r.h}px`, minHeight: '0', maxWidth: 'none', animation: 'none', transition: 'none', color: s.color, font: s.font, letterSpacing: s.letterSpacing, textAlign: s.textAlign, padding: s.padding, display: s.display, gap: s.gap, alignItems: s.alignItems, justifyContent: s.justifyContent, whiteSpace: s.whiteSpace, borderRadius: s.borderRadius,
    background: liso ? 'none' : s.background, boxShadow: liso ? 'none' : s.boxShadow, border: liso ? '0 solid transparent' : s.border, backdropFilter: 'none', webkitBackdropFilter: 'none' };
  Object.keys(p).forEach((k) => c.style.setProperty(k.replace(/^webkit/, '-webkit').replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()), p[k], 'important'));
  return c;
}
// guarda de onde a pergunta sai, antes de a tela mudar (na captura, antes de quem responde ao toque)
function voqGuarda(el, txt) {
  if (iaRapido() || (S.ia && S.ia.pend) || typeof el.animate !== 'function') { VOQ.de = null; return; }
  const r = voqR(el); if (!voqVe(r)) { VOQ.de = null; return; }
  if (txt == null) { VOQ.de = { t: performance.now(), el, r, copia: r.h < 90 ? voqCopia(el, r, true) : null, fundo: r.h < 90 ? (() => { const c = voqCopia(el, r); c.textContent = ''; return c; })() : null }; return; }
  if (!txt) { VOQ.de = null; return; }
  const s = getComputedStyle(el), x = (voqGuarda.cv = voqGuarda.cv || document.createElement('canvas')).getContext('2d'); x.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; const pl = parseFloat(s.paddingLeft) || 0;
  const w = Math.min(r.w - pl, x.measureText(txt).width + (parseFloat(s.letterSpacing) || 0) * txt.length + 6), c = voqEl('voq-txt'); c.textContent = txt; // o que estava escrito no campo, sem o campo
  Object.assign(c.style, { width: `${w}px`, height: `${r.h}px`, lineHeight: `${r.h}px`, font: s.font, color: s.color, letterSpacing: s.letterSpacing }); c.style.lineHeight = `${r.h}px`;
  VOQ.de = { t: performance.now(), el, r: { x: r.x + pl, y: r.y, w, h: r.h }, copia: c, fundo: null };
}
document.addEventListener('click', (e) => { const el = e.target.closest && e.target.closest('.bas-iax [data-act="ia-perg"]'); if (el) voqGuarda(el); }, true);
document.addEventListener('submit', (e) => { const f = e.target; if (f.matches && f.matches('.bas-iax-f') && f.elements.q) voqGuarda(f.elements.q, f.elements.q.value.trim()); }, true);
document.addEventListener('pointerdown', (e) => { if (VOQ.fim && e.target.closest && e.target.closest('.bas-iax')) VOQ.fim(); }, true); // tocou no meio do voo: chega na hora

// lê a tela antes da mudança; devolve a função que anima depois dela (ou null)
function voqAntes() {
  const tela = document.querySelector('.bas-iax'), log = tela && tela.querySelector('.bas-iax-log'); if (!log || iaRapido() || typeof log.animate !== 'function') { VOQ.de = null; return null; }
  const st = iaEstado(), u = st.msgs[st.msgs.length - 1] || {}; if (VOQ.fim) VOQ.fim();
  const de = VOQ.de && performance.now() - VOQ.de.t < 700 ? VOQ.de : null; const dig = log.querySelector('.ia-m.dig');
  if (st.pend && u.de === 'eu' && !dig) { VOQ.de = null; // a pergunta acabou de ser enviada
    // o que se desfaz: a saudação e as outras sugestões à vista (na conversa, as fichas)
    const vazia = !log.querySelector('.ia-m'); const L = [...tela.querySelectorAll(vazia ? '.bas-iax-ola > *, .bas-iax-ch' : '.bas-iax-fi .ia-ficha')].filter((x) => !de || x !== de.el).map((x) => [x, voqR(x)]).filter((x) => voqVe(x[1])).slice(0, 14).map(([x, r]) => [voqCopia(x, r), r]);
    const antes = [...log.querySelectorAll(':scope > :not(.bas-iax-av)')].map((x) => [x, voqR(x).y]);
    return () => voqEnvia(tela, log, de, L, antes); }
  if (!st.pend && u.de === 'ia' && dig) { const r = voqR(dig); return () => voqChega(log, r); }
  return null;
}
const voqToca = (el, q, o) => el.animate(q, Object.assign({ duration: 320, easing: 'cubic-bezier(.2, .85, .2, 1)', fill: 'backwards' }, o));

function voqEnvia(tela, log, de, L, antes) {
  const eu = [...log.querySelectorAll('.ia-m.eu')].pop(); if (!eu) return; const dig = log.querySelector('.ia-m.dig'), fi = tela.querySelector('.bas-iax-fi');
  [eu, dig].forEach((x) => { if (x) x.style.animation = 'none'; });
  const T = voqR(tela), b = voqR(eu), s = getComputedStyle(eu); const sobe = antes.filter(([x]) => x.isConnected).map(([x, y]) => [x, y - voqR(x).y]).filter(([, d]) => Math.abs(d) > 1);
  const cx = de ? de.r.x + de.r.w / 2 : 0, cy = de ? de.r.y + de.r.h / 2 : 0;
  // daqui em diante, só escrita
  const w = voqEl('voq'); w.setAttribute('aria-hidden', 'true');
  L.forEach(([c, r]) => { c.style.setProperty('left', `${r.x - T.x}px`, 'important'); c.style.setProperty('top', `${r.y - T.y}px`, 'important'); w.append(c); const d = de ? Math.min(1, Math.hypot(r.x + r.w / 2 - cx, r.y + r.h / 2 - cy) / 420) : 0;
    c.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${r.y + r.h / 2 < cy ? -10 : 12}px) scale(.94)` }], { duration: 240, delay: d * 90, easing: 'cubic-bezier(.4, 0, .8, .6)', fill: 'both' }); });
  sobe.forEach(([x, d]) => x.animate([{ translate: `0 ${d}px` }, { translate: '0 0' }], { duration: 460, easing: 'cubic-bezier(.2, .9, .2, 1)' }));
  if (fi) voqToca(fi, [{ opacity: 0 }, { opacity: 1 }], { delay: 260 });
  if (dig) { dig.style.transformOrigin = '0 60%'; dig.animate([{ opacity: 0, transform: 'translateY(8px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: de ? 470 : 160, easing: VOQ_MOLA, fill: 'backwards' }); }
  if (!de) { voqToca(eu, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }]); tela.append(w); setTimeout(() => w.remove(), 420); return; }
  const o = de.r, dx = cx - (b.x + b.w / 2), dy = cy - (b.y + b.h / 2), dur = 640; eu.style.opacity = '0';
  const X = voqEl('voq-x'), Y = voqEl('voq-y'), B = voqEl('voq-b'), P = eu.querySelector('p').cloneNode(true); X.style.left = `${b.x - T.x + b.w / 2}px`; X.style.top = `${b.y - T.y + b.h / 2}px`; X.append(Y); w.append(X);
  const poe = (el, W, H) => { [['position', 'absolute'], ['width', `${W}px`], ['height', `${H}px`], ['left', `${-W / 2}px`], ['top', `${-H / 2}px`]].forEach(([k, v]) => el.style.setProperty(k, v, 'important')); Y.append(el); };
  const A = { duration: dur, fill: 'both' };
  // dois fundos (a sugestão e o balão) mudam de forma juntos; o do balão aparece por cima e o outro sai quando já está coberto
  if (de.fundo) { poe(de.fundo, o.w, o.h); de.fundo.animate([{ opacity: 1, transform: 'none' }, { opacity: 1, offset: 0.5 }, { opacity: 0, offset: 0.62 }, { opacity: 0, transform: `scale(${b.w / o.w}, ${b.h / o.h})` }], { ...A, easing: 'cubic-bezier(.45, 0, .2, 1)' }); }
  Object.assign(B.style, { background: s.background, borderRadius: s.borderRadius, boxShadow: s.boxShadow }); poe(B, b.w, b.h); const alto = o.h > 90;
  B.animate([{ opacity: 0, transform: alto ? 'scale(.5)' : `scale(${(de.fundo ? o.w : o.w + 26) / b.w}, ${o.h / b.h})` }, { opacity: 0, offset: 0.06 }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: 'none' }], { ...A, easing: 'cubic-bezier(.45, 0, .2, 1)' });
  // as letras: as da sugestão somem enquanto as do balão surgem, sempre em escala igual dos dois lados (não deformam)
  const k = Math.max(0.6, Math.min(1.1, b.w / o.w));
  if (de.copia) { poe(de.copia, o.w, o.h); de.copia.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, offset: 0.36 }, { opacity: 0, transform: `scale(${k})` }], { ...A, easing: 'cubic-bezier(.4, 0, .2, 1)' }); }
  Object.assign(P.style, { font: s.font, color: s.color, letterSpacing: s.letterSpacing, padding: s.padding, boxSizing: 'border-box', margin: '0' }); poe(P, b.w, b.h);
  P.animate([{ opacity: 0, transform: `scale(${1 / k})` }, { opacity: 0, offset: 0.22 }, { opacity: 1, offset: 0.46 }, { opacity: 1, transform: 'none' }], { ...A, easing: 'cubic-bezier(.4, 0, .2, 1)' });
  // o arco: sobe primeiro e só depois vai para o lado; passa um nada do lugar e assenta
  tela.append(w); X.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: dur, easing: 'cubic-bezier(.62, 0, .22, 1)', fill: 'both' });
  const voo = Y.animate([{ transform: `translateY(${dy}px) scale(.97)`, easing: 'cubic-bezier(.3, .1, .2, 1)' }, { transform: `translateY(${-Math.min(7, Math.abs(dy) * 0.03)}px) scale(1.03)`, offset: 0.74, easing: 'cubic-bezier(.35, 0, .3, 1)' }, { transform: 'none' }], { duration: dur, fill: 'both' });
  let foi = false; const fim = () => { if (foi) return; foi = true; VOQ.fim = null; eu.style.opacity = ''; w.remove(); }; VOQ.fim = fim; voo.finished.then(fim, fim); setTimeout(fim, dur + 400);
  if (typeof basSom === 'function') basSom('carta'); if (de.el.matches('input')) voqToca(de.el, [{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1 }]); // o convite do campo só volta depois que o texto saiu
}

// a resposta: o balão cresce de onde estava o "pensando"
function voqChega(log, d) {
  const M = [...log.querySelectorAll('.ia-m.ia:not(.dig)')].pop(); if (!M) return; M.style.animation = 'none'; const r = voqR(M), p = M.querySelector(':scope > p'), cartao = M.nextElementSibling && M.nextElementSibling.matches('.vv') ? M.nextElementSibling : null, acs = (cartao || M).nextElementSibling;
  M.style.transformOrigin = `${Math.max(12, Math.min(r.w, d.x - r.x + 16))}px 14px`;
  M.animate([{ opacity: 0, transform: `translateY(${Math.max(-60, Math.min(60, d.y - r.y))}px) scale(.55, .4)` }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.25, 1.2, .4, 1)', fill: 'backwards' });
  const t0 = p ? 150 + voqRevela(p) : 200;
  [...M.children].filter((x) => x !== p).forEach((x, i) => { x.style.transformOrigin = '0 0'; voqToca(x, [{ opacity: 0, transform: 'translateY(8px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 240 + i * 80 }); });
  if (cartao) { cartao.style.transformOrigin = '30px -10px'; voqToca(cartao, [{ opacity: 0, transform: 'translateY(-16px) scale(.3)' }, { opacity: 1, offset: 0.45 }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 260, easing: 'cubic-bezier(.25, 1.25, .4, 1)' }); setTimeout(() => vvToca(cartao), 620); }
  if (acs && acs.matches('.ia-acs')) voqToca(acs, [{ opacity: 0 }, { opacity: 1 }], { delay: Math.max(t0, cartao ? 900 : 300) });
}
// o texto se revela palavra por palavra; as palavras ficam em <span> marcados para a tradução não mexer. Devolve quanto dura
function voqRevela(p) {
  if (document.documentElement.lang && !/^pt/i.test(document.documentElement.lang)) { voqToca(p, [{ opacity: 0 }, { opacity: 1 }], { delay: 140 }); return 300; } // traduzido na tela: aparece inteiro
  const T = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), N = []; while (T.nextNode()) N.push(T.currentNode);
  const W = []; N.forEach((n) => { const f = document.createDocumentFragment(); n.data.split(/(\s+)/).forEach((x) => { if (!x) return; if (/^\s+$/.test(x)) { f.append(x); return; } const s = voqEl('voq-w'); s.translate = false; s.textContent = x; f.append(s); W.push(s); }); n.replaceWith(f); });
  const passo = Math.min(30, 800 / Math.max(1, W.length)); W.forEach((s, i) => s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 150 + i * passo, fill: 'backwards', easing: 'ease-out' })); return W.length * passo + 240;
}
