/* Os sons do app em quatro níveis (31/12/2026, pedido do Nathan: fiel ao controle de sons do Sudoku que ele mandou em vídeo): do Desligado ao
   Completo, cada nível soma os sons do anterior. Quem decide se um som toca é snsToca, consultado por sons.js; o que cada tipo pede está em SNS_MIN
   (som novo: uma palavra ali). Guardado em S.profile.prefs: sons === false é o Desligado, e somNivel (1 a 3) fica guardado para quando a pessoa ligar
   de novo. Sem escolha vale o 2, que é o que o app sempre tocou. O 3 é o único que toca nas abas, no voltar e nos algarismos que giram.
   A folha (sonsFolha) abre em Perfil › Avisos e sons: cartão solto, a nota no meio, números e notas em volta que ganham cor conforme o nível.
   Sem Cifrão nela, de propósito. O dedo anda animações paradas (currentTime), sem escrever estilo a cada quadro.
   A parte de cima do arquivo é pura (tests/sons.test.js). */
'use strict';
const SNS_NIVEIS = [['Desligado', 'Nenhum som no app.'], ['Essencial', 'Quando você salva, investe ou recebe um aviso.'],
  ['Movimentos', 'Mais os gráficos, os cartões, as chaves e o Cifrão.'], ['Completo', 'Tudo tem som, até as abas e cada número que gira.']];
const SNS_PADRAO = 2;
const SNS_MIN = [[3, /^(aba|volta|num|toque)$/],
  [2, /^(vidrinho|dente|carta|vira|cor|dia|noite|abre|fecha|esconde|mostra|liga|desliga|globo|estrela|pega|encaixa|cifrao|plim|bolha|moeda-gira|ab-.+)$/]];
const snsMin = (tipo) => (SNS_MIN.find((x) => x[1].test(tipo)) || [1])[0]; // o resto são os momentos (salvar, investir, conquistar, errar), os avisos e o assistente
const snsNivel = (prefs) => (!prefs ? SNS_PADRAO : prefs.sons === false ? 0 : [1, 2, 3].includes(prefs.somNivel) ? prefs.somNivel : SNS_PADRAO);
const snsToca = (tipo, nivel) => nivel >= snsMin(tipo);
if (typeof module !== 'undefined') module.exports = { SNS_NIVEIS, snsMin, snsNivel, snsToca };

const snsAgora = () => snsNivel(typeof S !== 'undefined' && S && S.profile && S.profile.prefs);
function snsPoe(n) { const p = S.profile.prefs, era = snsAgora(); if (n === era) return; if (n) { p.sons = true; p.somNivel = n; } else p.sons = false; if (!era && window.basSomPrepara) basSomPrepara('app'); touch('profile'); }

const snsSvg = (v, d) => `<svg viewBox="0 0 ${v} ${v}" fill="currentColor" aria-hidden="true">${d}</svg>`;
const SNS_NOTAS = '<circle cx="12" cy="37.5" r="7"/><circle cx="34" cy="33" r="7"/><path d="M14.6 38V15.2c0-4.2 2-6.8 5.9-7.8l13-3.3c4.3-1.1 7.5 1.3 7.5 5.6V33.5h-4.4V17.2L19 21.6V38z"/>';
const SNS_BRI = (x, y, r) => `<path d="M${x} ${y - r}c${r * .16} ${r * .62} ${r * .38} ${r * .84} ${r} ${r}c-${r * .62} ${r * .16}-${r * .84} ${r * .38}-${r} ${r}c-${r * .16}-${r * .62}-${r * .38}-${r * .84}-${r}-${r}c${r * .62}-${r * .16} ${r * .84}-${r * .38} ${r}-${r}z" stroke="currentColor" stroke-width="${r * .16}" stroke-linejoin="round"/>`;
const SNS_F = {
  notas: snsSvg(48, SNS_NOTAS), nota: snsSvg(24, '<circle cx="8.4" cy="18.2" r="4.2"/><path d="M10.4 18.2V4.2c0-1.5 1.9-2 2.7-.8 1.3 2.2 5.7 3 5.7 7.6 0 1.5-.5 2.7-1.3 3.7-.5.5-1.2.1-1-.6.6-2.5-1.1-4-3.5-4.8v8.9z"/>'),
  clave: snsSvg(24, '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M9 20.6c.4 1.3 1.5 1.9 2.7 1.7 1.5-.2 2.2-1.4 1.9-3L11.4 6.2c-.4-2.4.5-4.6 1.7-4.6 1.3 0 1.8 1.7 1.5 3.5-.7 3.9-7.1 5.5-7.1 10.3 0 2.8 2.2 4.5 5 4.5 2.6 0 4.4-1.5 4.4-3.7 0-2-1.5-3.3-3.4-3.3-1.8 0-3 1.1-3 2.6"/>'),
  mudo: snsSvg(24, '<path d="M4 9.4h3.4L12 5.3c.6-.5 1.4-.1 1.4.7v12c0 .8-.8 1.2-1.4.7l-4.6-4.1H4c-.6 0-1-.4-1-1v-3.2c0-.6.4-1 1-1z"/><path d="M4.6 3.6l15.6 16.8" fill="none" stroke="var(--fd)" stroke-width="5"/><path d="M4.6 3.6l15.6 16.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
  som: snsSvg(24, '<path d="M4 9.4h3.4L12 5.3c.6-.5 1.4-.1 1.4.7v12c0 .8-.8 1.2-1.4.7l-4.6-4.1H4c-.6 0-1-.4-1-1v-3.2c0-.6.4-1 1-1z"/><path d="M16.4 9.2c1.5 1.5 1.5 4.1 0 5.6M18.9 6.6c2.9 2.9 2.9 7.9 0 10.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  tudo: snsSvg(48, `<g transform="translate(-1 5) scale(.88)">${SNS_NOTAS}</g><path d="M39 1l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" stroke="var(--fd)" stroke-width="5"/>${SNS_BRI(38, 13, 9)}`) };
const SNS_IC = ['mudo', 'som', 'notas', 'tudo'];
// em volta da nota, nos lugares do vídeo: [o quê, x %, y px, tamanho px, giro, cor]. Os números acendem no Essencial; as notas ganham cor nos Movimentos
const SNS_VOLTA = [['1', 7, 12, 17, -16], ['2', 21, 1, 18, 14], ['3', 39, 21, 23, -4], ['4', 25, 73, 22, 12], ['5', 61.5, 21, 21, -6], ['6', 85, 1, 17, 10], ['7', 76, 37, 23, 14], ['8', 74, 80, 27, -5], ['9', 92, 71, 20, 5],
  ['joinha', 26, 30, 21, -14, '#F0329B'], ['nota', 14.5, 53, 21, 12, '#4B53E6'], ['clave', 34, 98, 25, 8, '#F0713A'], ['joinha', 64.5, 100, 22, 12, '#8A3FF0'], ['nota', 84, 58, 22, 8, '#F0713A'], ['notas', 93, 19, 21, 8, '#6BA300']];

// o nome e a frase trocam letra a letra: as antigas caem para o lado para onde o dedo foi, as novas sobem no lugar
function snsTexto(el, t, lado) {
  if (el.dataset.t === t) return; el.dataset.t = t; const novo = document.createElement('span'), velho = el.lastElementChild; novo.textContent = t;
  el.querySelectorAll('.vai').forEach((x) => x.remove()); el.append(novo); if (!velho) return; velho.classList.add('vai'); velho.setAttribute('aria-hidden', 'true');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return velho.remove();
  const parte = (s) => { const w = s.textContent.split(/(\s+)/); s.textContent = ''; let k = 0; const L = []; w.forEach((p) => { if (!p.trim()) return s.append(p); const g = document.createElement('i'); g.className = 'p'; for (const c of p) { const e = document.createElement('i'); e.textContent = c; e._k = k++; g.append(e); L.push(e); } s.append(g); }); return L; };
  const cheio = novo.textContent, A = parte(velho), B = parte(novo), n = Math.max(A.length, B.length), passo = Math.min(15, 260 / n), ord = (e, q) => (lado < 0 ? q - 1 - e._k : e._k) * passo;
  novo.setAttribute('aria-label', cheio);
  A.forEach((e) => e.animate([{ transform: 'none', opacity: 1, filter: 'blur(0)' }, { transform: `translate(${lado * -5}px, -.5em) scale(.72)`, opacity: 0, filter: 'blur(3px)' }], { duration: 200, delay: ord(e, A.length), easing: 'ease-in', fill: 'both' }));
  let ult; B.forEach((e) => { const a = e.animate([{ transform: `translate(${lado * 6}px, .62em) scale(.7)`, opacity: 0, filter: 'blur(4px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 340, delay: 70 + ord(e, B.length), easing: 'cubic-bezier(.2, 1.3, .35, 1)', fill: 'both' }); if (!ult || e._k === (lado < 0 ? 0 : B.length - 1)) ult = a; });
  setTimeout(() => velho.remove(), 520); if (ult) ult.finished.then(() => { if (novo.isConnected && !novo.classList.contains('vai')) { novo.textContent = cheio; novo.removeAttribute('aria-label'); } }, () => {});
}

function sonsFolha() {
  if (document.querySelector('.sns')) return; document.querySelector('.bas-gp')?.remove(); if (window.basSomPrepara) basSomPrepara('app');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, U = SNS_NIVEIS.length - 1, w = document.createElement('div'); let n = snsAgora();
  w.className = 'bas-gp sns'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'sns-t');
  w.innerHTML = `<button class="bas-gp-fundo" data-act="bas-gp-fechar" aria-label="Fechar"></button><div class="bas-gp-f" data-glass-skip>
    <div class="sns-c" aria-hidden="true">${SNS_VOLTA.map(([f, x, y, t, g, c]) => `<span class="sns-v${c ? ' c' : ''}" style="left:${x}%;top:${y}px;font-size:${t}px;--gr:${g}deg${c ? `;--cr:${c}` : ''}">${!c ? f : f === 'joinha' ? icn('joinha') : SNS_F[f]}</span>`).join('')}
      <span class="sns-g">${SNS_F.notas}<i>${snsSvg(32, SNS_BRI(16, 16, 15))}</i><i>${snsSvg(32, SNS_BRI(16, 16, 15))}</i></span></div>
    <h3 id="sns-t">Cada toque<br>soa melhor.</h3><p class="sns-s">Escolha quanto som o app faz enquanto você usa.</p><hr>
    <div class="sns-n" aria-hidden="true" translate="no"><b></b><p></p></div>
    <div class="sns-t" role="slider" tabindex="0" aria-label="Quanto som o app faz" aria-valuemin="0" aria-valuemax="${U}" data-sem-puxar><i class="sns-fl"><i></i></i>${SNS_IC.map((x, i) => `<span class="sns-ic" style="--i:${i}" aria-hidden="true">${SNS_F[x]}</span>`).join('')}
      <i class="sns-b"><i class="sns-b2">${SNS_IC.map((x) => `<span aria-hidden="true">${SNS_F[x]}</span>`).join('')}</i></i></div>
    <small class="sns-o">Os sons não tocam com o celular no silencioso.</small><button type="button" class="sns-ok" data-act="bas-gp-fechar">Continuar</button></div>`;
  document.body.append(w); basSom('abre'); basGpArrastar(w); requestAnimationFrame(() => w.classList.add('on'));
  const s = (q) => w.querySelector(q), T = s('div.sns-t'), nome = s('.sns-n b'), frase = s('.sns-n p');

  /* o controle: p vai de 0 a U e só anda o tempo das animações paradas */
  let p = n, v = 0, anda = 0, dedo = null; const D = 1000 * U, op = { duration: D, easing: 'linear', fill: 'both' }; let AN = [];
  const mede = () => { AN.forEach((a) => a.cancel()); const c = T.clientWidth - T.clientHeight; AN = [s('.sns-b').animate([{ transform: 'none' }, { transform: `translateX(${c}px)` }], op), s('.sns-fl > i').animate([{ transform: `translateX(${-c}px)` }, { transform: 'none' }], op)];
    const some = (e, i, fora, dentro) => { const L = [[i - .55, fora], [i - .1, dentro], [i + .1, dentro], [i + .55, fora]].filter(([o]) => o > 0 && o < U).map(([o, f]) => ({ ...f, offset: o / U })); L.unshift({ ...(i === 0 ? dentro : fora), offset: 0 }); L.push({ ...(i === U ? dentro : fora), offset: 1 }); AN.push(e.animate(L, op)); };
    w.querySelectorAll('.sns-b2 > span').forEach((e, i) => some(e, i, { opacity: 0, transform: 'scale(.3)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' })); w.querySelectorAll('.sns-ic').forEach((e, i) => some(e, i, { opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.4)' })); AN.forEach((a) => a.pause()); poe(); };
  const poe = () => { const t = Math.max(0, Math.min(1, p / U)) * D; AN.forEach((a) => { a.currentTime = t; }); };
  const mola = (alvo) => { cancelAnimationFrame(anda); if (calmo) { p = alvo; v = 0; return poe(); } let t0 = performance.now(); const f = (t) => { if (!w.isConnected) return; const dt = Math.min(.034, Math.max(0, (t - t0) / 1000)); t0 = t; for (let k = 0; k < 4; k++) { v += (460 * (alvo - p) - 30 * v) * dt / 4; p += v * dt / 4; } if (Math.abs(alvo - p) < .002 && Math.abs(v) < .02) { p = alvo; v = 0; return poe(); } poe(); anda = requestAnimationFrame(f); }; anda = requestAnimationFrame(f); };

  // cada parada mostra o som dela, mesmo o que o nível de antes calava
  let vez = 0; const prova = (L) => { const m = ++vez; L.forEach(([t, ms, x]) => setTimeout(() => { if (m === vez && w.isConnected && !w.classList.contains('sai')) basSomProva(t, x); }, ms)); };
  const PROVA = [[['desliga', 0]], [['pago', 60]], [['liga', 40], ['vidrinho', 200, { h: .1 }], ['vidrinho', 290, { h: .4 }], ['vidrinho', 380, { h: .7 }], ['cifrao', 620]], [['aba', 40, { h: 0 }], ['aba', 190, { h: .3 }], ['aba', 340, { h: .6 }], ...[0, 1, 2, 3, 4, 5].map((i) => ['num', 520 + i * 62]), ['nova', 900]]];
  const diz = (lado) => { w.dataset.n = n; T.setAttribute('aria-valuenow', n); T.setAttribute('aria-valuetext', `${trd(SNS_NIVEIS[n][0])}. ${trd(SNS_NIVEIS[n][1])}`); snsTexto(nome, trd(SNS_NIVEIS[n][0]), lado); snsTexto(frase, trd(SNS_NIVEIS[n][1]), lado); };
  const troca = (q) => { q = Math.max(0, Math.min(U, q)); if (q === n) return; const lado = Math.sign(q - n); n = q; snsPoe(n); basVibraSeguro(8); diz(lado); prova(PROVA[n]); };
  const onde = (x) => { const r = T.getBoundingClientRect(), k = r.height / 2; return ((x - r.left - k) / (r.width - 2 * k)) * U; };
  T.addEventListener('pointerdown', (e) => { if (e.button > 0) return; e.preventDefault(); T.focus({ preventScroll: true }); cancelAnimationFrame(anda); try { T.setPointerCapture(e.pointerId); } catch (x) { /* sintético */ } const q = onde(e.clientX), pega = Math.abs(q - p) < .45; dedo = { d: pega ? q - p : 0, t: e.timeStamp, v: 0, andou: false, x0: e.clientX }; w.classList.add('pega'); if (!pega) { troca(Math.round(q)); mola(n); } });
  T.addEventListener('pointermove', (e) => { if (!dedo || (!dedo.andou && Math.abs(e.clientX - dedo.x0) < 4)) return; if (!dedo.andou) { dedo.andou = true; cancelAnimationFrame(anda); } const q = Math.max(0, Math.min(U, onde(e.clientX) - dedo.d)), dt = Math.max(1, e.timeStamp - dedo.t); dedo.v = .6 * dedo.v + .4 * ((q - p) / dt * 1000); dedo.t = e.timeStamp; p = q; poe(); troca(Math.round(p)); });
  const solta = () => { if (!dedo) return; const d = dedo; dedo = null; w.classList.remove('pega'); v = d.andou ? Math.max(-12, Math.min(12, d.v)) : 0; if (Math.abs(v) > 4) troca(Math.round(p + Math.sign(v) * .5)); mola(n); };
  T.addEventListener('pointerup', solta); T.addEventListener('pointercancel', solta);
  T.addEventListener('keydown', (e) => { const q = { ArrowRight: n + 1, ArrowUp: n + 1, ArrowLeft: n - 1, ArrowDown: n - 1, Home: 0, End: U }[e.key]; if (q == null) return; e.preventDefault(); troca(q); mola(n); });

  diz(1); mede(); const ro = window.ResizeObserver && new ResizeObserver(mede); if (ro) ro.observe(T); const volta = document.activeElement;
  w._esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); basGastoFechar(); } if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === T ? s('.sns-ok') : T).focus(); } }; addEventListener('keydown', w._esc, true); // antes do Esc da tela de baixo
  w._fecha = () => { removeEventListener('keydown', w._esc, true); vez++; cancelAnimationFrame(anda); if (ro) ro.disconnect(); basSom('fecha'); const l = document.querySelector('[data-act="bas-sons"] small'); if (l) l.textContent = trd(SNS_NIVEIS[n][0]); if (volta && volta.isConnected) volta.focus({ preventScroll: true }); };
  setTimeout(() => T.focus({ preventScroll: true }), 480);
}
