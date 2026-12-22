// Editar os widgets como no iPhone: segura um widget até os cartões balançarem; cada um ganha "−" (tirar) e, se tiver,
// o botão de tamanho; arrastar reordena com os outros deslizando para o lugar; "Pronto" termina. Nada redesenha a tela
// inteira enquanto edita: a rolagem fica onde está e, ao tirar um widget, os outros fecham o espaço.
(() => {
  const ABAS = () => (typeof BAS_SECS === 'object' ? BAS_SECS : {});
  const aba = () => (S && S.basAba) || 'inicio';
  const editando = () => S.basEdita && S.basEdita === aba() && ABAS()[aba()];
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vibra = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* sem vibração */ } };
  const som = () => { try { basSom('toque'); } catch (e) { /* sem som */ } };
  const lista = () => { const s = document.querySelector('.bas-sec[data-sec]'); return s ? s.parentElement : null; };
  const secs = () => { const L = lista(); return L ? [...L.querySelectorAll(':scope > .bas-sec[data-sec]')] : []; };
  const salva = () => { const a = aba(); const vis = secs().map((x) => x.dataset.sec); const resto = basOrdemDe(a).filter((id) => !vis.includes(id));
    const p = S.profile; p.basOrdem = p.basOrdem || {}; p.basOrdem[a] = vis.concat(resto); touch('profile'); };
  const nomeDe = (a, id) => ((ABAS()[a] || []).find((x) => x[0] === id) || [, id])[1];
  const tams = (id) => (aba() === 'inicio' && typeof BAS_WG === 'object' && BAS_WG[id] ? BAS_WG[id][1] : 'm');

  // FLIP: guarda onde cada irmão estava, muda o DOM e anima cada um da posição antiga para a nova
  function flip(muda, fora) {
    const L = lista(); const els = L ? [...L.children].filter((x) => x !== fora) : []; const r0 = new Map(els.map((e) => [e, e.getBoundingClientRect()]));
    muda(); if (quieto()) return;
    els.forEach((e) => { if (!e.isConnected) return; const a = r0.get(e); const b = e.getBoundingClientRect(); const dx = a.left - b.left; const dy = a.top - b.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) e.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 300, easing: 'cubic-bezier(.2, .9, .25, 1)' }); });
  }

  function entra() { if (!ABAS()[aba()]) return; S.basEdita = aba(); vibra(12); decora(); }
  function sai() { S.basEdita = null; fechaFolha(); document.documentElement.classList.remove('bas-edita'); document.querySelectorAll('.bas-ed-x, .bas-ed-t, .bas-ed-pe').forEach((x) => x.remove()); }

  // pinta o modo de edição depois de cada desenho da tela
  // número ímpar de pequenos: o último estica para a largura toda, para não sobrar buraco do lado
  // Início: o primeiro widget decide se sobe sobre o azul ou, se for a Família pequena, fica na emenda (como no basInicio)
  function topo() {
    const L = lista(); if (!L || aba() !== 'inicio' || !L.classList.contains('bas-secs')) return; const f = secs()[0]; if (!f) return;
    const ft = f.dataset.sec === 'familia' && f.classList.contains('t-p'); const sb = !ft && BAS_SOBE.includes(f.dataset.sec);
    L.classList.toggle('fam-topo', ft); L.classList.toggle('sobe', sb); const h = document.querySelector('.bas-noite'); if (h) h.classList.toggle('sobe', sb);
  }
  function solo() { topo(); const ps = secs().filter((x) => x.classList.contains('t-p') && x.dataset.sec !== 'familia'); ps.forEach((x, i) => x.classList.toggle('so', ps.length % 2 === 1 && i === ps.length - 1)); }
  function decora() {
    solo(); const on = editando(); document.documentElement.classList.toggle('bas-edita', !!on);
    if (!on) { document.querySelectorAll('.bas-ed-x, .bas-ed-t, .bas-ed-pe').forEach((x) => x.remove()); return; }
    const a = aba();
    secs().forEach((s, i) => { s.style.setProperty('--k', i % 4); const id = s.dataset.sec;
      if (!(typeof basIndFixo === 'function' && basIndFixo(id)) && !s.querySelector(':scope > .bas-ed-x')) s.insertAdjacentHTML('afterbegin', `<button type="button" class="bas-ed-x" data-ed="tira" aria-label="Tirar ${esc(nomeDe(a, id))} da tela"></button>`);
      const t = tams(id); const b = s.querySelector(':scope > .bas-ed-t'); const atual = (s.className.match(/\bt-([pmg])\b/) || [, 'm'])[1];
      if (t.length > 1 && !b) s.insertAdjacentHTML('afterbegin', `<button type="button" class="bas-ed-t" data-ed="tam" aria-label="Tamanho de ${esc(nomeDe(a, id))}: ${BAS_TAM_N[atual]}. Arraste a alça ou toque para trocar"></button>`); });
    if (!document.querySelector('.bas-ed-pe')) document.body.insertAdjacentHTML('beforeend', '<div class="bas-ed-pe" role="toolbar" aria-label="Editar widgets"><button type="button" class="bas-ed-add" data-ed="add"><span aria-hidden="true">+</span>Adicionar</button><button type="button" class="bas-ed-ok" data-ed="ok">Pronto</button></div>');
  }
  function fechaFolha() { if (document.querySelector('.bas-pp')) basPeriodoFechar(); }
  function abreFolha() {
    const a = aba(); if (a === 'inicio') { basGaleria(); return; } const fora = basOrdemDe(a).filter((id) => basOculto(a, id));
    basFolha('Adicione widgets', fora.length ? `<ul class="bas-ed-l">${fora.map((id) => `<li><span>${esc(nomeDe(a, id))}</span><button type="button" class="bas-ed-mais" data-ed-add="${id}" aria-label="Colocar ${esc(nomeDe(a, id))} na tela">+</button></li>`).join('')}</ul>` : '<p class="bas-p">Todos os widgets desta tela já estão nela.</p>');
  }
  // tirar: o widget encolhe e some; os outros deslizam e fecham o espaço
  function tira(s) {
    const id = s.dataset.sec; basWgVis(aba(), id, false); som(); vibra(6);
    const vai = () => flip(() => { s.remove(); solo(); }, s);
    if (quieto()) { vai(); return; } s.style.pointerEvents = 'none'; s.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.6)', opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' }).finished.then(vai, vai);
  }
  // tamanho: pequeno → médio → grande (só os que o widget tem); o conteúdo é desenhado de novo no tamanho novo
  // d: 0 troca para o próximo; +1 aumenta; -1 diminui (pela ordem pequeno < médio < grande)
  function tamanho(s, d) {
    const id = s.dataset.sec; const t = tams(id); const atual = (s.className.match(/\bt-([pmg])\b/) || [, t[0]])[1]; const ord = 'pmg'.split('').filter((x) => t.includes(x)); const i = ord.indexOf(atual);
    const nv = d ? ord[Math.max(0, Math.min(ord.length - 1, i + d))] : ord[(i + 1) % ord.length]; if (nv === atual) { s.animate([{ transform: 'scale(1)' }, { transform: `scale(${d > 0 ? 1.02 : 0.98})` }, { transform: 'scale(1)' }], { duration: 220 }); return; }
    basWgTam(aba(), id, nv); som(); vibra(6);
    const html = aba() === 'inicio' ? basSecsInicio()[id] : null;
    flip(() => { s.classList.remove(`t-${atual}`); s.classList.add(`t-${nv}`); if (html) s.innerHTML = html; decora(); });
    s.animate([{ transform: 'scale(.94)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3, 1.5, .5, 1)' });
  }

  // segurar para entrar no modo e já arrastar; no modo, segurar um instante e arrastar (um deslize rápido rola a página)
  let toque = null; let arr = null; let engoleClique = false;
  const ESPERA_FORA = 480; const ESPERA_DENTRO = 140;
  // alça de canto (como no iPhone): puxar para fora aumenta, para dentro diminui; um toque troca
  let puxa = false;
  document.addEventListener('pointerdown', (e) => {
    const h = e.target.closest('.bas-ed-t'); if (!h || e.button > 0) return; e.preventDefault(); const s = h.closest('.bas-sec[data-sec]'); const x0 = e.clientX; const y0 = e.clientY; puxa = true;
    try { h.setPointerCapture(e.pointerId); } catch (er) { /* sem captura */ }
    let feito = false; const mm = (ev) => { const dx = ev.clientX - x0; const dy = ev.clientY - y0; return Math.abs(dx) > Math.abs(dy) ? dx : dy; };
    // troca durante o arraste (ao passar de 26px), sem esperar soltar: no iPhone o pointerup às vezes vira pointercancel
    const mv = (ev) => { if (feito) return; const m = mm(ev); h.style.translate = `${Math.max(-20, Math.min(20, ev.clientX - x0))}px ${Math.max(-20, Math.min(20, ev.clientY - y0))}px`; if (Math.abs(m) >= 26 && s) { feito = true; h.style.translate = ''; tamanho(s, m > 0 ? 1 : -1); } };
    const up = (ev) => { h.removeEventListener('pointermove', mv); h.style.translate = ''; puxa = false; if (!feito && ev.type === 'pointerup' && s && Math.abs(mm(ev)) < 14) tamanho(s, 0); };
    h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up, { once: true }); h.addEventListener('pointercancel', up, { once: true });
  }, true);
  document.addEventListener('touchmove', (e) => { if (puxa) e.preventDefault(); }, { passive: false });
  document.addEventListener('pointerdown', (e) => {
    if (e.button > 0 || arr) return; engoleClique = false; const s = e.target.closest('.bas-sec[data-sec]'); if (!s || !ABAS()[aba()] || e.target.closest('.bas-ed-x, .bas-ed-t')) return;
    if (!lista() || !lista().contains(s) || basPilha().length) return;
    const dentro = editando(); const x0 = e.clientX; const y0 = e.clientY;
    toque = { s, x0, y0, t: setTimeout(() => { if (!toque) return; if (!dentro) entra(); comeca(toque.s, toque.x0, toque.y0); }, dentro ? ESPERA_DENTRO : ESPERA_FORA) };
  }, true);
  document.addEventListener('pointermove', (e) => {
    if (arr) { arr.px = e.clientX; arr.py = e.clientY; move(); return; }
    if (toque && (Math.abs(e.clientX - toque.x0) > 9 || Math.abs(e.clientY - toque.y0) > 9)) { clearTimeout(toque.t); toque = null; }
  }, true);
  const fim = () => { if (toque) { clearTimeout(toque.t); toque = null; } if (arr) solta(); };
  document.addEventListener('pointerup', fim, true); document.addEventListener('pointercancel', fim, true);
  // enquanto arrasta, a página não rola (o iPhone só respeita isso num touchmove não passivo)
  document.addEventListener('touchmove', (e) => { if (arr) e.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', (e) => { if (toque || arr) e.preventDefault(); }, true);

  // a posição do widget sem o deslocamento do dedo (na página, para não errar quando a tela rola)
  const casa = (s) => { const tr = s.style.translate; s.style.translate = ''; const r = s.getBoundingClientRect(); s.style.translate = tr; return { x: r.left + scrollX, y: r.top + scrollY }; };
  function comeca(s, x, y) {
    toque = null; engoleClique = true; vibra(8); basSom('pega'); const r = s.getBoundingClientRect();
    arr = { s, ox: x - r.left, oy: y - r.top, px: x, py: y, h: casa(s), trava: 0, rolar: 0, vel: 0 }; s.classList.add('bas-ed-pega');
  }
  function move() {
    const s = arr.s; const agora = performance.now();
    if (agora > arr.trava) {
      const o = secs().find((x) => { if (x === s) return false; const r = x.getBoundingClientRect(); return arr.px > r.left && arr.px < r.right && arr.py > r.top && arr.py < r.bottom; });
      if (o) { const depois = secs().indexOf(s) < secs().indexOf(o); flip(() => { if (depois) o.after(s); else o.before(s); solo(); }, s); arr.h = casa(s); arr.trava = agora + 220; vibra(4); basSom('dente'); }
    }
    s.style.translate = `${arr.px - arr.ox - (arr.h.x - scrollX)}px ${arr.py - arr.oy - (arr.h.y - scrollY)}px`;
    // perto da borda, a página rola sozinha
    const borda = 90; const y = arr.py; const v = y < borda ? -(borda - y) / 6 : y > innerHeight - borda - 40 ? (y - (innerHeight - borda - 40)) / 6 : 0; arr.vel = v;
    if (v && !arr.rolar) { const passo = () => { if (!arr || !arr.vel) { if (arr) arr.rolar = 0; return; } scrollBy(0, arr.vel); move(); arr.rolar = requestAnimationFrame(passo); }; arr.rolar = requestAnimationFrame(passo); }
  }
  function solta() {
    const s = arr.s; cancelAnimationFrame(arr.rolar); arr = null; s.classList.remove('bas-ed-pega'); s.classList.add('bas-ed-cai'); s.style.translate = '';
    solo(); setTimeout(() => s.classList.remove('bas-ed-cai'), 320); setTimeout(() => { engoleClique = false; }, 350); salva(); basSom('encaixa');
  }

  document.addEventListener('click', (e) => {
    const t = e.target;
    const ed = t.closest('[data-ed]'); if (ed) { e.preventDefault(); e.stopImmediatePropagation(); const k = ed.dataset.ed; const s = ed.closest('.bas-sec[data-sec]');
      if (k === 'ok') { sai(); som(); } else if (k === 'add') abreFolha(); else if (k === 'tira' && s) tira(s); else if (k === 'tam' && s && !e.detail) tamanho(s, 0); return; }
    const add = t.closest('[data-ed-add]'); if (add) { e.preventDefault(); e.stopImmediatePropagation(); basWgVis(aba(), add.dataset.edAdd, true); fechaFolha(); render(); return; }
    if (t.closest('.bas-addp-b')) setTimeout(fechaFolha, 0); // atalho Adicionar: escolheu, a folha fecha
    if (engoleClique) { engoleClique = false; if (t.closest('.bas-sec')) { e.preventDefault(); e.stopImmediatePropagation(); return; } }
    // no modo de edição os widgets não abrem nada; tocar fora deles (no fundo da folha) termina
    if (editando() && t.closest('.bas-sec[data-sec]')) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (editando() && t.closest('.bas-secs') && !t.closest('button, a')) sai();
  }, true);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && editando() && !document.querySelector('.bas-pp')) sai(); });
  // trocou de aba ou de tela: sai do modo
  let pend = 0; new MutationObserver(() => { if (pend) return; pend = setTimeout(() => { pend = 0; if (S.basEdita && (S.basEdita !== aba() || basPilha().length)) sai(); else decora(); }, 30); }).observe(document.body, { childList: true, subtree: true });
})();

// Saúde financeira: o Cifrão lê a "ficha" das suas finanças (os olhos correm as linhas), termina e reage à nota
(() => {
  const liga = (w) => {
    if (w.dataset.on) return; w.dataset.on = '1'; const h = w.querySelector('.cifrao'); const pap = w.querySelector('.bas-sdx-pap'); const nota = w.dataset.nota === '' ? null : +w.dataset.nota;
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; const C = () => window.Cifrao;
    const olha = (x, y) => h && h.dispatchEvent(new CustomEvent('cifrao:olhar', { detail: { x, y } }));
    const fim = () => { w.classList.add('lido'); try { if (nota == null) C().expressao(h, 'confuso'); else if (nota >= 80) { C().expressao(h, 'comemorando'); setTimeout(() => C().forma(h, 'mais'), 900); } else if (nota >= 60) C().expressao(h, 'confiante'); else C().expressao(h, 'frio'); } catch (e) { /* sem Cifrão */ } };
    if (quieto) { fim(); return; }
    setTimeout(() => { try { C().expressao(h, 'pensando'); } catch (e) { /* ignora */ } }, 300);
    // cada linha: da esquerda para a direita, descendo
    const linhas = [...pap.querySelectorAll('i')]; let k = 0;
    const le = () => { if (!w.isConnected) return; if (k >= linhas.length) { fim(); return; } const r = linhas[k].getBoundingClientRect(); pap.style.setProperty('--l', k); olha(r.left, r.top); setTimeout(() => olha(r.right, r.top), 380); k++; setTimeout(le, 720); };
    setTimeout(le, 700);
  };
  new MutationObserver(() => document.querySelectorAll('.bas-sdx-le:not([data-on])').forEach(liga)).observe(document.body, { childList: true, subtree: true });
})();

// Cartão: a pilha dos próximos cartões atrás do atual mostra que dá para passar (tocar ou arrastar passa)
(() => {
  const vai = (d) => { try { const ks = basGastoInsts().map((x) => x.k); const t = basPilha()[basPilha().length - 1]; const i = ks.indexOf(t.id); if (ks.length < 2 || i < 0) return; t.id = ks[(i + d + ks.length) % ks.length]; S.basCtDir = d; basSom('carta'); render(); } catch (e) { /* ignora */ } };
  // os próximos cartões (até 2) ficam atrás do atual, só a borda direita aparece; tocar na pilha passa para o próximo
  const poe = () => { const c = document.querySelector('.bas-ct2-card'); if (!c || c.parentElement.querySelector('.bas-ct2-pilha')) return; let ks = []; try { ks = basGastoInsts().map((x) => x.k); } catch (e) { return; }
    const i = ks.indexOf(c.dataset.id); const n = ks.length; if (n < 2 || i < 0) return; const nm = (k) => { try { return instDe(k)[1]; } catch (e) { return ''; } };
    const prox = [1, 2].filter((j) => j < n).map((j) => [j, ks[(i + j) % n]]).reverse();
    c.insertAdjacentHTML('afterend', `<button type="button" class="bas-ct2-pilha" data-ct-seta="1" aria-label="Próximo cartão: ${esc(nm(ks[(i + 1) % n]))}" style="left:${c.offsetLeft}px;top:${c.offsetTop}px;width:${c.offsetWidth}px;height:${c.offsetHeight}px">${prox.map(([j, k]) => `<span style="--j:${j}" aria-hidden="true">${basCartaoFace(k)}</span>`).join('')}</button>`); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-ct-seta]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); vai(+b.dataset.ctSeta); }, true);
  let p = 0; new MutationObserver(() => { if (p) return; p = setTimeout(() => { p = 0; poe(); }, 30); }).observe(document.body, { childList: true, subtree: true });
})();
